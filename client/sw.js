/* Deutsch Master Academy - offline support (PWA) */
var DM_CACHE = "german-academy-v77";
var DM_FILES = [
  "./", "./index.html", "./academy.html", "./privacy.html", "./terms.html",
  "./style.css", "./cohesive-palette.css", "./ai-core.css", "./ai-core.js", "./reference.css", "./home.css", "./premium.css", "./radical.css", "./lux.css", "./sovereign.css", "./obsidian.css", "./dm-ultimate.css", "./lux.js", "./sovereign.js", "./dm-ultimate.js", "./back-handler.js", "./dm-chrome-i18n.js", "./script.js", "./explain.js", "./learn.js", "./play.js", "./sentex.js", "./sentx-a2.js", "./sentx-b1.js", "./sentx-b2.js", "./world.js", "./study.js",
  "./life.js", "./mygermany.js", "./dlife.js", "./simulator.js", "./glab.js", "./labsx.js", "./smart.js", "./assess.js", "./testcenter.js", "./adv.js", "./howto.js",
  "./dm-search.js",
  "./feats.js", "./sent-a1.js",
  "./reference.js", "./reference-data-am.js", "./reference-data-bc.js", "./reference-data-d.js",
  "./reference-data-ef.js", "./reference-data-fw.js", "./reference-data-fx.js", "./reference-data-gj.js",
  "./reference-data-h.js", "./reference-data-hw.js", "./reference-data-i.js", "./reference-data-iw.js",
  "./reference-data-kl.js", "./reference-data-misc.js", "./reference-data-no.js", "./reference-data-p.js",
  "./reference-ency.js",
  "./curr-a2.js", "./curr-a1x.js", "./curr-a2b.js",
  "./curr-b1.js", "./curr-b1b.js",   "./curr-b2.js", "./curr-b2b.js", "./curr-b2c.js", "./curr-b2d.js", "./curr-b2e.js",
  "./curriculum.js",
  // Generated archive packs are loaded only after explicit ?gen=1 opt-in.
  // Do not pre-cache them for ordinary learners; on-demand requests still cache.
  "./content/dm-lib.js", "./content/dm-lazy.js",
  "./progress.js", "./career.js", "./home.js", "./page-state.js", "./ankidroid.js",
  "./apkg.js", "./anki-bridge.js", "./vendor/sql-wasm.js", "./vendor/sql-wasm.wasm", "./vendor/fflate.js",
  "./auth-policy.js", "./auth.js", "./cloud-sync.js", "./profile.js", "./dm-consent.js", "./dm-account-link.js", "./academy-core.js", "./academy-auth.js", "./app-init.js", "./academy-portal.js",
  "./supabase-config.js",
  "./push.js",
  "./launch.css", "./launch.js",
  "./manifest.json",
  "./img/words/6.jpeg", "./img/words/7.jpeg", "./img/words/9.jpeg", "./img/words/10.jpeg",
  "./img/words/11.jpeg", "./img/words/12.jpeg", "./img/words/25.jpeg",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(DM_CACHE).then(function (c) { return c.addAll(DM_FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    // Cache Storage is origin-wide, while this Service Worker has a narrower
    // app scope. Delete only old Deutsch Master caches, never another PWA on
    // the same origin (for example another GitHub Pages project).
    return Promise.all(ks.map(function (k) {
      if (k.indexOf("german-academy-") === 0 && k !== DM_CACHE) return caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});
/* Same-origin scope for the fetch guard below (derived once; if the
   location API is unavailable the guard is skipped = previous behavior). */
var dmOrigin = null;
try { dmOrigin = new URL(self.location.href).origin; } catch (err) {}
/* Immutable versioned content packs (content/dm-*.js?v=SHA, stamped per
   deploy by inject-version.js for sync packs and by DM_LIB_MORE.assetVer for
   lazy packs): byte-identical for a given URL, so cache-first is safe. Warm
   starts and offline reuse skip re-downloading ~30MB of packs; a new deploy
   changes ?v= (automatic invalidation) and the versioned cache name above
   drops the previous release's entries on activate. Unversioned URLs (local
   dev) intentionally stay on the network-first path below. */
function dmImmutablePack(url) {
  try {
    var u = new URL(url, self.location.href);
    if (dmOrigin && u.origin !== dmOrigin) return false;
    if (u.pathname.indexOf("/content/dm-") < 0) return false;
    return /[?&]v=[0-9a-f]{4,40}/i.test(u.search);
  } catch (err) { return false; }
}
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  /* Never intercept cross-origin traffic (Supabase auth/rest, CDN libraries):
     private API responses must never be served from or written to the cache. */
  if (dmOrigin) {
    try {
      if (new URL(e.request.url).origin !== dmOrigin) return;
    } catch (err) { /* unparseable URL: fall through to same-origin handling */ }
  }
  if (dmImmutablePack(e.request.url)) {
    e.respondWith(caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        try {
          var copy = res.clone();
          caches.open(DM_CACHE).then(function (c) { try { c.put(e.request, copy); } catch (err) {} });
        } catch (err) {}
        return res;
      }).catch(function () {
        /* Offline with a newer ?v= than cached: fall back to the older cached
           pack (query-stripped match) rather than failing the section. */
        return swMatchStrip(e.request);
      });
    }));
    return;
  }
  /* Freshness rule: HTML pages, JS and CSS are network-first so a normal
     reload always picks up the latest release (no hard refresh needed);
     the cache is only a fallback for offline use (PWA stays offline-ready).
     Images/fonts (rarely change, versioned by cache bump) stay cache-first. */
  var dest = e.request.destination || "";
  var fresh = (e.request.mode === "navigate") || (dest === "script") || (dest === "style");
  if (fresh) {
    e.respondWith(fetch(e.request).then(function (res) {
      try {
        var copy = res.clone();
        caches.open(DM_CACHE).then(function (c) { try { c.put(e.request, copy); } catch (err) {} });
      } catch (err) {}
      return res;
    }).catch(function () {
      return swMatchStrip(e.request).then(function (hit) {
        if (hit) return hit;
        return caches.match("./index.html");
      });
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request).then(function (res) { return res; }).catch(function () {
      if (e.request.mode === "navigate") return caches.match("./index.html");
    });
  }));
});
/* Offline fallback that also matches query-stripped asset URLs:
   deployments use `file.js?v=SHA`, while the precache holds plain `file.js`.
   Offline, `script.js?v=abc` falls back to the cached `script.js`. */
function swMatchStrip(req) {
  return caches.match(req).then(function (hit) {
    if (hit) return hit;
    try {
      var u = new URL(req.url, self.location.href);
      if (u.search) { u.search = ""; return caches.match(u.toString()); }
    } catch (err) {}
    return undefined;
  });
}
/* ---------- Web Push (study reminders) ---------- */
self.addEventListener("push", function (e) {
  let d = {};
  try { d = e.data ? e.data.json() : {}; }
  catch (err) { try { d = { body: e.data.text() }; } catch (e2) {} }
  const title = d.title || "Deutsch Master";
  const body = d.body || "🇩🇪 وقت المذاكرة!";
  const url = d.url || "./index.html?utm=push";
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: d.tag || "dm-study",
    data: { url: url }
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./index.html?utm=push";
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ("focus" in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
