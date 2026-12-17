/* Deutsch Master — generated-archive gating regression tests.
 *
 * Behavioral gate (not string presence): executes the actual inline gate
 * block shipped in index.html / academy.html inside a vm sandbox with a
 * stubbed document.write, for default / ?gen=1 / global opt-in scenarios,
 * and asserts exactly which archive packs the browser would be told to
 * download. Also executes dm-lib.js merge gating and dm-lazy.js loadPack
 * gating, and builds both Pages artifact modes into a temp dir to verify
 * the shipped entries behave the same. Temp dirs are always removed.
 *
 * Usage: node tools/test-academy-archive-gating.js  (exit 0 = PASS, 1 = FAIL)
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const BUILDER = path.join(ROOT, "tools", "build-pages-artifact.js");
let pass = 0, fail = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (detail ? " | " + detail : "")); }
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function readAbs(p) { return fs.readFileSync(p, "utf8"); }

const EXPECTED9 = [
  "content/dm-sent-01.js", "content/dm-sent-02.js", "content/dm-sent-03.js",
  "content/dm-gram-01.js", "content/dm-dlg-01.js",
  "content/dm-ex-01.js", "content/dm-ex-02.js", "content/dm-ex-03.js", "content/dm-ex-04.js"
];

function extractGate(html) {
  const m = html.match(/<script>\s*\/\* DM-006[\s\S]*?<\/script>/);
  if (!m) return null;
  return m[0].replace(/^<script>\s*/, "").replace(/<\/script>$/, "");
}
function runGate(code, opts) {
  const writes = [];
  const sandbox = {
    document: { write: function (s) { writes.push(String(s)); } },
    location: { search: opts.search || "" }
  };
  sandbox.window = sandbox;
  if (opts.publish !== undefined) sandbox.DM_PUBLISH_GENERATED = opts.publish;
  if (opts.enabled !== undefined) sandbox.DM_GENERATED_ENABLED = opts.enabled;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: "gate-block.js" });
  const srcs = writes.map(function (w) { const mm = w.match(/src="([^"]+)"/); return mm ? mm[1] : w; });
  const defers = writes.map(function (w) { return /defer/.test(w); });
  return { enabled: sandbox.DM_GENERATED_ENABLED, srcs: srcs, defers: defers };
}
function gateChecks(label, html) {
  const code = extractGate(html);
  ok(label + ": gate block present", !!code);
  if (!code) return;
  let r = runGate(code, { search: "" });
  ok(label + ": default loads NO archive packs", r.enabled === false && r.srcs.length === 0, JSON.stringify(r.srcs));
  r = runGate(code, { search: "?gen=1" });
  ok(label + ": ?gen=1 loads exactly the 9 packs (5 sync + 4 defer)",
    r.enabled === true && JSON.stringify(r.srcs) === JSON.stringify(EXPECTED9) &&
    r.defers.slice(0, 5).every(function (d) { return !d; }) && r.defers.slice(5).every(function (d) { return !!d; }),
    JSON.stringify(r.srcs));
  r = runGate(code, { search: "", publish: true });
  ok(label + ": DM_PUBLISH_GENERATED=true opt-in loads 9 packs", r.enabled === true && r.srcs.length === 9);
  r = runGate(code, { search: "", enabled: true });
  ok(label + ": preset DM_GENERATED_ENABLED=true opt-in loads 9 packs", r.enabled === true && r.srcs.length === 9);
  const direct = html.match(/<script[^>]+src="content\/dm-(sent-0[123]|gram-01|dlg-01|ex-0[1-4])\.js"/g) || [];
  ok(label + ": no unconditional direct script tags for the 9 packs", direct.length === 0, direct.join(","));
}

function loadDmLib(enabled) {
  const sandbox = {
    console: console,
    location: { search: "" },
    DM_GENERATED_ENABLED: enabled,
    __dmLibChunks: { vocab: [], sent: [[["t1", "Hallo Welt", "مرحبا", "A1", "general", "K1"]]], gram: [], ex: [], dlg: [] },
    SENTENCES: [], VOCAB: [], GRAMMAR: [], SENT_FILL: [],
    document: { getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, addEventListener: function () {}, createElement: function () { return {}; } },
    localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
    navigator: {}
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(read("client/content/dm-lib.js"), sandbox, { filename: "dm-lib.js" });
  return sandbox;
}

function loadDmLazy(enabled) {
  const created = [];
  const sandbox = {
    console: console,
    location: { search: "" },
    DM_GENERATED_ENABLED: enabled,
    navigator: { onLine: true },
    setTimeout: function () { return 0; },
    addEventListener: function () {},
    Event: class Event { constructor(t) { this.type = t; } },
    CustomEvent: class CustomEvent { constructor(t, o) { this.type = t; this.detail = o && o.detail; } }
  };
  sandbox.window = sandbox;
  sandbox.document = {
    hidden: false,
    readyState: "complete",
    createElement: function (tag) { const el = { tag: tag }; created.push(el); return el; },
    getElementsByTagName: function () { return []; },
    addEventListener: function () {},
    removeEventListener: function () {},
    head: { appendChild: function (sc) { if (sc.onload) sc.onload(); } },
    documentElement: { appendChild: function (sc) { if (sc.onload) sc.onload(); } }
  };
  vm.createContext(sandbox);
  vm.runInContext(read("client/content/dm-lazy.js"), sandbox, { filename: "dm-lazy.js" });
  return { sandbox: sandbox, created: created };
}

function cleanEnv(extra) {
  const e = Object.assign({}, process.env);
  delete e.ACADEMY_PRODUCTION_URL;
  delete e.ACADEMY_PRODUCTION_PUBLISHABLE_KEY;
  return Object.assign(e, extra || {});
}
function runBuilder(out, env) {
  return spawnSync(process.execPath, [BUILDER, "--out", out], { cwd: ROOT, encoding: "utf8", timeout: 300000, env: env });
}

(async function main() {
  // --- Source entries (learner + academy) ---
  gateChecks("source index.html", read("client/index.html"));
  gateChecks("source academy.html", read("client/academy.html"));

  // --- dm-lib merge gate (behavioral) ---
  let libOff = null, libOn = null, libErr = "";
  try { libOff = loadDmLib(false); libOn = loadDmLib(true); } catch (e) { libErr = String(e && e.message || e); }
  ok("dm-lib (loader file loads in sandbox)", !libErr, libErr);
  if (libOff && libOn) {
    ok("dm-lib merges archived sentences only when generation enabled",
      libOff.SENTENCES.length === 0 && libOn.SENTENCES.length === 1 && libOn.SENTENCES[0].id === "t1",
      "off=" + libOff.SENTENCES.length + " on=" + libOn.SENTENCES.length);
  }

  // --- dm-lazy loadPack gate (behavioral) ---
  let lazyOff = null, lazyOn = null, lazyErr = "";
  try { lazyOff = loadDmLazy(false); lazyOn = loadDmLazy(true); } catch (e) { lazyErr = String(e && e.message || e); }
  ok("dm-lazy (loader file loads in sandbox)", !lazyErr, lazyErr);
  if (lazyOff && lazyOn) {
    ok("dm-lazy quarantine flag follows DM_GENERATED_ENABLED",
      lazyOff.sandbox.DM_LIB_MORE.quarantine.generatedEnabled === false &&
      lazyOn.sandbox.DM_LIB_MORE.quarantine.generatedEnabled === true);
    const rOff = await lazyOff.sandbox.DM_LIB_MORE.loadPack("content/dm-sent-04.js");
    ok("dm-lazy loadPack blocked by default (no fetch attempted)", rOff === false && lazyOff.created.length === 0);
    const rOn = await lazyOn.sandbox.DM_LIB_MORE.loadPack("content/dm-sent-04.js");
    ok("dm-lazy loadPack fetches when generation enabled", rOn === true && lazyOn.created.length === 1 && /dm-sent-04\.js/.test(lazyOn.created[0].src || "") &&
      lazyOn.sandbox.DM_LIB_MORE.loadedPacks.indexOf("content/dm-sent-04.js") >= 0,
      "created=" + lazyOn.created.length + " src=" + (lazyOn.created[0] && lazyOn.created[0].src));
  }

  // --- Pages artifacts: both modes ---
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dm-archive-gating-"));
  try {
    const learnerOut = path.join(tmp, "learner");
    const r1 = runBuilder(learnerOut, cleanEnv(null));
    ok("learner-only artifact build exits 0", r1.status === 0, ((r1.stdout || "") + (r1.stderr || "")).slice(-300));
    if (r1.status === 0) {
      gateChecks("learner-only artifact index.html", readAbs(path.join(learnerOut, "index.html")));
      ok("learner-only artifact still excludes academy.html (unchanged)", !fs.existsSync(path.join(learnerOut, "academy.html")));
    }
    const academyOut = path.join(tmp, "academy-first");
    const r2 = runBuilder(academyOut, cleanEnv({
      ACADEMY_PRODUCTION_URL: "https://dmtestprodref1234.supabase.co",
      ACADEMY_PRODUCTION_PUBLISHABLE_KEY: "sb_publishable_TestOnlyMaterial1234567890"
    }));
    ok("academy-first artifact build exits 0", r2.status === 0, ((r2.stdout || "") + (r2.stderr || "")).slice(-300));
    if (r2.status === 0) {
      gateChecks("academy-first root index.html (portal)", readAbs(path.join(academyOut, "index.html")));
      gateChecks("academy-first root academy.html", readAbs(path.join(academyOut, "academy.html")));
      gateChecks("academy-first /learn/ index.html", readAbs(path.join(academyOut, "learn", "index.html")));
    }
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }

  console.log("====");
  console.log("TOTAL pass=" + pass + " fail=" + fail + " RESULT: " + (fail === 0 ? "PASS" : "FAIL"));
  process.exit(fail === 0 ? 0 : 1);
})().catch(function (e) {
  console.log("FAIL harness threw: " + ((e && e.stack) || e));
  process.exit(1);
});
