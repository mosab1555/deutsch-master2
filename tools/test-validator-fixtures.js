/* Deutsch Master — validate-sent-refs fixture regression tests.
 *
 * Permanently pins the validator's source-state distinctions using isolated
 * temp fixtures (the repository's real client/content/src is never touched):
 *   A. vocab source absent          -> SKIPPED_NO_VOCAB_SOURCE, exit 0
 *   B. vocab source present, 0 rows -> VOCAB_SOURCE_EMPTY, exit 2
 *   C. vocab JSON malformed         -> real failure, nonzero exit, no skip
 *   D. valid vocab + valid refs     -> normal validation, refs checked
 *   E. valid vocab + invalid refs   -> structural errors reported, not skipped
 *
 * Usage: node tools/test-validator-fixtures.js  (exit 0 = PASS, 1 = FAIL)
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const VALIDATOR = path.join(ROOT, "tools", "validate-sent-refs.js");
let pass = 0, fail = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (detail ? " | " + detail : "")); }
}

const SENT_OK = { rows: [{ id: "s-ok", de: "Das Haus ist groß.", ar: "البيت كبير.", level: "A1", topic: "home", vocab: ["w-haus"] }] };
const SENT_BADREF = { rows: [{ id: "s-bad", de: "Das Haus ist groß.", ar: "البيت كبير.", level: "A1", topic: "home", vocab: ["w-missing"] }] };
const VOCAB_OK = { rows: [{ id: "w-haus", de: "Haus", art: "das", ar: "بيت", plural: "die Häuser", type: "noun", level: "A1", cat: "home" }] };

const base = fs.mkdtempSync(path.join(os.tmpdir(), "dm-validator-fixtures-"));
function runCase(name, files) {
  const dir = path.join(base, name);
  const srcDir = path.join(dir, "src");
  fs.mkdirSync(srcDir, { recursive: true });
  for (const [fileName, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(srcDir, fileName), typeof content === "string" ? content : JSON.stringify(content), "utf8");
  }
  const outPath = path.join(dir, "report.json");
  const r = spawnSync(process.execPath, [VALIDATOR, "--src-dir", srcDir, "--out", outPath], { cwd: ROOT, encoding: "utf8" });
  let rep = null;
  try { rep = JSON.parse(fs.readFileSync(outPath, "utf8")); } catch (e) {}
  return { status: r.status, output: (r.stdout || "") + (r.stderr || ""), rep };
}

try {
  const a = runCase("absent", { "sent-01.json": SENT_OK });
  ok("A absent source -> SKIPPED_NO_VOCAB_SOURCE exit 0", a.status === 0 && !!a.rep && a.rep.status === "SKIPPED_NO_VOCAB_SOURCE", "exit=" + a.status + " rep=" + JSON.stringify(a.rep && a.rep.status));
  ok("A absent source -> 0 scanned, 1 ref unverified, no structural errors claimed", !!a.rep && a.rep.sentencesScanned === 0 && a.rep.refsUnverified === 1 && a.rep.structuralErrors.length === 0 && a.rep.vocabFiles === 0);

  const b = runCase("empty", { "sent-01.json": SENT_OK, "vocab-01.json": { kind: "vocab", rows: [] } });
  ok("B present-but-empty source -> VOCAB_SOURCE_EMPTY exit 2", b.status === 2 && !!b.rep && b.rep.status === "VOCAB_SOURCE_EMPTY", "exit=" + b.status + " rep=" + JSON.stringify(b.rep && b.rep.status));
  ok("B present-but-empty source -> vocabFiles=1, refs unverified counted", !!b.rep && b.rep.vocabFiles === 1 && b.rep.refsUnverified === 1 && b.rep.sentencesScanned === 0);

  const c = runCase("malformed", { "sent-01.json": SENT_OK, "vocab-01.json": "{not json" });
  ok("C malformed JSON -> real nonzero failure, never a skip", c.status !== 0 && !(c.rep && String(c.rep.status || "").indexOf("SKIPPED") === 0), "exit=" + c.status);
  ok("C malformed JSON -> parse error surfaced", /SyntaxError|Unexpected|JSON/i.test(c.output), c.output.slice(0, 200));

  const d = runCase("valid", { "sent-01.json": SENT_OK, "vocab-01.json": VOCAB_OK });
  ok("D valid source -> exit 0, sentence scanned, vocab loaded", d.status === 0 && !!d.rep && d.rep.sentencesScanned === 1 && d.rep.vocabTotal === 1, "exit=" + d.status);
  ok("D valid refs -> strong evidence, no structural errors or mismatches", !!d.rep && d.rep.strong >= 1 && d.rep.structuralErrors.length === 0 && d.rep.mismatches.length === 0, JSON.stringify(d.rep && { s: d.rep.strong, m: d.rep.mismatches.length }));

  const e = runCase("badref", { "sent-01.json": SENT_BADREF, "vocab-01.json": VOCAB_OK });
  ok("E invalid ref -> structural error reported (not skipped)", e.status === 0 && !!e.rep && e.rep.sentencesScanned === 1 && e.rep.structuralErrors.length === 1 && e.rep.structuralErrors[0].ref === "w-missing", JSON.stringify(e.rep && e.rep.structuralErrors));
} finally {
  try { fs.rmSync(base, { recursive: true, force: true }); } catch (err) {}
}

console.log("====");
console.log("TOTAL pass=" + pass + " fail=" + fail + " RESULT: " + (fail === 0 ? "PASS" : "FAIL"));
process.exit(fail === 0 ? 0 : 1);
