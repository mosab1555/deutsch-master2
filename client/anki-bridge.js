/* Deutsch Master - AnkiDroid send + .apkg export/import UI bridge.
 *
 * Scope is deliberately separate from the in-app SRS:
 *   - .apkg export/import is file interchange (AnkiPackage), never review sync.
 *   - native send is a one-way "add this card to AnkiDroid" action.
 *   - neither path touches S.srs / S.review scheduling.
 *
 * Native bridge contract (Android WebView JavascriptInterface, added in
 * MainActivity as window.AnkiNative):
 *   status()                -> JSON string {ok,installed,supported,permission,
 *                                           packageName,apiVersion,decks[]}
 *   requestPermission()     -> boolean (the OS dialog opens asynchronously)
 *   sendCard(payloadJson)   -> JSON string {ok,confirmed,duplicate,noteId,...}
 *   saveFile(base64, name)  -> JSON string {ok,path}
 *
 * On every other platform the native row stays hidden; .apkg remains usable.
 * Success is shown only after the native side confirms getNote(noteId).
 */
var AnkiBridge = (function () {
  "use strict";

  var DEFAULT_DECK = "Deutsch Master::Bildwortschatz";
  var wired = false;
  var busy = false;
  var pollTimer = null;
  var nativeApi = null;
  var lastStatus = null;

  function $(id) {
    try { return (typeof document !== "undefined") ? document.getElementById(id) : null; } catch (e) { return null; }
  }
  function tr(key, fallback) {
    try {
      if (typeof t === "function") { var v = t(key); if (v && v !== key) return v; }
    } catch (e) {}
    return fallback;
  }
  function setStatus(el, text, kind) {
    if (!el) return;
    el.textContent = text || "";
    el.classList.remove("is-error", "is-ok");
    if (kind === "error") el.classList.add("is-error");
    else if (kind === "ok") el.classList.add("is-ok");
  }
  function parseResult(v) {
    if (v == null) return null;
    if (typeof v === "object") return v;
    try { return JSON.parse(String(v)); } catch (e) { return null; }
  }
  function getNative() {
    if (nativeApi) return nativeApi;
    try {
      if (typeof window !== "undefined" && window.AnkiNative &&
          typeof window.AnkiNative.status === "function") {
        nativeApi = window.AnkiNative;
      }
    } catch (e) {}
    return nativeApi;
  }
  function isAndroid() {
    try { return /Android/i.test((typeof navigator !== "undefined" && navigator.userAgent) || ""); }
    catch (e) { return false; }
  }
  function supported() { return !!(getNative() && isAndroid()); }
  function currentWord() {
    try {
      if (typeof window !== "undefined" && typeof window.flashCurrentWord === "function") return window.flashCurrentWord();
      if (typeof flashCurrentWord === "function") return flashCurrentWord();
    } catch (e) {}
    return null;
  }
  function deckName() {
    var input = $("ankiDeckName");
    var v = input ? String(input.value || "").trim() : "";
    if (v) return v;
    try { if (typeof S !== "undefined" && S && S.settings && S.settings.ankiDeck) return String(S.settings.ankiDeck); } catch (e) {}
    return DEFAULT_DECK;
  }
  function rememberDeck(name) {
    try { if (typeof S !== "undefined" && S && S.settings) { S.settings.ankiDeck = name; if (typeof save === "function") save(); } } catch (e) {}
  }
  function fillDecks(status) {
    var list = $("ankiDeckList");
    if (!list) return;
    while (list.firstChild) list.removeChild(list.firstChild);
    (status && Array.isArray(status.decks) ? status.decks : []).forEach(function (d) {
      if (!d || !d.name) return;
      var opt = document.createElement("option");
      opt.value = String(d.name);
      list.appendChild(opt);
    });
  }

  function updateUi(status) {
    lastStatus = status || null;
    var row = $("ankiNativeRow");
    var send = $("ankiSendCard");
    var grant = $("ankiGrant");
    var statusEl = $("ankiNativeStatus");
    var deck = $("ankiDeckName");
    if (!row || !send || !grant) return;
    row.hidden = false;
    row.removeAttribute("hidden");
    if (deck) deck.disabled = false;
    var installed = !!(status && status.installed);
    var granted = !!(status && status.permission === "granted");
    if (deck) {
      if (deck.value === DEFAULT_DECK) {
        try {
          if (typeof S !== "undefined" && S && S.settings && S.settings.ankiDeck) deck.value = String(S.settings.ankiDeck);
        } catch (e) {}
      }
    }
    fillDecks(status);
    send.disabled = !installed || !granted || busy;
    grant.classList.toggle("hidden", !installed || granted);
    if (!status || status.ok === false) {
      setStatus(statusEl, tr("anki_native_error", "Could not reach AnkiDroid."), "error");
    } else if (!installed) {
      setStatus(statusEl, tr("anki_native_missing", "AnkiDroid is not installed or not supported."), "error");
    } else if (!granted) {
      setStatus(statusEl, tr("anki_native_permission", "AnkiDroid database permission is required."), "error");
    } else {
      var n = status.decks ? status.decks.length : 0;
      setStatus(statusEl, tr("anki_native_ready", "AnkiDroid is ready") + (n ? " · " + n : ""), "ok");
    }
  }

  function refresh() {
    var api = getNative();
    if (!supported() || !api) return Promise.resolve(null);
    var st = null;
    try { st = parseResult(api.status()); } catch (e) { st = { ok: false, error: String(e && e.message || e) }; }
    updateUi(st);
    return Promise.resolve(st);
  }
  /* Refresh deck/model availability without replacing the current status line
     (a successful send must keep its confirmation message visible). */
  function refreshDataOnly() {
    var api = getNative();
    if (!supported() || !api) return;
    try {
      var st = parseResult(api.status());
      if (!st) return;
      lastStatus = st;
      fillDecks(st);
      var row = $("ankiNativeRow");
      var send = $("ankiSendCard");
      var grant = $("ankiGrant");
      if (row) { row.hidden = false; row.removeAttribute("hidden"); }
      var installed = !!st.installed;
      var granted = st.permission === "granted";
      if (send) send.disabled = !installed || !granted || busy;
      if (grant) grant.classList.toggle("hidden", !installed || granted);
    } catch (e) {}
  }

  function pollPermission(deadline) {
    try { if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; } } catch (e) {}
    var api = getNative();
    if (!api || Date.now() > deadline) { refresh(); return; }
    var st = null;
    try { st = parseResult(api.status()); } catch (e) { st = null; }
    if (st && st.permission === "granted") { updateUi(st); return; }
    updateUi(st);
    pollTimer = setTimeout(function () { pollPermission(deadline); }, 700);
  }

  function requestPermission() {
    var api = getNative();
    if (!api) return;
    var statusEl = $("ankiNativeStatus");
    try {
      api.requestPermission();
      setStatus(statusEl, tr("anki_native_permission", "AnkiDroid database permission is required."));
      pollPermission(Date.now() + 30000);
    } catch (e) {
      setStatus(statusEl, tr("anki_native_error", "Could not reach AnkiDroid."), "error");
    }
  }

  function sendCurrent() {
    if (busy) return Promise.resolve(false);
    var api = getNative();
    var statusEl = $("ankiNativeStatus");
    var btn = $("ankiSendCard");
    if (!supported() || !api) return Promise.resolve(false);
    var w = currentWord();
    if (!w) {
      setStatus(statusEl, tr("anki_native_error", "Could not send to AnkiDroid."), "error");
      return Promise.resolve(false);
    }
    if (typeof AnkiPackage === "undefined" || !AnkiPackage || typeof AnkiPackage.fieldsForWord !== "function") {
      setStatus(statusEl, tr("anki_native_error", "Could not send to AnkiDroid."), "error");
      return Promise.resolve(false);
    }
    var fields;
    try { fields = AnkiPackage.fieldsForWord(w, false); } catch (e) { fields = null; }
    if (!fields || !fields[0] || !fields[1]) {
      setStatus(statusEl, tr("anki_native_error", "Could not send to AnkiDroid."), "error");
      return Promise.resolve(false);
    }
    /* Native send is text-only: the .apkg path carries the verified media.
       AnkiDroid's duplicate key is field 0 (the German phrase). */
    fields[8] = "";
    var tags = ["Deutsch-Master", "Bildwortschatz", String(w.level || "A1")];
    if (w.kap) tags.push(String(w.kap));
    var payload = JSON.stringify({ deckName: deckName(), fields: fields, tags: tags });
    var oldText = btn ? btn.textContent : "";
    busy = true;
    if (btn) { btn.disabled = true; btn.textContent = tr("anki_native_sending", "Sending…"); }
    setStatus(statusEl, tr("anki_native_sending", "Sending…"));
    return Promise.resolve().then(function () {
      var res = parseResult(api.sendCard(payload));
      if (!res) throw new Error("bad native response");
      if (res.ok && res.duplicate) {
        setStatus(statusEl, tr("anki_native_duplicate", "This card already exists in AnkiDroid."), null);
        return false;
      }
      if (res.ok && res.confirmed === true && Number(res.noteId) > 0) {
        setStatus(statusEl, tr("anki_native_sent", "Card added and confirmed in AnkiDroid ✅"), "ok");
        return true;
      }
      if (res.error === "permission") {
        setStatus(statusEl, tr("anki_native_permission", "AnkiDroid database permission is required."), "error");
        refresh();
        return false;
      }
      setStatus(statusEl, tr("anki_native_error", "Could not send to AnkiDroid."), "error");
      return false;
    }).catch(function () {
      setStatus(statusEl, tr("anki_native_error", "Could not send to AnkiDroid."), "error");
      return false;
    }).then(function (ok) {
      busy = false;
      if (btn) { btn.disabled = false; btn.textContent = oldText || tr("anki_native_send", "Send current card"); }
      refreshDataOnly();
      return ok;
    });
  }

  /* ---------------- .apkg export / import (all platforms) ---------------- */
  function imageWords() {
    try {
      if (typeof flashImageBase === "function") return flashImageBase();
      if (typeof dmWords === "function") {
        return dmWords().filter(function (w) { return w && w.flashSource === "image"; });
      }
    } catch (e) {}
    return [];
  }
  function bytesToBase64(u8) {
    if (!u8 || !u8.length) return "";
    try {
      if (typeof Buffer !== "undefined") return Buffer.from(u8).toString("base64");
    } catch (e) {}
    var chunk = 0x8000, parts = [];
    for (var i = 0; i < u8.length; i += chunk) {
      parts.push(String.fromCharCode.apply(null, u8.subarray(i, i + chunk)));
    }
    return btoa(parts.join(""));
  }
  function exportDeck() {
    var statusEl = $("apkgStatus");
    var btn = $("apkgExportDeck");
    if (typeof AnkiPackage === "undefined" || !AnkiPackage || typeof AnkiPackage.build !== "function") {
      setStatus(statusEl, tr("apkg_export_error", "Could not build the .apkg package."), "error");
      return Promise.resolve(null);
    }
    var words = imageWords();
    var oldText = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = tr("apkg_exporting", "Building package…"); }
    setStatus(statusEl, tr("apkg_exporting", "Building package…"));
    return AnkiPackage.build({ words: words }).then(function (res) {
      if (!res || !res.bytes || !res.bytes.length) throw new Error("empty package");
      var api = getNative();
      if (supported() && api && typeof api.saveFile === "function") {
        var saved = null;
        try { saved = parseResult(api.saveFile(bytesToBase64(res.bytes), res.filename)); } catch (e) { saved = null; }
        if (saved && saved.ok) {
          setStatus(statusEl, tr("apkg_exported", "Exported {n} cards and {m} images ✅")
            .replace("{n}", String(res.notes)).replace("{m}", String(res.mediaCount)) + (saved.path ? " · " + saved.path : ""), "ok");
          return res;
        }
      }
      if (typeof AnkiPackage.saveBlob === "function") AnkiPackage.saveBlob(res.blob || new Blob([res.bytes], { type: "application/vnd.anki" }), res.filename);
      setStatus(statusEl, tr("apkg_exported", "Exported {n} cards and {m} images ✅")
        .replace("{n}", String(res.notes)).replace("{m}", String(res.mediaCount)), "ok");
      return res;
    }).catch(function () {
      setStatus(statusEl, tr("apkg_export_error", "Could not build the .apkg package."), "error");
      return null;
    }).then(function (res) {
      if (btn) { btn.disabled = false; btn.textContent = oldText || tr("apkg_export", "Export .apkg deck"); }
      return res;
    });
  }
  function importParsed(parsed) {
    if (typeof AnkiPackage === "undefined" || !AnkiPackage || typeof AnkiPackage.importWords !== "function") {
      return { added: [], skipped: 0, unsupported: true };
    }
    var all = [];
    try { if (typeof dmWords === "function") all = dmWords(); } catch (e) {}
    if (!all.length) {
      try { all = (typeof VOCAB !== "undefined" ? VOCAB : []).concat((typeof S !== "undefined" && S && S.customWords) || []); } catch (e) {}
    }
    return AnkiPackage.importWords(parsed, all, { skipBank: true });
  }
  function importFile(file) {
    var statusEl = $("apkgStatus");
    var btn = $("apkgImportBtn");
    if (!file) return Promise.resolve(null);
    if (typeof AnkiPackage === "undefined" || !AnkiPackage || typeof AnkiPackage.parse !== "function") {
      setStatus(statusEl, tr("apkg_import_error", "Invalid or unsupported .apkg file."), "error");
      return Promise.resolve(null);
    }
    var oldText = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = tr("apkg_importing", "Reading package…"); }
    setStatus(statusEl, tr("apkg_importing", "Reading package…"));
    return file.arrayBuffer().then(function (buf) {
      return AnkiPackage.parse(new Uint8Array(buf));
    }).then(function (parsed) {
      var result = importParsed(parsed);
      if (!result || result.unsupported) {
        setStatus(statusEl, tr("apkg_import_error", "Invalid or unsupported .apkg file."), "error");
        return null;
      }
      if (result.added && result.added.length) {
        try {
          if (typeof S === "undefined" || !S) throw new Error("no state");
          if (!Array.isArray(S.customWords)) S.customWords = [];
          result.added.forEach(function (w) {
            if (w && w.id && !S.customWords.some(function (x) { return x && x.id === w.id; })) S.customWords.push(w);
          });
          if (typeof save === "function") save();
          try { if (typeof renderAll === "function") renderAll(); } catch (e) {}
          try { if (typeof buildFlash === "function") buildFlash(); } catch (e) {}
        } catch (e) {
          setStatus(statusEl, tr("apkg_import_error", "Invalid or unsupported .apkg file."), "error");
          return null;
        }
        var msg = tr("apkg_imported", "Imported {n} words into My Words (bank untouched).").replace("{n}", String(result.added.length));
        if (result.skipped) msg += " · " + tr("apkg_import_skip", "Skipped {n} duplicate words.").replace("{n}", String(result.skipped));
        setStatus(statusEl, msg, "ok");
        return result;
      }
      if (result.skipped) {
        setStatus(statusEl, tr("apkg_import_skip", "Skipped {n} duplicate words.").replace("{n}", String(result.skipped)), null);
      } else {
        setStatus(statusEl, tr("apkg_import_error", "Invalid or unsupported .apkg file."), "error");
      }
      return result;
    }).catch(function () {
      setStatus(statusEl, tr("apkg_import_error", "Invalid or unsupported .apkg file."), "error");
      return null;
    }).then(function (res) {
      if (btn) { btn.disabled = false; btn.textContent = oldText || tr("apkg_import", "Import .apkg"); }
      return res;
    });
  }

  function wire() {
    if (wired) return;
    wired = true;
    var deck = $("ankiDeckName");
    if (deck) {
      try {
        if (typeof S !== "undefined" && S && S.settings && S.settings.ankiDeck) deck.value = String(S.settings.ankiDeck);
      } catch (e) {}
      deck.addEventListener("change", function () { rememberDeck(deckName()); });
    }
    var send = $("ankiSendCard");
    if (send) send.addEventListener("click", function () { sendCurrent(); });
    var grant = $("ankiGrant");
    if (grant) grant.addEventListener("click", requestPermission);
    var exp = $("apkgExportDeck");
    if (exp) exp.addEventListener("click", function () { exportDeck(); });
    var imp = $("apkgImportBtn");
    var file = $("apkgImportFile");
    if (imp && file) {
      imp.addEventListener("click", function () { try { file.value = ""; file.click(); } catch (e) {} });
      file.addEventListener("change", function () {
        var f = file.files && file.files[0];
        if (f) importFile(f);
      });
    }
  }

  function init() {
    if (typeof document === "undefined") return;
    wire();
    var row = $("ankiNativeRow");
    if (!supported()) {
      if (row) { row.hidden = true; row.setAttribute("hidden", ""); }
      return;
    }
    if (row) { row.hidden = false; row.removeAttribute("hidden"); }
    refresh();
  }

  if (typeof document !== "undefined") {
    try {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
      else init();
    } catch (e) {}
  }

  return {
    DEFAULT_DECK: DEFAULT_DECK,
    supported: supported,
    status: refresh,
    sendCurrentCard: sendCurrent,
    exportDeck: exportDeck,
    importFile: importFile,
    importParsed: importParsed,
    init: init,
    _parseResult: parseResult,
    _setNativeForTests: function (api) { nativeApi = api || null; },
    _resetForTests: function () {
      try { if (pollTimer) clearTimeout(pollTimer); } catch (e) {}
      pollTimer = null; nativeApi = null; lastStatus = null; busy = false;
      wired = false;
    }
  };
})();
try { if (typeof window !== "undefined") window.AnkiBridge = AnkiBridge; } catch (e) {}
try { if (typeof module !== "undefined" && module.exports) module.exports = AnkiBridge; } catch (e) {}
