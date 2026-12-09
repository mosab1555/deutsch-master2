#!/usr/bin/env node
/* Build and validate the Kapitel 1-10 flashcard textbook dataset from the
 * page-by-page transcription in audit/flash-book-pages.js.
 *
 * READ-ONLY with respect to the original doutsch scans. Writes only:
 *   client/flash-book-vocab.js
 *   audit/flash-book-manifest.json
 *   audit/flash-book-manifest.csv
 *   audit/flash-book-report.json
 *   audit/flash-book-raw.js              (compact RAW_K1..RAW_K10 arrays)
 *
 * With --write-script the generated arrays are also spliced into
 * client/script.js between the ACTIVE BANK markers, so the runtime deck and
 * the audit manifest can never drift apart.
 *
 * Usage:
 *   node tools/build-flash-book-vocab.js                 # build (fails on hard errors)
 *   node tools/build-flash-book-vocab.js --check         # validate only, no writes
 *   node tools/build-flash-book-vocab.js --strict        # also fail on review warnings
 *   node tools/build-flash-book-vocab.js --write-script  # build + update client/script.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SCRIPT = path.join(ROOT, "client", "script.js");
const PAGES_FILE = path.join(ROOT, "audit", "flash-book-pages.js");
const SOURCE_DIR = "C:\\Users\\mosab\\Pictures\\doutsch";
const OUT_MODULE = path.join(ROOT, "client", "flash-book-vocab.js");
const OUT_MANIFEST_JSON = path.join(ROOT, "audit", "flash-book-manifest.json");
const OUT_MANIFEST_CSV = path.join(ROOT, "audit", "flash-book-manifest.csv");
const OUT_REPORT = path.join(ROOT, "audit", "flash-book-report.json");
const OUT_RAW = path.join(ROOT, "audit", "flash-book-raw.js");

const CHECK_ONLY = process.argv.includes("--check");
const STRICT = process.argv.includes("--strict");
const WRITE_SCRIPT = process.argv.includes("--write-script");

const CHAPTERS = ["K1", "K2", "K3", "K4", "K5", "K6", "K7", "K8", "K9", "K10"];
const VALID_ARTICLES = new Set(["der", "die", "das", "-"]);
const VALID_TYPES = new Set(["اسم", "فعل", "صفة", "مفردات", "أداة", "ضمير"]);

function extractArray(src, name) {
  const start = src.indexOf("const " + name + " = [");
  if (start < 0) throw new Error("missing " + name);
  const open = src.indexOf("[", start);
  const end = src.indexOf("\n];", open);
  if (end < 0) throw new Error("unterminated " + name);
  return eval(src.slice(open, end + 2));
}
function extractObject(src, name) {
  const start = src.indexOf("const " + name + " = {");
  if (start < 0) throw new Error("missing " + name);
  const open = src.indexOf("{", start);
  const end = src.indexOf("\n};", open);
  if (end < 0) throw new Error("unterminated " + name);
  return eval("(" + src.slice(open, end + 2) + ")");
}

function normSpaces(v) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim();
}
function normGerman(v) {
  return normSpaces(v).replace(/[!?.,;:]+$/g, "");
}
function normArabic(v) {
  return normSpaces(v)
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[!?.,;:،؛]+$/g, "");
}
function entryKey(de, art, ar) {
  return normGerman(de) + "|" + art + "|" + normArabic(ar);
}
/* Legacy rows occasionally differ from the scans in punctuation, spacing or
 * the Arabic definite article only ("يرد / يتفاعل" vs "يرد - يتفاعل",
 * "الزميل" vs "زميل"). This looser key is used ONLY to recognise an
 * unambiguous old row for SRS continuity; it never changes the stored gloss
 * and never merges two entries in the new deck. */
function arabicMatchKey(v) {
  return normArabic(v)
    .replace(/[()[\]{}«»"']/g, " ")
    .replace(/[-–—/\\|.,;،؛!?؟:]+/g, " ")
    .replace(/(^|\s)ال(?=\S)/g, "$1")
    .replace(/\s+/g, "");
}
function chapterOrder(k) {
  const i = ["K0"].concat(CHAPTERS).indexOf(k);
  return i < 0 ? 999 : i;
}
function closestChapter(cands, chapter) {
  const target = chapterOrder(chapter);
  return cands.slice().sort(function (a, b) {
    return Math.abs(chapterOrder(a.kap) - target) - Math.abs(chapterOrder(b.kap) - target) ||
      String(a.id).localeCompare(String(b.id));
  })[0];
}
function csvCell(v) {
  return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
}
function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function loadLegacy() {
  const src = fs.readFileSync(SCRIPT, "utf8");
  /* Read the stable id already stored on each row (index 9). Earlier versions
     of this tool recomputed ids from a global counter that included the now
     retired RAW_K0 array; that made every rebuild start at 1 and silently
     detach stored SRS/favourite/status keys. The explicit id is the one the
     runtime actually uses, so it is the only safe source for continuity. */
  const rows = [];
  const seen = new Set();
  let n = 0;
  const chapters = ["K1", "K2", "K3", "K4", "K5", "K6", "K7", "K8", "K9", "K10"]
    .filter(function (kap) { return src.indexOf("const RAW_" + kap + " = [") >= 0; });
  for (const kap of chapters) {
    extractArray(src, "RAW_" + kap).forEach(function (r) {
      /* Exact duplicates are scoped to one chapter, mirroring buildVocab(). */
      const key = kap + "|" + r[0] + "|" + r[1] + "|" + r[2];
      if (seen.has(key)) return;
      seen.add(key);
      n += 1;
      rows.push({
        id: r[9] || ("k" + kap.toLowerCase() + "w" + n),
        kap: kap,
        de: r[0],
        art: r[1],
        ar: r[2],
        pron: r[3] || "",
        type: r[4] || "",
        cat: r[5] || "",
        ex: r[6] || "",
        exAr: r[7] || ""
      });
    });
  }
  const plural = Object.assign({}, extractObject(src, "PLURAL_A"), extractObject(src, "PLURAL_B"));
  const byDe = new Map();
  rows.forEach(function (r) {
    const k = normSpaces(r.de);
    if (!byDe.has(k)) byDe.set(k, []);
    byDe.get(k).push(r);
  });
  /* Every id that exists today is reserved. Removed rows keep their progress
     history unused rather than handing their key to an unrelated new word. */
  const reservedIds = new Set(rows.map(function (r) { return r.id; }));
  return { rows: rows, byDe: byDe, plural: plural, reservedIds: reservedIds };
}

function loadPages() {
  delete require.cache[require.resolve(PAGES_FILE)];
  return require(PAGES_FILE);
}

function realSourceFiles() {
  if (!fs.existsSync(SOURCE_DIR)) return null;
  return fs.readdirSync(SOURCE_DIR)
    .filter(function (n) { return /\.(jpe?g|peg|png|webp|pdf)$/i.test(n); })
    .sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); })
    .map(function (n) {
      const abs = path.join(SOURCE_DIR, n);
      return { name: n, bytes: fs.statSync(abs).size, sha256: sha256(abs) };
    });
}

function main() {
  const legacy = loadLegacy();
  const pages = loadPages();
  const realFiles = realSourceFiles();
  const hardErrors = [];
  const warnings = [];
  const infos = [];

  if (realFiles) {
    const excluded = (Array.isArray(pages.excluded) ? pages.excluded : [])
      .concat(Array.isArray(pages.unrequested) ? pages.unrequested : []);
    const listed = new Set(pages.map(function (p) { return p.file; }));
    const excludedFiles = new Set(excluded.map(function (p) { return p.file; }));
    const actual = new Set(realFiles.map(function (f) { return f.name; }));
    realFiles.forEach(function (f) {
      if (!listed.has(f.name) && !excludedFiles.has(f.name)) {
        hardErrors.push("source file not accounted for: " + f.name);
      }
    });
    pages.forEach(function (p) {
      if (!actual.has(p.file)) hardErrors.push("manifest references missing source file: " + p.file);
    });
    excluded.forEach(function (p) {
      if (!actual.has(p.file)) {
        infos.push("excluded source file absent (not part of the requested mapping): " + p.file);
      }
    });
    const byHash = new Map();
    realFiles.forEach(function (f) {
      if (!byHash.has(f.sha256)) byHash.set(f.sha256, []);
      byHash.get(f.sha256).push(f.name);
    });
    const duplicateGroups = [...byHash.values()].filter(function (g) { return g.length > 1; });
    pages.forEach(function (p) {
      if (p.duplicateOf) {
        const peer = realFiles.find(function (f) { return f.name === p.duplicateOf; });
        const self = realFiles.find(function (f) { return f.name === p.file; });
        if (!peer || !self || peer.sha256 !== self.sha256) {
          hardErrors.push("declared duplicate does not match bytes: " + p.file + " -> " + p.duplicateOf);
        }
      }
    });
    duplicateGroups.forEach(function (g) {
      infos.push("byte-identical source files: " + g.join(" = "));
    });
  } else {
    warnings.push("source directory not available; file/SHA coverage checked against manifest only: " + SOURCE_DIR);
  }

  const entries = [];
  const byKey = new Map();
  const usedOldIds = new Set();
  const pageStats = [];
  const arOverrides = [];
  const arConflicts = [];
  const sameDeArtDifferentAr = [];

  pages.forEach(function (page) {
    if (CHAPTERS.indexOf(page.chapter) < 0) {
      hardErrors.push(page.file + ": invalid chapter " + page.chapter);
    }
    if (page.duplicateOf && (!page.sections || !page.sections.length)) {
      pageStats.push({ file: page.file, page: page.page, chapter: page.chapter, entries: 0, duplicateOf: page.duplicateOf });
      return;
    }
    let count = 0;
    (page.sections || []).forEach(function (section) {
      (section.entries || []).forEach(function (tuple) {
        const de = normSpaces(tuple[0]);
        const art = normSpaces(tuple[1]);
        const type = normSpaces(tuple[2]);
        const cat = normSpaces(tuple[3]);
        const explicitAr = tuple[4] == null ? "" : normSpaces(tuple[4]);
        const explicitPlural = tuple[5] == null ? "" : normSpaces(tuple[5]);
        const note = tuple[6] == null ? "" : normSpaces(tuple[6]);
        /* Optional 8th/9th values: the plain headword/article that stored SRS
           progress under the previous bank. Used only for id lookup, never for
           output, so a source-exact headword such as "neben (A. / D.)" keeps
           the progress of the old "neben" row. */
        const legacyDe = tuple[7] == null ? de : normSpaces(tuple[7]);
        const legacyArt = tuple[8] == null ? art : normSpaces(tuple[8]);
        const keepMeta = page.freshMetadata !== true;

        if (!de) hardErrors.push(page.file + ": empty German headword");
        if (!VALID_ARTICLES.has(art)) hardErrors.push(page.file + " / " + de + ": invalid article " + art);
        if (!VALID_TYPES.has(type)) hardErrors.push(page.file + " / " + de + ": invalid type " + type);
        if (type === "فعل" && art !== "-") hardErrors.push(page.file + " / " + de + ": verb must have article -");
        if (type === "اسم" && art === "-" && /^(der|die|das)\s/i.test(de)) {
          hardErrors.push(page.file + " / " + de + ": article embedded in German headword");
        }

        /* Prefer the exact headword already in the bank so a rebuild never
           changes an id. Only a source rename falls back to the legacy plain
           headword recorded in the transcription. */
        let cands = (legacy.byDe.get(de) || []).filter(function (r) { return r.art === art; });
        if (!cands.length && legacyDe !== de) {
          cands = (legacy.byDe.get(legacyDe) || []).filter(function (r) { return r.art === legacyArt; });
        }
        let chosen = null;
        if (cands.length === 1) {
          chosen = cands[0];
        } else if (cands.length > 1) {
          const byChap = cands.filter(function (r) { return r.kap === page.chapter; });
          const pool = byChap.length ? byChap : cands;
          const byAr = explicitAr ? pool.filter(function (r) {
            return arabicMatchKey(r.ar) === arabicMatchKey(explicitAr);
          }) : [];
          if (byAr.length === 1) chosen = byAr[0];
          else if (byAr.length > 1) chosen = closestChapter(byAr, page.chapter);
          else if (pool.length === 1) chosen = pool[0];
          else if (new Set(pool.map(function (r) { return arabicMatchKey(r.ar); })).size === 1) {
            /* Every legacy candidate carries the same gloss, so copying it
               invents nothing. Prefer the earliest chapter to keep that
               chapter's stored SRS id; later chapters get fresh ids. */
            chosen = pool.slice().sort(function (a, b) {
              return chapterOrder(a.kap) - chapterOrder(b.kap) || String(a.id).localeCompare(String(b.id));
            })[0];
          } else warnings.push(page.file + " / " + de + " (" + art + "): ambiguous legacy match, not reused for progress");
        }
        const ar = explicitAr || (chosen ? normSpaces(chosen.ar) : "");
        if (explicitAr && chosen && normArabic(chosen.ar) !== normArabic(explicitAr)) {
          arConflicts.push({
            de: de, art: art, chapter: page.chapter, source: page.file,
            explicit: explicitAr, legacy: chosen.ar, legacyId: chosen.id
          });
        }
        if (!ar) hardErrors.push(page.file + " / " + de + ": missing Arabic translation");
        if (!explicitAr && chosen) arOverrides.push(de + "|" + art);

        const plural = explicitPlural || legacy.plural[de + "|" + art] || "";

        /* Exact duplicates are scoped to one chapter: the same word may
           legitimately appear in two chapters and must keep both rows. */
        const key = page.chapter + "|" + entryKey(de, art, ar);
        const occ = {
          file: page.file,
          page: page.page,
          chapter: page.chapter,
          heading: page.heading || "",
          chapterBasis: page.chapterBasis || "",
          section: section.name
        };
        if (byKey.has(key)) {
          const existing = byKey.get(key);
          existing.occurrences.push(occ);
          if (plural && !existing.plural) existing.plural = plural;
          if (note && !existing.note) existing.note = note;
          if (chosen && !existing.legacyId && !usedOldIds.has(chosen.id)) {
            existing.legacyId = chosen.id;
            if (keepMeta) {
              existing.pron = chosen.pron || existing.pron;
              existing.ex = chosen.ex || existing.ex;
              existing.exAr = chosen.exAr || existing.exAr;
            }
          }
        } else {
          const entry = {
            de: de,
            art: art,
            ar: ar,
            type: type,
            cat: cat,
            plural: plural,
            note: note,
            kap: page.chapter,
            pron: keepMeta && chosen ? chosen.pron : "",
            ex: keepMeta && chosen ? chosen.ex : "",
            exAr: keepMeta && chosen ? chosen.exAr : "",
            legacyId: chosen ? chosen.id : "",
            occurrences: [occ]
          };
          byKey.set(key, entry);
          entries.push(entry);
        }
        count++;
      });
    });
    pageStats.push({
      file: page.file,
      page: page.page,
      chapter: page.chapter,
      heading: page.heading || "",
      chapterBasis: page.chapterBasis || "",
      entries: count
    });
  });

  /* Duplicate German+article with a different Arabic gloss is either a true
     homonym or a transcription mismatch. Keep both, but list it for review. */
  const byDeArt = new Map();
  entries.forEach(function (e) {
    const k = normGerman(e.de) + "|" + e.art;
    if (!byDeArt.has(k)) byDeArt.set(k, []);
    byDeArt.get(k).push(e);
  });
  byDeArt.forEach(function (group, k) {
    if (group.length > 1) {
      sameDeArtDifferentAr.push({
        key: k,
        entries: group.map(function (e) {
          return { ar: e.ar, chapter: e.kap, source: e.occurrences[0].file };
        })
      });
    }
  });

  /* Assign stable IDs. Reuse a legacy ID only when it is unambiguous and the
     exact German+article row existed in the old bank; otherwise create a
     namespaced new ID. Removed rows keep their SRS history in storage. */
  const idSeen = new Set();
  const chapterSeq = {};
  entries.forEach(function (e) {
    let id = "";
    const candidate = e.legacyId;
    if (candidate && !usedOldIds.has(candidate)) {
      id = candidate;
      usedOldIds.add(candidate);
    }
    if (!id) {
      chapterSeq[e.kap] = (chapterSeq[e.kap] || 0) + 1;
      id = "kb" + e.kap.toLowerCase() + "-" + String(chapterSeq[e.kap]).padStart(3, "0");
      while (usedOldIds.has(id) || idSeen.has(id) || legacy.reservedIds.has(id)) {
        chapterSeq[e.kap] += 1;
        id = "kb" + e.kap.toLowerCase() + "-" + String(chapterSeq[e.kap]).padStart(3, "0");
      }
    }
    if (idSeen.has(id)) hardErrors.push("duplicate id: " + id);
    idSeen.add(id);
    e.id = id;
    delete e.legacyId;
  });

  /* Plural review runs on the deduplicated rows, so a repeated noun that
     carries its plural on another occurrence is not reported as missing. */
  entries.forEach(function (e) {
    if (e.type === "اسم" && e.art !== "-" && !e.plural) {
      warnings.push(e.occurrences[0].file + " / " + e.de + " (" + e.art + "): no plural form in source/legacy map");
    }
  });

  for (const k of CHAPTERS) {
    if (!entries.some(function (e) { return e.kap === k; })) {
      hardErrors.push("empty chapter: " + k);
    }
  }
  if (entries.some(function (e) { return CHAPTERS.indexOf(e.kap) < 0; })) {
    hardErrors.push("entry outside K1-K10");
  }

  const articles = { der: 0, die: 0, das: 0 };
  const types = {};
  const cats = {};
  const chapterCounts = {};
  let verbs = 0;
  let other = 0;
  entries.forEach(function (e) {
    if (e.art === "der" || e.art === "die" || e.art === "das") articles[e.art] += 1;
    if (e.type === "فعل") verbs += 1;
    else if (e.art === "-") other += 1;
    types[e.type] = (types[e.type] || 0) + 1;
    cats[e.cat] = (cats[e.cat] || 0) + 1;
    chapterCounts[e.kap] = (chapterCounts[e.kap] || 0) + 1;
  });

  const report = {
    generatedAt: new Date().toISOString(),
    sourceRoot: SOURCE_DIR,
    sourceFiles: realFiles ? realFiles.map(function (f) { return { name: f.name, bytes: f.bytes, sha256: f.sha256 }; }) : [],
    pagesInspected: pageStats.length,
    contentPages: pageStats.filter(function (p) { return !p.duplicateOf; }).length,
    duplicatePages: pageStats.filter(function (p) { return p.duplicateOf; }).map(function (p) { return { file: p.file, duplicateOf: p.duplicateOf, chapter: p.chapter }; }),
    pageStats: pageStats,
    rawEntries: pageStats.reduce(function (a, p) { return a + (p.entries || 0); }, 0),
    uniqueEntries: entries.length,
    duplicatesRemoved: pageStats.reduce(function (a, p) { return a + (p.entries || 0); }, 0) - entries.length,
    chapterCounts: chapterCounts,
    articleCounts: articles,
    verbCount: verbs,
    otherCount: other,
    typeCounts: types,
    categoryCounts: cats,
    legacyMatchedIds: usedOldIds.size,
    legacyArabicReused: arOverrides.length,
    legacyArabicConflicts: arConflicts,
    sameGermanDifferentArabic: sameDeArtDifferentAr,
    hardErrors: hardErrors,
    warnings: warnings,
    infos: infos
  };

  console.log(JSON.stringify({
    pagesInspected: report.pagesInspected,
    contentPages: report.contentPages,
    rawEntries: report.rawEntries,
    uniqueEntries: report.uniqueEntries,
    duplicatesRemoved: report.duplicatesRemoved,
    chapterCounts: report.chapterCounts,
    articleCounts: report.articleCounts,
    verbCount: report.verbCount,
    otherCount: report.otherCount,
    legacyMatchedIds: report.legacyMatchedIds,
    hardErrors: hardErrors.length,
    warnings: warnings.length,
    sameGermanDifferentArabic: sameDeArtDifferentAr.length
  }, null, 2));

  if (hardErrors.length) {
    console.error("\nHARD ERRORS:");
    hardErrors.forEach(function (e) { console.error(" - " + e); });
  }
  if (warnings.length) {
    console.warn("\nWARNINGS (" + warnings.length + "):");
    warnings.slice(0, 40).forEach(function (w) { console.warn(" - " + w); });
    if (warnings.length > 40) console.warn(" ... " + (warnings.length - 40) + " more");
  }
  if (sameDeArtDifferentAr.length) {
    console.warn("\nSAME GERMAN+ARTICLE, DIFFERENT ARABIC:");
    sameDeArtDifferentAr.forEach(function (g) {
      console.warn(" - " + g.key + " => " + g.entries.map(function (e) {
        return e.chapter + ":" + e.ar + " (" + e.source + ")";
      }).join(" || "));
    });
  }

  if (hardErrors.length || (STRICT && warnings.length)) {
    process.exitCode = 1;
    if (!CHECK_ONLY) console.error("\nNo files written because validation failed.");
    return;
  }
  if (CHECK_ONLY) {
    console.log("\nCHECK ONLY: validation passed; no files written.");
    return;
  }

  fs.writeFileSync(OUT_REPORT, JSON.stringify(report, null, 2) + "\n", "utf8");

  /* Compact runtime rows: [de, art, ar, pron, type, cat, ex, exAr, plural, id].
     The explicit id keeps browser SRS/favourite keys stable when rows move. */
  const rawRows = {};
  CHAPTERS.forEach(function (k) { rawRows[k] = []; });
  entries.forEach(function (e) {
    rawRows[e.kap].push([e.de, e.art, e.ar, e.pron || "", e.type, e.cat, e.ex || "", e.exAr || "", e.plural || "", e.id]);
  });
  const rawArrayText = function (k) {
    return "const RAW_" + k + " = [\n" + rawRows[k].map(function (r) {
      return JSON.stringify(r);
    }).join(",\n") + "\n];";
  };
  const rawModule = [
    "\"use strict\";",
    "/* AUTO-GENERATED by tools/build-flash-book-vocab.js - do not edit by hand.",
    " * Source transcription: audit/flash-book-pages.js",
    " * Row: [de, art, ar, pron, type, cat, ex, exAr, plural, id]",
    " */",
    "module.exports = {",
    CHAPTERS.map(function (k) {
      return "  RAW_" + k + ": " + JSON.stringify(rawRows[k], null, 1).replace(/\n/g, "\n  ");
    }).join(",\n"),
    "};",
    ""
  ].join("\n");
  fs.writeFileSync(OUT_RAW, rawModule, "utf8");

  if (WRITE_SCRIPT) {
    const startMarker = "/* ===== DM-ACTIVE-BANK-START (generated by tools/build-flash-book-vocab.js) ===== */";
    const endMarker = "/* ===== DM-ACTIVE-BANK-END ===== */";
    const script = fs.readFileSync(SCRIPT, "utf8");
    const a = script.indexOf(startMarker);
    const b = script.indexOf(endMarker, a);
    if (a < 0 || b < 0) throw new Error("active bank markers not found in client/script.js");
    const body = [
      startMarker,
      "/* ============================================================",
      "   بيانات الكلمات النشطة - ACTIVE BANK",
      "   المصدر النشط للبطاقات هو RAW_K1..RAW_K10 أدناه، مأخوذة حرفيًا من",
      "   صور المستخدم 1,2,3,4,8,9,10,11 (2),12,13,16,17,18,19,20,21,22,23,25,26,29.",
      "   ملف client/flash-book-vocab.js محفوظ كبيانات مرشحة للمراجعة فقط:",
      "   غير محمّل في أي صفحة ولا يدخل بطاقات SRS.",
      "   الصيغة: [الكلمة, الأداة, المعنى, النطق, النوع, التصنيف,",
      "            (مثال), (ترجمته), (الجمع), (المعرّف الثابت)]",
      "   ============================================================ */",
      CHAPTERS.map(rawArrayText).join("\n\n")
    ].join("\n");
    fs.writeFileSync(SCRIPT, script.slice(0, a) + body + "\n" + script.slice(b), "utf8");
    console.log("WROTE client/script.js (RAW_K1..RAW_K10)");
  }

  const manifestEntries = entries.map(function (e, i) {
    return {
      n: i + 1,
      id: e.id,
      de: e.de,
      article: e.art,
      arabic: e.ar,
      type: e.type,
      category: e.cat,
      plural: e.plural,
      chapter: e.kap,
      note: e.note,
      source: e.occurrences[0],
      occurrences: e.occurrences
    };
  });
  const manifest = {
    schema: "deutsch-master.flash-book.v1",
    generatedAt: report.generatedAt,
    sourceRoot: SOURCE_DIR,
    chapters: CHAPTERS,
    totals: {
      entries: entries.length,
      chapters: chapterCounts,
      articles: articles,
      verbs: verbs,
      other: other,
      types: types,
      categories: cats
    },
    pages: pageStats,
    entries: manifestEntries
  };
  fs.writeFileSync(OUT_MANIFEST_JSON, JSON.stringify(manifest, null, 2) + "\n", "utf8");

  const csv = ["n,id,de,article,arabic,type,category,plural,chapter,source_file,source_page,source_section,all_sources,note"]
    .concat(manifestEntries.map(function (e) {
      return [
        e.n, e.id, e.de, e.article, e.arabic, e.type, e.category, e.plural, e.chapter,
        e.source.file, e.source.page, e.source.section,
        e.occurrences.map(function (o) { return o.file + ":" + o.section; }).join(" | "),
        e.note
      ].map(csvCell).join(",");
    }))
    .join("\n") + "\n";
  fs.writeFileSync(OUT_MANIFEST_CSV, csv, "utf8");

  const module = [
    "/* AUTO-GENERATED by tools/build-flash-book-vocab.js",
    " * Source transcription: audit/flash-book-pages.js",
    " * Source scans: C:\\Users\\mosab\\Pictures\\doutsch (supplied page images; see manifest)",
    " * Do not edit by hand: edit the page transcription and regenerate.",
    " */",
    "(function () {",
    "  \"use strict\";",
    "  window.DM_BOOK_VOCAB = " + JSON.stringify({
      schema: "deutsch-master.flash-book.v1",
      generatedAt: report.generatedAt,
      chapters: CHAPTERS,
      entries: entries.map(function (e) {
        return {
          id: e.id, de: e.de, art: e.art, ar: e.ar, type: e.type, cat: e.cat,
          plural: e.plural, note: e.note, kap: e.kap,
          pron: e.pron, ex: e.ex, exAr: e.exAr,
          src: {
            file: e.occurrences[0].file,
            page: e.occurrences[0].page,
            heading: e.occurrences[0].heading,
            section: e.occurrences[0].section,
            chapterBasis: e.occurrences[0].chapterBasis
          },
          occurrences: e.occurrences
        };
      })
    }, null, 1) + ";",
    "})();",
    ""
  ].join("\n");
  fs.writeFileSync(OUT_MODULE, module, "utf8");

  console.log("\nWROTE " + path.relative(ROOT, OUT_MODULE));
  console.log("WROTE " + path.relative(ROOT, OUT_RAW));
  console.log("WROTE " + path.relative(ROOT, OUT_MANIFEST_JSON));
  console.log("WROTE " + path.relative(ROOT, OUT_MANIFEST_CSV));
  console.log("WROTE " + path.relative(ROOT, OUT_REPORT));
}

main();
