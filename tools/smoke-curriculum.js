/* Deutsch Master - curriculum integration smoke test (node + vm stubs).
 * Loads ALL real curr-*.js + curriculum.js, runs the real merger incl. fills,
 * asserts counts/ids/audit. Usage: node tools/smoke-curriculum.js
 */
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const RD = p => fs.readFileSync(path.join(ROOT, p), "utf8");
let pass = 0, fail = 0;
function ok(n, c, e) { if (c) { pass++; console.log("PASS " + n + (e ? " | " + e : "")); } else { fail++; console.log("FAIL " + n + (e ? " | " + e : "")); } }

const sb = { console, setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {}, window: {} };
sb.window = sb;
sb.document = {
  createElement: () => ({ set src(v) {}, addEventListener: () => {}, dataset: {}, classList: { add: () => {}, remove: () => {}, toggle: () => {} } }),
  body: { appendChild: () => {} },
  querySelectorAll: () => [],
  addEventListener: () => {},
};
sb.localStorage = { getItem: () => null, setItem: () => {} };
const ctx = vm.createContext(sb);
function run(file) { vm.runInContext(RD("client/" + file), ctx, { filename: file }); }

vm.runInContext(`
var KAPITEL=[{id:"K0"},{id:"K1"},{id:"K2"},{id:"K3"},{id:"K4"},{id:"K5"},{id:"K6"},{id:"K7"},{id:"K8"},{id:"K9"},{id:"K10"},{id:"K11"},{id:"K12"},{id:"K13"},{id:"K14"}];
var CATEGORIES=["General"];var CAT_AR={General:"عام"};
var VOCAB=[{id:"a1",de:"Haus",art:"das",ar:"بيت",pron:"x",type:"اسم",cat:"General",ex:"Das Haus.",exAr:"y",kap:"K0",level:"A1",plural:"die Häuser",img:""}];
var GRAMMAR=[];var EXPLAIN={};var EXPLAIN_ORDER=[];var SENTENCES=[];var SENT_FILL=[];
function conjugateVerb(inf){var b=inf.replace(/en$/,"");return{ich:"ich "+b+"e",du:"du "+b+"st",er:"er "+b+"t",wir:inf,ihr:"ihr "+b+"t"};}
function fillCategories(){} function fillKapitels(){}
function allWords(){return VOCAB;} function getStatus(){return "new";}
function kapName(k){return k;} function escapeHtml(s){return String(s);}
function speak(){} function speakGerman(){} function markStudyDay(){}
function toast(){} function renderAll(){} function showPage(){}
function pickWeighted(a,n){return a.slice(0,n);}
function buildQuestions(t,c,f){return [];}
function wordById(id){return VOCAB.find(function(w){return w.id===id;})||null;}
function quizTypeName(t){return t;}
function renderGrammar(){}
var S={mistakes:{},review:{},status:{}};
function $(id){return null;}
`, ctx);

for (const f of ["curr-a2.js", "curr-b1.js", "curr-b2.js", "curriculum.js"]) run(f);
// simulate lazy arrival of expansion packs in queue order
for (const f of ["curr-a1x.js", "curr-a2b.js", "curr-b1b.js", "curr-b2b.js", "curr-b2c.js", "curr-b2d.js", "curr-b2e.js"]) run(f);
const C = vm.runInContext(`(function(){
  ["B1","B2","B1B","B2B","B2C","B2D","B2E","A1X","A2B"].forEach(function(k){currMergeDs(k);});
  var gids=GRAMMAR.map(function(g){return g.id;});
  var uniq={};gids.forEach(function(id){uniq[id]=(uniq[id]||0)+1;});
  var dupG=Object.keys(uniq).filter(function(k){return uniq[k]>1;});
  return {
    vocab: VOCAB.length, gram: GRAMMAR.length, sent: SENTENCES.length,
    fills: SENT_FILL.length, reading: CURR_READING.length,
    k11Words: VOCAB.filter(function(w){return w.level==="B1"&&w.kap==="K11";}).length,
    eoLen: EXPLAIN_ORDER.length, exKeys: Object.keys(EXPLAIN).length,
    dupG: dupG, gmax: Math.max.apply(null,gids.map(function(g){return parseInt(g.slice(1),10);})),
    kaps: KAPITEL.map(function(k){return k.id;}),
    b2cWords: VOCAB.filter(function(w){return w.kap==="K15"||w.kap==="K16"||w.kap==="K17";}).length,
    b2cGram: GRAMMAR.filter(function(g){return g.kap==="K15"||g.kap==="K16"||g.kap==="K17";}).length,
    b2dWords: VOCAB.filter(function(w){return w.kap==="K18"||w.kap==="K19"||w.kap==="K20"||w.kap==="K21";}).length,
    b2dGram: GRAMMAR.filter(function(g){return g.kap==="K18"||g.kap==="K19"||g.kap==="K20"||g.kap==="K21";}).length,
    b2eWords: VOCAB.filter(function(w){return w.kap==="K22"||w.kap==="K23"||w.kap==="K24"||w.kap==="K25";}).length,
    b2eGram: GRAMMAR.filter(function(g){return g.kap==="K22"||g.kap==="K23"||g.kap==="K24"||g.kap==="K25";}).length,
    audit: CurrAudit()
  };
})()`, ctx);

ok("S1 vocab = 2324 - 74 old K11 + 160 image-deck K11", C.vocab === 2410, "got " + C.vocab);
ok("S1b K11 image deck keeps all 160 rows", C.k11Words === 160, "got " + C.k11Words);
ok("S2 grammar = 58 + 12 B2C + 16 B2D + 16 B2E", C.gram === 102, "got " + C.gram);
ok("S3 grammar ids unique", C.dupG.length === 0, JSON.stringify(C.dupG));
ok("S4 explain entries = 58 + 12 B2C + 16 B2D + 16 B2E encyclopedia", C.exKeys === 102 && C.eoLen === 102, C.exKeys + "/" + C.eoLen);
ok("S5 sentences = 218 + 48 B2C + 64 B2D + 64 B2E", C.sent === 394, "got " + C.sent);
ok("S6 reading texts = 11 + 6 B2C + 8 B2D + 8 B2E", C.reading === 33, "got " + C.reading);
ok("S7 generated fills > 500", C.fills > 500, "got " + C.fills);
ok("S8 audit clean", C.audit.dupWords.length === 0 && C.audit.dupExamples.length === 0 && C.audit.gramIssues.length === 0,
  "dups=" + C.audit.dupWords.length + " ex=" + C.audit.dupExamples.length + " g=" + C.audit.gramIssues.length);
const R = vm.runInContext(`(function(){
  var g = GRAMMAR.find(function(x){return x.id==="g42";});
  var qs = currRuleQs(g, 5);
  var gq = currGrammarQuizQs("A2", 10);
  var rq = currReadingQuizQs("B1", 6);
  return { n: qs.length, ok: qs.every(function(q){return q.prompt && q.opts && q.opts.length>=2 && q.correctText && q.explain;}), gq: gq.length, rq: rq.length };
})()`, ctx);
ok("S9 rule-drill Qs test the rule", R.n >= 2 && R.ok, "n=" + R.n);
ok("S10 grammar/reading quiz sets", R.gq === 10 && R.rq >= 3, "g=" + R.gq + " r=" + R.rq);
ok("S11 B2C chapters K15-K17 merged (120 words, 12 grammar)", C.kaps.indexOf("K15") >= 0 && C.kaps.indexOf("K16") >= 0 && C.kaps.indexOf("K17") >= 0 && C.b2cWords === 120 && C.b2cGram === 12, "kaps=" + C.kaps.join(",") + " w=" + C.b2cWords + " g=" + C.b2cGram);
ok("S12 B2D chapters K18-K21 merged (160 words, 16 grammar)", C.kaps.indexOf("K18") >= 0 && C.kaps.indexOf("K19") >= 0 && C.kaps.indexOf("K20") >= 0 && C.kaps.indexOf("K21") >= 0 && C.b2dWords === 160 && C.b2dGram === 16, "kaps=" + C.kaps.join(",") + " w=" + C.b2dWords + " g=" + C.b2dGram);
ok("S13 B2E chapters K22-K25 merged (160 words, 16 grammar)", C.kaps.indexOf("K22") >= 0 && C.kaps.indexOf("K23") >= 0 && C.kaps.indexOf("K24") >= 0 && C.kaps.indexOf("K25") >= 0 && C.b2eWords === 160 && C.b2eGram === 16, "kaps=" + C.kaps.join(",") + " w=" + C.b2eWords + " g=" + C.b2eGram);
console.log("----");
console.log("TOTAL pass=" + pass + " fail=" + fail + (fail ? " RESULT: FAIL" : " RESULT: PASS"));
process.exit(fail ? 1 : 0);
