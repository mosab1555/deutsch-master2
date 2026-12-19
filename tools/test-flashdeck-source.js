/* Flashcard deck source restriction regression test.
 *
 * Contract: the default flashcard deck is ONLY the explicitly image-sourced
 * RAW_K1..RAW_K10 bank in client/script.js: exactly 1,589 unique rows taken
 * from the 21 mapped doutsch scans. Generated, curriculum, library, imported
 * and user-added rows must never enter All, article, verb or Mixed decks.
 * The user's own words stay safe in the separate KX deck.
 *
 * Exact duplicates are chapter-scoped, so a word printed in two chapters is
 * kept twice and the two "die Bank" meanings stay distinct.
 *
 * The generated K1..K10 candidate (client/flash-book-vocab.js) is preserved on
 * disk for audit, but it is NOT loaded by any page, NOT precached by the
 * service worker, and NOT part of the active deck.
 *
 * Run: node tools/test-flashdeck-source.js (from project root)
 */
"use strict";
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const RD = p => fs.readFileSync(path.join(ROOT, p), "utf8");

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (extra !== undefined ? "  [" + extra + "]" : "")); }
}
function eq(name, actual, expected) {
  check(name, JSON.stringify(actual) === JSON.stringify(expected),
    "actual=" + JSON.stringify(actual) + " expected=" + JSON.stringify(expected));
}

const EXPECTED_TOTAL = 1589;
const EXPECTED_CHAPTERS = ["K1", "K2", "K3", "K4", "K5", "K6", "K7", "K8", "K9", "K10"];
const EXPECTED_CHAPTER_COUNTS = { K1: 143, K2: 197, K3: 143, K4: 182, K5: 152, K6: 138, K7: 134, K8: 261, K9: 136, K10: 103 };
const EXPECTED_COUNTS = { "": 1589, der: 329, die: 386, das: 217, verbs: 257, mixed: 1589 };
const EXPECTED_ARTICLES = { der: 329, die: 386, das: 217 };
const EXPECTED_K6_COUNTS = { total: 138, der: 22, die: 34, das: 20, verbs: 34 };
const EXPECTED_K7_COUNTS = { total: 134, der: 28, die: 29, das: 15, verbs: 27 };
const EXPECTED_K8_COUNTS = { total: 261, der: 56, die: 96, das: 32, verbs: 44 };
const EXPECTED_K9_COUNTS = { total: 136, der: 27, die: 33, das: 20, verbs: 13 };
const EXPECTED_K10_COUNTS = { total: 103, der: 23, die: 23, das: 17, verbs: 19 };
const CANDIDATE_TOTAL = 1589;
const CANDIDATE_BYTES = 1117548;
const CANDIDATE_SHA256 = "86751858FA72F142D8E6D8FE012E97E2B53F467B0D76A5AD6420CA8F2FD0974F";

/* ---------- A. Static wiring: active bank only, candidate inactive ---------- */
const SRC = RD("client/script.js");
const INDEX = RD("client/index.html");
const ACADEMY = RD("client/academy.html");
const SW = RD("client/sw.js");

check("A1 script.js builds from RAW_K1..RAW_K10",
  /const blocks=\[\["K1",RAW_K1\],\["K2",RAW_K2\],\["K3",RAW_K3\],\["K4",RAW_K4\],\["K5",RAW_K5\],\["K6",RAW_K6\],\["K7",RAW_K7\],\["K8",RAW_K8\],\["K9",RAW_K9\],\["K10",RAW_K10\]\]/.test(SRC));
check("A2 script.js never reads DM_BOOK_VOCAB", !/DM_BOOK_VOCAB/.test(SRC));
check("A3 FLASH_CHAPTERS is exactly K1..K10",
  /const FLASH_CHAPTERS=\["K1","K2","K3","K4","K5","K6","K7","K8","K9","K10"\];/.test(SRC));
check("A4 KAPITEL has K9 and K10 chapter rows",
  /\{id:"K9"/.test(SRC) && /\{id:"K10"/.test(SRC));
check("A5 non-noun article guard restored",
  /if\(!isNounType\(type\)\)art="-";/.test(SRC));
check("A6 index.html does not load the candidate bank",
  !/<script[^>]*src=["'][^"']*flash-book-vocab\.js/i.test(INDEX));
check("A7 academy.html does not load the candidate bank",
  !/<script[^>]*src=["'][^"']*flash-book-vocab\.js/i.test(ACADEMY));

const swListMatch = /var DM_FILES = \[([\s\S]*?)\];/.exec(SW);
const swFiles = swListMatch ? eval("[" + swListMatch[1] + "]") : [];
check("A8 sw.js uses the post-replacement cache version",
  /var DM_CACHE = "german-academy-v76";/.test(SW));
check("A9 sw.js precaches the active script", swFiles.indexOf("./script.js") >= 0);
check("A10 sw.js never precaches the candidate bank",
  swFiles.indexOf("./flash-book-vocab.js") < 0);
check("A11 sw.js never precaches removed bulk vocabulary",
  swFiles.every(p => !/dm-vocab-\d\d\.js/.test(p)));
const swMissing = swFiles.filter(p => p !== "./" &&
  !fs.existsSync(path.join(ROOT, "client", p.replace(/^\.\//, ""))));
eq("A12 every sw.js precache asset exists", swMissing, []);
check("A13 index.html boot list has no bulk vocabulary",
  !/dm-vocab-\d\d\.js/.test(INDEX));
check("A14 academy.html has no bulk vocabulary script",
  !/dm-vocab-\d\d\.js/.test(ACADEMY));
check("A15 the 22 bulk runtime/source files are gone",
  fs.readdirSync(path.join(ROOT, "client", "content")).every(n => !/^dm-vocab-\d\d\.js$/.test(n)) &&
  fs.readdirSync(path.join(ROOT, "client", "content", "src")).every(n => !/^vocab-\d\d\.json$/.test(n)));

/* ---------- B. RAW_K1..K10 proof ---------- */
const raw = {};
for (const kap of EXPECTED_CHAPTERS) {
  const m = new RegExp("const RAW_" + kap + " = \\[([\\s\\S]*?)\\n\\];").exec(SRC);
  raw[kap] = m ? eval("[" + m[1] + "]") : [];
}
check("B1 every RAW_K1..K10 block is present", EXPECTED_CHAPTERS.every(k => Array.isArray(raw[k]) && raw[k].length));
const rawRows = EXPECTED_CHAPTERS.reduce((a, k) => a.concat(raw[k]), []);
eq("B2 RAW rows total 1,589", rawRows.length, EXPECTED_TOTAL);
eq("B3 RAW ids are unique", new Set(rawRows.map(r => r[9])).size, EXPECTED_TOTAL);
const chapterKeys = rawRows.map(r => r[9].slice(0, 3));
check("B4 every RAW id is chapter-shaped", rawRows.every(r => /^(kk\d+w\d+|kbk\d+-\d{3})$/.test(r[9])));
const dupKeys = rawRows.map(r => r[9] + "|" + r[0] + "|" + r[1] + "|" + r[2]);
eq("B5 no exact duplicate inside a chapter", dupKeys.length - new Set(dupKeys).size, 0);
check("B6 every RAW row has German + Arabic + type + id",
  rawRows.every(r => r[0] && r[2] && r[4] && r[9]));
eq("B7 RAW rows per chapter",
  EXPECTED_CHAPTERS.reduce((o, k) => { o[k] = raw[k].length; return o; }, {}),
  EXPECTED_CHAPTER_COUNTS);
const knownTypes = ["اسم", "فعل", "صفة", "ضمير", "أداة", "مفردات"];
check("B8 every RAW row has a known type", rawRows.every(r => knownTypes.indexOf(r[4]) >= 0));
check("B9 non-nouns never carry der/die/das",
  rawRows.every(r => r[4] === "اسم" || r[1] === "-"));
const k7Banks = raw.K7.filter(r => r[0] === "Bank" && r[1] === "die");
eq("B10 K7 keeps both die Bank meanings with distinct plurals",
  k7Banks.map(r => [r[2], r[8]]),
  [["بنك", "Banken"], ["مقعد - دكة", "Bänke"]]);
eq("B11 source articles for Asthma/Diabetes/Krebs are preserved",
  ["Asthma", "Diabetes", "Krebs"].map(de => raw.K8.filter(r => r[0] === de).map(r => r[1])),
  [["die"], ["die"], ["die"]]);
eq("B12 Virus keeps both printed articles",
  raw.K8.filter(r => r[0] === "Virus").map(r => r[1]), ["das", "der"]);
check("B13 Ratebild uses the printed spelling",
  raw.K6.some(r => r[0] === "Ratebild") && !raw.K6.some(r => r[0] === "Rätselbild"));
eq("B14 visible plurals are present",
  ["Euro", "Double Feature", "Ratebild", "Verwandte"].map(de => {
    const r = rawRows.find(x => x[0] === de);
    return r ? r[8] : "";
  }), ["Euros", "Double Features", "Ratebilder", "Verwandten"]);
check("B15 every entry records a source image in the manifest",
  (function () {
    const m = JSON.parse(RD("audit/flash-book-manifest.json"));
    return m.entries.length === EXPECTED_TOTAL &&
      m.entries.every(e => e.source && /\.(jpe?g|peg|png)$/i.test(e.source.file));
  })());

/* ---------- C. Candidate preserved, but inactive ---------- */
const CAND = RD("client/flash-book-vocab.js");
const candCtx = { window: {} };
vm.createContext(candCtx);
vm.runInContext(CAND, candCtx, { filename: "flash-book-vocab.js" });
const book = candCtx.window.DM_BOOK_VOCAB;
check("C1 candidate bank still exists", !!book && Array.isArray(book.entries));
eq("C2 candidate has 1,589 entries",
  [book.entries.length, new Set(book.entries.map(e => e.id)).size], [CANDIDATE_TOTAL, CANDIDATE_TOTAL]);
eq("C3 candidate is K1..K10", book.chapters, EXPECTED_CHAPTERS);
const manifest = JSON.parse(RD("audit/flash-book-manifest.json"));
eq("C4 candidate manifest totals still match",
  [manifest.totals.entries, manifest.totals.chapters.K10], [CANDIDATE_TOTAL, 103]);
/* Git stores LF; a Windows checkout may be CRLF, so hash the LF canonical form. */
const canonical = CAND.replace(/\r\n/g, "\n");
const candHash = crypto.createHash("sha256").update(canonical, "utf8").digest("hex").toUpperCase();
eq("C5 candidate bytes unchanged", [Buffer.byteLength(canonical, "utf8"), candHash], [CANDIDATE_BYTES, CANDIDATE_SHA256]);
const crlfCanonicalHash = crypto.createHash("sha256")
  .update(canonical.replace(/\n/g, "\r\n").replace(/\r\n/g, "\n"), "utf8")
  .digest("hex").toUpperCase();
eq("C5b LF and CRLF representations produce the same canonical digest", crlfCanonicalHash, candHash);
check("C6 candidate entries are K1..K10 only",
  book.entries.every(e => EXPECTED_CHAPTERS.indexOf(e.kap) >= 0));

/* ---------- D. Stubbed-DOM VM: load the REAL active source ---------- */
function mkNode(tag, attrs) {
  const n = {
    tag, attrs: attrs || {}, children: [], _listeners: {},
    textContent: "", _html: "", value: "", className: "",
    options: [], selectedIndex: 0,
    style: {}, dataset: {}, hidden: false, disabled: false,
    classList: {
      add(c) { this._s = this._s || {}; this._s[c] = 1; },
      remove(c) { if (this._s) delete this._s[c]; },
      toggle(c, force) {
        this._s = this._s || {};
        if (force !== undefined) { if (force) this._s[c] = 1; else delete this._s[c]; return !!force; }
        if (this._s[c]) delete this._s[c]; else this._s[c] = 1;
        return !!this._s[c];
      },
      contains(c) { return !!(this._s && this._s[c]); }
    },
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k] !== undefined ? this.attrs[k] : null; },
    removeAttribute(k) { delete this.attrs[k]; },
    addEventListener(t, f) { (this._listeners[t] = this._listeners[t] || []).push(f); },
    appendChild(c) { this.children.push(c); return c; },
    querySelector() { return mkNode("div", {}); },
    querySelectorAll() { return []; },
    closest() { return null; },
    remove() {}, click() {}, focus() {},
    contains() { return false; }
  };
  Object.defineProperty(n, "innerHTML", {
    get() { return this._html; },
    set(v) { this._html = String(v); this.textContent = String(v).replace(/<[^>]*>/g, ""); }
  });
  return n;
}
const ids = {};
function $(id) { if (!ids[id]) ids[id] = mkNode("div", { id }); return ids[id]; }
const MODES = ["", "der", "die", "das", "verbs", "mixed"];
const chips = {};
MODES.forEach(m => { const n = mkNode("button", { "data-flash-mode": m }); n.closest = () => n; chips[m] = n; });
const countEls = {};
MODES.forEach(m => { countEls[m] = mkNode("b", { "data-flash-count": m }); });
const store = {};
const timers = [];
const docListeners = {};
const sb = {
  console,
  setTimeout: (f) => { timers.push(f); return timers.length; },
  clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {},
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  },
  navigator: {}, location: {},
  document: {
    readyState: "loading",
    getElementById: (id) => $(id),
    querySelector: (s) => (s === "#page-flashcards .flash-controls" ? $("__flashControls") : mkNode("div", {})),
    querySelectorAll: (s) => {
      if (s === "[data-flash-count]") return Object.keys(countEls).map(k => countEls[k]);
      if (s === "[data-flash-mode]") return Object.keys(chips).map(k => chips[k]);
      return [];
    },
    createElement: (t) => mkNode(t, {}),
    addEventListener: (t, f) => { (docListeners[t] = docListeners[t] || []).push(f); },
    documentElement: mkNode("html", {}),
    body: mkNode("body", {}),
    title: ""
  }
};
sb.window = sb; sb.globalThis = sb;
const ctx = vm.createContext(sb);
function flush() { let n = 0; while (timers.length && n++ < 50) timers.shift()(); timers.length = 0; }
function act(code) { timers.length = 0; const r = vm.runInContext(code, ctx); flush(); return r; }
const js = (expr) => vm.runInContext(expr, ctx);
const json = (expr) => JSON.parse(vm.runInContext("JSON.stringify(" + expr + ")", ctx));

try {
  vm.runInContext(SRC, ctx, { filename: "script.js" });
  check("D1 real client/script.js loads under stubs", true);
  act('globalThis.t=function(k){return k;};' +
      'globalThis.wordMeaning=function(w){return (w&&(w.ar||w.en))||"";};' +
      'globalThis.wordExMeaning=function(w){return (w&&(w.exAr||w.exEn))||"";};');
} catch (e) {
  check("D1 real client/script.js loads under stubs", false, e.message);
}

/* ---------- E. Active bank and deck counts ---------- */
const vocab = json("VOCAB");
const vocabIds = vocab.map(w => w.id);
eq("E1 active VOCAB has 1,589 rows", vocab.length, EXPECTED_TOTAL);
eq("E2 active VOCAB ids are unique", new Set(vocabIds).size, EXPECTED_TOTAL);
check("E3 active ids use the stable RAW shape",
  vocabIds.every(id => /^(kk\d+w\d+|kbk\d+-\d{3})$/.test(id)));
check("E4 every active row is image-sourced", vocab.every(w => w.flashSource === "image"));
check("E5 every active row has German + Arabic + type",
  vocab.every(w => w.de && w.ar && w.type));
check("E6 every active row is in an active chapter",
  vocab.every(w => EXPECTED_CHAPTERS.indexOf(w.kap) >= 0));
eq("E7 active chapter counts",
  EXPECTED_CHAPTERS.reduce((o, k) => { o[k] = vocab.filter(w => w.kap === k).length; return o; }, {}),
  EXPECTED_CHAPTER_COUNTS);
eq("E8 active article/verb/mixed counts", json("flashCounts(VOCAB)"), EXPECTED_COUNTS);
eq("E9 der/die/das each match their own deck",
  ["der", "die", "das"].reduce((o, a) => { o[a] = vocab.filter(w => js("flashArticle")(w) === a).length; return o; }, {}),
  EXPECTED_ARTICLES);
eq("E10 flashImageBase is exactly the 1,589 VOCAB rows", json("flashImageBase().map(w=>w.id)"), vocabIds);
eq("E11 flashChapterCounts matches every chapter", json("flashChapterCounts()"),
  Object.assign({}, EXPECTED_CHAPTER_COUNTS, { KX: 0 }));
const split = (kap) => json(`(function(){
  var rows=VOCAB.filter(function(w){return w.kap==="${kap}";});
  return {total:rows.length,der:rows.filter(function(w){return flashArticle(w)==="der";}).length,
    die:rows.filter(function(w){return flashArticle(w)==="die";}).length,
    das:rows.filter(function(w){return flashArticle(w)==="das";}).length,
    verbs:rows.filter(function(w){return isFlashVerb(w);}).length};
})()`);
eq("E12 K6 article/verb split", split("K6"), EXPECTED_K6_COUNTS);
eq("E13 K7 article/verb split", split("K7"), EXPECTED_K7_COUNTS);
eq("E14 K8 article/verb split", split("K8"), EXPECTED_K8_COUNTS);
eq("E15 K9 article/verb split", split("K9"), EXPECTED_K9_COUNTS);
eq("E16 K10 article/verb split", split("K10"), EXPECTED_K10_COUNTS);
const activePlural = (de, art, ar) => {
  const w = vocab.find(x => x.de === de && x.art === art && (ar === undefined || x.ar === ar));
  return w ? w.plural : undefined;
};
eq("E17 both die Bank rows keep their own plural",
  [activePlural("Bank", "die", "بنك"), activePlural("Bank", "die", "مقعد - دكة")],
  ["Banken", "Bänke"]);
eq("E18 visible source plurals survive",
  [activePlural("Euro", "der"), activePlural("Double Feature", "das"),
   activePlural("Ratebild", "das"), activePlural("Verwandte", "die")],
  ["Euros", "Double Features", "Ratebilder", "Verwandten"]);
eq("E19 corrected health articles survive",
  ["Asthma", "Diabetes", "Krebs"].map(de => {
    const w = vocab.find(x => x.de === de && x.kap === "K8");
    return w ? w.art : "";
  }), ["die", "die", "die"]);

/* ---------- F. Build the real decks through buildFlash() ---------- */
act('setFlashMode(""); $("flashCategory").value=""; $("flashLevel").value="";' +
    '$("flashKapitel").value=""; buildFlash();');
eq("F1 default All deck has exactly 1,589 words", json("flashList.length"), EXPECTED_TOTAL);
eq("F2 default All deck keeps VOCAB order", json("flashList.map(w=>w.id)"), vocabIds);
eq("F3 deck total UI shows 1,589", js('$("flashDeckTotal").textContent'), "1589");
eq("F4 counter shows 1 / 1,589", js('$("flashCounter").textContent'), "1 / 1589");
act("flashMove(1);");
eq("F4b next updates counter to 2 / 1589 (deck preview)", js('$("flashCounter").textContent'), "2 / 1589");
eq("F4c counter mode is deck while browsing", js('$("flashCounter").getAttribute("data-flash-counter-mode")'), "deck");
act("flashMove(1);");
eq("F4d next again -> 3 / 1589", js('$("flashCounter").textContent'), "3 / 1589");
act("flashMove(-1); flashMove(-1);");
eq("F4e prev twice returns to focused due card 1 / 1589", js('$("flashCounter").textContent'), "1 / 1589");
eq("F4f counter mode back to due at queue head", js('$("flashCounter").getAttribute("data-flash-counter-mode")'), "due");

for (const mode of ["der", "die", "das", "verbs"]) {
  act('setFlashMode("' + mode + '"); buildFlash();');
  const list = json("flashList.map(w=>({id:w.id,a:flashArticle(w),v:isFlashVerb(w),t:w.type}))");
  eq("F5 " + mode + " deck count", list.length, EXPECTED_COUNTS[mode]);
  if (mode === "verbs") check("F6 verbs deck is all verbs", list.every(w => w.v), "non-verb");
  else check("F6 " + mode + " deck is all " + mode, list.every(w => w.a === mode), "wrong article");
}

act('setFlashMode("mixed"); buildFlash();');
eq("F7 Mixed deck has exactly 1,589 words", json("flashList.length"), EXPECTED_TOTAL);
eq("F8 Mixed deck is a permutation of All", json("flashList.map(w=>w.id).slice().sort()"), vocabIds.slice().sort());

for (const kap of EXPECTED_CHAPTERS) {
  act('setFlashMode(""); $("flashKapitel").value="' + kap + '"; buildFlash();');
  const list = json("flashList.map(w=>({id:w.id,k:w.kap}))");
  eq("F9 " + kap + " chapter deck count", list.length, EXPECTED_CHAPTER_COUNTS[kap]);
  check("F10 " + kap + " deck only contains " + kap, list.every(w => w.k === kap), "wrong chapter");
}
act('$("flashKapitel").value=""; setFlashMode(""); buildFlash();');

/* Chapter select is generated from the same active pool. */
act('$("flashKapitel").value=""; fillFlashKapitels();');
const kapHtml = js('$("flashKapitel").innerHTML');
check("F11 chapter select offers K1..K10", EXPECTED_CHAPTERS.every(k => kapHtml.indexOf('value="' + k + '"') >= 0));
check("F12 chapter select does not offer retired K0", kapHtml.indexOf('value="K0"') < 0);
check("F13 K6 option count is 138", /value="K6"[^>]*>[^<]*\(138\)/.test(kapHtml));
check("F14 chapter select hides KX while My Words is empty", kapHtml.indexOf('value="KX"') < 0);
check("F15 K9/K10 are valid chapter filters",
  json("flashChapterValid('K9')") === true && json("flashChapterValid('K10')") === true);
eq("F16 KAPITEL ids are K0..K10 plus KX", json("KAPITEL.map(x=>x.id)"),
  ["K0"].concat(EXPECTED_CHAPTERS).concat(["KX"]));

/* ---------- G. KX isolation: user words never leak into the image deck ---------- */
const custom = [
  { id: "c1", de: "Garten", art: "der", ar: "الحديقة", type: "اسم", kap: "KX", level: "A1", cat: "Home" },
  { id: "c2", de: "schnell", art: "der", ar: "سريع", type: "صفة", kap: "KX", level: "A1", cat: "Adjectives" },
  { id: "c3", de: "laufen", art: "die", ar: "يجري", type: "فعل", kap: "KX", level: "A1", cat: "Common Verbs" }
];
act("S.customWords=" + JSON.stringify(custom) + ";");
eq("G1 allWords includes the 3 user rows", json("allWords().length"), EXPECTED_TOTAL + 3);
eq("G2 flashImageBase stays at 1,589", json("flashImageBase().length"), EXPECTED_TOTAL);
act('$("flashKapitel").value=""; setFlashMode(""); fillFlashKapitels(); buildFlash();');
eq("G3 All deck still has 1,589 (no user leak)", json("flashList.length"), EXPECTED_TOTAL);
check("G4 All deck contains no user word",
  json("flashList.map(w=>w.id)").every(id => ["c1", "c2", "c3"].indexOf(id) < 0));
eq("G5 article/verb counts unchanged by user words", json("flashCounts()"), EXPECTED_COUNTS);
for (const mode of ["der", "die", "das", "verbs"]) {
  act('$("flashKapitel").value=""; setFlashMode("' + mode + '"); buildFlash();');
  check("G6 " + mode + " deck still excludes user words",
    json("flashList.length") === EXPECTED_COUNTS[mode] &&
    json("flashList.map(w=>w.id)").every(id => ["c1", "c2", "c3"].indexOf(id) < 0));
}
act('$("flashKapitel").value=""; setFlashMode(""); fillFlashKapitels();');
const kxHtml = js('$("flashKapitel").innerHTML');
check("G7 KX option appears only when My Words has rows", kxHtml.indexOf('value="KX"') >= 0);
check("G8 KX option count is 3", /value="KX"[^>]*>[^<]*\(3\)/.test(kxHtml));
act('$("flashKapitel").value="KX"; buildFlash();');
eq("G9 KX deck contains exactly the 3 user rows", json("flashList.map(w=>w.id).sort()"), ["c1", "c2", "c3"]);
act('setFlashMode("der"); buildFlash();');
eq("G10 KX + der keeps only the noun", json("flashList.map(w=>w.id)"), ["c1"]);
act('setFlashMode("verbs"); buildFlash();');
eq("G11 KX + verbs keeps only the verb", json("flashList.map(w=>w.id)"), ["c3"]);
act('setFlashMode("die"); buildFlash();');
eq("G12 KX + die skips the verb even though it stored art=die", json("flashList.length"), 0);

/* ---------- H. Non-noun article guard (selector + read path) ---------- */
const nonNounChecks = json(`(function(){
  var out={};
  out.adjective=flashArticle({de:"schnell",art:"der",type:"صفة"});
  out.pronoun=flashArticle({de:"ich",art:"die",type:"ضمير"});
  out.verb=flashArticle({de:"laufen",art:"das",type:"فعل"});
  out.particle=flashArticle({de:"ab",art:"der",type:"أداة"});
  out.bareNoun=flashArticle({de:"Haus",art:"-",type:"اسم"});
  out.noun=flashArticle({de:"Haus",art:"das",type:"noun"});
  out.germanAdj=flashGerman({de:"schnell",art:"der",type:"صفة"});
  out.derMatchAdj=flashModeMatch({de:"schnell",art:"der",type:"صفة"},"der");
  return out;
})()`);
eq("H1 adjective never gains an article", nonNounChecks.adjective, "");
eq("H2 pronoun never gains an article", nonNounChecks.pronoun, "");
eq("H3 verb never gains an article", nonNounChecks.verb, "");
eq("H4 particle never gains an article", nonNounChecks.particle, "");
eq("H5 bare noun is not guessed", nonNounChecks.bareNoun, "");
eq("H6 explicit noun article is kept (Arabic type)", nonNounChecks.noun, "das");
eq("H7 adjective German text has no injected article", nonNounChecks.germanAdj, "schnell");
check("H8 adjective cannot match the der deck", nonNounChecks.derMatchAdj === false);
check("H9 isNounType accepts both source spellings",
  json("isNounType('اسم')") === true && json("isNounType('noun')") === true);

/* Legacy "-" is the retired no-article filter and must normalize to All. */
act('$("flashKapitel").value=""; $("flashType").value="-"; buildFlash();');
eq("H10 legacy '-' filter normalizes to All", json("flashList.length"), EXPECTED_TOTAL);
eq("H11 legacy '-' field is rewritten to ''", js('$("flashType").value'), "");

act("S.customWords=[];");
act('$("flashKapitel").value=""; setFlashMode(""); fillFlashKapitels(); buildFlash();');
eq("G13 removing user rows restores the 1,589-only deck", json("flashList.length"), EXPECTED_TOTAL);
check("G14 KX option disappears again", js('$("flashKapitel").innerHTML').indexOf('value="KX"') < 0);

/* ---------- I. Candidate/active separation ---------- */
const activeIds = new Set(vocabIds);
const candIds = new Set(book.entries.map(e => e.id));
const overlap = [...activeIds].filter(id => candIds.has(id));
check("I1 candidate reuses active SRS ids, so it must stay inactive",
  overlap.length > 0, "overlap=" + overlap.length);
check("I2 candidate is not present in the loaded page scope",
  js("typeof DM_BOOK_VOCAB") === "undefined" && js("typeof window.DM_BOOK_VOCAB") === "undefined");
check("I3 candidate rows are K1..K10 and never K0",
  book.entries.every(e => e.kap !== "K0" && EXPECTED_CHAPTERS.indexOf(e.kap) >= 0));

console.log("----");
if (fail) { console.log("TOTAL pass=" + pass + " fail=" + fail + " RESULT: FAIL"); process.exit(1); }
console.log("TOTAL pass=" + pass + " fail=" + fail + " RESULT: PASS");
