/* Deutsch Master — Pages artifact must exclude build-time content sources.
 *
 * Regression gate for audit finding #1: the learner-only artifact shipped
 * client/content/src/*.json (source of truth for the generated runtime
 * packs, never fetched at runtime) — ~282 MB of dead weight in every
 * GitHub Pages deployment. The builder must omit content/src/ in BOTH
 * modes while keeping every runtime asset the app actually loads:
 *   - generated packs content/dm-*.js (boot packs in index.html + lazy
 *     packs via dm-lazy.js PACKS), content/manifest.json (provenance
 *     metadata; its "src" fields are not fetched), content/dm-lib.js;
 *   - a generated sw.js whose precache entries all resolve in the output
 *     (sw.js precaches no content/src entries, and must never gain any
 *     while the directory stays excluded).
 * Academy-first behavior must remain unchanged (content/src was already
 * excluded there).
 *
 * Hermetic: builds run against the real client/ into a temp directory
 * under os.tmpdir(); the source tree is never mutated. No network.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const BUILDER = path.join(ROOT, "tools", "build-pages-artifact.js");
let pass = 0, fail = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (detail ? " | " + detail : "")); }
}
function cleanEnv(extra) {
  const e = Object.assign({}, process.env);
  delete e.ACADEMY_PRODUCTION_URL;
  delete e.ACADEMY_PRODUCTION_PUBLISHABLE_KEY;
  return Object.assign(e, extra || {});
}
function runBuilder(out, env) {
  return spawnSync(process.execPath, [BUILDER, "--out", out], {
    cwd: ROOT, encoding: "utf8", timeout: 300000, env: env
  });
}
function inOut(out, rel) { return fs.existsSync(path.join(out, rel)); }
function countFiles(dir) {
  if (!fs.existsSync(dir)) return 0;
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    n += e.isDirectory() ? countFiles(path.join(dir, e.name)) : 1;
  }
  return n;
}

// Runtime content the live app loads (boot packs referenced by index.html,
// lazy packs via dm-lazy.js, loader + manifest). None of these live under
// content/src/; all must survive in the learner-only artifact.
const REQUIRED_RUNTIME = [
  "index.html",
  "privacy.html",
  "terms.html",
  "sw.js",
  "manifest.json",
  "content/manifest.json",
  "content/dm-lib.js",
  "content/dm-lazy.js",
  "content/dm-sent-01.js",
  "content/dm-sent-02.js",
  "content/dm-sent-03.js",
  "content/dm-gram-01.js",
  "content/dm-dlg-01.js",
  "content/dm-ex-01.js",
  "content/dm-ex-02.js",
  "content/dm-ex-03.js",
  "content/dm-ex-04.js"
];

// ---------- Preconditions: source tree really has content/src ----------
const SRC_DIR = path.join(ROOT, "client", "content", "src");
const srcCountBefore = countFiles(SRC_DIR);
ok("precondition: client/content/src exists with source JSON", srcCountBefore > 0, "files=" + srcCountBefore);
REQUIRED_RUNTIME.forEach(function (rel) {
  ok("precondition: runtime file exists in client source: " + rel,
    fs.existsSync(path.join(ROOT, "client", rel)));
});

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dm-pages-src-"));
try {
  // ---------- Learner-only build ----------
  const learnerOut = path.join(tmp, "learner");
  const r1 = runBuilder(learnerOut, cleanEnv(null));
  ok("learner-only build exits 0", r1.status === 0,
    (r1.stdout || "").trim().split("\n").slice(-2).join(" | ") +
    (r1.status !== 0 ? " STDERR=" + (r1.stderr || "").slice(0, 300) : ""));
  ok("learner-only logs mode=learner", (r1.stdout || "").indexOf("mode=learner") >= 0);
  ok("learner-only artifact excludes content/src directory",
    !inOut(learnerOut, path.join("content", "src")));
  ok("learner-only artifact contains no content/src files",
    countFiles(path.join(learnerOut, "content", "src")) === 0);
  REQUIRED_RUNTIME.forEach(function (rel) {
    ok("learner-only artifact retains runtime file: " + rel, inOut(learnerOut, rel));
  });
  let genSw = null;
  try { genSw = fs.readFileSync(path.join(learnerOut, "sw.js"), "utf8"); } catch (e) {}
  ok("learner-only generated sw.js readable", !!genSw);
  if (genSw) {
    ok("generated SW precaches no content/src entry", genSw.indexOf("content/src") < 0);
    const files = Array.from(genSw.matchAll(/"\.\/([^"?]+)(?:\?[^"]*)?"/g)).map(function (m) { return m[1]; });
    const uniq = Array.from(new Set(files));
    const missing = uniq.filter(function (p) { return !fs.existsSync(path.join(learnerOut, p)); });
    ok("generated SW precache all resolve (" + uniq.length + ")", missing.length === 0, missing.slice(0, 5).join(","));
  }
  ok("source client/content/src untouched by learner build", countFiles(SRC_DIR) === srcCountBefore);

  // ---------- Academy-first build (behavior must be unchanged) ----------
  const academyOut = path.join(tmp, "academy-first");
  const r2 = runBuilder(academyOut, cleanEnv({
    ACADEMY_PRODUCTION_URL: "https://dmtestprodref1234.supabase.co",
    ACADEMY_PRODUCTION_PUBLISHABLE_KEY: "sb_publishable_TestOnlyMaterial1234567890"
  }));
  ok("academy-first build exits 0", r2.status === 0,
    (r2.stdout || "").trim().split("\n").slice(-2).join(" | ") +
    (r2.status !== 0 ? " STDERR=" + (r2.stderr || "").slice(0, 300) : ""));
  ok("academy-first logs mode=academy-first", (r2.stdout || "").indexOf("mode=academy-first") >= 0);
  ok("academy-first root excludes content/src", !inOut(academyOut, path.join("content", "src")));
  ok("academy-first /learn/ excludes content/src",
    !inOut(academyOut, path.join("learn", "content", "src")));
  ok("academy-first root sentinel present", inOut(academyOut, ".academy-first"));
  ok("academy-first /learn/ retains learner entry", inOut(academyOut, path.join("learn", "index.html")));
  ok("academy-first /learn/ retains runtime pack",
    inOut(academyOut, path.join("learn", "content", "dm-sent-01.js")));
  let rootIndex = "";
  try { rootIndex = fs.readFileSync(path.join(academyOut, "index.html"), "utf8"); } catch (e) {}
  ok("academy-first root index is the Academy portal",
    rootIndex.indexOf("window.ACADEMY_SUPABASE_CONFIG") >= 0);
  ok("source client/content/src untouched by academy build", countFiles(SRC_DIR) === srcCountBefore);
} finally {
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
}

console.log("====\nTOTAL pass=" + pass + " fail=" + fail + " RESULT: " + (fail === 0 ? "PASS" : "FAIL"));
process.exit(fail === 0 ? 0 : 1);
