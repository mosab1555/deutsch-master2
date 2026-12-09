/* Deutsch Master - Cloud Sync Module
   Local-first synchronization with Supabase
   Features: offline queue, conflict resolution, deterministic merge, retry logic
*/
"use strict";

const CloudSync = (function () {
    "use strict";

    let supabaseClient = null;
    let syncState = {
        status: "idle", // idle, syncing, online, offline, error
        lastSync: null,
        pendingCount: 0,
        error: null
    };
    let syncCallbacks = [];
    let retryTimer = null;
    let isOnline = navigator.onLine;
    let syncInterval = null;
    let currentVersion = 0;

    // Active-account binding: every cloud read/write is stamped with the user
    // id that was active when it started, and re-validated after each await.
    // app-init sets this on every auth transition (including sign-out -> null).
    // A stale in-flight operation (sign-out / account switch mid-flight) aborts
    // instead of writing one account's data under another account.
    let activeUserId = null;
    let syncGeneration = 0;
    function setActiveUser(userId) {
        activeUserId = userId || null;
        syncGeneration++;
        try { if (typeof clearFullSyncRetry === "function") clearFullSyncRetry(); } catch (e) {}
        return syncGeneration;
    }
    function getActiveUser() { return activeUserId; }
    function checkActive(userId, generation) {
        return !!userId && userId === activeUserId &&
            (generation === undefined || generation === syncGeneration);
    }
    function supersededError() { return new Error("Superseded: account changed"); }

    // Sync status constants
    const SYNC_STATUS = {
        IDLE: "idle",
        SYNCING: "syncing",
        ONLINE: "online",
        OFFLINE: "offline",
        ERROR: "error"
    };

    // Initialize with Supabase client
    function init(client) {
        supabaseClient = client;
        setupNetworkListeners();
        loadPendingQueue();
        return this;
    }

    // Register status change callback
    function onStatusChange(callback) {
        syncCallbacks.push(callback);
        // Immediately call with current state
        try { callback(syncState); } catch (e) {}
        return () => {
            syncCallbacks = syncCallbacks.filter(cb => cb !== callback);
        };
    }

    // Notify all callbacks
    function notifyStatusChange() {
        syncCallbacks.forEach(cb => {
            try { cb(syncState); } catch (e) {}
        });
    }

    // Update sync status
    function setStatus(status, extra = {}) {
        syncState = { ...syncState, status, ...extra };
        notifyStatusChange();
        updateSyncIndicator();
    }

    // Setup online/offline listeners
    function setupNetworkListeners() {
        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);
    }

    function handleOnline() {
        isOnline = true;
        console.log("[Sync] Network online - triggering sync");
        setStatus(SYNC_STATUS.ONLINE);
        processQueue();
    }

    function handleOffline() {
        isOnline = false;
        console.log("[Sync] Network offline");
        setStatus(SYNC_STATUS.OFFLINE, { error: "working offline" });
    }

    // ==================== SYNC INDICATOR ====================

    function updateSyncIndicator() {
        const indicator = document.getElementById("syncIndicator");
        if (!indicator) return;

        const status = syncState.status;
        const pending = syncState.pendingCount;

        indicator.className = "sync-indicator " + status;

        const t = window.t || ((k) => k);
        const labels = {
            [SYNC_STATUS.IDLE]: t("sync_ready"),
            [SYNC_STATUS.SYNCING]: t("sync_syncing"),
            [SYNC_STATUS.ONLINE]: t("sync_online"),
            [SYNC_STATUS.OFFLINE]: t("sync_offline"),
            [SYNC_STATUS.ERROR]: t("sync_error")
        };

        const label = labels[status] || t("sync_ready");
        indicator.textContent = pending > 0 ? `${label} (${pending})` : label;
        indicator.title = t("sync_status_title");
    }

    // ==================== VERSION & STATE ====================

    // Local state version travels with the ACTIVE identity snapshot
    // (guest key or per-account key via DMIdentity), never a global counter.
    function activeStoreKey() {
        try {
            if (window.DMIdentity && typeof window.DMIdentity.activeKey === "function") {
                return window.DMIdentity.activeKey();
            }
        } catch (e) {}
        return "deutsch_master_v2";
    }

    // Get local state version
    function getLocalVersion() {
        try {
            const raw = localStorage.getItem(activeStoreKey());
            if (raw) {
                const parsed = JSON.parse(raw);
                return parsed._syncVersion || 0;
            }
        } catch (e) {}
        return 0;
    }

    // Set local state version
    function setLocalVersion(version) {
        try {
            const raw = localStorage.getItem(activeStoreKey());
            if (raw) {
                const parsed = JSON.parse(raw);
                parsed._syncVersion = version;
                localStorage.setItem(activeStoreKey(), JSON.stringify(parsed));
            }
        } catch (e) {}
    }

    // Get cloud state version
    async function getCloudVersion(userId) {
        if (!supabaseClient) return 0;
        try {
            const { data, error } = await supabaseClient
                .from("user_progress")
                .select("version")
                .eq("user_id", userId)
                .single();

            if (error && error.code !== "PGRST116") throw error;
            return data?.version || 0;
        } catch (e) {
            console.warn("[Sync] Get cloud version failed:", e);
            return 0;
        }
    }

    // ==================== MAIN SYNC OPERATIONS ====================

    // Classify a sync failure without exposing sensitive data. Uses only the
    // transport code/status and generic message patterns — never tokens,
    // passwords, OTPs, or personal data. Lets the console distinguish a dead
    // network from an expired session, an RLS denial, or a schema problem.
    function classifySyncError(e) {
        try {
            const code = String((e && (e.code || e.errorCode)) || "");
            const status = Number((e && (e.status || e.statusCode)) || 0);
            const msg = String((e && (e.message || e.error_description || e.error)) || "");
            if (!navigator.onLine) return "offline";
            if (status === 401 || /jwt|token|session|expired|unauthorized|invalid login|invalid credentials/i.test(msg)) return "auth";
            if (status === 403 || code === "42501" || /permission denied|row-level|rls|policy/i.test(msg)) return "permission";
            if (status === 400 || status === 404 || code === "PGRST204" || /does not exist|not found|schema|column/i.test(msg)) return "schema";
            if (status === 409 || /conflict/i.test(msg)) return "conflict";
            if (status >= 500 || /timeout|abort|econn|enotfound/i.test(msg)) return "server";
            if (/failed to fetch|networkerror|network|fetch failed|load failed/i.test(msg)) return "network";
        } catch (e2) {}
        return "unknown";
    }

    // One-shot retry for a failed fullSync. Transient network blips at login
    // used to stamp ERROR forever (nothing ever retried fullSync). Exactly
    // one delayed attempt, only for network/server failures, aborted when
    // the identity, generation, connectivity, or session changes meanwhile.
    // Auth/permission/schema failures never retry here: they need re-login
    // or a Dashboard fix, not another request.
    let fullSyncRetryTimer = null;
    function clearFullSyncRetry() {
        try { if (fullSyncRetryTimer) clearTimeout(fullSyncRetryTimer); } catch (e) {}
        fullSyncRetryTimer = null;
    }
    function scheduleFullSyncRetry(userId, localState, generation) {
        clearFullSyncRetry();
        try {
            fullSyncRetryTimer = setTimeout(function () {
                fullSyncRetryTimer = null;
                try {
                    if (!isOnline) return;
                    if (!checkActive(userId, generation)) return;
                    if (window.AuthModule?.getUser?.()?.id !== userId) return;
                    fullSync(userId, localState).catch(function () {});
                } catch (e) {}
            }, 15000);
            if (fullSyncRetryTimer && typeof fullSyncRetryTimer.unref === "function") {
                try { fullSyncRetryTimer.unref(); } catch (e) {}
            }
        } catch (e) {}
    }

    // Full sync: upload local + download cloud + merge
    async function fullSync(userId, localState) {
        if (!supabaseClient || !userId) {
            return { success: false, error: "Not initialized" };
        }
        if (!checkActive(userId)) {
            return { success: false, error: "Superseded: account changed" };
        }

        if (!isOnline) {
            return { success: false, error: "Offline", queued: true };
        }

        // Session pre-check: a stale user id with no live session can only
        // produce a doomed 401. Skip quietly instead of stamping ERROR.
        try {
            if (supabaseClient.auth && typeof supabaseClient.auth.getSession === "function") {
                const sess = await supabaseClient.auth.getSession();
                if (!sess || !sess.data || !sess.data.session) {
                    return { success: false, error: "No session" };
                }
            }
        } catch (e) {
            return { success: false, error: "Session check failed" };
        }

        setStatus(SYNC_STATUS.SYNCING);
        const generation = syncGeneration;

        try {
            // 1. Get cloud state
            const { data: cloudData, error: fetchError } = await supabaseClient
                .from("user_progress")
                .select("state, version, updated_at")
                .eq("user_id", userId)
                .single();

            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }

            if (fetchError && fetchError.code !== "PGRST116") {
                throw fetchError;
            }

            const cloudState = cloudData?.state || {};
            const cloudVersion = cloudData?.version || 0;
            const localVersion = getLocalVersion();

            console.log("[Sync] Versions - Local:", localVersion, "Cloud:", cloudVersion);

            // 2. Determine sync strategy
            let mergedState;
            let newVersion;

            if (!cloudData || Object.keys(cloudState).length === 0) {
                // Case A: Cloud empty, upload local
                console.log("[Sync] Cloud empty - uploading local state");
                mergedState = localState;
                newVersion = localVersion + 1 || 1;
            } else if (localVersion === 0) {
                // Case B: Local empty, download cloud
                console.log("[Sync] Local empty - downloading cloud state");
                mergedState = cloudState;
                newVersion = cloudVersion;
            } else {
                // Case C: Both have data - merge
                console.log("[Sync] Both have data - merging");
                const mergeResult = mergeStates(localState, cloudState, localVersion, cloudVersion);
                mergedState = mergeResult.state;
                newVersion = Math.max(localVersion, cloudVersion) + 1;
            }

            // 3. Upload merged state
            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }
            const { error: upsertError } = await supabaseClient
                .from("user_progress")
                .upsert({
                    user_id: userId,
                    state: mergedState,
                    version: newVersion,
                    device_id: window.AuthModule?.getDeviceId?.(),
                    updated_at: new Date().toISOString()
                }, { onConflict: "user_id" });

            if (upsertError) throw upsertError;

            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }
            // 4. Apply merged state locally
            applyMergedState(mergedState);
            setLocalVersion(newVersion);
            currentVersion = newVersion;

            // 5. Process pending queue
            await processQueue();

            setStatus(SYNC_STATUS.ONLINE, { lastSync: new Date().toISOString(), pendingCount: 0 });
            console.log("[Sync] Full sync completed, version:", newVersion);

            return { success: true, version: newVersion };

        } catch (e) {
            const kind = classifySyncError(e);
            console.error("[Sync] Full sync failed [" + kind + "]:", (e && e.message) || e);
            setStatus(SYNC_STATUS.ERROR, { error: kind, lastErrorKind: kind });
            if ((kind === "network" || kind === "server" || kind === "offline") && isOnline) {
                scheduleFullSyncRetry(userId, localState, generation);
            }
            return { success: false, error: kind };
        }
    }

    // Upload local changes only (incremental)
    // Read-before-write: if the cloud holds a NEWER version than this device,
    // merge first so we never silently overwrite newer progress with older data.
    async function uploadChanges(userId, localState) {
        if (!supabaseClient || !userId || !isOnline) {
            return queueOperation("upsert_progress", { state: localState }, userId || null);
        }
        if (!checkActive(userId)) {
            return { success: false, error: "Superseded: account changed" };
        }
        const generation = syncGeneration;

        try {
            const localVersion = getLocalVersion();
            let stateToUpload = localState;
            let version = localVersion + 1;

            try {
                const { data: cloudRow, error: cloudError } = await supabaseClient
                    .from("user_progress")
                    .select("state, version")
                    .eq("user_id", userId)
                    .single();
                if (!checkActive(userId, generation)) {
                    return { success: false, error: "Superseded: account changed" };
                }
                if (!cloudError && cloudRow && (cloudRow.version || 0) > localVersion) {
                    // Cloud is newer - deterministic merge, then upload merged state
                    const merged = mergeStates(localState, cloudRow.state || {}, localVersion, cloudRow.version || 0);
                    stateToUpload = merged.state;
                    version = (cloudRow.version || 0) + 1;
                    applyMergedState(stateToUpload);
                }
            } catch (e) {
                if (e && e.message === "Superseded: account changed") {
                    return { success: false, error: e.message };
                }
                // Version pre-check is best-effort; fall through to plain upload
                console.warn("[Sync] Cloud version pre-check failed, uploading local:", e);
            }

            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }
            const { error } = await supabaseClient
                .from("user_progress")
                .upsert({
                    user_id: userId,
                    state: stateToUpload,
                    version,
                    device_id: window.AuthModule?.getDeviceId?.(),
                    updated_at: new Date().toISOString()
                }, { onConflict: "user_id" });

            if (error) throw error;

            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }
            setLocalVersion(version);
            currentVersion = version;
            setStatus(SYNC_STATUS.ONLINE, { lastSync: new Date().toISOString() });
            // Writes succeed again: drain anything queued during the outage so
            // a transient failure stops sticking in the indicator. No-op when
            // the queue is empty; foreign/guest ops stay held as before.
            try { await processQueue(); } catch (e2) {
                console.warn("[Sync] Post-upload queue drain failed:", e2);
            }
            return { success: true, version };

        } catch (e) {
            console.warn("[Sync] Upload failed, queuing:", e);
            return queueOperation("upsert_progress", { state: localState }, userId || null);
        }
    }

    // Download cloud state
    async function downloadState(userId) {
        if (!supabaseClient || !userId || !isOnline) {
            return { success: false, error: "Offline or not initialized" };
        }
        if (!checkActive(userId)) {
            return { success: false, error: "Superseded: account changed" };
        }
        const generation = syncGeneration;

        try {
            const { data, error } = await supabaseClient
                .from("user_progress")
                .select("state, version")
                .eq("user_id", userId)
                .single();

            // The read was stamped with the identity/generation that started
            // it: if either changed while it was in flight, this result is a
            // stale account's snapshot and must never be applied locally.
            if (!checkActive(userId, generation)) {
                return { success: false, error: "Superseded: account changed" };
            }

            if (error && error.code !== "PGRST116") throw error;

            if (data) {
                applyMergedState(data.state);
                setLocalVersion(data.version);
                currentVersion = data.version;
                setStatus(SYNC_STATUS.ONLINE, { lastSync: new Date().toISOString() });
                return { success: true, state: data.state, version: data.version };
            }

            return { success: false, error: "No cloud data" };

        } catch (e) {
            console.error("[Sync] Download failed:", e);
            return { success: false, error: e.message };
        }
    }

    // ==================== MERGE LOGIC ====================

    // Deterministic union merge for the AnkiDroid collection (S.anki).
    // ROOT-CAUSE FIX: mergeStates used to ignore `anki` entirely, so whenever
    // the cloud copy was newer (login, reload-with-session, second device,
    // reconnect), the merged state carried the STALE cloud collection:
    // locally added notes/cards vanished from the device, applyMergedState +
    // save() made the loss permanent, and the wiped state was then uploaded.
    // Union-by-id never drops objects from either side; same-id conflicts
    // resolve local-wins (the callers only merge when the local device just
    // wrote, so local is the fresher edit). The merge is idempotent and
    // order-independent for distinct ids.
    // Known limitation: deletions do not propagate through a merge (a deleted
    // object is resurrected by union with a stale copy); wholesale paths
    // (first-upload, cloud restore, download) still converge deletes.
    function mergeAnki(localAnki, cloudAnki) {
        function isMap(v) { return v && typeof v === "object" && !Array.isArray(v); }
        var L = isMap(localAnki) ? localAnki : null;
        var C = isMap(cloudAnki) ? cloudAnki : null;
        if (!L && !C) return undefined;
        function mapOf(v) { return isMap(v) ? v : {}; }
        function unionMaps(cMap, lMap) {
            var out = {};
            Object.keys(cMap).forEach(function (k) { out[k] = cMap[k]; });
            Object.keys(lMap).forEach(function (k) { out[k] = lMap[k]; }); // local wins
            return out;
        }
        var out = {
            v: Math.max(+((L && L.v) || 0), +((C && C.v) || 0), 2),
            seq: Math.max(+((L && L.seq) || 0), +((C && C.seq) || 0)),
            decks: unionMaps(mapOf(C && C.decks), mapOf(L && L.decks)),
            notes: unionMaps(mapOf(C && C.notes), mapOf(L && L.notes)),
            cards: unionMaps(mapOf(C && C.cards), mapOf(L && L.cards)),
            types: unionMaps(mapOf(C && C.types), mapOf(L && L.types)),
            media: unionMaps(mapOf(C && C.media), mapOf(L && L.media)),
            settings: Object.assign({}, (C && C.settings) || {}, (L && L.settings) || {}),
            days: {},
            log: [],
            lastDay: String((L && L.lastDay) || "") >= String((C && C.lastDay) || "") ? ((L && L.lastDay) || (C && C.lastDay) || "") : ((C && C.lastDay) || ""),
            undo: (L && L.undo) || (C && C.undo) || null
        };
        // Day counters: per-counter MAX (idempotent; a sum would double-count
        // on every repeated merge of the same states).
        var cDays = mapOf(C && C.days), lDays = mapOf(L && L.days);
        Object.keys(cDays).forEach(function (k) { out.days[k] = cDays[k]; });
        Object.keys(lDays).forEach(function (k) {
            if (!out.days[k] || typeof out.days[k] !== "object") { out.days[k] = lDays[k]; return; }
            var a = out.days[k], b = lDays[k], o = {};
            ["rev", "ok", "new", "again"].forEach(function (f) { o[f] = Math.max(+a[f] || 0, +b[f] || 0); });
            out.days[k] = o;
        });
        // Review log: union deduplicated by (time|card|rating), newest 500 kept.
        var seen = {};
        var both = [];
        if (Array.isArray(C && C.log)) both = both.concat(C.log);
        if (Array.isArray(L && L.log)) both = both.concat(L.log);
        both.forEach(function (e) {
            if (!e || typeof e !== "object") return;
            var k = String(e.t) + "|" + String(e.c) + "|" + String(e.r);
            if (!seen[k]) { seen[k] = 1; out.log.push(e); }
        });
        out.log.sort(function (x, y) { return (+x.t || 0) - (+y.t || 0); });
        while (out.log.length > 500) out.log.shift();
        return out;
    }

    // Deterministic merge of local and cloud states
    function mergeStates(localState, cloudState, localVersion, cloudVersion) {
        console.log("[Sync] Merging states - local v" + localVersion + ", cloud v" + cloudVersion);

        // Deep clone to avoid mutations
        const local = JSON.parse(JSON.stringify(localState || {}));
        const cloud = JSON.parse(JSON.stringify(cloudState || {}));

        const merged = { ...cloud }; // Start with cloud as base

        // Fields that are additive (arrays/objects to merge)
        const additiveFields = [
            "customWords",
            "quizHistory",
            "mistakes",
            "review",
            "srs",
            "studyDays",
            "feat",
            "askill",
            "advChal",
            "gweak",
            "timeLog",
            "events",
            "evSeen",
            "tutor",
            "plan2",
            "grammar",
            "journey",
            "dlife",
            "myg",
            "sim",
            "writing",
            "speaking"
        ];

        // Fields where we take the maximum (counters)
        const maxFields = [
            "totalCorrect",
            "totalAnswered",
            "testsTaken",
            "fixedTotal",
            "xp",
            "bestPct",
            "maxCombo",
            "evSeq"
        ];

        // Fields where we take the latest by timestamp
        const timestampFields = [
            "lastActivity",
            "lastQuiz",
            "place",
            "daily",
            "streak"
        ];

        // Merge additive fields (arrays/objects)
        additiveFields.forEach(field => {
            const localVal = local[field];
            const cloudVal = cloud[field];

            if (!localVal && !cloudVal) return;

            if (Array.isArray(localVal) && Array.isArray(cloudVal)) {
                // Merge arrays, deduplicate by id
                const combined = [...cloudVal];
                const seen = new Set(cloudVal.map(item => item.id || JSON.stringify(item)));
                localVal.forEach(item => {
                    const key = item.id || JSON.stringify(item);
                    if (!seen.has(key)) {
                        combined.push(item);
                        seen.add(key);
                    }
                });
                merged[field] = combined;
            } else if (typeof localVal === "object" && typeof cloudVal === "object") {
                // Merge objects - local wins for conflicts (more recent device)
                merged[field] = { ...cloudVal, ...localVal };
            } else if (localVal !== undefined) {
                merged[field] = localVal;
            }
        });

        // Flashcards SRS: per-card newest-wins by mod/normalized timestamp.
        // A blanket cloud-wins/local-wins object merge would roll a newer
        // schedule back to an older one whenever the other device synced last.
        // Records carry mod (epoch ms); legacy records fall back to last/due.
        if (local.srs || cloud.srs) {
            const DP = (typeof DMProgress !== "undefined" && DMProgress) ||
                (typeof window !== "undefined" && window.DMProgress) || null;
            if (DP && typeof DP.srsMerge === "function") {
                merged.srs = DP.srsMerge(local.srs, cloud.srs);
            } else {
                const L = (local.srs && typeof local.srs === "object" && !Array.isArray(local.srs)) ? local.srs : {};
                const C = (cloud.srs && typeof cloud.srs === "object" && !Array.isArray(cloud.srs)) ? cloud.srs : {};
                const out = { ...C };
                Object.keys(L).forEach(k => {
                    const lm = Number(L[k] && L[k].mod) || 0;
                    const cm = Number(out[k] && out[k].mod) || 0;
                    if (!out[k] || lm >= cm) out[k] = L[k];
                });
                merged.srs = out;
            }
        }

        // Session resume/completion: newest session wins; never resurrect a
        // finished session over a newer active one.
        if (local.flashSession || cloud.flashSession) {
            const lt = Date.parse((local.flashSession && local.flashSession.updated) || "") || 0;
            const ct = Date.parse((cloud.flashSession && cloud.flashSession.updated) || "") || 0;
            merged.flashSession = lt >= ct ? local.flashSession : cloud.flashSession;
        }

        // Merge max fields (take maximum)
        maxFields.forEach(field => {
            const localVal = Number(local[field]) || 0;
            const cloudVal = Number(cloud[field]) || 0;
            merged[field] = Math.max(localVal, cloudVal);
        });

        // Merge timestamp fields (take latest)
        timestampFields.forEach(field => {
            const localVal = local[field];
            const cloudVal = cloud[field];

            if (!localVal && !cloudVal) return;
            if (!localVal) { merged[field] = cloudVal; return; }
            if (!cloudVal) { merged[field] = localVal; return; }

            // Compare timestamps
            const localTime = localVal.ts || localVal.last || localVal.date || 0;
            const cloudTime = cloudVal.ts || cloudVal.last || cloudVal.date || 0;

            merged[field] = (localTime >= cloudTime) ? localVal : cloudVal;
        });

        // Settings: prefer local (user's current device preferences)
        if (local.settings) {
            merged.settings = { ...cloud.settings, ...local.settings };
        }

        // Planner: merge intelligently
        if (local.planner || cloud.planner) {
            merged.planner = mergePlanner(local.planner, cloud.planner);
        }

        // Streak: take the one with higher count (more progress)
        if (local.streak || cloud.streak) {
            const localCount = local.streak?.count || 0;
            const cloudCount = cloud.streak?.count || 0;
            merged.streak = (localCount >= cloudCount) ? local.streak : cloud.streak;
        }

        // Favs: union
        if (local.favs || cloud.favs) {
            const combined = [...new Set([...(cloud.favs || []), ...(local.favs || [])])];
            merged.favs = combined;
        }

        // Status: prefer "known" > "hard" > "review" > "later" > "new"
        if (local.status || cloud.status) {
            merged.status = mergeStatus(local.status, cloud.status);
        }

        // AnkiDroid collection (S.anki): deterministic union so locally added
        // notes/cards are never dropped when the cloud copy is newer.
        var mergedAnki = mergeAnki(local.anki, cloud.anki);
        if (mergedAnki !== undefined) merged.anki = mergedAnki;

        return { state: merged };
    }

    // Merge planner states
    function mergePlanner(local, cloud) {
        const today = new Date().toISOString().split("T")[0];
        const result = { ...cloud, ...local };

        // If same day, take max of counters
        if (local?.day === cloud?.day && local?.day === today) {
            result.dw = Math.max(local.dw || 0, cloud.dw || 0);
            result.ds = Math.max(local.ds || 0, cloud.ds || 0);
            result.dm = Math.max(local.dm || 0, cloud.dm || 0);
        } else if (local?.day === today) {
            // Local is today's data, prefer it
            result.day = local.day;
            result.dw = local.dw;
            result.ds = local.ds;
            result.dm = local.dm;
        }

        // Take higher goals
        result.words = Math.max(local?.words || 20, cloud?.words || 20);
        result.sentences = Math.max(local?.sentences || 10, cloud?.sentences || 10);
        result.minutes = Math.max(local?.minutes || 30, cloud?.minutes || 30);

        return result;
    }

    // Merge status objects (prefer higher mastery)
    function mergeStatus(local, cloud) {
        const order = { known: 5, hard: 4, review: 3, later: 2, new: 1 };
        const merged = { ...cloud };

        Object.keys(local || {}).forEach(id => {
            const localSt = order[local[id]] || 0;
            const cloudSt = order[cloud[id]] || 0;
            merged[id] = localSt >= cloudSt ? local[id] : cloud[id];
        });

        return merged;
    }

    // Canonical snapshot of observable UI state for the no-op-merge guard
    // below. Sync bookkeeping (_syncVersion) is excluded: it is not read by
    // any renderer, so a merge that only re-stamps the version must not count
    // as a visible change.
    function dmMergeSnapshot(state) {
        try {
            var o = {};
            Object.keys(state || {}).forEach(function (k) {
                if (k === "_syncVersion") return;
                o[k] = state[k];
            });
            return JSON.stringify(o);
        } catch (e) { return null; }
    }

    // Apply merged state to local Store
    function applyMergedState(mergedState) {
        if (!window.S) return;

        // Normalize first: cloud data may carry explicit nulls / wrong types
        // (older clients, partial writes). normalizeState coerces known fields
        // back to their shapes and never deletes unknown keys.
        var incoming = mergedState;
        try { if (typeof normalizeState === "function") incoming = normalizeState(mergedState); } catch (e) {}

        // Preserve certain local-only fields
        const preservedFields = ["uiLang", "flashDir", "notifRead"];
        const preserved = {};
        preservedFields.forEach(f => { if (window.S[f] !== undefined) preserved[f] = window.S[f]; });

        // No-op-merge render guard: every sync completion (login fullSync,
        // manual syncNow, 15s retry, cloud-newer auto-sync upload, reconnect
        // queue drain) used to run a blanket renderAll, which clears and
        // rebuilds every visited section — visible disappear/reappear with no
        // data change, at random times, even while idle. When the merge leaves
        // observable state identical, persist it but skip the rebuild; the
        // next render would produce byte-identical output anyway. Any guarded
        // failure (unserializable state) falls through to rendering, so UI
        // freshness can never be lost by this check.
        var beforeSnap = dmMergeSnapshot(window.S);

        // Merge into S
        Object.assign(window.S, incoming);

        // Restore preserved
        Object.assign(window.S, preserved);

        // Save to localStorage
        try { window.save?.(); } catch (e) {}

        var afterSnap = dmMergeSnapshot(window.S);
        if (beforeSnap !== null && afterSnap !== null && beforeSnap === afterSnap) {
            console.log("[Sync] Merge left state unchanged - skipping UI refresh");
            return;
        }

        // Trigger UI refresh
        if (typeof window.renderAll === "function") {
            try { window.renderAll(); } catch (e) {}
        }

        console.log("[Sync] Applied merged state to local Store");
    }

    // ==================== OFFLINE QUEUE ====================

    const QUEUE_KEY = "dm_sync_queue";

    function loadPendingQueue() {
        try {
            const raw = localStorage.getItem(QUEUE_KEY);
            if (raw) {
                const queue = JSON.parse(raw);
                syncState.pendingCount = queue.length;
            }
        } catch (e) {}
    }

    function savePendingQueue(queue) {
        try {
            localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
            syncState.pendingCount = queue.length;
            notifyStatusChange();
        } catch (e) {}
    }

    function getPendingQueue() {
        try {
            const raw = localStorage.getItem(QUEUE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    // Backstop so a long failure streak cannot grow localStorage without
    // bound. Only full-state snapshots are ever dropped (they are superseded
    // by newer snapshots); per-owner binding below is always preserved first.
    const MAX_QUEUE = 100;

    // Queue an operation for later sync. Operations are bound to the user id
    // that was active when they were created ("guest" while signed out) so an
    // offline write can never be uploaded under a different account later.
    // Full-state snapshots supersede each other: when the newest queued op
    // for the same owner already carries an older snapshot, refresh it in
    // place instead of appending a duplicate. Only the newest snapshot ever
    // matters for a last-writer-wins upsert, so this keeps the visible
    // pending count truthful without changing upload semantics. The retry
    // counter is kept (never reset) so a persistently failing payload still
    // expires after 5 attempts exactly as before.
    function queueOperation(type, payload, userId) {
        const owner = userId || "guest";
        const queue = getPendingQueue();
        if (type === "upsert_progress") {
            for (let i = queue.length - 1; i >= 0; i--) {
                const op = queue[i];
                if (op && op.type === type && (op.userId || "guest") === owner) {
                    op.payload = payload;
                    op.createdAt = new Date().toISOString();
                    savePendingQueue(queue);
                    setStatus(syncState.status, { pendingCount: queue.length });
                    console.log("[Sync] Coalesced duplicate operation:", type);
                    return { success: false, queued: true, coalesced: true };
                }
            }
        }
        queue.push({
            id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
            type,
            payload,
            userId: owner,
            createdAt: new Date().toISOString(),
            retries: 0
        });
        while (queue.length > MAX_QUEUE) {
            let dropIdx = -1;
            for (let i = 0; i < queue.length; i++) {
                if (queue[i] && queue[i].type === "upsert_progress") { dropIdx = i; break; }
            }
            queue.splice(dropIdx < 0 ? 0 : dropIdx, 1);
        }
        savePendingQueue(queue);
        setStatus(syncState.status, { pendingCount: queue.length });
        console.log("[Sync] Queued operation:", type);
        return { success: false, queued: true };
    }

    // Recompute the visible pending count for the ACTIVE identity only, so one
    // account never appears to carry another account's queued work.
    function refreshPendingCount() {
        try {
            const queue = getPendingQueue();
            const active = activeUserId;
            const mine = queue.filter(function (op) {
                return (op.userId || "guest") === (active || "guest");
            });
            syncState.pendingCount = mine.length;
            notifyStatusChange();
            updateSyncIndicator();
        } catch (e) {}
        return syncState.pendingCount;
    }

    // Re-entrancy guard: online events, fullSync and successful uploads can
    // all trigger a drain at once. Overlapping runs would double-upload the
    // same snapshots and burn retries twice, so a second run yields to the
    // one already in flight (the next save/auto-sync triggers again).
    let queueProcessing = false;

    // Process the offline queue
    async function processQueue() {
        if (!supabaseClient || !isOnline) return;
        if (queueProcessing) return;
        queueProcessing = true;

        try {
        const queue = getPendingQueue();
        if (!queue.length) return;

        setStatus(SYNC_STATUS.SYNCING);

        const remaining = [];

        for (const op of queue) {
            const owner = op.userId || "guest";
            const active = activeUserId || "guest";
            if (owner !== active) {
                // Belongs to a different identity: keep queued WITHOUT counting
                // it as a failure, so it can still upload under its own account.
                remaining.push(op);
                continue;
            }
            if (owner === "guest") {
                // Guest-bound work is adopted explicitly at sign-in (merged into
                // the account flow), never uploaded on its own: hold it here
                // without burning retries.
                remaining.push(op);
                continue;
            }
            try {
                await executeOperation(op);
                console.log("[Sync] Processed queued operation:", op.type);
            } catch (e) {
                console.warn("[Sync] Queue operation failed:", op.type, e);
                // A superseded op is not a failure of the work itself: its
                // owner changed while it was in flight. Hold it for its
                // rightful owner without burning a retry, so it can upload
                // later under the correct account.
                if (e && typeof e.message === "string" && e.message.indexOf("Superseded") === 0) {
                    remaining.push(op);
                } else {
                    op.retries = (op.retries || 0) + 1;
                    if (op.retries < 5) {
                        remaining.push(op); // Re-queue with backoff
                    } else {
                        console.error("[Sync] Operation failed permanently:", op);
                    }
                }
            }
        }

        savePendingQueue(remaining);
        refreshPendingCount();
        setStatus(SYNC_STATUS.ONLINE, { pendingCount: syncState.pendingCount });
        } finally {
            queueProcessing = false;
        }
    }

    // Execute a queued operation
    // Same read-before-write guard as uploadChanges: a stale queued payload
    // must never clobber newer cloud progress when connectivity returns.
    async function executeOperation(op) {
        const user = window.AuthModule?.getUser?.();
        if (!user) throw new Error("No user");
        const owner = op.userId || "guest";
        if (owner !== user.id || !checkActive(user.id)) {
            throw supersededError();
        }
        const generation = syncGeneration;

        switch (op.type) {
            case "upsert_progress": {
                let stateToUpload = op.payload.state;
                let version = getLocalVersion() + 1;
                try {
                    const { data: cloudRow, error: cloudError } = await supabaseClient
                        .from("user_progress")
                        .select("state, version")
                        .eq("user_id", user.id)
                        .single();
                    if (!cloudError && cloudRow && (cloudRow.version || 0) >= version) {
                        const merged = mergeStates(op.payload.state, cloudRow.state || {}, getLocalVersion(), cloudRow.version || 0);
                        stateToUpload = merged.state;
                        version = (cloudRow.version || 0) + 1;
                    }
                } catch (e) {
                    console.warn("[Sync] Queue version pre-check failed, uploading queued state:", e);
                }
                // Identity changed while the version pre-check was in flight:
                // abort before writing so nothing lands for a dead identity.
                if (!checkActive(user.id, generation)) {
                    throw supersededError();
                }
                const { error } = await supabaseClient
                    .from("user_progress")
                    .upsert({
                        user_id: user.id,
                        state: stateToUpload,
                        version,
                        device_id: window.AuthModule?.getDeviceId?.(),
                        updated_at: new Date().toISOString()
                    }, { onConflict: "user_id" });
                if (error) throw error;
                // The write was already in flight; still never apply its result
                // (local state / version) to whatever identity is live now.
                if (!checkActive(user.id, generation)) {
                    throw supersededError();
                }
                if (stateToUpload !== op.payload.state) applyMergedState(stateToUpload);
                setLocalVersion(version);
                currentVersion = version;
                break;
            }
            default:
                console.warn("[Sync] Unknown operation type:", op.type);
        }
    }

    // ==================== AUTO SYNC ====================

    // Start periodic sync
    function startAutoSync(intervalMs = 60000) {
        stopAutoSync();
        syncInterval = setInterval(() => {
            const user = window.AuthModule?.getUser?.();
            if (user && isOnline && syncState.status !== SYNC_STATUS.SYNCING) {
                uploadChanges(user.id, window.S);
            }
        }, intervalMs);
        console.log("[Sync] Auto-sync started every", intervalMs, "ms");
    }

    function stopAutoSync() {
        if (syncInterval) {
            clearInterval(syncInterval);
            syncInterval = null;
        }
    }

    // Trigger immediate sync
    async function syncNow() {
        const user = window.AuthModule?.getUser?.();
        if (!user) return { success: false, error: "Not authenticated" };
        return fullSync(user.id, window.S);
    }

    // ==================== CONFLICT RESOLUTION ====================

    // Handle version conflict (called when versions don't match)
    async function resolveConflict(userId, localState, cloudState, localVersion, cloudVersion) {
        if (!checkActive(userId)) {
            return { success: false, error: "Superseded: account changed" };
        }
        const generation = syncGeneration;
        console.log("[Sync] Conflict detected - local v" + localVersion + " vs cloud v" + cloudVersion);

        // Use deterministic merge
        const merged = mergeStates(localState, cloudState, localVersion, cloudVersion);
        const newVersion = Math.max(localVersion, cloudVersion) + 1;

        // Upload resolved state
        const { error } = await supabaseClient
            .from("user_progress")
            .upsert({
                user_id: userId,
                state: merged.state,
                version: newVersion,
                device_id: window.AuthModule?.getDeviceId?.(),
                updated_at: new Date().toISOString()
            }, { onConflict: "user_id" });

        if (error) throw error;

        if (!checkActive(userId, generation)) {
            return { success: false, error: "Superseded: account changed" };
        }
        applyMergedState(merged.state);
        setLocalVersion(newVersion);
        currentVersion = newVersion;

        return { success: true, version: newVersion };
    }

    // ==================== FIRST LOGIN MIGRATION ====================

    // Migrate existing local progress to cloud on first login
    async function migrateLocalToCloud(userId, localState) {
        console.log("[Sync] First login migration for user:", userId);

        // Entry guard: never start (or continue) a migration for an identity
        // that is not the live active one. Same read/write re-checks as the
        // other sync paths: the select below and the upsert below are both
        // stamped with the generation that started this migration.
        if (!checkActive(userId)) {
            return { success: false, error: "Superseded: account changed" };
        }
        const generation = syncGeneration;

        // Check if cloud already has data
        const { data: existing } = await supabaseClient
            .from("user_progress")
            .select("state, version")
            .eq("user_id", userId)
            .single();

        if (!checkActive(userId, generation)) {
            return { success: false, error: "Superseded: account changed" };
        }

        if (existing && Object.keys(existing.state || {}).length > 0) {
            // Cloud has data - merge
            console.log("[Sync] Cloud has existing data - merging");
            return fullSync(userId, localState);
        }

        // Cloud is empty - upload local
        console.log("[Sync] Cloud empty - uploading local progress");
        const version = 1;
        const { error } = await supabaseClient
            .from("user_progress")
            .upsert({
                user_id: userId,
                state: localState,
                version,
                device_id: window.AuthModule?.getDeviceId?.(),
                updated_at: new Date().toISOString()
            }, { onConflict: "user_id" });

        if (error) throw error;

        if (!checkActive(userId, generation)) {
            return { success: false, error: "Superseded: account changed" };
        }
        setLocalVersion(version);
        currentVersion = version;

        // Also register device
        await window.AuthModule?.registerDevice?.();

        return { success: true, version, migrated: true };
    }

    // ==================== PUBLIC API ====================

    return {
        init,
        onStatusChange,
        getStatus: () => syncState,
        setActiveUser,
        getActiveUser,
        refreshPendingCount,
        fullSync,
        uploadChanges,
        downloadState,
        syncNow,
        startAutoSync,
        stopAutoSync,
        migrateLocalToCloud,
        resolveConflict,
        queueOperation,
        processQueue,
        getLocalVersion,
        getCloudVersion,
        mergeStates,
        mergeAnki,
        classifySyncError,
        SYNC_STATUS
    };
})();

// Export
window.CloudSync = CloudSync;
if (typeof module !== "undefined" && module.exports) {
    module.exports = CloudSync;
}