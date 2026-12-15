/* Progress denominators regression (live-site audit Defect 5).
 *
 * skillStats() in client/study.js previously used attempt counters
 * (S.lstats.ln/sn) as listening/speaking denominators — a fresh user saw
 * meaningless "0/0" — and the review-map size as the review denominator.
 * Denominators must be content totals: LISTEN_ITEMS.length,
 * SPEAK_ITEMS.length and dueWords().length, with completed counts capped
 * at their totals. Extracts the real skillStats() from client/study.js
 * under stubbed globals — no production modifications for tests.
 *
 * Run: node tools/test-progress-denominators.js (from project root)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(ROOT, "client", "study.js"), "utf8");

function extract(name) {
  const i = src.indexOf("function " + name + "(");
  if (i < 0) throw new Error("missing function " + name);
  const j = src.indexOf("{", i);
  let depth = 0;
  for (let k = j; k < src.length; k++) {
    if (src[k] === "{") depth++;
    if (src[k] === "}") { depth--; if (depth === 0) return src.slice(i, k + 1); }
  }
  throw new Error("unbalanced " + name);
}

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (extra ? " [" + extra + "]" : "")); }
}
const eq = (name, actual, expected) =>
  check(name, JSON.stringify(actual) === JSON.stringify(expected),
    "actual=" + JSON.stringify(actual) + " expected=" + JSON.stringify(expected));

/* ---- stubbed globals skillStats() reads ---- */
global.allWords = () => Array.from({ length: 10 }, (_, i) => ({ id: "w" + i }));
global.getStatus = (id) => (id === "w0" || id === "w1" ? "known" : "new");
global.GRAMMAR = [1, 2, 3, 4, 5];
global.SENTENCES = [1, 2, 3];
global.LISTEN_ITEMS = [{}, {}, {}];
global.SPEAK_ITEMS = [{}, {}];
global.dueWords = () => [1, 2, 3, 4];
global.S = { journey: { lessons: { a: 1, b: 2 } }, lstats: { ln: 0, lok: 0, sn: 0, sok: 0 }, review: {} };

const skillStats = eval(extract("skillStats") + "\nskillStats;");

/* Fresh user: denominators are content totals, never 0/0 from attempts. */
const s1 = skillStats();
eq("P1 fresh listening denominator is LISTEN_ITEMS total", s1.li, { n: 3, ok: 0 });
eq("P2 fresh speaking denominator is SPEAK_ITEMS total", s1.sp, { n: 2, ok: 0 });
eq("P3 fresh review denominator is dueWords workload", s1.rv, { n: 4, ok: 0 });
eq("P4 vocab calculation unchanged", s1.vocab, { n: 10, ok: 2 });
eq("P5 grammar calculation unchanged", s1.gram, { n: 5, ok: 2 });

/* Attempts must not inflate denominators; completed counts cap at totals. */
global.S.lstats = { ln: 9, lok: 9, sn: 7, sok: 7 };
global.S.review = { w0: {}, w1: {}, w2: {} };
const s2 = skillStats();
eq("P6 listening ok capped at total despite 9 attempts", s2.li, { n: 3, ok: 3 });
eq("P7 speaking ok capped at total despite 7 attempts", s2.sp, { n: 2, ok: 2 });
eq("P8 review ok counts known within due workload", s2.rv, { n: 4, ok: 2 });

/* Missing/empty data degrades safely (no throw, zero totals). */
global.LISTEN_ITEMS = undefined;
global.SPEAK_ITEMS = undefined;
delete global.dueWords;
global.S.review = { w0: {}, w2: {} };
const s3 = skillStats();
eq("P9 missing banks -> zero totals, no throw", [s3.li, s3.sp], [{ n: 0, ok: 0 }, { n: 0, ok: 0 }]);
eq("P10 missing dueWords -> review-map fallback", s3.rv, { n: 2, ok: 1 });

console.log("----");
console.log(`TOTAL pass=${pass} fail=${fail} RESULT: ${fail ? "FAIL" : "PASS"}`);
process.exit(fail ? 1 : 0);
