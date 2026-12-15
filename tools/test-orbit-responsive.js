/* Orbit responsiveness regression (live-site audit Defect 3).
 *
 * The absolute orbit used fixed 78px nodes on a square capped at 430px:
 * vertical offsets (11%/18%) are smaller than the node diameter fraction
 * (78/430 = 18.1%), so nodes overlapped and clipped labels whenever the
 * hero column shrank — well above the old 640px static-layout breakpoint.
 * Fix: fluid node sizing + static grid fallback at max-width:920px, with
 * the desktop absolute orbit and the 640px behaviour preserved.
 *
 * Run: node tools/test-orbit-responsive.js (from project root)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(ROOT, "client", "home.css"), "utf8");

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log("PASS " + name); }
  else { fail++; console.log("FAIL " + name + (extra ? " [" + extra + "]" : "")); }
}

/* Desktop layout preserved above the breakpoint. */
check("O1 desktop orbit container preserved (aspect-ratio square)",
  /\.cmd-orbit\{position:relative;width:min\(430px,100%\);aspect-ratio:1/.test(css));
check("O2 base nodes still absolutely positioned (desktop orbit intact)",
  /\.orbit-node\{position:absolute/.test(css));
check("O3 node size is fluid (min(78px,26%) + aspect-ratio), not fixed px",
  /\.orbit-node\{[^}]*width:min\(78px,26%\);height:auto;aspect-ratio:1/.test(css));
check("O4 n0/n3 centering tracks the fluid node width",
  /\.orbit-node\.n0\{[^}]*calc\(50% - min\(39px,13%\)\)/.test(css) &&
  /\.orbit-node\.n3\{[^}]*calc\(50% - min\(39px,13%\)\)/.test(css));

/* Static grid fallback kicks in at 920px (covers 912px audit viewport). */
const m920 = /@media\(max-width:920px\)\{([\s\S]*?)\n\}/.exec(css);
check("O5 920px breakpoint exists", !!m920);
check("O6 at <=920px nodes container becomes static grid (no overlap possible)",
  !!m920 && /\.orbit-nodes\{position:static;display:grid;grid-template-columns:1fr 1fr/.test(m920[1]));
check("O7 at <=920px nodes become static full-width rows",
  !!m920 && /\.orbit-node\{position:static;width:100%/.test(m920[1]));

/* Smaller-screen behaviour intact: the original 640px block still exists
   and still carries its own orbit rules. */
const m640 = /@media\(max-width:640px\)\{([\s\S]*?)\n\}/.exec(css);
check("O8 640px breakpoint still present with orbit grid rules",
  !!m640 && /\.orbit-nodes\{position:static/.test(m640[1]) && /\.cmd-orbit\{aspect-ratio:auto/.test(m640[1]));

console.log("----");
console.log(`TOTAL pass=${pass} fail=${fail} RESULT: ${fail ? "FAIL" : "PASS"}`);
process.exit(fail ? 1 : 0);
