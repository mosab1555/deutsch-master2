/* Deutsch Master — learner authentication policy (build/runtime switch).
 *
 * Modes:
 *   "transition"  — Google is the primary learner sign-in. Legacy methods
 *                   (email/password, signup, recovery, Facebook, phone OTP)
 *                   stay reachable behind an explicit, separate migration
 *                   section so existing accounts can keep accessing and
 *                   linking their original identity. This is the default.
 *   "google_only" — the normal learner sign-in surface exposes Google only.
 *                   Legacy methods are not rendered/visible. This mode must
 *                   only be enabled after the identity inventory, Google
 *                   identity linking, and rollback criteria in
 *                   docs/academy/GOOGLE_ONLY_ACADEMY_FIRST_RELEASE.md pass.
 *
 * The mode is NOT a security boundary and does NOT disable Supabase
 * providers. Provider shutdown is a dashboard operation performed only after
 * the migration checklist is complete.
 *
 * Optional overrides (window.DM_AUTH_POLICY, injected before this file):
 *   { mode, academyBridgeUrl }
 * academyBridgeUrl is a public Edge Function endpoint only; never put a
 * service-role key or shared secret in this file.
 */
"use strict";

(function () {
  var MODES = ["transition", "google_only"];
  var DEFAULTS = { mode: "transition", academyBridgeUrl: "" };

  function normalizeMode(value) {
    try {
      var m = String(value == null ? "" : value).trim().toLowerCase();
      return MODES.indexOf(m) >= 0 ? m : "transition";
    } catch (e) { return "transition"; }
  }

  function isGoogleOnly(policy) {
    try { return normalizeMode(policy && policy.mode) === "google_only"; }
    catch (e) { return false; }
  }

  function legacyVisible(policy) {
    return !isGoogleOnly(policy);
  }

  function readPolicy() {
    var raw = {};
    try { if (window.DM_AUTH_POLICY && typeof window.DM_AUTH_POLICY === "object") raw = window.DM_AUTH_POLICY; } catch (e) {}
    var out = { mode: normalizeMode(raw.mode), academyBridgeUrl: "" };
    try {
      if (typeof raw.academyBridgeUrl === "string" && raw.academyBridgeUrl.trim()) {
        out.academyBridgeUrl = raw.academyBridgeUrl.trim();
      }
    } catch (e2) {}
    return out;
  }

  function safeBridgeUrl(raw) {
    try {
      var s = String(raw == null ? "" : raw).trim();
      if (!s || s.length > 300) return null;
      if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/functions\/v1\/[a-z0-9-]+$/i.test(s)) return null;
      return s;
    } catch (e) { return null; }
  }

  // Prefer an explicit injected endpoint; otherwise derive the conventional
  // project endpoint from the learner Supabase config (public URL only).
  function resolveBridgeUrl(policy) {
    try {
      var explicit = safeBridgeUrl(policy && policy.academyBridgeUrl);
      if (explicit) return explicit;
      var cfgUrl = "";
      try { cfgUrl = String(window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url || "").trim(); } catch (e) {}
      var m = cfgUrl.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co\/?$/i);
      if (!m) return null;
      return "https://" + String(m[1]).toLowerCase() + ".supabase.co/functions/v1/academy-prod-bridge";
    } catch (e2) { return null; }
  }

  var effective = readPolicy();
  try { window.DM_AUTH_POLICY = effective; } catch (e) {}

  var API = {
    MODES: MODES.slice(),
    DEFAULTS: { mode: DEFAULTS.mode, academyBridgeUrl: DEFAULTS.academyBridgeUrl },
    normalizeMode: normalizeMode,
    isGoogleOnly: isGoogleOnly,
    legacyVisible: legacyVisible,
    resolveBridgeUrl: resolveBridgeUrl,
    safeBridgeUrl: safeBridgeUrl,
    getPolicy: function () { return { mode: effective.mode, academyBridgeUrl: effective.academyBridgeUrl }; }
  };

  try { window.DMAuthPolicy = API; } catch (e2) {}
  try { if (typeof globalThis !== "undefined") globalThis.DMAuthPolicy = API; } catch (e3) {}
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
