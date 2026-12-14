/* Deutsch Master — GitHub Pages artifact builder (deterministic, fail-closed).
 *
 * Two modes:
 *
 * 1. Learner-only (default, backward compatible)
 *    Copies the learner app from client/ into dist/pages/ while excluding the
 *    Academy portal entry-point files:
 *      academy.html, academy-core.js, academy-auth.js, academy-portal.js
 *    The generated Service Worker precache list is patched to drop the same
 *    resources so installation never fails for missing files.
 *    Build-time content sources under content/src/ (source JSON for the
 *    generated runtime packs, never fetched at runtime) are also omitted.
 *
 * 2. Academy-first (opt-in, only when BOTH production variables are set)
 *      ACADEMY_PRODUCTION_URL   exact https://<ref>.supabase.co
 *      ACADEMY_PRODUCTION_PUBLISHABLE_KEY  sb_publishable_...
 *    Root becomes the Academy portal (`index.html` = Academy page with an
 *    injected `ACADEMY_SUPABASE_CONFIG` containing environment=production +
 *    approvedRef), and the learner app is preserved unchanged under
 *    `/learn/` with its own Service Worker scope. The Academy page NEVER
 *    loads learner auth scripts; it links to `/learn/`.
 *    The Production Academy ref must be a dedicated project: the Staging ref
 *    and the learner Production ref are rejected. A half-configured pair
 *    fails closed (exit 1) without emitting a partial artifact.
 *    `content/src` (build-time source JSON, not referenced at runtime) is
 *    omitted to stay well below GitHub Pages limits; all runtime assets are
 *    copied.
 *
 * Deterministic: same client/ bytes + same validated env => same bytes.
 * Source client/ is NEVER mutated. Output lives under dist/ (gitignored).
 *
 * Usage: node tools/build-pages-artifact.js [--out <dir>] [--src <dir>]
 *   defaults: --src client --out dist/pages
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const EXCLUDED = ["academy.html", "academy-core.js", "academy-auth.js", "academy-portal.js"];
const STAGING_REF = "uafwvkgaijmcofistjum";
const LEARNER_PROD_REF = "bhdgpscedjowchldsjnd";
const AUTH_SCRIPT_RE = /<script\s+src="academy-auth\.js(?:\?v=[^"]*)?"><\/script>/;
const ACADEMY_LEARNER_HREF_RE = /href="index\.html(?:\?v=[^"]*)?"/g;
const SENTINEL = ".academy-first";

function parseArgs(argv) {
  var src = path.join(ROOT, "client");
  var out = path.join(ROOT, "dist", "pages");
  for (var i = 2; i < argv.length; i++) {
    if (argv[i] === "--src" && argv[i + 1]) { src = path.resolve(ROOT, argv[i + 1]); i++; }
    else if (argv[i] === "--out" && argv[i + 1]) { out = path.resolve(ROOT, argv[i + 1]); i++; }
  }
  return { src: src, out: out };
}

function rmrf(dir) {
  if (!fs.existsSync(dir)) return;
  if (fs.rmSync) fs.rmSync(dir, { recursive: true, force: true });
  else fs.rmdirSync(dir, { recursive: true });
}

function fail(msg) {
  console.log("FAIL pages-artifact: " + msg);
  process.exit(1);
}

function validateProductionUrl(raw) {
  if (typeof raw !== "string" || /[\r\n]/.test(raw)) return null;
  var s = raw.trim();
  if (!s || s.length > 200) return null;
  var m = s.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co\/?$/i);
  if (!m) return null;
  var ref = String(m[1]).toLowerCase();
  if (ref === STAGING_REF || ref === LEARNER_PROD_REF) return null;
  return { url: "https://" + ref + ".supabase.co", ref: ref };
}

function validateProductionKey(raw) {
  if (typeof raw !== "string" || /[\r\n]/.test(raw)) return null;
  var s = raw.trim();
  if (!s || s.length > 500) return null;
  // Constructed to avoid embedding privileged marker literals.
  var lowered = s.toLowerCase();
  if (/^eyj/i.test(s)) return null;
  if (lowered.indexOf("sb_" + "secret_") >= 0) return null;
  if (lowered.indexOf("service" + "_role") >= 0) return null;
  if (!/^sb_publishable_[A-Za-z0-9_\-]{10,200}$/.test(s)) return null;
  return s;
}

function copyTree(srcDir, outDir, opts) {
  opts = opts || {};
  var skip = typeof opts.skip === "function" ? opts.skip : function () { return false; };
  var copied = [];
  function walk(rel) {
    var s = rel ? path.join(srcDir, rel) : srcDir;
    var entries = fs.readdirSync(s);
    entries.forEach(function (name) {
      var relPath = rel ? rel + "/" + name : name;
      if (skip(relPath)) return;
      var sp = path.join(srcDir, relPath);
      var dp = path.join(outDir, relPath);
      var st = fs.statSync(sp);
      if (st.isDirectory()) {
        fs.mkdirSync(dp, { recursive: true });
        walk(relPath);
      } else if (st.isFile()) {
        fs.mkdirSync(path.dirname(dp), { recursive: true });
        fs.copyFileSync(sp, dp);
        copied.push(relPath);
      }
    });
  }
  fs.mkdirSync(outDir, { recursive: true });
  walk("");
  return copied.sort();
}

function dropSwEntries(outDir, files) {
  var swPath = path.join(outDir, "sw.js");
  if (!fs.existsSync(swPath)) throw new Error("generated sw.js missing");
  var s = fs.readFileSync(swPath, "utf8");
  var before = s;
  files.forEach(function (f) {
    var quoted = '"./' + f + '"';
    var re = new RegExp(quoted.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*,\\s*", "g");
    s = s.replace(re, "");
  });
  s = s.replace(/,\s*,/g, ",").replace(/\[\s*,/g, "[");
  files.forEach(function (f) {
    if (s.indexOf('"./' + f + '"') >= 0) throw new Error("sw.js still precaches excluded file: " + f);
  });
  if (s === before) throw new Error("sw.js patch produced no change");
  fs.writeFileSync(swPath, s);
}

function patchServiceWorker(outDir) {
  dropSwEntries(outDir, EXCLUDED);
}

function injectAcademyHtml(html, cfg) {
  var m = html.match(AUTH_SCRIPT_RE);
  if (!m) throw new Error("academy-auth script tag not found");
  var inject = "<script>window.ACADEMY_SUPABASE_CONFIG=" + JSON.stringify(cfg) + ";</script>";
  var out = html.replace(AUTH_SCRIPT_RE, inject + m[0]);
  if (out.indexOf("window.ACADEMY_SUPABASE_CONFIG") < 0) throw new Error("Academy config injection missing");
  if (out.indexOf("window.ACADEMY_SUPABASE_CONFIG") > out.indexOf("academy-auth.js")) throw new Error("Academy config injection order invalid");
  out = out.replace(ACADEMY_LEARNER_HREF_RE, 'href="learn/"');
  return out;
}

function buildLearnerOnly(args) {
  rmrf(args.out);
  // Build-time content sources (content/src/*.json) are the source of truth
  // for the generated runtime packs; the app never fetches them at runtime.
  // Omitting them keeps the artifact well below GitHub Pages limits
  // (mirrors the Academy-first mode below).
  var copied = copyTree(args.src, args.out, {
    skip: function (rel) {
      if (rel === "content/src" || rel.indexOf("content/src/") === 0) return true;
      return EXCLUDED.indexOf(rel) >= 0;
    }
  });
  if (fs.existsSync(path.join(args.out, "content", "src"))) {
    fail("build-time content sources leaked into learner artifact: content/src");
  }
  EXCLUDED.forEach(function (f) {
    if (fs.existsSync(path.join(args.out, f))) fail("excluded file present in output: " + f);
  });
  ["index.html", "privacy.html", "terms.html", "sw.js"].forEach(function (f) {
    if (!fs.existsSync(path.join(args.out, f))) fail("required learner file missing in output: " + f);
  });
  patchServiceWorker(args.out);
  console.log("pages-artifact: mode=learner copied=" + copied.length + " excluded=" + EXCLUDED.join(",") + ",content/src out=" + path.relative(ROOT, args.out));
  console.log("RESULT: PASS");
}

function buildAcademyFirst(args, prod) {
  rmrf(args.out);
  // Root: Academy portal plus all shared runtime assets. Build-time JSON
  // sources are not referenced by the app and are omitted.
  var rootCopied = copyTree(args.src, args.out, {
    skip: function (rel) { return rel === "content/src" || rel.indexOf("content/src/") === 0; }
  });
  var academyHtml = fs.readFileSync(path.join(args.src, "academy.html"), "utf8");
  var cfg = { url: prod.url, publishableKey: prod.key, environment: "production", approvedRef: prod.ref };
  var injected = injectAcademyHtml(academyHtml, cfg);
  fs.writeFileSync(path.join(args.out, "academy.html"), injected);
  // Root entry point is the Academy portal. `academy.html` remains available.
  fs.writeFileSync(path.join(args.out, "index.html"), injected);
  // Root installable entry is the Academy portal; /learn/ keeps its own
  // learner manifest so the two surfaces never advertise the wrong start URL.
  var academyManifest = {
    name: "Deutsch Master Academy",
    short_name: "DM Academy",
    description: "Deutsch Master Academy portal for owners, administrators and teachers: members, classes, enrollment and progress.",
    id: "./index.html",
    start_url: "./index.html",
    scope: "./",
    display: "standalone",
    orientation: "any",
    dir: "rtl",
    lang: "ar",
    background_color: "#070b18",
    theme_color: "#070b18",
    categories: ["education", "productivity"],
    icons: [
      { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  };
  fs.writeFileSync(path.join(args.out, "manifest.json"), JSON.stringify(academyManifest, null, 2) + "\n");
  // Root legal pages return to the Academy root (still truthful pages).
  ["privacy.html", "terms.html"].forEach(function (f) {
    var p = path.join(args.out, f);
    if (fs.existsSync(p)) {
      var h = fs.readFileSync(p, "utf8").replace(/href="index\.html"/g, 'href="./"');
      fs.writeFileSync(p, h);
    }
  });
  fs.writeFileSync(path.join(args.out, SENTINEL), "academy-first\n");

  // Learner: a self-contained app under /learn/ with its own SW scope.
  var learnDir = path.join(args.out, "learn");
  var learnCopied = copyTree(args.src, learnDir, {
    skip: function (rel) {
      if (rel === "content/src" || rel.indexOf("content/src/") === 0) return true;
      return EXCLUDED.indexOf(rel) >= 0;
    }
  });
  EXCLUDED.forEach(function (f) {
    if (fs.existsSync(path.join(learnDir, f))) fail("Academy file leaked into learner subpath: " + f);
  });
  ["index.html", "privacy.html", "terms.html", "sw.js"].forEach(function (f) {
    if (!fs.existsSync(path.join(learnDir, f))) fail("learner file missing under /learn: " + f);
  });
  patchServiceWorker(learnDir);

  // Sanity: the root must not serve learner auth from the Academy entry.
  var rootAcademy = fs.readFileSync(path.join(args.out, "academy.html"), "utf8");
  ["supabase-config.js", "cloud-sync.js", "profile.js", "app-init.js"].forEach(function (f) {
    if (new RegExp('<script[^>]+src="' + f.replace(/\./g, "\\.") + '(\\?v=[^"]*)?"').test(rootAcademy)) {
      fail("Academy entry loads learner auth asset: " + f);
    }
  });
  if (rootAcademy.indexOf(prod.ref) < 0) fail("Academy entry missing approved production ref");
  if (rootAcademy.indexOf(STAGING_REF) >= 0) fail("Academy entry references Staging in production mode");
  if (!fs.existsSync(path.join(args.out, "learn", "index.html"))) fail("learner entry missing");

  console.log("pages-artifact: mode=academy-first root=" + rootCopied.length +
    " learn=" + learnCopied.length + " out=" + path.relative(ROOT, args.out));
  console.log("RESULT: PASS");
}

function main() {
  var args = parseArgs(process.argv);
  if (!fs.existsSync(args.src)) fail("src missing: " + args.src);
  var rawUrl = process.env.ACADEMY_PRODUCTION_URL;
  var rawKey = process.env.ACADEMY_PRODUCTION_PUBLISHABLE_KEY;
  var urlPresent = typeof rawUrl === "string" && rawUrl.trim() !== "";
  var keyPresent = typeof rawKey === "string" && rawKey.trim() !== "";
  if (!urlPresent && !keyPresent) {
    buildLearnerOnly(args);
    return;
  }
  if (urlPresent !== keyPresent) fail("both ACADEMY_PRODUCTION_URL and ACADEMY_PRODUCTION_PUBLISHABLE_KEY must be set together");
  var prod = validateProductionUrl(rawUrl);
  if (!prod) fail("invalid ACADEMY_PRODUCTION_URL (dedicated https://<ref>.supabase.co required; Staging/learner refs rejected)");
  var key = validateProductionKey(rawKey);
  if (!key) fail("invalid ACADEMY_PRODUCTION_PUBLISHABLE_KEY (expected sb_publishable_ material)");
  prod.key = key;
  try {
    buildAcademyFirst(args, prod);
  } catch (e) {
    rmrf(args.out);
    // Never print the error object: it could contain config material.
    fail("academy-first build failed safely [" + (e && e.message ? String(e.message).slice(0, 120) : "unknown") + "]");
  }
}

main();
