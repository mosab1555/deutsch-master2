/* Truthfulness gate for the published learner-facing scope. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
let failed = 0, passed = 0;
function ok(name, condition) {
  if (condition) { passed++; console.log("PASS " + name); }
  else { failed++; console.log("FAIL " + name); }
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
const study = read("client/study.js");
const readme = read("README.md");
const index = read("client/index.html");
const academy = read("client/academy.html");
const script = read("client/script.js");
const review = JSON.parse(read("client/content/review-status.json"));
const validator = read("tools/validate-sent-refs.js");
[
  'hq_vocab_d:"راجع مفردات A1 المصوّرة K1–K10 بالبطاقات"',
  'hq_vocab_d:"Review A1 image-sourced words (K1–K10) with flashcards"',
  'hq_vocab_d:"Bildbasierten A1-Wortschatz K1–K10 mit Karten wiederholen"'
].forEach((s,i) => ok("flashcard scope language " + (i+1), study.includes(s)));
[
  'hq_sent_d:"تدرّب على الجمل المتاحة مع النطق"',
  'hq_sent_d:"Practice available curriculum sentences with audio"',
  'hq_sent_d:"Verfügbare Lehrplansätze mit Audio üben"'
].forEach((s,i) => ok("sentence scope language " + (i+1), study.includes(s)));
ok("home describes coverage depth differences", /ويختلف عمق التغطية بين المستويات/.test(study) && /coverage depth varies by level/.test(study) && /die Abdeckung variiert je Niveau/.test(study));
ok("flashcard picker exposes A1 and A2 only", /id="flashLevel"[\s\S]*?<option value="A1">A1<\/option><option value="A2">A2<\/option>/.test(index));
ok("image bank remains explicitly marked", script.includes('flashSource:"image"') && /level:"A1"/.test(script));
ok("README distinguishes archived generated banks", readme.includes("104,640-row vocabulary archive is quarantined by default") && readme.includes("150,000-row sentence archive is quarantined by default"));
ok("review register does not imply teacher approval", review.stats && review.stats.unreviewed === 150000 && review.stats.approved === 0);
ok("legacy archive-reference validator reports SKIPPED when no vocabulary source exists", validator.includes("SKIPPED_NO_VOCAB_SOURCE") && validator.includes("if (!vocab.size)"));
ok("old misleading flashcard claim removed", !study.includes('hq_vocab_d:"احفظ كلمات A1–B2 بالبطاقات"') && !study.includes('hq_vocab_d:"Memorize A1–B2 words with cards"'));
ok("skd_sent aligned with corrected sentence scope", study.includes('skd_sent:"Practice available curriculum sentences with audio"') && study.includes('skd_sent:"Verfügbare Lehrplansätze mit Audio üben"') && !study.includes('skd_sent:"Real sentences with audio"') && !study.includes('skd_sent:"Echte Sätze mit Audio"'));
ok("static HTML fallbacks carry corrected scope in index+academy", [index, academy].every((h) => !h.includes('hq_vocab_d">احفظ كلمات A1–B2 بالبطاقات') && !h.includes('hq_sent_d">جمل حقيقية مع النطق') && h.includes('hq_vocab_d">راجع مفردات A1 المصوّرة K1–K10 بالبطاقات') && h.includes('hq_sent_d">تدرّب على الجمل المتاحة مع النطق')));
(function () {
  const srcDir = path.join(ROOT, "client", "content", "src");
  const vocabPresent = fs.readdirSync(srcDir).some((f) => /^vocab-.*\.json$/.test(f));
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "dm-scope-validator-"));
  try {
    const outPath = path.join(tmpDir, "sent-ref-report.json");
    const r = spawnSync(process.execPath, ["tools/validate-sent-refs.js", "--sample", "5", "--out", outPath], { cwd: ROOT, encoding: "utf8" });
    let rep = null;
    try { rep = JSON.parse(fs.readFileSync(outPath, "utf8")); } catch (e) {}
    if (!vocabPresent) {
      ok("validator executes as SKIPPED_NO_VOCAB_SOURCE when source absent", r.status === 0 && !!rep && rep.status === "SKIPPED_NO_VOCAB_SOURCE" && rep.sentencesScanned === 0 && typeof rep.refsUnverified === "number");
    } else if (rep && rep.vocabTotal > 0) {
      ok("validator executes against present vocabulary source", r.status === 0 && rep.sentencesScanned > 0);
    } else {
      ok("validator reports VOCAB_SOURCE_EMPTY (exit 2) for present-but-empty source", !!rep && rep.status === "VOCAB_SOURCE_EMPTY" && r.status === 2);
    }
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }
})();
console.log("====");
console.log("TOTAL pass=" + passed + " fail=" + failed + " RESULT: " + (failed ? "FAIL" : "PASS"));
process.exit(failed ? 1 : 0);
