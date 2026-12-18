/* Deutsch Master — Academy Portal UI (additive, fail-closed).
 *
 * Renders the functional academy administration + teacher experience inside
 * client/academy.html WITHOUT touching the learner application: learner
 * pages, script.js, progress, sync, and guest isolation are never modified
 * here. Every control is wired to AcademyCore (fail-closed target gate) with
 * identity from the dedicated Academy session (AcademyAuth) — never the
 * Production learner auth;
 * when the migration is not applied, the portal shows an honest setup status
 * and disables writes instead of pretending success. No invented grades,
 * attendance, or engagement metrics: reports derive only from
 * user_progress.state via AcademyCore.aggregateProgress with explicit empty
 * states. Bounded requests everywhere (PAGE_SIZE pagination, single-student
 * progress fetches for the visible page only).
 */
"use strict";

(function () {
"use strict";

/* Additive portal chrome translations (same I18N system as study.js; merged
   at load when I18N exists; check-translations.js merges this block
   statically like labsx/adv/reference/howto). */
try {
  if (typeof I18N !== "undefined" && I18N && I18N.ar && I18N.en && I18N.de) {
    Object.assign(I18N.ar, {acad_nav_grp:"🏫 بوابة الأكاديمية",acad_nav_overview:"نظرة الأكاديمية",acad_nav_settings:"الملف والإعدادات",acad_nav_teachers:"المعلمون والأعضاء",acad_nav_classes:"الفصول",acad_nav_enroll:"التسجيل",acad_nav_teacher:"لوحة المعلم",acad_sec_overview:"🏫 نظرة الأكاديمية",acad_refresh:"🔄 تحديث",acad_summary:"الملخص",acad_scope1_t:"نطاق البوابة (بصدق)",acad_scope1_d:"إدارة الأكاديمية والفصول والتسجيل ولوحة المعلم تعمل ببيانات حقيقية عند تهيئة اتصال الأكاديمية المعتمد. الدفع والشهادات والنطاقات المخصصة خارج النطاق. المحتوى غير معتمد بعد، والامتحانات داخلية.",acad_sec_settings:"⚙️ الملف والإعدادات",acad_sec_teachers:"🧑‍🏫 المعلمون والأعضاء",acad_sec_classes:"🏷️ الفصول",acad_sec_enroll:"🎓 التسجيل",acad_sec_teacher:"📊 لوحة المعلم",acad_access_denied_title:"⛔ وصول غير مصرّح",acad_access_denied_msg:"هذه الصفحة متاحة لموظفي الأكاديمية فقط. يمكنك العودة إلى التطبيق التعليمي.",acad_return_learning:"العودة إلى التعلم"});
    Object.assign(I18N.en, {acad_nav_grp:"🏫 Academy portal",acad_nav_overview:"Academy overview",acad_nav_settings:"Profile and settings",acad_nav_teachers:"Teachers and members",acad_nav_classes:"Classes",acad_nav_enroll:"Enrollment",acad_nav_teacher:"Teacher dashboard",acad_sec_overview:"🏫 Academy overview",acad_refresh:"Refresh",acad_summary:"Summary",acad_scope1_t:"Portal scope (honest)",acad_scope1_d:"Academy, class, enrollment, and teacher sections run on real data once the approved Academy connection is configured. Payments, certificates, and custom domains are out of scope. Content is unreviewed; exams are internal.",acad_sec_settings:"Profile and settings",acad_sec_teachers:"Teachers and members",acad_sec_classes:"Classes",acad_sec_enroll:"Enrollment",acad_sec_teacher:"Teacher dashboard",acad_access_denied_title:"⛔ Access denied",acad_access_denied_msg:"This page is available to academy staff only. You can return to the learning app.",acad_return_learning:"Return to learning"});
    Object.assign(I18N.de, {acad_nav_grp:"🏫 Akademie-Portal",acad_nav_overview:"Akademie-Ueberblick",acad_nav_settings:"Profil und Einstellungen",acad_nav_teachers:"Lehrer und Mitglieder",acad_nav_classes:"Klassen",acad_nav_enroll:"Einschreibung",acad_nav_teacher:"Lehrer-Dashboard",acad_sec_overview:"🏫 Akademie-Ueberblick",acad_refresh:"Aktualisieren",acad_summary:"Ueberblick",acad_scope1_t:"Portal-Umfang (ehrlich)",acad_scope1_d:"Akademie-, Klassen-, Einschreibungs- und Lehrerbereiche nutzen echte Daten, sobald die freigegebene Akademie-Verbindung konfiguriert ist. Zahlungen, Zertifikate und Custom-Domains sind ausgenommen. Inhalte ungeprueft; Pruefungen intern.",acad_sec_settings:"Profil und Einstellungen",acad_sec_teachers:"Lehrer und Mitglieder",acad_sec_classes:"Klassen",acad_sec_enroll:"Einschreibung",acad_sec_teacher:"Lehrer-Dashboard",acad_access_denied_title:"⛔ Zugriff verweigert",acad_access_denied_msg:"Diese Seite ist nur für Akademie-Mitarbeiter verfügbar. Du kannst zur Lern-App zurückkehren.",acad_return_learning:"Zurück zum Lernen"});
  }
} catch (e) {}

  if (typeof window === "undefined") return;

  var S = {
    setup: null, user: null, memberships: [], currentAcademy: null, role: null,
    access: null, verified: false,
    overview: { page: 1 }, teachers: { page: 1, search: "" }, classes: { page: 1, search: "" },
    enroll: { classId: null, page: 1 }, teacherDash: { classId: null, page: 1, detail: null }
  };

  function esc(s) {
    var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return map[c]; });
  }
  function lang() {
    try {
      var L = (typeof uilang === "function") ? uilang() : ((window.S && window.S.uiLang) || "ar");
      if (L === "en" || L === "de") return L;
    } catch (e) {}
    return "ar";
  }
  // Minimal portal strings (portal-only; learner I18N in study.js untouched).
  var STR = {
    ar: {
      setupOk: "🟢 قاعدة بيانات الأكاديمية جاهزة ومتصلة.",
      setupMissing: "🟡 قاعدة بيانات الأكاديمية غير مُهيأة بعد: لم يُطبَّق ملف الترحيل على Supabase. القراءة والكتابة معطلة هنا — راجع تقرير المرحلة.",
      targetDisabled: "🚫 بوابة الأكاديمية معطلة على هذا النشر: هذا النشر يستخدم مشروع الإنتاج لتطبيق المتعلم، وجداول الأكاديمية لا تُستخدم عبر الإنتاج أبدًا. يلزم اتصال أكاديمية منفصل ومعتمد — وهو غير مُكوَّن هنا. تطبيق المتعلم يعمل بشكل طبيعي.",
      noSupabase: "⚠️ Supabase غير مُهيأ في هذا المتصفح: التطبيق يعمل دون اتصال، وبوابة الأكاديمية للعرض فقط.",
      signin: "سجّل الدخول بحساب الأكاديمية أعلاه لاستخدام البوابة. وضع الضيف لا يملك صلاحيات إدارية.",
      acadAuthTitle: "تسجيل دخول الأكاديمية",
      acadEmailPh: "البريد الإلكتروني للأكاديمية",
      acadPassPh: "كلمة المرور",
      acadSignIn: "تسجيل الدخول",
      acadSignOut: "تسجيل الخروج من الأكاديمية",
      acadSignedInAs: "مسجّل الدخول بصفة:",
      acadSigninRequired: "سجّل الدخول بحساب أكاديمية مُعدّ من المشغّل لاستخدام البوابة. الحسابات تُنشأ من المشغّل فقط — لا يوجد تسجيل ذاتي.",
      acadInconsistent: "اتصال الأكاديمية غير متسق: هدف العميل لا يطابق الهدف المُكوَّن. لا تُنفَّذ أي استعلامات.",
      acadInvalidCredentials: "بيانات دخول الأكاديمية غير صحيحة: تحقق من البريد الإلكتروني وكلمة المرور.",
      acadDenied: "مرفوض: ليس لديك صلاحية لهذا الإجراء في الأكاديمية.",
      acadAccessDeniedTitle: "⛔ وصول غير مصرّح",
      acadAccessDeniedMsg: "هذه الصفحة متاحة لموظفي الأكاديمية فقط. يمكنك العودة إلى التطبيق التعليمي.",
      acadReturnLearning: "العودة إلى التعلم",
      noMember: "لا توجد عضوية أكاديمية لحسابك بعد. اطلب من مالك المنصة أو مدير الأكاديمية إضافتك عبر User ID.",
      myId: "معرّف المستخدم الخاص بك (انسخه وأرسله للمدير):",
      overview: "نظرة عامة", settings: "الملف والإعدادات", teachers: "المعلمون والأعضاء",
      classes: "الفصول", enroll: "التسجيل", teacherDash: "لوحة المعلم",
      acadAiTitle:"🤖 مساعد AI للمدرس",acadAiDesc:"أنشئ خطط دروس وأوراق عمل وأنشطة ومعايير تقييم. الخدمة منفصلة عن حساب المتعلم.",acadAiTaskLesson:"خطة درس",acadAiTaskWorksheet:"ورقة عمل",acadAiTaskActivity:"نشاط صفي",acadAiTaskRubric:"معيار تقييم",acadAiTaskGrammar:"شرح قاعدة",acadAiTaskTutor:"اسأل مساعد المدرس",acadAiLevel:"المستوى",acadAiPrompt:"اكتب المطلوب التعليمي دون بيانات تعريفية عن الطلاب...",acadAiRun:"إنشاء المادة",acadAiBusy:"جارٍ إعداد المادة التعليمية…",acadAiNote:"لا تكتب أسماء الطلاب أو أرقامهم أو بياناتهم الشخصية. نص الطلب يرسل لمزود AI عند التفعيل؛ ونمنع بعض المعرفات المباشرة الواضحة آليًا، لكن لا يمكن كشف كل اسم عادي. المساعد لا يقرأ سجلات تقدم الطلاب ولا يحفظ نص الطلب أو الرد؛ تُحفظ عدادات الاستخدام فقط.",acadAiPersonalData:"احذف البريد أو الهاتف أو معرّف الطالب من الطلب ثم أعد المحاولة.",acadAiEmpty:"ستظهر المادة هنا بعد إنشائها.",acadAiDisabled:"مساعد الأكاديمية غير مفعّل أو لم يُنشر بعد في بيئة الأكاديمية.",acadAiDenied:"هذا الحساب غير مصرح له باستخدام مساعد المدرس في هذا الفصل.",acadAiClassRequired:"يجب أن تكون مُعيّنًا إلى فصل نشط قبل استخدام مساعد المدرس.",acadAiUnavailable:"خدمة مساعد الأكاديمية غير متاحة حاليًا. لم تتغير بيانات الأكاديمية.",acadAiObjectives:"أهداف التعلم",acadAiSteps:"خطوات الدرس",acadAiMaterials:"المواد المطلوبة",acadAiQuestions:"الأسئلة ومفتاح الإجابة",acadAiTeacherNotes:"ملاحظات للمدرس",acadAiNext:"الخطوة التالية"
    },
    en: {
      setupOk: "🟢 Academy database is ready and connected.",
      setupMissing: "🟡 Academy database is not configured yet: the migration was not applied. Reads/writes are disabled here — see the phase report.",
      targetDisabled: "Academy portal is disabled on this deployment: this deployment uses the Production project for the learner app, and Academy tables are never queried via Production. A separate approved Academy connection is required — it is not configured here. The learner app works normally.",
      noSupabase: "⚠️ Supabase is not configured in this browser: the app works offline; the academy portal is view-only.",
      signin: "Sign in with your Academy account above to use the portal. Guest mode has no admin rights.",
      acadAuthTitle: "Academy sign-in",
      acadEmailPh: "Academy email",
      acadPassPh: "Password",
      acadSignIn: "Sign in",
      acadSignOut: "Sign out of Academy",
      acadSignedInAs: "Signed in as:",
      acadSigninRequired: "Sign in with an operator-provisioned Academy account to use the portal. Accounts are operator-created only — no self-signup.",
      acadInconsistent: "Academy connection is inconsistent: the client target does not match the configured target. No queries are issued.",
      acadInvalidCredentials: "Invalid Academy credentials: check the email and password.",
      acadDenied: "Permission denied: you lack Academy permission for this action.",
      acadAccessDeniedTitle: "⛔ Access denied",
      acadAccessDeniedMsg: "This page is available to academy staff only. You can return to the learning app.",
      acadReturnLearning: "Return to learning",
      noMember: "Your account has no academy membership yet. Ask a platform owner or academy manager to add you via User ID.",
      myId: "Your User ID (copy and send it to the manager):",
      overview: "Overview", settings: "Profile & settings", teachers: "Teachers & members",
      classes: "Classes", enroll: "Enrollment", teacherDash: "Teacher dashboard",
      acadAiTitle:"🤖 AI teacher assistant",acadAiDesc:"Create lesson plans, worksheets, classroom activities, and assessment rubrics. This uses the separate Academy account.",acadAiTaskLesson:"Lesson plan",acadAiTaskWorksheet:"Worksheet",acadAiTaskActivity:"Class activity",acadAiTaskRubric:"Assessment rubric",acadAiTaskGrammar:"Grammar explanation",acadAiTaskTutor:"Ask the teacher assistant",acadAiLevel:"Level",acadAiPrompt:"Describe the teaching task. Do not include identifiable student information...",acadAiRun:"Generate material",acadAiBusy:"Preparing teaching material…",acadAiNote:"Do not enter student names, IDs, or personal details. Your prompt is sent to the AI provider when enabled; obvious emails, phone numbers, and IDs are blocked, but ordinary names cannot be reliably detected. The assistant does not read student progress records or store prompts/replies; only usage counters are retained.",acadAiPersonalData:"Remove the email, phone number, or student identifier and try again.",acadAiEmpty:"Your generated material will appear here.",acadAiDisabled:"Academy AI is not enabled or has not been deployed to the Academy environment yet.",acadAiDenied:"This account is not authorized to use the teacher assistant for this class.",acadAiClassRequired:"You must be assigned to an active class before using the teacher assistant.",acadAiUnavailable:"The Academy assistant is currently unavailable. No Academy data was changed.",acadAiObjectives:"Learning objectives",acadAiSteps:"Lesson steps",acadAiMaterials:"Materials",acadAiQuestions:"Questions and answer key",acadAiTeacherNotes:"Teacher notes",acadAiNext:"Next step"
    },
    de: {
      setupOk: "🟢 Akademie-Datenbank ist bereit und verbunden.",
      setupMissing: "🟡 Akademie-Datenbank ist noch nicht konfiguriert: Die Migration wurde nicht angewendet.",
      targetDisabled: "Akademie-Portal ist auf diesem Deployment deaktiviert: Dieses Deployment nutzt das Produktionsprojekt für die Lern-App, und Akademie-Tabellen werden niemals über Produktion abgefragt. Eine separate freigegebene Akademie-Verbindung ist erforderlich — sie ist hier nicht konfiguriert. Die Lern-App funktioniert normal.",
      noSupabase: "⚠️ Supabase ist in diesem Browser nicht konfiguriert: Die App arbeitet offline; das Portal ist nur Ansicht.",
      signin: "Melde dich oben mit deinem Akademie-Konto an, um das Portal zu nutzen. Gastmodus hat keine Admin-Rechte.",
      acadAuthTitle: "Akademie-Anmeldung",
      acadEmailPh: "Akademie-E-Mail",
      acadPassPh: "Passwort",
      acadSignIn: "Anmelden",
      acadSignOut: "Von Akademie abmelden",
      acadSignedInAs: "Angemeldet als:",
      acadSigninRequired: "Melde dich mit einem vom Betreiber erstellten Akademie-Konto an. Konten werden nur vom Betreiber erstellt — keine Selbstregistrierung.",
      acadInconsistent: "Akademie-Verbindung ist inkonsistent: Das Client-Ziel stimmt nicht mit dem konfigurierten Ziel überein. Es werden keine Abfragen ausgeführt.",
      acadInvalidCredentials: "Ungültige Akademie-Anmeldedaten: E-Mail und Passwort prüfen.",
      acadDenied: "Zugriff verweigert: Keine Akademie-Berechtigung für diese Aktion.",
      acadAccessDeniedTitle: "⛔ Zugriff verweigert",
      acadAccessDeniedMsg: "Diese Seite ist nur für Akademie-Mitarbeiter verfügbar. Du kannst zur Lern-App zurückkehren.",
      acadReturnLearning: "Zurück zum Lernen",
      noMember: "Dein Konto hat noch keine Akademie-Mitgliedschaft. Bitte einen Plattform-Owner oder Manager um Hinzufügen per User-ID.",
      myId: "Deine User-ID (kopieren und an den Manager senden):",
      overview: "Überblick", settings: "Profil & Einstellungen", teachers: "Lehrer & Mitglieder",
      classes: "Klassen", enroll: "Einschreibung", teacherDash: "Lehrer-Dashboard",
      acadAiTitle:"🤖 KI-Assistent für Lehrkräfte",acadAiDesc:"Erstelle Unterrichtspläne, Arbeitsblätter, Aktivitäten und Bewertungsraster. Die Anmeldung ist von der Lern-App getrennt.",acadAiTaskLesson:"Unterrichtsplan",acadAiTaskWorksheet:"Arbeitsblatt",acadAiTaskActivity:"Klassenaktivität",acadAiTaskRubric:"Bewertungsraster",acadAiTaskGrammar:"Grammatikerklärung",acadAiTaskTutor:"Frage den Lehrkräfte-Assistenten",acadAiLevel:"Niveau",acadAiPrompt:"Beschreibe die Unterrichtsaufgabe. Keine personenbezogenen Schülerdaten eingeben...",acadAiRun:"Material erstellen",acadAiBusy:"Unterrichtsmaterial wird erstellt…",acadAiNote:"Keine Schülernamen, IDs oder persönlichen Daten eingeben. Deine Anfrage wird bei Aktivierung an den KI-Anbieter gesendet; offensichtliche E-Mail-Adressen, Telefonnummern und IDs werden blockiert, gewöhnliche Namen lassen sich jedoch nicht zuverlässig erkennen. Der Assistent liest keine Lernfortschrittsdaten und speichert weder Eingaben noch Antworten; nur Nutzungszähler werden gespeichert.",acadAiPersonalData:"Entferne E-Mail, Telefonnummer oder Schülerkennung und versuche es erneut.",acadAiEmpty:"Das erstellte Material erscheint hier.",acadAiDisabled:"Academy-KI ist nicht aktiviert oder noch nicht in der Akademie-Umgebung bereitgestellt.",acadAiDenied:"Dieses Konto darf den Lehrkräfte-Assistenten für diese Klasse nicht verwenden.",acadAiClassRequired:"Du musst einer aktiven Klasse zugewiesen sein, um den Lehrkräfte-Assistenten zu nutzen.",acadAiUnavailable:"Der Akademie-Assistent ist derzeit nicht verfügbar. Akademiedaten wurden nicht verändert.",acadAiObjectives:"Lernziele",acadAiSteps:"Unterrichtsschritte",acadAiMaterials:"Materialien",acadAiQuestions:"Fragen und Lösungsschlüssel",acadAiTeacherNotes:"Hinweise für Lehrkräfte",acadAiNext:"Nächster Schritt"
    }
  };
  function tr(k) {
    try { return (STR[lang()] && STR[lang()][k]) || STR.ar[k] || k; } catch (e) { return k; }
  }

  function el(id) { return document.getElementById(id); }
  function toast(msg, kind) {
    try { if (window.toast) window.toast(msg, kind); else console.log("[Academy]", msg); }
    catch (e) { console.log("[Academy]", msg); }
  }

  function statusBanner() {
    var b = el("acadSetupBanner");
    if (!b) return;
    var s = S.setup;
    if (!s) { b.innerHTML = '<div class="muted">…</div>'; return; }
    if (!s.configured && s.reason === "supabase_not_configured") {
      b.innerHTML = '<div class="panel glass" style="border-color:#a80">⚠️ ' + esc(tr("noSupabase")) + "</div>";
    } else if (!s.configured && (s.reason === "target_disabled" || (s.code === "TARGET_DISABLED"))) {
      // Fail-closed deployment state: Production target never queries Academy
      // tables. Never claim an approved Academy connection exists when it does not.
      b.innerHTML = '<div class="panel glass" style="border-color:#a33">🚫 ' + esc(tr("targetDisabled")) +
        '<div class="muted">Academy target gate: an explicitly approved Academy connection is required; the learner Production target is default-deny.</div></div>';
    } else if (!s.configured && (s.reason === "inconsistent_target" || (s.code === "INCONSISTENT_TARGET"))) {
      b.innerHTML = '<div class="panel glass" style="border-color:#a33">🚫 ' + esc(tr("acadInconsistent")) + "</div>";
    } else if (!s.configured && (s.reason === "signin_required" || (s.code === "SIGNIN_REQUIRED"))) {
      b.innerHTML = '<div class="panel glass" style="border-color:#a80">🔑 ' + esc(tr("acadSigninRequired")) + "</div>";
    } else if (!s.configured) {
      b.innerHTML = '<div class="panel glass" style="border-color:#a80">🟡 ' + esc(tr("setupMissing")) +
        '<div class="muted">Apply supabase/migrations/20261015000000_academy_core.sql to the approved Academy project only — never to the learner production database.</div></div>';
    } else {
      b.innerHTML = '<div class="panel glass" style="border-color:#0a4">🟢 ' + esc(tr("setupOk")) + "</div>";
    }
    var my = el("acadMyUid");
    if (my) {
      var u = S.user;
      my.innerHTML = u && u.id
        ? '<span class="muted">' + esc(tr("myId")) + '</span> <code dir="ltr">' + esc(u.id) + '</code> ' +
          '<button class="btn btn-ghost sm" id="acadCopyUid">📋 نسخ</button>'
        : '<span class="muted">' + esc(tr("signin")) + ' <a href="index.html">index.html</a></span>';
      var cp = el("acadCopyUid");
      if (cp) cp.addEventListener("click", function () {
        try { navigator.clipboard.writeText(u.id); toast("✅ copied", "ok"); } catch (e) { toast(u.id, "ok"); }
      });
    }
  }

  function roleLabel(r) {
    return { platform_owner: "platform_owner 👑", academy_owner: "academy_owner 👑", academy_admin: "academy_admin 🛡️",
      teacher: "teacher 🧑‍🏫", student: "student 🎓" }[r] || r;
  }

    // Dedicated Academy identity: the session owned by AcademyAuth.
  function academyUser() {
    try {
      if (window.AcademyAuth && typeof window.AcademyAuth.getUser === "function") {
        return window.AcademyAuth.getUser() || null;
      }
    } catch (e) {}
    return null;
  }

  // Single stale-state reset: clears cached identity, selection, role, and
  // all cached teacher/class/enrollment/progress view state, plus every
  // rendered container so old UIDs, academy IDs, class lists, and progress
  // are no longer visible. Never shows a prior UID as authenticated when
  // the Academy session is unavailable.
  function resetPortalState(reason) {
    try { S.user = null; } catch (e) {}
    try { S.memberships = []; } catch (e2) {}
    try { S.currentAcademy = null; } catch (e3) {}
    try { S.role = null; } catch (e4) {}
    try { S.access = null; } catch (e4b) {}
    try { S.verified = false; } catch (e4c) {}
    try { S.overview = { page: 1 }; } catch (e5) {}
    try { S.teachers = { page: 1, search: "" }; } catch (e6) {}
    try { S.classes = { page: 1, search: "" }; } catch (e7) {}
    try { S.enroll = { classId: null, page: 1 }; } catch (e8) {}
    try { S.teacherDash = { classId: null, page: 1, detail: null }; } catch (e9) {}
    var bodies = ["acadSelector", "acadOverviewBody", "acadSettingsBody",
      "acadTeachersBody", "acadClassesBody", "acadEnrollBody", "acadTeacherBody"];
    for (var i = 0; i < bodies.length; i++) {
      try {
        var n = el(bodies[i]);
        if (n) n.innerHTML = '<div class="muted">…</div>';
      } catch (e10) {}
    }
    try {
      var my = el("acadMyUid");
      if (my) my.innerHTML = '<span class="muted">' + esc(tr("signin")) + "</span>";
    } catch (e11) {}
    try {
      if (typeof window !== "undefined" && window) {
        window.__academyPortalResetReason = reason || "reset";
      }
    } catch (e12) {}
    // Fail closed: no verified role means no portal navigation or pages.
    try { applyAccessVisibility(null); } catch (e13) {}
    // If an Academy page is on screen when access is lost, leave it instead
    // of showing an empty administration shell.
    try { leaveUnauthorizedActivePage(null); } catch (e14) {}
  }

  // Verify the selected academy role from the live membership rows returned
  // through RLS. Never derive a role from localStorage, URL input, or a
  // client-supplied flag: an unrecognized/inactive/missing row yields no
  // access at all.
  function syncPortalAccess() {
    var C = null;
    try { C = window.AcademyCore || null; } catch (e) {}
    var access = { verified: false, academyId: null, role: null, pages: [] };
    if (S.user && S.currentAcademy && C && typeof C.portalAccessFromMemberships === "function") {
      try { access = C.portalAccessFromMemberships(S.memberships, S.currentAcademy); } catch (e2) {}
    }
    S.access = access;
    S.verified = !!access.verified;
    S.role = access.role || null;
    return access;
  }
  function currentPortalAccess() {
    if (!S.user) return { verified: false, academyId: null, role: null, pages: [] };
    if (S.access && S.access.academyId === S.currentAcademy) return S.access;
    return syncPortalAccess();
  }
  function pageAllowed(page) {
    var C = null;
    try { C = window.AcademyCore || null; } catch (e) {}
    var access = currentPortalAccess();
    if (!access.verified || !access.role || !C || typeof C.canAccessPortalPage !== "function") return false;
    try { return C.canAccessPortalPage(access.role, page) === true; } catch (e2) { return false; }
  }
  function canManageCurrentAcademy() {
    var C = null;
    try { C = window.AcademyCore || null; } catch (e) {}
    if (!S.verified || !S.currentAcademy || !C || typeof C.canManageAcademy !== "function") return false;
    try {
      return C.canManageAcademy({
        userId: S.user && S.user.id,
        isPlatformOwner: S.role === "platform_owner",
        memberships: S.memberships
      }, S.currentAcademy) === true;
    } catch (e2) { return false; }
  }

  // Apply the verified role to static navigation and page sections. Anything
  // not explicitly permitted stays hidden (initial HTML is hidden too).
  function applyAccessVisibility(access) {
    var C = null;
    try { C = window.AcademyCore || null; } catch (e) {}
    var pages = (access && access.verified && Array.isArray(access.pages)) ? access.pages : [];
    var role = (access && access.verified) ? access.role : null;
    var any = pages.length > 0 && !!role;
    try {
      var group = document.querySelector("[data-academy-nav-group]");
      if (group && group.classList) group.classList.toggle("hidden", !any);
    } catch (e2) {}
    try {
      document.querySelectorAll("[data-academy-nav][data-page]").forEach(function (btn) {
        var page = btn.getAttribute("data-page");
        var allowed = !!(any && C && typeof C.canAccessPortalPage === "function" &&
          C.canAccessPortalPage(role, page) === true);
        if (btn.classList) btn.classList.toggle("hidden", !allowed);
        try { btn.setAttribute("aria-hidden", allowed ? "false" : "true"); } catch (e3) {}
      });
    } catch (e4) {}
    try {
      document.querySelectorAll("[data-academy-page]").forEach(function (sec) {
        var page = sec.getAttribute("data-academy-page");
        var allowed = !!(any && C && typeof C.canAccessPortalPage === "function" &&
          C.canAccessPortalPage(role, page) === true);
        if (sec.classList) sec.classList.toggle("hidden", !allowed);
      });
    } catch (e5) {}
  }

  function leaveUnauthorizedActivePage(access) {
    try {
      var active = document.querySelector(".page.active");
      if (!active || !active.hasAttribute("data-academy-page")) return;
      var page = active.getAttribute("data-academy-page");
      var C = null;
      try { C = window.AcademyCore || null; } catch (e) {}
      var allowed = !!(access && access.verified && access.role && C &&
        typeof C.canAccessPortalPage === "function" &&
        C.canAccessPortalPage(access.role, page) === true);
      if (!allowed && typeof showPage === "function") showPage("dashboard");
    } catch (e) {}
  }

  var PORTAL_RENDERERS = [
    { page: "academy-overview", body: "acadOverviewBody", render: renderOverview },
    { page: "academy-settings", body: "acadSettingsBody", render: renderSettings },
    { page: "academy-teachers", body: "acadTeachersBody", render: renderTeachers },
    { page: "academy-classes", body: "acadClassesBody", render: renderClasses },
    { page: "academy-enroll", body: "acadEnrollBody", render: renderEnroll },
    { page: "teacher", body: "acadTeacherBody", render: renderTeacherDash }
  ];
  async function renderPermittedPages(access) {
    var C = null;
    try { C = window.AcademyCore || null; } catch (e) {}
    var tasks = [];
    for (var i = 0; i < PORTAL_RENDERERS.length; i++) {
      var spec = PORTAL_RENDERERS[i];
      var allowed = !!(access && access.verified && access.role && C &&
        typeof C.canAccessPortalPage === "function" &&
        C.canAccessPortalPage(access.role, spec.page) === true);
      if (!allowed) {
        try {
          var n = el(spec.body);
          if (n) n.innerHTML = "";
        } catch (e2) {}
        continue;
      }
      try { tasks.push(Promise.resolve(spec.render())); } catch (e3) {}
    }
    await Promise.all(tasks);
  }

  async function refreshAll() {
    var C = window.AcademyCore;
    if (!C) return;
    var initStatus = null;
    try {
      if (window.AcademyAuth && typeof window.AcademyAuth.initialize === "function") {
        initStatus = await window.AcademyAuth.initialize();
      }
    } catch (e) { initStatus = null; }
    if (!initStatus || !initStatus.configured) {
      // Initialization failed or target disabled/inconsistent: clear stale
      // selection, role, UID, and rendered data; show safe status only.
      resetPortalState(!initStatus ? "init_failed" : initStatus.reason);
      try { S.setup = await C.checkSetup(); } catch (e) { S.setup = { configured: false, reason: "target_disabled" }; }
      renderSelector();
      statusBanner();
      renderAuthBox();
      await renderPermittedPages(null);
      return;
    }
    // Fresh session check (never trust a stale cached user alone).
    var freshUser = null;
    try {
      if (window.AcademyAuth && typeof window.AcademyAuth.validateSession === "function") {
        var sess = await window.AcademyAuth.validateSession();
        freshUser = (sess && sess.user) || null;
      } else {
        freshUser = academyUser();
      }
    } catch (e) { freshUser = null; }
    if (!freshUser) {
      resetPortalState("no_session");
      try { S.setup = await C.checkSetup(); } catch (e2) { S.setup = { configured: false, reason: "signin_required" }; }
      renderSelector();
      statusBanner();
      renderAuthBox();
      await renderPermittedPages(null);
      return;
    }
    try { S.user = freshUser; }
    catch (e) { S.user = null; }
    try { S.setup = await C.checkSetup(); } catch (e3) { S.setup = null; }
    if (S.setup && !S.setup.configured &&
      (S.setup.code === "TARGET_DISABLED" || S.setup.code === "INCONSISTENT_TARGET" ||
       S.setup.reason === "target_disabled" || S.setup.reason === "inconsistent_target")) {
      var keepSetup = S.setup;
      resetPortalState("target_invalid");
      S.setup = keepSetup;
      renderSelector();
      statusBanner();
      renderAuthBox();
      await renderPermittedPages(null);
      return;
    }
    if (S.setup && S.setup.configured && S.user) {
      var m = await C.myMemberships();
      if (m && (m.code === "TARGET_DISABLED" || m.code === "INCONSISTENT_TARGET" || m.code === "SIGNIN_REQUIRED")) {
        var keepSetup2 = S.setup;
        resetPortalState("target_invalid");
        S.setup = keepSetup2;
        renderSelector();
        statusBanner();
        renderAuthBox();
        await renderPermittedPages(null);
        return;
      }
      // Any membership read error (RLS denial, malformed response, or an
      // unexpected status) is unverifiable: fail closed without rendering.
      if (!m || m.error || m.code || !Array.isArray(m.data)) {
        resetPortalState("membership_unverified");
        renderSelector();
        statusBanner();
        renderAuthBox();
        await renderPermittedPages(null);
        return;
      }
      S.memberships = m.data;
    } else {
      S.memberships = [];
    }
    if (!S.currentAcademy && S.memberships.length) S.currentAcademy = S.memberships[0].academy_id;
    // Drop a stale selection that no longer has a membership.
    var stillMember = false;
    if (S.currentAcademy) {
      for (var k = 0; k < S.memberships.length; k++) {
        if (S.memberships[k].academy_id === S.currentAcademy) { stillMember = true; break; }
      }
      if (!stillMember) S.currentAcademy = S.memberships.length ? S.memberships[0].academy_id : null;
    }
    // Verified role only (active row + recognized role). Unknown/missing
    // roles get zero pages; the nav and every portal section stay hidden.
    var access = syncPortalAccess();
    applyAccessVisibility(access);
    leaveUnauthorizedActivePage(access);
    renderSelector();
    statusBanner();
    renderAuthBox();
    await renderPermittedPages(access);
  }

    // Dedicated Academy sign-in/status box (approved connection, operator accounts).
  // Rendered dynamically so static HTML needs no new translation keys.
  function renderAuthBox() {
    var box = el("acadAuthBox");
    if (!box) return;
    var A = null;
    try { A = window.AcademyAuth || null; } catch (e) {}
    var st = null;
    try { st = A && typeof A.getStatus === "function" ? A.getStatus() : null; } catch (e) {}
    if (!A || !st || !st.configured) {
      box.innerHTML = '<div class="muted">🚫 ' + esc(tr("targetDisabled")) + "</div>";
      return;
    }
    var u = null;
    try { u = academyUser(); } catch (e) {}
    if (!u) {
      box.innerHTML =
        '<h4>🔑 ' + esc(tr("acadAuthTitle")) + '</h4>' +
        '<div class="form-group"><input id="acadAuthEmail" class="full-input" dir="ltr" autocomplete="username" placeholder="' + esc(tr("acadEmailPh")) + '"></div>' +
        '<div class="form-group"><input id="acadAuthPass" type="password" class="full-input" dir="ltr" autocomplete="current-password" placeholder="' + esc(tr("acadPassPh")) + '"></div>' +
        '<div class="row-flex"><button class="btn btn-primary sm" id="acadAuthGo">' + esc(tr("acadSignIn")) + '</button></div>' +
        '<div class="muted" id="acadAuthMsg"></div>';
      var go = el("acadAuthGo");
      if (go) go.addEventListener("click", async function () {
        var msg = el("acadAuthMsg");
        var em = "", pw = "";
        try { em = el("acadAuthEmail").value; pw = el("acadAuthPass").value; } catch (e) {}
        if (msg) msg.textContent = "…";
        var r = await A.signInWithPassword(em, pw);
        if (r && r.error) {
          // Failed sign-in must not keep showing the previous user's
          // identity or data: clear cached UI and force safe revalidation.
          resetPortalState("signin_failed");
          statusBanner();
          renderAuthBox();
          var msg2 = el("acadAuthMsg");
          if (msg2) msg2.textContent = "⛔ " + tr("acadInvalidCredentials") + " " + String(r.error).slice(0, 200);
          refreshAll();
        } else {
          if (msg) msg.textContent = "";
          refreshAll();
        }
      });
      return;
    }
    var label = "";
    try { label = u.email || u.id || ""; } catch (e) {}
    box.innerHTML =
      '<div class="muted">' + esc(tr("acadSignedInAs")) + ' <code dir="ltr">' + esc(String(label).slice(0, 80)) + '</code></div>' +
      '<div class="row-flex"><button class="btn btn-ghost sm" id="acadAuthOut">' + esc(tr("acadSignOut")) + '</button></div>' +
      '<div class="muted" id="acadAuthMsg"></div>';
    var out = el("acadAuthOut");
    if (out) out.addEventListener("click", async function () {
      // Clear visible identity immediately even if remote sign-out later fails.
      resetPortalState("signout");
      statusBanner();
      renderAuthBox();
      try { await A.signOut(); } catch (e) {}
      refreshAll();
    });
  }

  function renderSelector() {
    var sel = el("acadSelector");
    if (!sel) return;
    if (!S.memberships.length) {
      sel.innerHTML = '<span class="muted">' + esc(tr("noMember")) + "</span>";
      return;
    }
    sel.innerHTML = '<label class="muted">🏫 الأكاديمية: </label><select id="acadSel">' +
      S.memberships.map(function (m) {
        return '<option value="' + esc(m.academy_id) + '"' + (m.academy_id === S.currentAcademy ? " selected" : "") + ">" +
          esc(m.academy_id.slice(0, 8)) + "… — " + esc(roleLabel(m.role)) + "</option>";
      }).join("") + "</select> " +
      (S.role ? '<span class="cmd-pill">' + esc(roleLabel(S.role)) + "</span>" : "");
    var s = el("acadSel");
    if (s) s.addEventListener("change", function () {
      S.currentAcademy = s.value;
      S.role = null;
      S.memberships.forEach(function (m) { if (m.academy_id === S.currentAcademy) S.role = m.role; });
      refreshAll();
    });
  }

  function denied(e) {
    if (!e) return "denied";
    if (e.code === "TARGET_DISABLED") return tr("targetDisabled");
    if (e.code === "INCONSISTENT_TARGET") return tr("acadInconsistent");
    if (e.code === "SIGNIN_REQUIRED") return tr("acadSigninRequired");
    if (e.code === "SETUP_REQUIRED") return tr("setupMissing");
    if (e.code === "NOT_AUTH") return tr("signin");
    if (e.code === "DENIED") return tr("acadDenied");
    if (e.code === "VALIDATION") return (e.error || "denied");
    try {
      var m = String(e.error || "");
      if (/invalid.*credential|invalid login|wrong.*password|user.*not.*found|email.*not.*confirmed/i.test(m)) {
        return tr("acadInvalidCredentials");
      }
      if (/permission|not.*author|denied|forbidden|rls|policy/i.test(m)) {
        return tr("acadDenied");
      }
    } catch (x) {}
    return e.error || "denied";
  }

  function isAcademyBlocked(r) {
    try {
      return !!r && (r.code === "TARGET_DISABLED" || r.code === "INCONSISTENT_TARGET" || r.code === "SIGNIN_REQUIRED");
    }
    catch (e) { return false; }
  }

  async function renderOverview() {
    var box = el("acadOverviewBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("academy-overview")) { box.innerHTML = ""; return; }
    if (!S.currentAcademy) { box.innerHTML = '<div class="muted">' + esc(tr("noMember")) + "</div>"; return; }
    box.innerHTML = '<div class="muted">…</div>';
    var cls = await C.listClasses(S.currentAcademy, { page: 1, size: 5 });
    var mem = await C.listMembers(S.currentAcademy, { page: 1, size: 5 });
    if (isAcademyBlocked(cls) || isAcademyBlocked(mem)) {
      box.innerHTML = '<div class="muted">🚫 ' + esc(denied(cls.code ? cls : mem)) + "</div>"; return;
    }
    if ((cls.code === "SETUP_REQUIRED") || (mem.code === "SETUP_REQUIRED")) {
      box.innerHTML = '<div class="muted">' + esc(tr("setupMissing")) + "</div>"; return;
    }
    if (cls.error && mem.error) { box.innerHTML = '<div class="muted">⛔ ' + esc(denied(cls)) + "</div>"; return; }
    box.innerHTML =
      '<div class="cmd-pstats">' +
      '<div class="cmd-pstat"><div class="pi">🏫</div><b>' + esc(String(cls.count || (cls.data || []).length)) + '</b><span>' + esc(tr("classes")) + "</span></div>" +
      '<div class="cmd-pstat"><div class="pi">👥</div><b>' + esc(String(mem.count || (mem.data || []).length)) + '</b><span>' + esc(tr("teachers")) + "</span></div>" +
      '<div class="cmd-pstat"><div class="pi">🎓</div><b>' + esc(S.role ? roleLabel(S.role) : "—") + "</b><span>دورك</span></div>" +
      "</div>" +
      '<div class="muted">التقارير التفصيلية في أقسام الفصول والتسجيل ولوحة المعلم. لا تُعرض هنا أي درجات مُخترعة — فقط بيانات التقدم الحقيقية.</div>';
  }

  async function renderSettings() {
    var box = el("acadSettingsBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("academy-settings")) { box.innerHTML = ""; return; }
    if (!S.currentAcademy) { box.innerHTML = '<div class="muted">' + esc(tr("noMember")) + "</div>"; return; }
    if (!C.canManageAcademy({ userId: S.user && S.user.id, isPlatformOwner: false, memberships: S.memberships }, S.currentAcademy)) {
      // Platform-owner check needs server truth; show read-only + honest note.
      box.innerHTML = '<div class="muted">⛔ الإعدادات للقراءة فقط لدورك الحالي (' + esc(S.role || "—") + "). التعديل لمديري الأكاديمية فقط.</div>";
      return;
    }
    box.innerHTML =
      '<div class="form-group"><label>اسم الأكاديمية (2..120)</label><input id="acadName" class="full-input" maxlength="120"></div>' +
      '<div class="form-group"><label>الوصف</label><input id="acadDesc" class="full-input" maxlength="2000"></div>' +
      '<div class="form-group"><label>اللون (#RRGGBB)</label><input id="acadColor" class="full-input" dir="ltr" placeholder="#0B1020"></div>' +
      '<div class="row-flex"><button class="btn btn-primary sm" id="acadSave">💾 حفظ</button>' +
      '<button class="btn btn-ghost sm" id="acadArchive">🗄️ أرشفة</button>' +
      '<button class="btn btn-ghost sm" id="acadUnarchive">📂 إلغاء الأرشفة</button></div>' +
      '<div class="muted" id="acadSettingsMsg"></div>';
    var save = el("acadSave");
    if (save) save.addEventListener("click", async function () {
      var msg = el("acadSettingsMsg");
      var r = await C.updateAcademy(S.currentAcademy, {
        name: el("acadName").value, description: el("acadDesc").value, primary_color: el("acadColor").value || undefined
      });
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ تم الحفظ";
      if (!r.error) { try { await C.logAudit(S.currentAcademy, "academy.update", "settings", S.currentAcademy, {}); } catch (e) {} }
    });
    var arc = el("acadArchive");
    if (arc) arc.addEventListener("click", async function () {
      var r = await C.updateAcademy(S.currentAcademy, { archived: true });
      var msg = el("acadSettingsMsg");
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ تمت الأرشفة (تُخفى من القوائم)";
    });
    var un = el("acadUnarchive");
    if (un) un.addEventListener("click", async function () {
      var r = await C.updateAcademy(S.currentAcademy, { archived: false });
      var msg = el("acadSettingsMsg");
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ أُلغيت الأرشفة";
    });
  }

  async function renderTeachers() {
    var box = el("acadTeachersBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("academy-teachers")) { box.innerHTML = ""; return; }
    if (!S.currentAcademy) { box.innerHTML = '<div class="muted">' + esc(tr("noMember")) + "</div>"; return; }
    var st = S.teachers;
    box.innerHTML =
      '<div class="row-flex"><input id="acadTSearch" class="full-input" style="flex:1" placeholder="بحث بـ User ID…" dir="ltr">' +
      '<button class="btn btn-ghost sm" id="acadTPrev">‹</button><span class="muted" id="acadTPage"></span>' +
      '<button class="btn btn-ghost sm" id="acadTNext">›</button></div>' +
      '<div id="acadTList"><div class="muted">…</div></div>' +
      '<div class="panel glass"><h4>➕ إضافة عضو موجود (User ID + دور)</h4>' +
      '<div class="muted">يُضاف فقط مستخدم مسجّل حاليًا (UUID). لا تُرسَل دعوات بريدية تلقائيًا في هذه النسخة — أرسل الـ User ID خارج التطبيق (واتساب/مقابلة) ثم أدخله هنا. لا يمكنك منح نفسك دورًا مميزًا.</div>' +
      '<div class="row-flex"><input id="acadTUid" class="full-input" dir="ltr" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" style="flex:2">' +
      '<select id="acadTRole"><option value="student">student</option><option value="teacher">teacher</option>' +
      '<option value="academy_admin">academy_admin</option><option value="academy_owner">academy_owner</option></select>' +
      '<button class="btn btn-primary sm" id="acadTAdd">إضافة</button></div>' +
      '<div class="muted" id="acadTMsg"></div></div>';
    async function load() {
      var list = el("acadTList");
      var r = await C.listMembers(S.currentAcademy, { page: st.page, size: C.PAGE_SIZE });
      if (isAcademyBlocked(r)) { list.innerHTML = '<div class="muted">🚫 ' + esc(denied(r)) + "</div>"; return; }
      if (r.code === "SETUP_REQUIRED") { list.innerHTML = '<div class="muted">' + esc(tr("setupMissing")) + "</div>"; return; }
      if (r.error) { list.innerHTML = '<div class="muted">⛔ ' + esc(denied(r)) + "</div>"; return; }
      var rows = (r.data || []).filter(function (m) {
        if (!st.search) return true;
        return String(m.user_id).toLowerCase().indexOf(st.search.toLowerCase()) >= 0 ||
          String(m.role).indexOf(st.search) >= 0 ||
          String(m.student_no || "").toLowerCase().indexOf(st.search.toLowerCase()) >= 0;
      });
      if (!rows.length) { list.innerHTML = '<div class="muted">لا يوجد أعضاء بعد — أضف أول عضو أعلاه.</div>'; }
      else {
        var prof = await C.getProfiles(rows.map(function (m) { return m.user_id; }));
        var names = {};
        (prof.data || []).forEach(function (p) { names[p.id] = p.display_name || ""; });
        list.innerHTML = rows.map(function (m) {
          return '<div class="device-item" data-member-card="' + esc(m.user_id) + '"><div class="device-info"><strong dir="ltr">' + esc(m.user_id.slice(0, 8)) + '…</strong> ' +
            "<span>" + esc(names[m.user_id] || "") + "</span> " +
            '<span class="provider-badge">' + esc(roleLabel(m.role)) + "</span> " +
            (m.role === "student" ? '<span class="provider-badge" dir="ltr">#' + esc(m.student_no || "—") + "</span>" : "") +
            "</div>" +
            '<div class="row-flex"><select data-role-for="' + esc(m.user_id) + '">' +
            ["student", "teacher", "academy_admin", "academy_owner"].map(function (rl) {
              return '<option value="' + rl + '"' + (m.role === rl ? " selected" : "") + ">" + rl + "</option>";
            }).join("") + "</select>" +
            '<button class="btn btn-ghost sm" data-save-member="' + esc(m.user_id) + '">حفظ الدور</button>' +
            (m.role === "student" ? '<button class="btn btn-ghost sm" data-link-code="' + esc(m.user_id) + '">🔑 رمز الربط</button>' : "") +
            '<button class="btn btn-red sm" data-remove-member="' + esc(m.user_id) + '">إزالة</button></div>' +
            '<div class="muted" data-code-slot="' + esc(m.user_id) + '"></div></div>';
        }).join("");
        list.querySelectorAll("[data-save-member]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var uid = b.getAttribute("data-save-member");
            var sel = list.querySelector('[data-role-for="' + uid + '"]');
            var rr = await C.updateMemberRole(S.currentAcademy, uid, sel ? sel.value : "student");
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ تم تحديث الدور", rr.error ? "err" : "ok");
            if (!rr.error) { try { await C.logAudit(S.currentAcademy, "member.role", "member", uid, { role: sel.value }); } catch (e) {} load(); }
          });
        });
        list.querySelectorAll("[data-remove-member]").forEach(function (b) {
          b.addEventListener("click", async function () {
            if (!confirm("إزالة العضو من الأكاديمية؟ (يُبطل الوصول فقط — لا يُحذف الحساب ولا سجل التعلم)")) return;
            var uid = b.getAttribute("data-remove-member");
            var rr = await C.removeMember(S.currentAcademy, uid);
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ أُزيل العضو (حسابه وسجله intact)", rr.error ? "err" : "ok");
            if (!rr.error) { try { await C.logAudit(S.currentAcademy, "member.remove", "member", uid, {}); } catch (e) {} load(); }
          });
        });
        list.querySelectorAll("[data-link-code]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var uid = b.getAttribute("data-link-code");
            var slot = list.querySelector('[data-code-slot="' + uid + '"]');
            if (!slot) return;
            slot.textContent = "…";
            var rr = await C.createLinkCode(S.currentAcademy, uid);
            slot.textContent = "";
            if (rr.error || !rr.data || !rr.data.code) {
              var em = document.createElement("div");
              em.className = "muted";
              em.textContent = "⛔ " + (rr.code === "BRIDGE_DISABLED" || rr.code === "SETUP_REQUIRED"
                ? "دالة الرموز غير مهيأة بعد. طبّق ترحيل الطلاب وفعّل academy-link-codes."
                : denied(rr));
              slot.appendChild(em);
              return;
            }
            var d = rr.data;
            var card = document.createElement("div");
            card.className = "panel glass";
            card.style.marginTop = "8px";
            var h = document.createElement("h4");
            h.textContent = "🔑 رمز ربط لمرة واحدة";
            card.appendChild(h);
            var no = document.createElement("div");
            no.className = "muted";
            no.textContent = "الرقم الدراسي: " + String(d.studentNo || "—");
            card.appendChild(no);
            var codeEl = document.createElement("div");
            codeEl.setAttribute("dir", "ltr");
            codeEl.style.fontSize = "1.2rem";
            codeEl.style.letterSpacing = "2px";
            codeEl.textContent = String(d.code);
            card.appendChild(codeEl);
            var exp = document.createElement("div");
            exp.className = "muted";
            exp.textContent = "صالح حتى: " + String(d.expiresAt || "—") + " (مرة واحدة فقط، لا يُخزَّن الرمز بعد إغلاق هذه البطاقة).";
            card.appendChild(exp);
            var btns = document.createElement("div");
            btns.className = "row-flex";
            var copy = document.createElement("button");
            copy.type = "button";
            copy.className = "btn btn-ghost sm";
            copy.textContent = "📋 نسخ الرمز";
            copy.addEventListener("click", function () {
              var text = String(d.code);
              try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  navigator.clipboard.writeText(text).then(function () { copy.textContent = "✅ نُسخ"; })
                    .catch(function () { copy.textContent = "انسخه يدويًا"; });
                } else copy.textContent = "انسخه يدويًا";
              } catch (e) { copy.textContent = "انسخه يدويًا"; }
            });
            btns.appendChild(copy);
            var revoke = document.createElement("button");
            revoke.type = "button";
            revoke.className = "btn btn-red sm";
            revoke.textContent = "إلغاء الرمز";
            revoke.addEventListener("click", async function () {
              var rv = await C.revokeLink(S.currentAcademy, uid);
              if (rv.error) { toast("⛔ " + denied(rv), "err"); return; }
              slot.textContent = "";
              toast("✅ أُلغي الرمز", "ok");
            });
            btns.appendChild(revoke);
            card.appendChild(btns);
            slot.appendChild(card);
            try { await C.logAudit(S.currentAcademy, "member.link_code", "member", uid, { studentNo: d.studentNo || null }); } catch (e) {}
          });
        });
      }
      var pg = el("acadTPage");
      if (pg) pg.textContent = "ص " + st.page + (r.count ? (" / " + Math.max(1, Math.ceil(r.count / C.PAGE_SIZE))) : "");
    }
    el("acadTPrev").addEventListener("click", function () { st.page = Math.max(1, st.page - 1); load(); });
    el("acadTNext").addEventListener("click", function () { st.page = st.page + 1; load(); });
    el("acadTSearch").addEventListener("input", function (e) { st.search = e.target.value.trim(); load(); });
    el("acadTAdd").addEventListener("click", async function () {
      var uid = el("acadTUid").value.trim(), role = el("acadTRole").value;
      var msg = el("acadTMsg");
      var r = await C.addMember(S.currentAcademy, uid, role);
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ تمت الإضافة";
      if (!r.error) { try { await C.logAudit(S.currentAcademy, "member.add", "member", uid, { role: role }); } catch (e) {} el("acadTUid").value = ""; load(); }
    });
    await load();
  }

  async function renderClasses() {
    var box = el("acadClassesBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("academy-classes")) { box.innerHTML = ""; return; }
    if (!S.currentAcademy) { box.innerHTML = '<div class="muted">' + esc(tr("noMember")) + "</div>"; return; }
    var st = S.classes;
    var canManage = canManageCurrentAcademy();
    box.innerHTML =
      '<div class="row-flex"><input id="acadCSearch" class="full-input" style="flex:1" placeholder="بحث باسم الفصل…">' +
      '<button class="btn btn-ghost sm" id="acadCPrev">‹</button><span class="muted" id="acadCPage"></span>' +
      '<button class="btn btn-ghost sm" id="acadCNext">›</button></div>' +
      '<div id="acadCList"><div class="muted">…</div></div>' +
      (!canManage ? '<div class="muted">👁️ عرض الفصول المسندة إليك فقط. إنشاء/تعديل/أرشفة الفصول وتعيين المعلمين من صلاحيات مدير الأكاديمية.</div>' :
      '<div class="panel glass"><h4>➕ فصل جديد</h4>' +
      '<div class="row-flex"><input id="acadCName" class="full-input" style="flex:2" placeholder="اسم الفصل (2..120)" maxlength="120">' +
      '<select id="acadCLevel"><option value="">—</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option></select>' +
      '<button class="btn btn-primary sm" id="acadCCreate">إنشاء</button></div>' +
      '<div class="muted" id="acadCMsg"></div>' + (canManage ? "</div>" : ""));
    async function load() {
      var list = el("acadCList");
      var r = await C.listClasses(S.currentAcademy, { page: st.page, size: C.PAGE_SIZE, search: st.search });
      if (isAcademyBlocked(r)) { list.innerHTML = '<div class="muted">🚫 ' + esc(denied(r)) + "</div>"; return; }
      if (r.code === "SETUP_REQUIRED") { list.innerHTML = '<div class="muted">' + esc(tr("setupMissing")) + "</div>"; return; }
      if (r.error) { list.innerHTML = '<div class="muted">⛔ ' + esc(denied(r)) + "</div>"; return; }
      var rows = r.data || [];
      if (!rows.length) {
        list.innerHTML = canManage
          ? '<div class="muted">لا توجد فصول بعد — أنشئ أول فصل أدناه.</div>'
          : '<div class="muted">لا توجد فصول مسندة إليك بعد.</div>';
      }
      else {
        list.innerHTML = rows.map(function (c) {
          var manageControls = canManage
            ? ('<input data-cname="' + esc(c.id) + '" class="full-input" value="' + esc(c.name) + '" maxlength="120" style="flex:2">' +
              '<select data-clevel="' + esc(c.id) + '"><option value="">—</option>' +
              ["A1", "A2", "B1", "B2"].map(function (L) {
                return '<option' + (c.level === L ? " selected" : "") + ">" + L + "</option>";
              }).join("") + "</select>" +
              '<button class="btn btn-ghost sm" data-csave="' + esc(c.id) + '">حفظ</button>' +
              (c.archived_at
                ? '<button class="btn btn-ghost sm" data-cunarch="' + esc(c.id) + '">إلغاء الأرشفة</button>'
                : '<button class="btn btn-ghost sm" data-carch="' + esc(c.id) + '">أرشفة</button>') +
              '<button class="btn btn-ghost sm" data-cteacher="' + esc(c.id) + '">👥 المعلمون</button>')
            : "";
          return '<div class="device-item"><div class="device-info"><strong>' + esc(c.name) + "</strong> " +
            '<span class="provider-badge">' + esc(c.level || "—") + "</span> " +
            (c.archived_at ? '<span class="provider-badge">🗄️ archived</span>' : "") + "</div>" +
            '<div class="row-flex">' + manageControls +
            '<button class="btn btn-ghost sm" data-cenroll="' + esc(c.id) + '">🎓 التسجيل</button></div>' +
            '<div class="muted" data-cteachers="' + esc(c.id) + '"></div></div>';
        }).join("");
        list.querySelectorAll("[data-csave]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var id = b.getAttribute("data-csave");
            var nm = list.querySelector('[data-cname="' + id + '"]').value;
            var lv = list.querySelector('[data-clevel="' + id + '"]').value || null;
            var rr = await C.updateClass(id, { name: nm, level: lv });
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ تم حفظ الفصل", rr.error ? "err" : "ok");
            if (!rr.error) load();
          });
        });
        list.querySelectorAll("[data-carch]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var rr = await C.updateClass(b.getAttribute("data-carch"), { archived: true });
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ أُرشف الفصل", rr.error ? "err" : "ok");
            if (!rr.error) load();
          });
        });
        list.querySelectorAll("[data-cunarch]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var rr = await C.updateClass(b.getAttribute("data-cunarch"), { archived: false });
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ أُلغيت الأرشفة", rr.error ? "err" : "ok");
            if (!rr.error) load();
          });
        });
        list.querySelectorAll("[data-cteacher]").forEach(function (b) {
          b.addEventListener("click", async function () { await toggleTeachers(b.getAttribute("data-cteacher")); });
        });
        list.querySelectorAll("[data-cenroll]").forEach(function (b) {
          b.addEventListener("click", function () {
            S.enroll.classId = b.getAttribute("data-cenroll");
            S.enroll.page = 1;
            try { if (typeof showPage === "function") showPage("academy-enroll"); } catch (e) {}
            renderEnroll();
          });
        });
      }
      var pg = el("acadCPage");
      if (pg) pg.textContent = "ص " + st.page + (r.count ? (" / " + Math.max(1, Math.ceil(r.count / C.PAGE_SIZE))) : "");
    }
    async function toggleTeachers(classId) {
      var slot = document.querySelector('[data-cteachers="' + classId + '"]');
      if (!slot) return;
      if (slot.dataset.open === "1") { slot.innerHTML = ""; slot.dataset.open = ""; return; }
      slot.dataset.open = "1";
      slot.innerHTML = '<div class="muted">…</div>';
      var t = await C.listClassTeachers(classId);
      if (t.error) { slot.innerHTML = '<div class="muted">⛔ ' + esc(denied(t)) + "</div>"; return; }
      slot.innerHTML =
        '<div class="muted">المعلمون المعيّنون (' + t.data.length + '): ' +
        (t.data.map(function (x) { return '<code dir="ltr">' + esc(x.teacher_id.slice(0, 8)) + '…</code>'; }).join(" ") || "—") + "</div>" +
        '<div class="row-flex"><input data-tuid class="full-input" dir="ltr" placeholder="Teacher User ID (UUID)" style="flex:2">' +
        '<button class="btn btn-primary sm" data-tadd>تعيين</button></div><div class="muted" data-tmsg></div>' +
        '<div class="row-flex">' + t.data.map(function (x) {
          return '<button class="btn btn-red sm" data-tdel="' + esc(x.teacher_id) + '">✖ ' + esc(x.teacher_id.slice(0, 8)) + "…</button>";
        }).join("") + "</div>";
      slot.querySelector("[data-tadd]").addEventListener("click", async function () {
        var uid = slot.querySelector("[data-tuid]").value.trim();
        var rr = await C.assignTeacher(classId, uid);
        slot.querySelector("[data-tmsg]").textContent = rr.error ? ("⛔ " + denied(rr)) : "✅ تم التعيين";
        if (!rr.error) { try { await C.logAudit(S.currentAcademy, "teacher.assign", "teacher_assignment", classId, { teacher: uid }); } catch (e) {} toggleTeachers(classId); slot.dataset.open = "1"; await toggleTeachersRefresh(classId, slot); }
      });
      slot.querySelectorAll("[data-tdel]").forEach(function (b) {
        b.addEventListener("click", async function () {
          var rr = await C.unassignTeacher(classId, b.getAttribute("data-tdel"));
          toast(rr.error ? ("⛔ " + denied(rr)) : "✅ أُلغي التعيين", rr.error ? "err" : "ok");
          if (!rr.error) { slot.dataset.open = ""; toggleTeachers(classId); }
        });
      });
    }
    async function toggleTeachersRefresh(classId, slot) {
      slot.dataset.open = "";
      // reopen via the class-list button path (simple + bounded)
      var btn = document.querySelector('[data-cteacher="' + classId + '"]');
      if (btn) btn.click();
    }
    el("acadCPrev").addEventListener("click", function () { st.page = Math.max(1, st.page - 1); load(); });
    el("acadCNext").addEventListener("click", function () { st.page = st.page + 1; load(); });
    el("acadCSearch").addEventListener("input", function (e) { st.search = e.target.value.trim(); st.page = 1; load(); });
    var createBtn = el("acadCCreate");
    if (createBtn && canManage) createBtn.addEventListener("click", async function () {
      var r = await C.createClass(S.currentAcademy, { name: el("acadCName").value, level: el("acadCLevel").value || null });
      var msg = el("acadCMsg");
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ تم إنشاء الفصل";
      if (!r.error) {
        try { await C.logAudit(S.currentAcademy, "class.create", "class", r.data.id, { name: r.data.name }); } catch (e) {}
        el("acadCName").value = ""; st.page = 1; load();
      }
    });
    await load();
  }

  async function renderEnroll() {
    var box = el("acadEnrollBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("academy-enroll")) { box.innerHTML = ""; return; }
    if (!S.currentAcademy) { box.innerHTML = '<div class="muted">' + esc(tr("noMember")) + "</div>"; return; }
    var cls = await C.listClasses(S.currentAcademy, { page: 1, size: C.MAX_PAGE_SIZE });
    var classes = (cls.data || []).filter(function (c) { return !c.archived_at; });
    if (!S.enroll.classId && classes.length) S.enroll.classId = classes[0].id;
    box.innerHTML =
      '<div class="row-flex"><label class="muted">الفصل:</label><select id="acadEClass">' +
      classes.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (c.id === S.enroll.classId ? " selected" : "") + ">" + esc(c.name) + " (" + esc(c.level || "—") + ")</option>";
      }).join("") + "</select>" +
      '<button class="btn btn-ghost sm" id="acadEPrev">‹</button><span class="muted" id="acadEPage"></span>' +
      '<button class="btn btn-ghost sm" id="acadENext">›</button></div>' +
      '<div id="acadEList"><div class="muted">…</div></div>' +
      '<div class="panel glass"><h4>➕ تسجيل طالب موجود</h4>' +
      '<div class="muted">أدخل User ID لطالب مسجّل وعضو في الأكاديمية. الإزالة تُبطل وصول الفصل فقط — الحساب وسجل التعلم يبقيان.</div>' +
      '<div class="row-flex"><input id="acadEUid" class="full-input" dir="ltr" placeholder="Student User ID (UUID)" style="flex:2">' +
      '<button class="btn btn-primary sm" id="acadEAdd">تسجيل</button></div><div class="muted" id="acadEMsg"></div></div>';
    var sel = el("acadEClass");
    if (sel) sel.addEventListener("change", function () { S.enroll.classId = sel.value; S.enroll.page = 1; load(); });
    el("acadEPrev").addEventListener("click", function () { S.enroll.page = Math.max(1, S.enroll.page - 1); load(); });
    el("acadENext").addEventListener("click", function () { S.enroll.page = S.enroll.page + 1; load(); });
    el("acadEAdd").addEventListener("click", async function () {
      if (!S.enroll.classId) return;
      var r = await C.enrollStudent(S.enroll.classId, el("acadEUid").value.trim());
      var msg = el("acadEMsg");
      if (msg) msg.textContent = r.error ? ("⛔ " + denied(r)) : "✅ تم التسجيل";
      if (!r.error) {
        try { await C.logAudit(S.currentAcademy, "enrollment.add", "enrollment", S.enroll.classId, { student: el("acadEUid").value.trim() }); } catch (e) {}
        el("acadEUid").value = ""; load();
      }
    });
    async function load() {
      var list = el("acadEList");
      if (!S.enroll.classId) { list.innerHTML = '<div class="muted">لا يوجد فصل نشط.</div>'; return; }
      var r = await C.listEnrollments(S.enroll.classId, { page: S.enroll.page, size: C.PAGE_SIZE });
      if (isAcademyBlocked(r)) { list.innerHTML = '<div class="muted">🚫 ' + esc(denied(r)) + "</div>"; return; }
      if (r.code === "SETUP_REQUIRED") { list.innerHTML = '<div class="muted">' + esc(tr("setupMissing")) + "</div>"; return; }
      if (r.error) { list.innerHTML = '<div class="muted">⛔ ' + esc(denied(r)) + "</div>"; return; }
      var rows = r.data || [];
      if (!rows.length) { list.innerHTML = '<div class="muted">لا يوجد طلاب مسجلون بعد — سجّل أول طالب أدناه.</div>'; }
      else {
        var prof = await C.getProfiles(rows.map(function (e) { return e.student_id; }));
        var names = {};
        (prof.data || []).forEach(function (p) { names[p.id] = p.display_name || ""; });
        list.innerHTML = rows.map(function (e) {
          return '<div class="device-item"><div class="device-info"><strong dir="ltr">' + esc(e.student_id.slice(0, 8)) + '…</strong> ' +
            "<span>" + esc(names[e.student_id] || "") + "</span></div>" +
            '<button class="btn btn-red sm" data-e-del="' + esc(e.student_id) + '">إزالة من الفصل</button></div>';
        }).join("");
        list.querySelectorAll("[data-e-del]").forEach(function (b) {
          b.addEventListener("click", async function () {
            if (!confirm("إزالة الطالب من الفصل؟ (حسابه وسجله يبقيان)")) return;
            var rr = await C.removeEnrollment(S.enroll.classId, b.getAttribute("data-e-del"));
            toast(rr.error ? ("⛔ " + denied(rr)) : "✅ أُزيل من الفصل", rr.error ? "err" : "ok");
            if (!rr.error) load();
          });
        });
      }
      var pg = el("acadEPage");
      if (pg) pg.textContent = "ص " + S.enroll.page + (r.count ? (" / " + Math.max(1, Math.ceil(r.count / C.PAGE_SIZE))) : "");
    }
    await load();
  }


  function academyAiPanelHtml() {
    return '<section class="panel glass" id="academyAiPanel">' +
      '<h3>' + esc(tr("acadAiTitle")) + '</h3>' +
      '<p class="muted">' + esc(tr("acadAiDesc")) + '</p>' +
      '<div class="row-flex"><select id="acadAiTask" aria-label="' + esc(tr("acadAiTitle")) + '">' +
      '<option value="lesson_plan">' + esc(tr("acadAiTaskLesson")) + '</option>' +
      '<option value="worksheet">' + esc(tr("acadAiTaskWorksheet")) + '</option>' +
      '<option value="class_activity">' + esc(tr("acadAiTaskActivity")) + '</option>' +
      '<option value="assessment_rubric">' + esc(tr("acadAiTaskRubric")) + '</option>' +
      '<option value="grammar_explanation">' + esc(tr("acadAiTaskGrammar")) + '</option>' +
      '<option value="teacher_tutor">' + esc(tr("acadAiTaskTutor")) + '</option></select>' +
      '<select id="acadAiLevel" aria-label="' + esc(tr("acadAiLevel")) + '">' +
      '<option value="A1">A1</option><option value="A2" selected>A2</option><option value="B1">B1</option><option value="B2">B2</option></select></div>' +
      '<textarea id="acadAiPrompt" rows="3" maxlength="2000" placeholder="' + esc(tr("acadAiPrompt")) + '"></textarea>' +
      '<div class="row-flex"><button class="btn btn-primary sm" id="acadAiRun" type="button">' + esc(tr("acadAiRun")) + '</button></div>' +
      '<p class="muted">' + esc(tr("acadAiNote")) + '</p>' +
      '<div id="acadAiOutput" aria-live="polite">' + esc(tr("acadAiEmpty")) + '</div>' +
      '</section>';
  }

  function academyAiResultHtml(result) {
    var html = '<div class="panel glass"><h4>' + esc(result.title || "") + '</h4>';
    if (result.answer) html += '<p>' + esc(result.answer) + '</p>';
    if (result.answer_ar) html += '<p class="muted">' + esc(result.answer_ar) + '</p>';
    if (Array.isArray(result.objectives) && result.objectives.length) {
      html += '<h5>' + esc(tr("acadAiObjectives")) + '</h5><ul>' +
        result.objectives.slice(0, 6).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
    }
    if (Array.isArray(result.steps) && result.steps.length) {
      html += '<h5>' + esc(tr("acadAiSteps")) + '</h5><ol>' +
        result.steps.slice(0, 8).map(function (x) {
          return '<li><b>' + esc(x.title || "") + '</b> (' + esc(String(x.duration_minutes || 0)) + ' min) — ' + esc(x.description || "") + '</li>';
        }).join("") + '</ol>';
    }
    if (Array.isArray(result.materials) && result.materials.length) {
      html += '<h5>' + esc(tr("acadAiMaterials")) + '</h5><ul>' +
        result.materials.slice(0, 8).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
    }
    if (Array.isArray(result.questions) && result.questions.length) {
      html += '<h5>' + esc(tr("acadAiQuestions")) + '</h5><ol>' +
        result.questions.slice(0, 10).map(function (x) {
          return '<li>' + esc(x.prompt || "") + '<br><span class="muted">' + esc(x.answer_key || "") + '</span> — ' + esc(String(x.points || 0)) + '</li>';
        }).join("") + '</ol>';
    }
    if (result.teacher_notes) html += '<h5>' + esc(tr("acadAiTeacherNotes")) + '</h5><p>' + esc(result.teacher_notes) + '</p>';
    if (result.next_step) html += '<p><b>' + esc(tr("acadAiNext")) + ':</b> ' + esc(result.next_step) + '</p>';
    return html + '</div>';
  }

  function academyAiStatusText(code) {
    if (code === "ACADEMY_CLASS_REQUIRED") return tr("acadAiClassRequired");
    if (code === "ACADEMY_ACCESS_DENIED" || code === "ACADEMY_UNAUTHORIZED") return tr("acadAiDenied");
    if (code === "ACADEMY_AI_DISABLED" || code === "ACADEMY_AI_NOT_CONFIGURED") return tr("acadAiDisabled");
    if (code === "ACADEMY_PERSONAL_DATA_NOT_ALLOWED") return tr("acadAiPersonalData");
    return tr("acadAiUnavailable");
  }

  async function academyAiResponseError(response) {
    var code = response && response.data && typeof response.data.error === "string" ? response.data.error : "";
    if (!code && response && response.error) {
      try {
        var context = response.error.context;
        var copy = context && typeof context.clone === "function" ? context.clone() : null;
        var detail = copy ? await copy.json() : null;
        if (detail && typeof detail.error === "string") code = detail.error;
      } catch (e) {}
    }
    return code;
  }

  function bindAcademyAiPanel() {
    var button = el("acadAiRun"), input = el("acadAiPrompt"), output = el("acadAiOutput");
    if (!button || !input || !output) return;
    button.addEventListener("click", async function () {
      var promptText = String(input.value || "").trim();
      if (!promptText || button.disabled) return;
      var academyId = S.currentAcademy, userId = S.user && S.user.id;
      if (!academyId || !userId || !window.AcademyAuth || !window.AcademyAuth.getClient) {
        output.textContent = tr("acadAiUnavailable"); return;
      }
      var client = window.AcademyAuth.getClient();
      if (!client || !client.functions || typeof client.functions.invoke !== "function") {
        output.textContent = tr("acadAiUnavailable"); return;
      }
      var classSelect = el("acadTDClass");
      var classId = classSelect && classSelect.value ? classSelect.value : null;
      var taskSelect = el("acadAiTask"), levelSelect = el("acadAiLevel");
      var body = {
        academyId: academyId,
        classId: classId,
        task: taskSelect ? taskSelect.value : "lesson_plan",
        level: levelSelect ? levelSelect.value : "A1",
        uiLanguage: lang(),
        text: promptText
      };
      button.disabled = true;
      output.textContent = tr("acadAiBusy");
      try {
        var response = await client.functions.invoke("academy-ai-core", { body: body });
        var code = await academyAiResponseError(response);
        // Discard late responses after an Academy account, tenant, or class switch.
        var currentSelect = el("acadTDClass");
        var currentClassId = currentSelect && currentSelect.value ? currentSelect.value : null;
        if (!S.user || S.user.id !== userId || S.currentAcademy !== academyId || currentClassId !== classId) return;
        var data = response && response.data;
        if (response && response.error) {
          output.textContent = academyAiStatusText(code); return;
        }
        if (!data || data.ok !== true || !data.result) {
          output.textContent = academyAiStatusText(code); return;
        }
        output.innerHTML = academyAiResultHtml(data.result);
      } catch (e) {
        output.textContent = tr("acadAiUnavailable");
      } finally {
        button.disabled = false;
      }
    });
  }

  async function renderTeacherDash() {
    var box = el("acadTeacherBody");
    if (!box) return;
    var C = window.AcademyCore;
    if (!pageAllowed("teacher")) { box.innerHTML = ""; return; }
    if (!S.user) { box.innerHTML = '<div class="muted">' + esc(tr("signin")) + "</div>"; return; }
    var mine = await C.myTeachingClasses({ page: 1, size: C.MAX_PAGE_SIZE });
    if (isAcademyBlocked(mine)) { box.innerHTML = '<div class="muted">🚫 ' + esc(denied(mine)) + "</div>"; return; }
    if (mine.code === "SETUP_REQUIRED") { box.innerHTML = '<div class="muted">' + esc(tr("setupMissing")) + "</div>"; return; }
    if (mine.error) { box.innerHTML = '<div class="muted">⛔ ' + esc(denied(mine)) + "</div>"; return; }
    var classes = mine.data || [];
    // Academy managers also see academy classes here (read path stays RLS-gated).
    if (!classes.length && S.currentAcademy) {
      var all = await C.listClasses(S.currentAcademy, { page: 1, size: C.MAX_PAGE_SIZE });
      if (!all.error) classes = (all.data || []).filter(function (c) { return !c.archived_at; }).slice(0, 5);
    }
    if (!classes.length) {
      box.innerHTML = academyAiPanelHtml() + '<div class="muted">لا توجد فصول مُسندة إليك بعد. عند تعيينك من مدير الأكاديمية ستظهر فصولك هنا مع طلابها وتقدمهم.</div>';
      bindAcademyAiPanel();
      return;
    }
    if (!S.teacherDash.classId) S.teacherDash.classId = classes[0].id;
    box.innerHTML = academyAiPanelHtml() +
      '<div class="row-flex"><label class="muted">الفصل:</label><select id="acadTDClass">' +
      classes.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (c.id === S.teacherDash.classId ? " selected" : "") + ">" + esc(c.name) + " (" + esc(c.level || "—") + ")</option>";
      }).join("") + "</select>" +
      '<button class="btn btn-ghost sm" id="acadTDPrev">‹</button><span class="muted" id="acadTDPage"></span>' +
      '<button class="btn btn-ghost sm" id="acadTDNext">›</button></div>' +
      '<div id="acadTDList"><div class="muted">…</div></div>' +
      '<div id="acadTDDetail"></div>' +
      '<div class="muted">تُحسب الملخصات فقط من سجلات التقدم الحقيقية (user_progress.state). الغياب = لا بيانات (يُعرض صراحة)، ولا تُخترع درجات أو حضور.</div>';
    bindAcademyAiPanel();
    el("acadTDClass").addEventListener("change", function (e) { S.teacherDash.classId = e.target.value; S.teacherDash.page = 1; S.teacherDash.detail = null; load(); });
    el("acadTDPrev").addEventListener("click", function () { S.teacherDash.page = Math.max(1, S.teacherDash.page - 1); load(); });
    el("acadTDNext").addEventListener("click", function () { S.teacherDash.page = S.teacherDash.page + 1; load(); });
    async function load() {
      var list = el("acadTDList"), det = el("acadTDDetail");
      if (det) det.innerHTML = "";
      var r = await C.listEnrollments(S.teacherDash.classId, { page: S.teacherDash.page, size: 10 });
      if (r.error) { list.innerHTML = '<div class="muted">⛔ ' + esc(denied(r)) + "</div>"; return; }
      var rows = r.data || [];
      if (!rows.length) { list.innerHTML = '<div class="muted">لا يوجد طلاب في هذا الفصل بعد.</div>'; return; }
      var prof = await C.getProfiles(rows.map(function (e) { return e.student_id; }));
      var names = {};
      (prof.data || []).forEach(function (p) { names[p.id] = p.display_name || ""; });
      // Bounded: fetch progress ONLY for the visible page (≤10 students).
      var cards = [];
      for (var i = 0; i < rows.length; i++) {
        var sid = rows[i].student_id;
        var pr = await C.getBridgedProgress(S.currentAcademy, S.teacherDash.classId, sid);
        var sum = pr.summary || C.aggregateProgress(null);
        cards.push({ sid: sid, name: names[sid] || "", sum: sum, denied: !!pr.error,
          err: pr.error || null, code: pr.code || null });
      }
      list.innerHTML = cards.map(function (c) {
        if (c.denied) {
          return '<div class="device-item"><div class="device-info"><strong dir="ltr">' + esc(c.sid.slice(0, 8)) + '…</strong> ' +
            "<span>" + esc(c.name) + "</span></div><div class=\"muted\">⛔ " + esc((c.err && c.err.error) || "not authorized") + "</div></div>";
        }
        var s = c.sum;
        var body;
        if (c.code === "LINK_REQUIRED") {
          body = "🔗 لم يربط الطالب حسابه بعد. سلّم مدير الأكاديمية رمز ربط للطالب من صفحة الأعضاء.";
        } else if (c.code === "BRIDGE_DISABLED") {
          body = "🔌 جسر التقدم غير مهيأ في هذا البناء؛ لا تُعرض أرقام وهمية.";
        } else {
          body = s.hasData
            ? ("✅ محاولات: <b>" + s.totalAnswered + "</b> • دقة: <b>" + s.accuracy + "٪</b> • أخطاء مفتوحة: <b>" + s.mistakesOpen + "</b> • مراجعة مستحقة: <b>" + s.dueReview + "</b>" +
              (s.weekly && s.weekly.hasData ? (" • آخر ٧ أيام: <b>" + s.weekly.curAns + "</b> (" + s.weekly.curPct + "٪)") : ""))
            : "📭 لا توجد بيانات تقدم بعد لهذا الطالب.";
        }
        return '<div class="device-item"><div class="device-info"><strong dir="ltr">' + esc(c.sid.slice(0, 8)) + '…</strong> ' +
          "<span>" + esc(c.name) + "</span></div><div class=\"muted\">" + body + "</div>" +
          (c.code === "LINK_REQUIRED" || c.code === "BRIDGE_DISABLED" ? "" :
            '<button class="btn btn-ghost sm" data-td-detail="' + esc(c.sid) + '">عرض التفاصيل</button>') + "</div>";
      }).join("");
      list.querySelectorAll("[data-td-detail]").forEach(function (b) {
        b.addEventListener("click", async function () { await showDetail(b.getAttribute("data-td-detail")); });
      });
      var pg = el("acadTDPage");
      if (pg) pg.textContent = "ص " + S.teacherDash.page + (r.count ? (" / " + Math.max(1, Math.ceil(r.count / 10))) : "");
      if (S.teacherDash.detail) await showDetail(S.teacherDash.detail, true);
    }
    async function showDetail(sid, keep) {
      S.teacherDash.detail = sid;
      var det = el("acadTDDetail");
      if (!det) return;
      det.innerHTML = '<div class="muted">…</div>';
      var pr = await C.getBridgedProgress(S.currentAcademy, S.teacherDash.classId, sid);
      if (pr.error) { det.innerHTML = '<div class="muted">⛔ ' + esc(denied(pr)) + "</div>"; return; }
      if (pr.code === "LINK_REQUIRED") {
        det.innerHTML = '<div class="panel glass"><h4>🔗 لا يوجد ربط بعد</h4><div class="muted">لم يربط هذا الطالب حسابه بأكاديمية عبر رمز الربط، لذلك لا يوجد تقدم يمكن عرضه. لا تُعرض أرقام وهمية.</div></div>';
        return;
      }
      if (pr.code === "BRIDGE_DISABLED") {
        det.innerHTML = '<div class="panel glass"><h4>🔌 الجسر غير مهيأ</h4><div class="muted">تم الربط لكن جسر التقدم غير مفعّل في هذا البناء.</div></div>';
        return;
      }
      var s = pr.summary;
      det.innerHTML = '<div class="panel glass"><h4>🎓 <code dir="ltr">' + esc(sid.slice(0, 13)) + '…</code></h4>' +
        (s.hasData
          ? ("<div>محاولات: <b>" + s.totalAnswered + "</b> • صحيحة: <b>" + s.totalCorrect + "</b> • دقة: <b>" + s.accuracy + "٪</b></div>" +
            "<div>آخر نشاط: " + esc(s.lastActivity || "—") + "</div>" +
            '<div class="muted">ملخص فقط عبر جسر التقدم؛ لا تُعاد أحداث التعلم الخام.</div>')
          : '<div class="muted">📭 لا توجد بيانات تقدم بعد — يُعرض هذا صراحة بدل اختراع درجات.</div>') +
        "</div>";
      if (!keep) { try { det.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {} }
    }
    await load();
  }

  // Neutral denial surface: no data, no role details, one way back.
  function showAccessDenied() {
    try {
      var title = el("academyAccessDeniedTitle");
      if (title) title.textContent = tr("acadAccessDeniedTitle");
      var msg = el("academyAccessDeniedMsg");
      if (msg) msg.textContent = tr("acadAccessDeniedMsg");
      var back = el("academyReturnLearning");
      if (back) back.textContent = tr("acadReturnLearning");
    } catch (e) {}
    try {
      document.querySelectorAll("[data-academy-page]").forEach(function (sec) {
        if (sec.classList) sec.classList.add("hidden");
      });
    } catch (e2) {}
  }

  // Wrap showPage ONCE (outermost). Every navigation path, including a
  // programmatic nav-item click or a direct showPage("academy-*") call, must
  // pass through the verified-role gate. Anything unverified is denied.
  function installNavGuard() {
    try {
      var current = null;
      try {
        if (typeof window !== "undefined" && typeof window.showPage === "function") current = window.showPage;
      } catch (e) {}
      if (!current && typeof showPage === "function") current = showPage;
      if (typeof current !== "function") return false;
      if (current.__academyRoleGuard) return true;
      var base = current;
      var guarded = function (name) {
        try {
          var C = null;
          try { C = window.AcademyCore || null; } catch (e) {}
          var isPortal = !!(C && typeof C.isAcademyPortalPage === "function" && C.isAcademyPortalPage(name));
          if (isPortal && !pageAllowed(name)) {
            showAccessDenied();
            return base.apply(this, ["academy-denied"]);
          }
        } catch (e2) {
          try { showAccessDenied(); } catch (e3) {}
          try { return base.apply(this, ["academy-denied"]); } catch (e4) {}
          return;
        }
        return base.apply(this, arguments);
      };
      try {
        for (var k in base) {
          try { if (Object.prototype.hasOwnProperty.call(base, k)) guarded[k] = base[k]; } catch (e5) {}
        }
      } catch (e6) {}
      guarded.__academyRoleGuard = true;
      try {
        if (typeof window !== "undefined") window.showPage = guarded;
      } catch (e7) {}
      try { showPage = guarded; } catch (e8) {}
      return true;
    } catch (e) { return false; }
  }

  function bindDeniedReturn() {
    try {
      var back = el("academyReturnLearning");
      if (!back) return;
      back.addEventListener("click", function () {
        try { if (typeof showPage === "function") showPage("dashboard"); } catch (e) {}
      });
    } catch (e) {}
  }

  function bindNavRefresh() {
    try {
      document.querySelectorAll('.nav-item[data-page^="academy-"], .nav-item[data-page="teacher"]').forEach(function (b) {
        b.addEventListener("click", function () { setTimeout(refreshAll, 50); });
      });
    } catch (e) {}
    try {
      // Academy session changes only: dedicated Academy session drives the
      // portal (independence by design).
      if (window.AcademyAuth && typeof window.AcademyAuth.onAuthStateChange === "function") {
        window.AcademyAuth.onAuthStateChange(function (event, session) {
          try {
            if (!session || event === "SIGNED_OUT") {
              resetPortalState("auth_no_session");
              try { statusBanner(); } catch (e2) {}
              try { renderAuthBox(); } catch (e3) {}
            }
          } catch (e) {}
          setTimeout(refreshAll, 300);
        });
      }
    } catch (e) {}
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    try {
      if (!document.getElementById("acadSetupBanner")) return; // learner entry (index.html): stay inert
      installNavGuard();
      bindDeniedReturn();
      bindNavRefresh();
      refreshAll();
      // Manual refresh button (honest, always available)
      var rb = el("acadRefresh");
      if (rb) rb.addEventListener("click", refreshAll);
    } catch (e) {
      try { resetPortalState("init_failed"); } catch (e2) {}
      console.warn("[AcademyPortal] init failed:", e);
    }
  });

  try {
    if (typeof window !== "undefined" && window) {
      window.__AcademyPortalTest = {
        getState: function () { return S; },
        reset: resetPortalState,
        tr: tr,
        denied: denied,
        refreshAll: refreshAll,
        syncAccess: syncPortalAccess,
        applyAccessVisibility: applyAccessVisibility,
        pageAllowed: pageAllowed,
        installNavGuard: installNavGuard
      };
    }
  } catch (e) {}
})();
