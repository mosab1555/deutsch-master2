/* Deutsch Master - real Anki .apkg export/import (legacy schema v11).
 *
 * This module uses the vendored sql.js (SQLite compiled to WASM) and fflate
 * (ZIP) so the exported file is a genuine Anki package, not a renamed JSON
 * file. The package contains:
 *   collection.anki2  - SQLite database (schema version 11)
 *   media             - legacy JSON map "0" -> "dm-6.jpeg"
 *   0, 1, ...         - numeric media blobs
 *
 * Export scope is intentionally narrow: only rows from the active RAW_K1..RAW_K10
 * image deck (client/script.js VOCAB, flashSource === "image") that also match
 * the trusted RAW ID/chapter shape, plus media files that actually exist.
 * Import is additive only: it returns words for S.customWords ("My Words") and
 * never mutates the vocabulary bank.
 *
 * Deterministic fields:
 *   - GUID = "dm" + first 10 hex chars of SHA-1(deck + word id + fields)
 *   - note/card ids derive from opts.noteBase (fixed in tests)
 *   - field checksum = first 8 hex chars of SHA-1(field 0), as Anki does
 *
 * Browser globals: initSqlJs (vendor/sql-wasm.js), fflate (vendor/fflate.js).
 * Node tests may require both vendored files and this file.
 */
var AnkiPackage = (function () {
  "use strict";

  var DECK_NAME = "Deutsch Master::Bildwortschatz";
  var MODEL_NAME = "Deutsch Master Bildwortschatz";
  var TEMPLATE_NAME = "Bildwortschatz";
  var DECK_ID = 1700000001;
  var MODEL_ID = 1700000002;
  var SCHEMA_VERSION = 11;
  var FIELDS = [
    "German", "Arabic", "Article", "PartOfSpeech", "Plural",
    "ExampleDE", "ExampleAR", "Pronunciation", "Media", "Source"
  ];
  var CARD_CSS = [
    ".card{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:20px;text-align:center;color:#f3f7ff;background:#0a1330;padding:18px}",
    ".dm-word{font-size:32px;font-weight:800;line-height:1.35;direction:ltr}",
    ".dm-ar{font-size:28px;font-weight:700;color:#9fc4ff;margin-top:12px}",
    ".dm-meta{font-size:14px;color:#a8b9da;margin-top:10px;line-height:1.6}",
    ".dm-img{max-width:min(320px,90%);max-height:220px;border-radius:16px;margin-top:12px}",
    "hr#answer{border:0;border-top:1px solid rgba(126,163,255,.35);margin:16px 0}",
    "b{color:#fff}"
  ].join("\n");
  var QFMT = '<div class="dm-word">{{German}}</div>{{#Media}}<div>{{Media}}</div>{{/Media}}';
  var AFMT = '{{FrontSide}}<hr id="answer"><div class="dm-ar">{{Arabic}}</div><div class="dm-meta">{{Article}} {{PartOfSpeech}} {{#Plural}}· Plural: {{Plural}}{{/Plural}}{{#ExampleDE}}<br>{{ExampleDE}}{{/ExampleDE}}{{#ExampleAR}}<br>{{ExampleAR}}{{/ExampleAR}}{{#Pronunciation}}<br>🔊 {{Pronunciation}}{{/Pronunciation}}</div><div class="dm-meta">{{Source}}</div>';

  var SQL_SCHEMA = [
    "CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);",
    "CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);",
    "CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);",
    "CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null);",
    "CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);",
    "CREATE INDEX ix_notes_usn on notes (usn);",
    "CREATE INDEX ix_cards_usn on cards (usn);",
    "CREATE INDEX ix_revlog_usn on revlog (usn);",
    "CREATE INDEX ix_cards_nid on cards (nid);",
    "CREATE INDEX ix_cards_sched on cards (did, queue, due);",
    "CREATE INDEX ix_revlog_cid on revlog (cid);",
    "CREATE INDEX ix_notes_csum on notes (csum);"
  ].join("\n");

  var DCONF = {
    "1": {
      autoplay: true, id: 1,
      lapse: { delays: [10], leechAction: 0, leechFails: 8, minInt: 1, mult: 0 },
      maxTaken: 60, mod: 0, name: "Default",
      new: { bury: true, delays: [1, 10], initialFactor: 2500, ints: [1, 4, 7], order: 1, perDay: 20, separate: true },
      replayq: true,
      rev: { bury: true, ease4: 1.3, fuzz: 0.05, ivlFct: 1, maxIvl: 36500, minSpace: 1, perDay: 100 },
      timer: 0, usn: 0
    }
  };
  var LATEX_PRE = "\\documentclass[12pt]{article}\n\\special{papersize=3in,5in}\n\\usepackage[utf8]{inputenc}\n\\usepackage{amssymb,amsmath}\n\\pagestyle{empty}\n\\setlength{\\parindent}{0in}\n\\begin{document}\n";
  var LATEX_POST = "\\end{document}";

  /* ---------------- UTF-8 + SHA-1 (no async crypto dependency) ---------------- */
  function utf8Bytes(str) {
    str = String(str == null ? "" : str);
    if (typeof TextEncoder !== "undefined") {
      try { return new TextEncoder().encode(str); } catch (e) {}
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length) {
        var c2 = str.charCodeAt(i + 1);
        if (c2 >= 0xDC00 && c2 <= 0xDFFF) {
          c = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
          i++;
        }
      }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xC0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xF0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return new Uint8Array(out);
  }
  function rotl(n, s) { return ((n << s) | (n >>> (32 - s))) >>> 0; }
  function sha1Hex(str) {
    var bytes = utf8Bytes(str);
    var bitLen = bytes.length * 8;
    var withPad = new Uint8Array((((bytes.length + 9) + 63) >> 6) << 6);
    withPad.set(bytes);
    withPad[bytes.length] = 0x80;
    var dv = new DataView(withPad.buffer);
    dv.setUint32(withPad.length - 4, bitLen >>> 0, false);
    dv.setUint32(withPad.length - 8, Math.floor(bitLen / 0x100000000), false);
    var h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
    var w = new Uint32Array(80);
    for (var off = 0; off < withPad.length; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (i = 16; i < 80; i++) w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
      var a = h0, b = h1, c = h2, d = h3, e = h4;
      for (i = 0; i < 80; i++) {
        var f, k;
        if (i < 20) { f = (b & c) | ((~b) & d); k = 0x5A827999; }
        else if (i < 40) { f = b ^ c ^ d; k = 0x6ED9EBA1; }
        else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; }
        else { f = b ^ c ^ d; k = 0xCA62C1D6; }
        var t = (rotl(a, 5) + (f >>> 0) + e + k + w[i]) >>> 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = t;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
    }
    function hex(n) { return ("00000000" + n.toString(16)).slice(-8); }
    return hex(h0) + hex(h1) + hex(h2) + hex(h3) + hex(h4);
  }
  function fieldChecksum(text) { return parseInt(sha1Hex(text).slice(0, 8), 16) >>> 0; }

  /* ---------------- word -> Anki note fields (pure, testable) ---------------- */
  function clean(v) { return (v == null ? "" : String(v)).trim(); }
  function baseGerman(w) {
    var de = clean(w && w.de);
    if (!de) return "";
    if (w && w.type === "فعل") return de;
    return de.replace(/^(der|die|das)\s+/i, "");
  }
  function articleOf(w) {
    var art = clean(w && w.art).toLowerCase();
    if (art === "der" || art === "die" || art === "das") return art;
    var m = /^(der|die|das)\s+/i.exec(clean(w && w.de));
    return m ? m[1].toLowerCase() : "";
  }
  function mediaName(path) {
    var p = clean(path).split(/[\\/]/).pop() || "";
    if (!p) return "";
    if (p.indexOf("dm-") === 0) return p;
    return "dm-" + p.replace(/[^A-Za-z0-9._-]/g, "_");
  }
  function fieldsForWord(w, hasMedia) {
    var de = baseGerman(w);
    var art = articleOf(w);
    var german = art ? art + " " + de : de;
    var media = (w && w.img && hasMedia) ? '<img class="dm-img" src="' + mediaName(w.img) + '">' : "";
    var src = "Deutsch Master · Bildwortschatz · " + clean((w && w.level) || "A1");
    if (w && w.kap) src += " · " + clean(w.kap);
    if (w && w.flashSource === "image") src += " · image-verified";
    return [
      german,
      clean(w && (w.ar || w.en)),
      art,
      clean(w && w.type),
      clean(w && w.plural),
      clean(w && w.ex),
      clean(w && w.exAr),
      clean(w && w.pron),
      media,
      src
    ];
  }
  function guidForWord(w) {
    var f = fieldsForWord(w, true).join("\x1f");
    return "dm" + sha1Hex("Deutsch Master::Bildwortschatz\x1f" + clean(w && w.id) + "\x1f" + f).slice(0, 10);
  }
  function keyForWord(w) {
    var f = fieldsForWord(w, false);
    return (f[0] + "|" + f[1]).toLowerCase();
  }
  /* The active deck is built by client/script.js from RAW_K1..RAW_K10 and
     exposed as VOCAB (flashSource==="image"). Trust is defined by membership
     in that validated deck plus its RAW ID shape; the external generated
     candidate bank is deliberately not consulted. */
  var deckRef = null, deckById = null;
  function activeDeckIndex() {
    var bank = null;
    try {
      if (typeof VOCAB !== "undefined" && Array.isArray(VOCAB)) bank = VOCAB;
      else if (typeof window !== "undefined" && window && Array.isArray(window.VOCAB)) bank = window.VOCAB;
    } catch (e) {}
    if (!bank) return null;
    if (bank !== deckRef) {
      deckRef = bank;
      deckById = Object.create(null);
      bank.forEach(function (w) {
        if (w && w.id && w.flashSource === "image") deckById[String(w.id).toLowerCase()] = w;
      });
    }
    return deckById;
  }
  function isTrustedRow(w) {
    /* Only rows from the active RAW_K1..RAW_K10 image deck may be exported;
       rows must additionally carry flashSource="image", level A1, a valid
       article and match the deck's own chapter/German/article. Anything else
       (KX/custom, generated, library, K0 or spoofed "verified" objects) is
       rejected here, independent of caller flags. */
    if (!w || typeof w !== "object") return false;
    return trustedRowReason(w) === "";
  }
  function trustedRowReason(w) {
    if (!w || typeof w !== "object") return "not-an-object";
    if (w.flashSource !== "image") return "source-not-image";
    /* RAW K1..K10 shape first: a KX/custom/generated id must be reported as
       such even when a VOCAB bank is present, not hidden behind a generic
       membership failure. Legacy kk IDs are stable SRS keys and may have been
       reused in a later chapter, so only fresh kbk IDs encode the chapter. */
    var id = clean(w.id).toLowerCase();
    var legacy = /^kk\d+w\d+$/.exec(id);
    var fresh = /^kbk((?:[1-9]|10))-\d{3}$/.exec(id);
    if (!legacy && !fresh) return "id-not-raw-k1-k10";
    var kap = clean(w.kap).toUpperCase();
    if (!/^K(?:[1-9]|10)$/.test(kap)) return "chapter-not-k1-k10";
    if (fresh && "K" + fresh[1] !== kap) return "id-chapter-mismatch";
    if (clean(w.level).toUpperCase() !== "A1") return "level-not-a1";
    if (!clean(w.de) || !clean(w.ar)) return "missing-german-or-arabic";
    var art = clean(w.art).toLowerCase();
    if (art !== "der" && art !== "die" && art !== "das" && art !== "-") return "invalid-article";

    var byId = activeDeckIndex();
    if (byId) {
      var ref = byId[id];
      if (!ref) return "not-in-active-deck";
      if (clean(ref.kap).toUpperCase() !== kap) return "chapter-mismatch";
      if (clean(ref.de) !== clean(w.de) || clean(ref.art).toLowerCase() !== art) {
        return "row-differs-from-active-deck";
      }
    }
    return "";
  }
  function isVerified(w) { return isTrustedRow(w); }

  /* ---------------- SQLite + ZIP helpers ---------------- */
  var sqlPromise = null;
  function getSql(opts) {
    if (sqlPromise) return sqlPromise;
    if (typeof initSqlJs !== "function") {
      return Promise.reject(new Error("sql.js is not loaded"));
    }
    var cfg = {};
    var node = (typeof process !== "undefined" && process.versions && process.versions.node);
    if (!node) {
      var prefix = (opts && opts.vendorPath) || "vendor/";
      cfg.locateFile = function (f) { return prefix + f; };
    }
    sqlPromise = initSqlJs(cfg).catch(function (e) {
      sqlPromise = null;
      throw e;
    });
    return sqlPromise;
  }
  function asBytes(v) {
    if (!v) return null;
    if (v instanceof Uint8Array) return v;
    if (typeof ArrayBuffer !== "undefined" && v instanceof ArrayBuffer) return new Uint8Array(v);
    if (v.buffer && typeof ArrayBuffer !== "undefined" && v.buffer instanceof ArrayBuffer) return new Uint8Array(v.buffer, v.byteOffset || 0, v.byteLength || v.length);
    if (typeof v === "string") return utf8Bytes(v);
    return null;
  }
  function collectMedia(words, opts) {
    var wanted = [], seen = {};
    (words || []).forEach(function (w) {
      var path = clean(w && w.img);
      if (!path || seen[path]) return;
      seen[path] = 1;
      wanted.push(path);
    });
    wanted.sort();
    var map = {}, list = [], jobs = [];
    wanted.forEach(function (path, index) {
      var name = mediaName(path);
      if (!name) return;
      var supplied = opts && opts.media && (opts.media[path] || opts.media[name]);
      var bytes = asBytes(supplied);
      if (bytes) {
        map[String(index)] = name;
        list.push({ index: index, name: name, path: path, bytes: bytes });
        return;
      }
      var fetchMedia = opts && (opts.fetchMedia || (typeof fetch === "function" ? function (p) {
        return fetch(p, { cache: "force-cache" }).then(function (r) {
          if (!r || !r.ok) throw new Error("HTTP " + (r && r.status));
          return r.arrayBuffer();
        });
      } : null));
      if (!fetchMedia) return;
      jobs.push(Promise.resolve().then(function () { return fetchMedia(path); }).then(function (buf) {
        var b = asBytes(buf);
        if (!b || !b.length) return;
        map[String(index)] = name;
        list.push({ index: index, name: name, path: path, bytes: b });
      }).catch(function () { /* unavailable media is skipped, never faked */ }));
    });
    return Promise.all(jobs).then(function () {
      list.sort(function (a, b) { return a.index - b.index; });
      return { map: map, list: list };
    });
  }
  function notesForWords(words, media) {
    /* Dedupe by GUID only. The GUID hashes the deck + word id + fields, so it
       identifies one exported row exactly. A content-only key (German|Arabic)
       would collapse identical rows that legitimately occur in different
       chapters (e.g. "gehen" in K1 and K5): the deck contract keeps both, so
       only the same id+content may ever be treated as one note. */
    var out = [], seenGuid = {};
    (words || []).forEach(function (w) {
      if (!isVerified(w)) return;
      var fields = fieldsForWord(w, !!(media && media.map && w.img && media.map[Object.keys(media.map).find(function (k) {
        return media.map[k] === mediaName(w.img);
      })]));
      if (!fields[0] || !fields[1]) return;
      var guid = guidForWord(w);
      if (seenGuid[guid]) return;
      seenGuid[guid] = 1;
      out.push({ word: w, guid: guid, fields: fields, key: fields[0] });
    });
    return out;
  }
  function buildCollectionSql(SQL, notes, opts) {
    var now = (opts && opts.now) || Date.now();
    var nowSec = Math.floor(now / 1000);
    var noteBase = (opts && opts.noteBase) || now;
    var deck = {};
    deck["1"] = { collapsed: false, conf: 1, desc: "", dyn: 0, extendNew: 10, extendRev: 50, id: 1, lrnToday: [0, 0], mod: nowSec, name: "Default", newToday: [0, 0], revToday: [0, 0], timeToday: [0, 0], usn: 0 };
    deck[String(DECK_ID)] = { collapsed: false, conf: 1, desc: "", dyn: 0, extendNew: 0, extendRev: 50, id: DECK_ID, lrnToday: [0, 0], mod: nowSec, name: DECK_NAME, newToday: [0, 0], revToday: [0, 0], timeToday: [0, 0], usn: -1 };
    var conf = {
      activeDecks: [DECK_ID], addToCur: true, collapseTime: 1200, curDeck: DECK_ID,
      curModel: String(MODEL_ID), dueCounts: true, estTimes: true, newBury: true,
      newSpread: 0, nextPos: notes.length, sortBackwards: false, sortType: "noteFld", timeLim: 0
    };
    var flds = FIELDS.map(function (name, i) {
      return { name: name, ord: i, font: "Arial", media: [], rtl: name === "Arabic" || name === "ExampleAR", size: 20, sticky: false };
    });
    var models = {};
    models[String(MODEL_ID)] = {
      css: CARD_CSS, did: DECK_ID, flds: flds, id: String(MODEL_ID),
      latexPost: LATEX_POST, latexPre: LATEX_PRE, latexsvg: false, mod: nowSec,
      name: MODEL_NAME, req: [[0, "all", [0]]], sortf: 0, tags: [], type: 0, usn: -1,
      vers: [], tmpls: [{ name: TEMPLATE_NAME, qfmt: QFMT, afmt: AFMT, ord: 0, bafmt: "", bqfmt: "", bfont: "", bsize: 0, did: null }]
    };
    var db = new SQL.Database();
    db.run(SQL_SCHEMA);
    db.run("INSERT INTO col (id,crt,mod,scm,ver,dty,usn,ls,conf,models,decks,dconf,tags) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)", [
      1, nowSec, now, now, SCHEMA_VERSION, 0, 0, 0,
      JSON.stringify(conf), JSON.stringify(models), JSON.stringify(deck), JSON.stringify(DCONF), "{}"
    ]);
    var noteStmt = db.prepare("INSERT INTO notes (id,guid,mid,mod,usn,tags,flds,sfld,csum,flags,data) VALUES (?,?,?,?,?,?,?,?,?,?,?)");
    var cardStmt = db.prepare("INSERT INTO cards (id,nid,did,ord,mod,usn,type,queue,due,ivl,factor,reps,lapses,left,odue,odid,flags,data) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    notes.forEach(function (n, i) {
      var noteId = noteBase + i * 2;
      var cardId = noteId + 1;
      var tags = " Deutsch-Master Bildwortschatz " + clean((n.word && n.word.level) || "A1") + " ";
      noteStmt.run([noteId, n.guid, MODEL_ID, nowSec, -1, tags, n.fields.join("\x1f"), n.fields[0], fieldChecksum(n.fields[0]), 0, ""]);
      cardStmt.run([cardId, noteId, DECK_ID, 0, nowSec, -1, 0, 0, i, 0, 0, 0, 0, 0, 0, 0, 0, ""]);
    });
    noteStmt.free(); cardStmt.free();
    return db.export();
  }
  function zipFiles(collection, media, opts) {
    if (typeof fflate === "undefined" || !fflate || typeof fflate.zipSync !== "function") {
      throw new Error("fflate is not loaded");
    }
    var files = { "collection.anki2": collection, "media": utf8Bytes(JSON.stringify(media.map)) };
    (media.list || []).forEach(function (m) { files[String(m.index)] = m.bytes; });
    /* Fixed ZIP timestamps: fflate otherwise stamps entries with Date.now(),
       which makes identical exports differ across second boundaries. The
       caller's test clock (opts.now) keeps the whole package deterministic. */
    return fflate.zipSync(files, { level: 6, mtime: new Date((opts && opts.now) || Date.now()) });
  }

  /* ---------------- public build / parse / import ---------------- */
  function build(opts) {
    opts = opts || {};
    var words = (opts.words || []).slice();
    // Deduplicate before media collection so the media map stays small.
    var seen = {}, uniq = [], rejected = 0, duplicates = 0, rejectedByReason = {};
    words.forEach(function (w) {
      var reason = trustedRowReason(w);
      if (reason) {
        rejected++;
        rejectedByReason[reason] = (rejectedByReason[reason] || 0) + 1;
        return;
      }
      var key = clean(w && w.id) + "|" + keyForWord(w);
      if (seen[key]) { duplicates++; return; }
      seen[key] = 1; uniq.push(w);
    });
    if (!uniq.length) {
      return Promise.reject(new Error("No trusted active image vocabulary to export (" +
        rejected + " rejected, " + duplicates + " duplicate)"));
    }
    return collectMedia(uniq, opts).then(function (media) {
      var notes = notesForWords(uniq, media);
      if (!notes.length) throw new Error("No exportable vocabulary rows");
      return getSql(opts).then(function (SQL) {
        var collection = buildCollectionSql(SQL, notes, opts);
        var bytes = zipFiles(collection, media, opts);
        var filename = (opts.filename || "Deutsch-Master-Bildwortschatz.apkg");
        var result = {
          bytes: bytes, filename: filename, deckName: DECK_NAME,
          notes: notes.length, mediaCount: media.list.length,
          accepted: uniq.length, rejected: rejected, duplicates: duplicates,
          rejectedByReason: rejectedByReason,
          media: media.list.map(function (m) { return { name: m.name, path: m.path, size: m.bytes.length }; }),
          guids: notes.map(function (n) { return n.guid; })
        };
        try {
          if (typeof Blob !== "undefined") result.blob = new Blob([bytes], { type: "application/vnd.anki" });
        } catch (e) {}
        return result;
      });
    });
  }

  function parse(input) {
    var bytes = asBytes(input);
    if (!bytes) return Promise.reject(new Error("Empty package"));
    if (typeof fflate === "undefined" || !fflate || typeof fflate.unzipSync !== "function") {
      return Promise.reject(new Error("fflate is not loaded"));
    }
    var files;
    try { files = fflate.unzipSync(bytes); } catch (e) { return Promise.reject(new Error("Invalid ZIP package")); }
    var col = files["collection.anki2"];
    if (!col) return Promise.reject(new Error("collection.anki2 is missing"));
    return getSql({}).then(function (SQL) {
      var db = new SQL.Database(new Uint8Array(col));
      var out = { deckName: "", decks: {}, models: {}, notes: [], media: {}, schemaVersion: 0, supported: false };
      try {
        var meta = db.exec("SELECT ver, decks, models FROM col LIMIT 1");
        if (meta.length && meta[0].values.length) {
          var row = meta[0].values[0];
          out.schemaVersion = row[0];
          try { out.decks = JSON.parse(row[1] || "{}"); } catch (e) {}
          try { out.models = JSON.parse(row[2] || "{}"); } catch (e) {}
        }
        var ourDeck = null;
        Object.keys(out.decks || {}).forEach(function (k) {
          if (out.decks[k] && out.decks[k].name === DECK_NAME) ourDeck = out.decks[k];
        });
        out.deckName = ourDeck ? ourDeck.name : "";
        var ourModel = null;
        Object.keys(out.models || {}).forEach(function (k) {
          var m = out.models[k];
          if (m && Array.isArray(m.flds) && m.flds.some(function (f) { return f.name === "German"; }) && m.flds.some(function (f) { return f.name === "Arabic"; })) ourModel = m;
        });
        out.supported = !!ourModel;
        var names = ourModel ? ourModel.flds.map(function (f) { return f.name; }) : [];
        var noteRows = db.exec("SELECT guid, mid, tags, flds FROM notes ORDER BY id");
        if (noteRows.length) {
          noteRows[0].values.forEach(function (r) {
            var model = out.models[String(r[1])] || ourModel;
            var modelFields = model && Array.isArray(model.flds) ? model.flds.map(function (f) { return f.name; }) : names;
            var values = String(r[3] || "").split("\x1f");
            var fields = {};
            modelFields.forEach(function (n, i) { fields[n] = values[i] == null ? "" : values[i]; });
            if (!modelFields.length) {
              fields.German = values[0] || "";
              fields.Arabic = values[1] || "";
            }
            out.notes.push({ guid: r[0], mid: r[1], tags: String(r[2] || "").trim(), fields: fields, modelFields: modelFields });
          });
        }
        try {
          var mediaFile = files["media"];
          if (mediaFile) {
            var txt = "";
            for (var i = 0; i < mediaFile.length; i++) txt += String.fromCharCode(mediaFile[i]);
            out.media = JSON.parse(txt || "{}");
          }
        } catch (e) {}
      } finally {
        try { db.close(); } catch (e) {}
      }
      return out;
    });
  }

  function field(fields, name, fallbackIndex) {
    if (fields && fields[name] != null && fields[name] !== "") return clean(fields[name]);
    var keys = Object.keys(fields || {});
    if (fallbackIndex != null && keys[fallbackIndex] != null) return clean(fields[keys[fallbackIndex]]);
    return "";
  }
  function importWords(parsed, existingWords, opts) {
    opts = opts || {};
    if (!parsed || parsed.supported === false) {
      return { added: [], skipped: 0, unsupported: true };
    }
    var existing = {}, bank = {};
    (existingWords || []).forEach(function (w) {
      if (!w) return;
      var art = articleOf(w) || clean(w.art).toLowerCase();
      var de = baseGerman(w).toLowerCase();
      var ar = clean(w.ar || w.en).toLowerCase();
      existing[(art + "|" + de + "|" + ar)] = 1;
      bank[de] = 1;
    });
    var out = [], skipped = 0;
    (parsed.notes || []).forEach(function (n) {
      var f = n.fields || {};
      var german = field(f, "German", 0);
      var arabic = field(f, "Arabic", 1);
      if (!german || !arabic) { skipped++; return; }
      var art = field(f, "Article", -1).toLowerCase();
      if (!art) {
        var m = /^(der|die|das)\s+/i.exec(german);
        if (m) art = m[1].toLowerCase();
      }
      var de = german.replace(/^(der|die|das)\s+/i, "").trim();
      if (!de) { skipped++; return; }
      var key = art + "|" + de.toLowerCase() + "|" + arabic.toLowerCase();
      if (existing[key] || bank[de.toLowerCase()] && opts.skipBank) { skipped++; return; }
      if (existing[key]) { skipped++; return; }
      existing[key] = 1;
      out.push({
        id: "apkg-" + String(n.guid || sha1Hex(de + arabic).slice(0, 12)),
        de: de,
        art: art || "-",
        ar: arabic,
        pron: field(f, "Pronunciation", -1) || de,
        ex: field(f, "ExampleDE", -1) || de + ".",
        exAr: field(f, "ExampleAR", -1) || arabic,
        cat: "General",
        type: field(f, "PartOfSpeech", -1) || "اسم",
        level: "A1",
        plural: field(f, "Plural", -1),
        kap: "KX",
        flashSource: "custom"
      });
    });
    return { added: out, skipped: skipped, unsupported: false };
  }

  function saveBlob(blob, filename) {
    if (typeof document === "undefined") return false;
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 30000);
      return true;
    } catch (e) { return false; }
  }
  function exportDeck(opts) {
    opts = opts || {};
    var words = opts.words;
    if (!words || !words.length) {
      try {
        if (typeof flashImageBase === "function") words = flashImageBase();
        else if (typeof dmWords === "function") words = dmWords().filter(function (w) { return w && w.flashSource === "image"; });
      } catch (e) { words = []; }
    }
    var fetchMedia = opts.fetchMedia || (typeof fetch === "function" ? function (p) {
      return fetch(p, { cache: "force-cache" }).then(function (r) {
        if (!r || !r.ok) throw new Error("HTTP " + (r && r.status));
        return r.arrayBuffer();
      });
    } : null);
    return build({ words: words || [], fetchMedia: fetchMedia, now: opts.now, noteBase: opts.noteBase })
      .then(function (res) {
        if (opts.download !== false && res.blob) {
          try {
            if (navigator.canShare && typeof File !== "undefined") {
              var file = new File([res.blob], res.filename, { type: "application/vnd.anki" });
              if (navigator.canShare({ files: [file] })) {
                return navigator.share({ files: [file], title: res.deckName }).then(function () { return res; }).catch(function () {
                  saveBlob(res.blob, res.filename); return res;
                });
              }
            }
          } catch (e) {}
          saveBlob(res.blob, res.filename);
        }
        return res;
      });
  }

  return {
    DECK_NAME: DECK_NAME, MODEL_NAME: MODEL_NAME, DECK_ID: DECK_ID,
    MODEL_ID: MODEL_ID, FIELDS: FIELDS, SCHEMA_VERSION: SCHEMA_VERSION,
    build: build, parse: parse, importWords: importWords, exportDeck: exportDeck,
    fieldsForWord: fieldsForWord, guidForWord: guidForWord, keyForWord: keyForWord,
    fieldChecksum: fieldChecksum, sha1Hex: sha1Hex, mediaName: mediaName,
    isVerified: isVerified, isTrustedRow: isTrustedRow, trustedRowReason: trustedRowReason,
    saveBlob: saveBlob
  };
})();
try { if (typeof window !== "undefined") window.AnkiPackage = AnkiPackage; } catch (e) {}
try { if (typeof module !== "undefined" && module.exports) module.exports = AnkiPackage; } catch (e) {}
