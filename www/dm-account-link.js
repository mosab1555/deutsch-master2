/* Deutsch Master — learner account linking (separate from normal sign-in).
 *
 * Provides two explicit migration actions for an ALREADY authenticated
 * learner account:
 *   1. Link a Google identity to the existing auth user (UUID preserved).
 *      This never creates a new account and never matches by email.
 *   2. Redeem an Academy manager-issued, single-use claim code through the
 *      Production bridge. The bridge derives the learner UUID from the
 *      validated JWT; this client never sends a user id.
 *
 * Safety:
 *   - Raw claim codes are never persisted, logged, put in a URL, or placed in
 *     an error message. The input is cleared immediately after submit.
 *   - The bridge endpoint is derived from the public Supabase project URL (or
 *     an explicit public override). No service-role key or shared secret is
 *     referenced here.
 *   - All messages are rendered with textContent, never innerHTML.
 */
"use strict";

(function () {
  if (typeof window === "undefined") return;
  if (!document.getElementById("page-account-link")) return;

  var busy = false;
  var lastStatus = { linked: false, code: null };
  var renderedUserId;

  function el(id) { return document.getElementById(id); }
  function tr(key, fallback) {
    try {
      var f = window.t;
      if (typeof f === "function") {
        var v = f(key);
        if (v && v !== key) return v;
      }
    } catch (e) {}
    return fallback;
  }
  function policy() {
    try { return window.DMAuthPolicy || null; } catch (e) { return null; }
  }
  function bridgeUrl() {
    try {
      var P = policy();
      if (P && typeof P.resolveBridgeUrl === "function") {
        return P.resolveBridgeUrl(window.DM_AUTH_POLICY || null);
      }
    } catch (e) {}
    return null;
  }
  function msg(text, kind) {
    var n = el("accountLinkMsg");
    if (!n) return;
    n.textContent = text || "";
    n.setAttribute("data-kind", kind || "info");
  }
  function tokenOf() {
    return new Promise(function (resolve) {
      try {
        var A = window.AuthModule;
        var client = A && typeof A.getClient === "function" ? A.getClient() : null;
        if (!client || !client.auth || typeof client.auth.getSession !== "function") return resolve(null);
        client.auth.getSession().then(function (r) {
          var s = r && r.data ? r.data.session : null;
          resolve(s && s.access_token ? s.access_token : null);
        }).catch(function () { resolve(null); });
      } catch (e) { resolve(null); }
    });
  }

  function googleLinked() {
    try {
      var A = window.AuthModule;
      return !!(A && typeof A.hasGoogleIdentity === "function" && A.hasGoogleIdentity());
    } catch (e) { return false; }
  }

  function render() {
    var box = el("accountLinkBox");
    if (!box) return;
    var A = window.AuthModule;
    var user = null;
    try { user = A && typeof A.getUser === "function" ? A.getUser() : null; } catch (e) {}
    renderedUserId = user && user.id ? String(user.id) : null;
    box.textContent = "";

    var intro = document.createElement("p");
    intro.className = "muted";
    intro.textContent = tr("al_intro", "اربط حسابك الحالي بـ Google أو أدخل رمز الربط الذي سلّمك إياه مدير الأكاديمية. لا تُنشئ هذه الصفحة حسابًا جديدًا ولا تحذف تقدمك.");
    box.appendChild(intro);

    if (!user) {
      var signin = document.createElement("p");
      signin.className = "muted";
      signin.textContent = tr("al_signin_first", "سجّل الدخول أولًا بحسابك الحالي. بعد تسجيل الدخول يمكنك ربط Google أو إدخال رمز الأكاديمية.");
      box.appendChild(signin);
      return;
    }

    var idLine = document.createElement("p");
    idLine.className = "muted";
    idLine.dir = "ltr";
    idLine.textContent = tr("al_account_label", "Learner account: ") + String(user.id || "");
    box.appendChild(idLine);

    var googleBox = document.createElement("div");
    googleBox.className = "panel glass";
    var gh = document.createElement("h4");
    gh.textContent = tr("al_google_title", "حساب Google");
    googleBox.appendChild(gh);
    var gp = document.createElement("p");
    gp.className = "muted";
    gp.textContent = googleLinked()
      ? tr("al_google_linked_desc", "Google مرتبط بهذا الحساب بالفعل. UUID وتقدمك محفوظان.")
      : tr("al_google_not_linked_desc", "إن كان هذا الحساب قديمًا (بريد/هاتف/Facebook)، اربط Google به الآن للحفاظ على نفس UUID وتقدمك. لا تُنشئ حسابًا جديدًا.");
    googleBox.appendChild(gp);
    var linkBtn = document.createElement("button");
    linkBtn.type = "button";
    linkBtn.className = "btn btn-google";
    linkBtn.id = "accountLinkGoogle";
    linkBtn.textContent = googleLinked()
      ? tr("al_google_linked_btn", "Google مرتبط ✓")
      : tr("al_google_link_btn", "ربط Google بهذا الحساب");
    linkBtn.disabled = googleLinked() || busy;
    linkBtn.addEventListener("click", function () {
      if (busy || googleLinked()) return;
      var promise = window.AuthModule && typeof window.AuthModule.linkGoogleIdentity === "function"
        ? window.AuthModule.linkGoogleIdentity() : null;
      if (!promise || typeof promise.then !== "function") {
        msg(tr("al_google_start_err", "تعذر بدء ربط Google. تحقق من اتصالك ثم أعد المحاولة."), "err");
        return;
      }
      msg(tr("al_google_opening", "جارٍ فتح Google…"), "info");
      promise.then(function (r) {
        if (r && r.error) {
          var text = "";
          try { text = String(r.error.message || r.error.msg || r.error || ""); } catch (e) {}
          if (/already|exists|linked/i.test(text)) {
            msg(tr("al_google_exists", "هذا الحساب مرتبط بـ Google أو الهوية موجودة مسبقًا. أعد تحميل الصفحة للتحقق."), "warn");
          } else if (/manual|disabled|not enabled/i.test(text)) {
            msg(tr("al_google_disabled", "ربط الهويات غير مفعّل في مشروع Supabase. هذا إعداد لوحة تحكم يفعّله مالك المشروع بعد المراجعة."), "warn");
          } else {
            msg(tr("al_google_fail", "تعذر ربط Google. لم يُحذف حسابك ولم يتغير تقدمك. حاول لاحقًا أو تواصل مع الدعم."), "err");
          }
        } else {
          msg(tr("al_google_started", "تم بدء ربط Google. أكمل الموافقة ثم ارجع إلى التطبيق."), "ok");
        }
      }).catch(function () { msg(tr("al_google_retry", "تعذر ربط Google. حاول مرة أخرى."), "err"); });
    });
    googleBox.appendChild(linkBtn);
    box.appendChild(googleBox);

    var claimBox = document.createElement("div");
    claimBox.className = "panel glass";
    var ch = document.createElement("h4");
    ch.textContent = tr("al_code_title", "رمز ربط الأكاديمية");
    claimBox.appendChild(ch);
    var cp = document.createElement("p");
    cp.className = "muted";
    cp.textContent = tr("al_code_desc", "رمز خاص لمرة واحدة يصدره مدير الأكاديمية لربط عضويتك الدراسية بهذا الحساب. الرمز ليس كلمة مرور ولا يمنح أي دور أو تسجيلًا.");
    claimBox.appendChild(cp);
    var input = document.createElement("input");
    input.id = "academyClaimCode";
    input.className = "full-input";
    input.dir = "ltr";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.maxLength = 13;
    input.placeholder = "XXXXXX-XXXXXX";
    claimBox.appendChild(input);
    var submit = document.createElement("button");
    submit.type = "button";
    submit.className = "btn btn-primary";
    submit.id = "academyClaimSubmit";
    submit.textContent = tr("al_claim_btn", "ربط الحساب");
    submit.addEventListener("click", function () {
      if (busy) return;
      var raw = String(input.value || "").trim().toUpperCase();
      input.value = "";
      if (!/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(raw)) {
        msg(tr("al_code_invalid", "رمز الربط غير صالح. تحقق من الصيغة XXXXXX-XXXXXX."), "err");
        return;
      }
      var url = bridgeUrl();
      if (!url) {
        msg(tr("al_code_unavailable", "خدمة الربط غير مهيأة في هذا البناء. اطلب من مالك المنصة تفعيلها."), "warn");
        return;
      }
      busy = true;
      submit.disabled = true;
      msg(tr("al_code_checking", "جارٍ التحقق من الرمز…"), "info");
      tokenOf().then(function (token) {
        if (!token) {
          busy = false; submit.disabled = false;
          msg(tr("al_session_expired", "انتهت الجلسة. سجّل الدخول من جديد ثم أعد المحاولة."), "err");
          return null;
        }
        return fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json", "authorization": "Bearer " + token },
          body: JSON.stringify({ action: "claim", code: raw })
        }).then(function (res) {
          return res.json().then(function (body) {
            return { status: res.status, body: body || {} };
          }).catch(function () { return { status: res.status, body: {} }; });
        });
      }).then(function (out) {
        busy = false; submit.disabled = false;
        if (!out) return;
        var b = out.body || {};
        var code = String(b.code || "");
        if (out.status >= 200 && out.status < 300 && (b.ok === true || b.linked === true)) {
          lastStatus = { linked: true, code: "LINKED" };
          msg(b.alreadyLinked
            ? tr("al_already", "هذا الحساب مرتبط بالأكاديمية بالفعل.")
            : tr("al_linked", "تم ربط حسابك بعضوية الأكاديمية. لا يمكن استخدام الرمز مرة أخرى."), "ok");
        } else if (code === "LINK_EXPIRED") {
          msg(tr("al_code_expired", "انتهت صلاحية الرمز. اطلب من مدير الأكاديمية إصدار رمز جديد."), "err");
        } else if (code === "LINK_USED") {
          msg(tr("al_code_used", "هذا الرمز مستخدم بالفعل. اطلب رمزًا جديدًا من مدير الأكاديمية."), "err");
        } else if (code === "LINK_ACCOUNT_CONFLICT" || code === "LINK_DUPLICATE") {
          msg(tr("al_code_conflict", "هذه العضوية مرتبطة بحساب آخر. لم يُستهلك الرمز ولم تتغير عضويتك — تواصل مع مدير الأكاديمية."), "err");
        } else if (out.status === 401) {
          msg(tr("al_session_signin", "انتهت الجلسة. سجّل الدخول من جديد."), "err");
        } else if (out.status === 429) {
          msg(tr("al_rate_limited", "محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة."), "warn");
        } else if (out.status === 503) {
          msg(tr("al_bridge_down", "خدمة الربط غير متاحة حاليًا. لم يتغير أي شيء."), "warn");
        } else {
          msg(tr("al_code_rejected", "رمز الربط غير صالح أو غير قابل للاستخدام. لم يتغير أي شيء."), "err");
        }
      }).catch(function () {
        busy = false; submit.disabled = false;
        msg(tr("al_network", "تعذر الاتصال بخدمة الربط. لم يتغير أي شيء. حاول لاحقًا."), "err");
      });
    });
    claimBox.appendChild(submit);
    box.appendChild(claimBox);

    var note = document.createElement("div");
    note.id = "accountLinkMsg";
    note.className = "auth-message";
    note.setAttribute("role", "status");
    note.setAttribute("aria-live", "polite");
    box.appendChild(note);
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    render();
    try {
      if (window.AuthModule && typeof window.AuthModule.addAuthStateListener === "function") {
        window.AuthModule.addAuthStateListener(function () {
          var id = null;
          try {
            var u = window.AuthModule.getUser ? window.AuthModule.getUser() : null;
            id = u && u.id ? String(u.id) : null;
          } catch (e) {}
          // Token refreshes must not wipe a claim code the learner is typing.
          if (id !== renderedUserId) render();
        });
      }
    } catch (e) {}
    try {
      var sel = document.getElementById("langSel");
      if (sel) sel.addEventListener("change", function () { render(); });
    } catch (e) {}
  });

  try {
    window.DMAccountLink = {
      render: render,
      getLastStatus: function () { return { linked: lastStatus.linked, code: lastStatus.code }; }
    };
  } catch (e) {}
})();
