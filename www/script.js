/* Deutsch Master - App Logic (Vanilla JS) */
"use strict";
/* DM-006/007 Phase 1 content quarantine. Unreviewed generated library packs
   stay OFF every default learner path. Archive/debug opt-in only: add ?gen=1
   to the page URL, or set window.DM_PUBLISH_GENERATED=true BEFORE this script
   runs. No generated pack or row is deleted, renamed, or rewritten. */
(function () {
  var on = false;
  try {
    var f = window.DM_PUBLISH_GENERATED;
    on = (f === true || f === 1 || f === "1" || f === "true");
    if (!on) on = /[?&]gen=1(?:[&#]|$)/.test(window.location.search || "");
  } catch (e) {}
  try { window.DM_GENERATED_ENABLED = on; } catch (e) {}
})();
/* ---------- interface language keys (same I18N system; queued: this file loads
   before study.js, merged there once - see __earlyI18N) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_detail_title:"اضغط للتفاصيل والنطق 🔊",sc_say:"نطق",sc_say_pl:"نطق الجمع",sc_fav:"مفضلة",sc_copy:"نسخ",sc_copy_ok:"تم نسخ الكلمة ✅",sc_copy_fail:"تعذّر النسخ ❌",sc_pron:"النطق: ",sc_card_known:"✅ أعرفها",sc_card_hard:"🔴 صعبة",sc_card_review:"🔁 مراجعة",sc_card_later:"⏳ لاحقًا",sc_card_ex:"🔊 المثال",sc_card_quiz:"❓ اختبرني",sc_status_saved:"أحسنت! كلمة محفوظة ✅",sc_status_updated:"تم تحديث حالة الكلمة 📌",sc_fav_added:"أُضيفت للمفضلة ❤️",sc_fav_removed:"أُزيلت من المفضلة",sc_kap_my:"➕ كلماتي المضافة",sc_sent_listen:"🔊 استماع",sc_sent_more:"عرض المزيد (",sc_q_article:"ما الأداة الصحيحة؟ — ",sc_q_article_ex:"احفظ الأداة مع الكلمة!",sc_q_meaning:"اختر المعنى الصحيح: ",sc_q_translate:"اختر الكلمة الألمانية الصحيحة: ",sc_q_plural:"ما جمع الكلمة؟ — ",sc_q_plural_ex:"الجمع: ",sc_q_write:"اكتب الأداة الصحيحة: ___ ",sc_q_write_ex:"الإجابة: ",sc_q_listen:"🎧 استمع واختر الكلمة التي سمعتها",sc_q_listen_ex:"سمعت: ",sc_q_sentence:"أكمل الجملة: ",sc_q_order:"🔀 رتّب الكلمات لتكوين جملة صحيحة: (",sc_q_order_ex:"الجملة الصحيحة: ",sc_q_listen1:"🎧 استمع للكلمة (١) — ما الكلمة التي سمعتها؟",sc_q_listen2:"🎧 (٢) ما أداة الكلمة التي سمعتها؟",sc_fb_ok:"صحيح ✅ ",sc_fb_no:"خطأ ❌ ",sc_qt_mist:"❌ أخطائي",sc_quiz_done:"🎉 اختبار مكتمل — ",sc_quiz_your:"إجابتك:",sc_quiz_right:"الصحيحة:",sc_quiz_noerr:"ممتاز — بلا أخطاء! 🎉",sc_u_sent:"جملة",sc_u_rule:"قاعدة",sc_u_word:"كلمة",sc_u_err:"خطأ",sc_u_due:"مستحقة",sc_practice:"🎯 تدريب"},en:{sc_detail_title:"Tap for details and pronunciation 🔊",sc_say:"Pronounce 🔊",sc_say_pl:"Pronounce plural 🔊",sc_fav:"Favorite ❤️",sc_copy:"Copy",sc_copy_ok:"Word copied ✅",sc_copy_fail:"Could not copy ❌",sc_pron:"Pronunciation: ",sc_card_known:"✅ I know it",sc_card_hard:"🔴 Hard",sc_card_review:"🔁 Review",sc_card_later:"⏳ Later",sc_card_ex:"🔊 Example",sc_card_quiz:"❓ Quiz me",sc_status_saved:"Well done! Word saved ✅",sc_status_updated:"Word status updated 📌",sc_fav_added:"Added to favorites ❤️",sc_fav_removed:"Removed from favorites",sc_kap_my:"➕ My added words",sc_sent_listen:"🔊 Listen",sc_sent_more:"Show more (",sc_q_article:"What is the correct article? — ",sc_q_article_ex:"Always learn the article with the word!",sc_q_meaning:"Choose the correct meaning: ",sc_q_translate:"Choose the correct German word: ",sc_q_plural:"What is the plural? — ",sc_q_plural_ex:"Plural: ",sc_q_write:"Type the correct article: ___ ",sc_q_write_ex:"Answer: ",sc_q_listen:"🎧 Listen and pick the word you heard",sc_q_listen_ex:"You heard: ",sc_q_sentence:"Complete the sentence: ",sc_q_order:"🔀 Order the words to build a correct sentence: (",sc_q_order_ex:"Correct sentence: ",sc_q_listen1:"🎧 Listen to the word (1) — which word did you hear?",sc_q_listen2:"🎧 (2) What is the article of the word you heard?",sc_fb_ok:"Correct ✅ ",sc_fb_no:"Wrong ❌ ",sc_qt_mist:"❌ My mistakes",sc_quiz_done:"🎉 Quiz complete — ",sc_quiz_your:"Your answer:",sc_quiz_right:"Correct:",sc_quiz_noerr:"Excellent — no mistakes! 🎉",sc_u_sent:"sentences",sc_u_rule:"rules",sc_u_word:"word",sc_u_err:"mistake",sc_u_due:"due",sc_practice:"🎯 Practice"},de:{sc_detail_title:"Für Details und Aussprache tippen 🔊",sc_say:"Anhören 🔊",sc_say_pl:"Plural anhören 🔊",sc_fav:"Favorit ❤️",sc_copy:"Kopieren",sc_copy_ok:"Wort kopiert ✅",sc_copy_fail:"Kopieren fehlgeschlagen ❌",sc_pron:"Aussprache: ",sc_card_known:"✅ Ich kann es",sc_card_hard:"🔴 Schwer",sc_card_review:"🔁 Wiederholen",sc_card_later:"⏳ Später",sc_card_ex:"🔊 Beispiel",sc_card_quiz:"❓ Teste mich",sc_status_saved:"Gut gemacht! Wort gespeichert ✅",sc_status_updated:"Wortstatus aktualisiert 📌",sc_fav_added:"Zu Favoriten hinzugefügt ❤️",sc_fav_removed:"Aus Favoriten entfernt",sc_kap_my:"➕ Meine Wörter",sc_sent_listen:"🔊 Anhören",sc_sent_more:"Mehr anzeigen (",sc_q_article:"Welcher Artikel ist richtig? — ",sc_q_article_ex:"Lerne den Artikel immer mit!",sc_q_meaning:"Wähle die richtige Bedeutung: ",sc_q_translate:"Wähle das richtige deutsche Wort: ",sc_q_plural:"Wie lautet der Plural? — ",sc_q_plural_ex:"Plural: ",sc_q_write:"Schreibe den richtigen Artikel: ___ ",sc_q_write_ex:"Antwort: ",sc_q_listen:"🎧 Höre zu und wähle das gehörte Wort",sc_q_listen_ex:"Gehört: ",sc_q_sentence:"Vervollständige den Satz: ",sc_q_order:"🔀 Ordne die Wörter zu einem richtigen Satz: (",sc_q_order_ex:"Richtiger Satz: ",sc_q_listen1:"🎧 Höre das Wort (1) — welches Wort hast du gehört?",sc_q_listen2:"🎧 (2) Welchen Artikel hat das gehörte Wort?",sc_fb_ok:"Richtig ✅ ",sc_fb_no:"Falsch ❌ ",sc_qt_mist:"❌ Meine Fehler",sc_quiz_done:"🎉 Test beendet — ",sc_quiz_your:"Deine Antwort:",sc_quiz_right:"Richtig:",sc_quiz_noerr:"Ausgezeichnet — keine Fehler! 🎉",sc_u_sent:"Sätze",sc_u_rule:"Regeln",sc_u_word:"Wort",sc_u_err:"Fehler",sc_u_due:"fällig",sc_practice:"🎯 Üben"}});
}catch(__sc_i18n_e){}
/* ---------- interface language keys batch 2 (same I18N system; queued) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_empty_vocab:"لا توجد نتائج. جرّب بحثًا آخر أو أضف كلمة جديدة ➕",sc_empty_sent:"لا توجد جمل هنا بعد.",sc_empty_verbs:"لا توجد أفعال هنا بعد.",sc_empty_gram:"لا توجد قواعد هنا بعد.",sc_empty_explain:"لا توجد شروحات هنا بعد.",sc_empty_fav:"لا توجد مفضلة بعد. اضغط ❤️ على أي كلمة!",sc_empty_quizhist:"لم تحل أي اختبار بعد. ابدأ الآن! 🚀",sc_rv_none:"لا توجد كلمات للمراجعة 🎉",sc_rv_done:"🎉 انتهت جلسة المراجعة!",sc_rv_head:"مراجعة",sc_rv_why:"لماذا الآن؟",sc_rv_try_mean:"حاول تذكر المعنى ثم أظهر الإجابة",sc_rv_try_de:"حاول تذكر الكلمة الألمانية ثم أظهر الإجابة",sc_rv_show:"👁️ إظهار الإجابة",sc_rv_m2d:"المعنى → ألماني",sc_rv_d2m:"ألماني → المعنى",sc_rv_know:"✅ عرفتها",sc_rv_miss:"❌ أخطأت",sc_rv_day_none:"ممتاز! لا توجد كلمات تحتاج مراجعة اليوم 🎉",sc_why_over_a:"موعد مراجعتها كان",sc_why_over_b:"— حان وقت التثبيت 🗓️",sc_why_today:"مجدولة لمراجعة اليوم 📌",sc_why_err:"أخطأت فيها",sc_why_err_b:"مرات — تحتاج تثبيتًا 🔁",sc_why_hard:"علّمتها كصعبة — راجعها بتركيز 🔴",sc_why_new:"كلمة جديدة لم تُراجع بعد 🆕",sc_why_daily:"ضمن قائمة المراجعة اليومية 📌",sc_listen_now:"🔊 استمع الآن",sc_check:"تحقق ✅",sc_write_first:"اكتب الأداة أولًا ✍️",sc_time_up:"⏱️ انتهى الوقت!",sc_time_up_q:"(انتهى الوقت)",sc_order_ok:"ترتيب صحيح! 🎉",sc_q_correct_n:"✅ صحيحة:",sc_q_wrong_n:"❌ خاطئة:",sc_xp:"⭐ XP:",sc_best_combo:"🔥 أفضل Combo:",sc_res_excellent:"ممتاز! 🎉",sc_res_good:"جيد، واصل! 💪",sc_res_review:"تحتاج مراجعة، لا تستسلم! 📚",sc_res_mistwords:"الكلمات التي أخطأت فيها",sc_retry:"🔄 إعادة الاختبار",sc_go_mistakes:"❌ مراجعة الأخطاء",sc_no_art_mixed:"هذه الكلمة بدون أداة، اخترنا لك اختبارًا شاملًا",sc_no_words_quiz:"لا توجد كلمات مناسبة لهذا الاختبار ⚠️",sc_no_mist_quiz:"لا توجد أخطاء للاختبار 🎉",sc_set_color:"تم تطبيق اللون ✅",sc_set_theme:"تم تبديل المظهر ✅",sc_tts_fail:"تعذر تشغيل النطق على هذا الجهاز 😢",sc_shuffled:"تم الخلط 🔀",sc_hear_plural:"اضغط لسماع الجمع 🔊",sc_gr_explain:"📖 شرح القاعدة",sc_gr_quiz:"❓ اختبار سريع:",sc_vb_expr:"📌 تعبير: ",sc_vb_fixed:"يُستخدم كتعبير ثابت — استمع له 🔊",sc_career_retry:"راجع الوحدة وأعد اختبارها 🎯",sc_word_missing:"الكلمة غير موجودة",sc_added_review:"أُضيفت للمراجعة 🔁",sc_test_me:"🎯 اختبرني",sc_last_quiz:"آخر اختبار: ",sc_on:"بتاريخ",sc_no_quiz_yet:"لم تحل أي اختبار بعد — ابدأ الآن! 🚀",sc_mc_all:"الكل",sc_mc_article:"🎯 أدوات التعريف",sc_mc_plural:"👥 الجمع",sc_mc_verb:"⚡ الأفعال",sc_mc_grammar:"📐 القواعد",sc_mc_akk:"📍 المفعول به",sc_mc_wordorder:"🔤 ترتيب الجملة",sc_mc_tr:"🔄 الترجمة",sc_ph1:"der Tisch = الطاولة 🍎",sc_ph2:"احفظ الأداة مع الكلمة دائمًا! der / die / das",sc_ph3:"Ich lerne Deutsch 🇩🇪",sc_ph4:"راجع 20 كلمة يوميًا لتصل إلى A1 بسرعة ⚡",sc_ph5:"Streak اليوم: افتح التطبيق وذاكر 🔥"},en:{sc_empty_vocab:"No results. Try another search or add a new word ➕",sc_empty_sent:"No sentences here yet.",sc_empty_verbs:"No verbs here yet.",sc_empty_gram:"No rules here yet.",sc_empty_explain:"No lessons here yet.",sc_empty_fav:"No favorites yet. Tap ❤️ on any word!",sc_empty_quizhist:"No quizzes taken yet. Start now! 🚀",sc_rv_none:"No words to review 🎉",sc_rv_done:"🎉 Review session complete!",sc_rv_head:"Review",sc_rv_why:"Why now?",sc_rv_try_mean:"Try to recall the meaning, then reveal",sc_rv_try_de:"Try to recall the German word, then reveal",sc_rv_show:"👁️ Show answer",sc_rv_m2d:"Meaning → German",sc_rv_d2m:"German → meaning",sc_rv_know:"✅ I knew it",sc_rv_miss:"❌ I missed it",sc_rv_day_none:"Great! No words due for review today 🎉",sc_why_over_a:"It was due on",sc_why_over_b:"— time to lock it in 🗓️",sc_why_today:"Scheduled for review today 📌",sc_why_err:"You missed it",sc_why_err_b:"times — needs reinforcement 🔁",sc_why_hard:"Marked hard — review with focus 🔴",sc_why_new:"New word, not reviewed yet 🆕",sc_why_daily:"On today's review list 📌",sc_listen_now:"🔊 Listen now",sc_check:"Check ✅",sc_write_first:"Type the article first ✍️",sc_time_up:"⏱️ Time is up!",sc_time_up_q:"(time is up)",sc_order_ok:"Correct order! 🎉",sc_q_correct_n:"✅ Correct:",sc_q_wrong_n:"❌ Wrong:",sc_xp:"⭐ XP:",sc_best_combo:"🔥 Best combo:",sc_res_excellent:"Excellent! 🎉",sc_res_good:"Good, keep going! 💪",sc_res_review:"Needs review — don't give up! 📚",sc_res_mistwords:"Words you missed",sc_retry:"🔄 Retry quiz",sc_go_mistakes:"❌ Review mistakes",sc_no_art_mixed:"This word has no article, so we picked a mixed quiz",sc_no_words_quiz:"No suitable words for this quiz ⚠️",sc_no_mist_quiz:"No mistakes to quiz 🎉",sc_set_color:"Color applied ✅",sc_set_theme:"Theme switched ✅",sc_tts_fail:"Speech unavailable on this device 😢",sc_shuffled:"Shuffled 🔀",sc_hear_plural:"Tap to hear the plural 🔊",sc_gr_explain:"📖 Explain rule",sc_gr_quiz:"❓ Quick quiz:",sc_vb_expr:"📌 Expression: ",sc_vb_fixed:"Used as a fixed expression — listen 🔊",sc_career_retry:"Review the unit and retake its quiz 🎯",sc_word_missing:"Word not found",sc_added_review:"Added to review 🔁",sc_test_me:"🎯 Test me",sc_last_quiz:"Last quiz: ",sc_on:"on",sc_no_quiz_yet:"No quizzes yet — start now! 🚀",sc_mc_all:"All",sc_mc_article:"🎯 Articles",sc_mc_plural:"👥 Plural",sc_mc_verb:"⚡ Verbs",sc_mc_grammar:"📐 Grammar",sc_mc_akk:"📍 Direct object",sc_mc_wordorder:"🔤 Word order",sc_mc_tr:"🔄 Translation",sc_ph1:"der Tisch = table 🍎",sc_ph2:"Always learn the article: der / die / das",sc_ph3:"Ich lerne Deutsch 🇩🇪",sc_ph4:"Review 20 words a day to reach A1 fast ⚡",sc_ph5:"Today's streak: open the app and study 🔥"},de:{sc_empty_vocab:"Keine Treffer. Versuche eine andere Suche oder füge ein Wort hinzu ➕",sc_empty_sent:"Noch keine Sätze.",sc_empty_verbs:"Noch keine Verben.",sc_empty_gram:"Noch keine Regeln.",sc_empty_explain:"Noch keine Lektionen.",sc_empty_fav:"Noch keine Favoriten. Tippe auf ❤️ bei einem Wort!",sc_empty_quizhist:"Noch keine Tests. Starte jetzt! 🚀",sc_rv_none:"Keine Wörter zu wiederholen 🎉",sc_rv_done:"🎉 Wiederholung beendet!",sc_rv_head:"Wiederholung",sc_rv_why:"Warum jetzt?",sc_rv_try_mean:"Versuche, dich an die Bedeutung zu erinnern",sc_rv_try_de:"Versuche, dich an das deutsche Wort zu erinnern",sc_rv_show:"👁️ Antwort zeigen",sc_rv_m2d:"Bedeutung → Deutsch",sc_rv_d2m:"Deutsch → Bedeutung",sc_rv_know:"✅ Gewusst",sc_rv_miss:"❌ Nicht gewusst",sc_rv_day_none:"Super! Heute keine fälligen Wörter 🎉",sc_why_over_a:"Fällig seit",sc_why_over_b:"— jetzt festigen 🗓️",sc_why_today:"Heute zur Wiederholung geplant 📌",sc_why_err:"Fehler",sc_why_err_b:"Mal — braucht Festigung 🔁",sc_why_new:"Neues Wort, noch nicht wiederholt 🆕",sc_why_hard:"Als schwer markiert — gezielt wiederholen 🔴",sc_why_daily:"Auf der heutigen Wiederholungsliste 📌",sc_listen_now:"🔊 Jetzt anhören",sc_check:"Prüfen ✅",sc_write_first:"Schreibe zuerst den Artikel ✍️",sc_time_up:"⏱️ Zeit um!",sc_time_up_q:"(Zeit um)",sc_order_ok:"Richtige Reihenfolge! 🎉",sc_q_correct_n:"✅ Richtig:",sc_q_wrong_n:"❌ Falsch:",sc_xp:"⭐ XP:",sc_best_combo:"🔥 Beste Combo:",sc_res_excellent:"Ausgezeichnet! 🎉",sc_res_good:"Gut, weiter so! 💪",sc_res_review:"Braucht Wiederholung — nicht aufgeben! 📚",sc_res_mistwords:"Deine Fehlerwörter",sc_retry:"🔄 Test wiederholen",sc_go_mistakes:"❌ Fehler ansehen",sc_no_art_mixed:"Dieses Wort hat keinen Artikel — gemischtes Quiz gewählt",sc_no_words_quiz:"Keine passenden Wörter für dieses Quiz ⚠️",sc_no_mist_quiz:"Keine Fehler zum Üben 🎉",sc_set_color:"Farbe übernommen ✅",sc_set_theme:"Theme gewechselt ✅",sc_tts_fail:"Sprachausgabe auf diesem Gerät nicht möglich 😢",sc_shuffled:"Gemischt 🔀",sc_hear_plural:"Tippen für Plural-Audio 🔊",sc_gr_explain:"📖 Regel erklären",sc_gr_quiz:"❓ Kurztest:",sc_vb_expr:"📌 Ausdruck: ",sc_vb_fixed:"Feste Wendung — anhören 🔊",sc_career_retry:"Lerne die Einheit und wiederhole ihr Quiz 🎯",sc_word_missing:"Wort nicht gefunden",sc_added_review:"Zur Wiederholung hinzugefügt 🔁",sc_test_me:"🎯 Teste mich",sc_last_quiz:"Letzter Test: ",sc_on:"am",sc_no_quiz_yet:"Noch keine Tests — starte jetzt! 🚀",sc_mc_all:"Alle",sc_mc_article:"🎯 Artikel",sc_mc_plural:"👥 Plural",sc_mc_verb:"⚡ Verben",sc_mc_grammar:"📐 Grammatik",sc_mc_akk:"📍 Akkusativ",sc_mc_wordorder:"🔤 Wortstellung",sc_mc_tr:"🔄 Übersetzung",sc_ph1:"der Tisch = Tisch 🍎",sc_ph2:"Lerne immer den Artikel: der / die / das",sc_ph3:"Ich lerne Deutsch 🇩🇪",sc_ph4:"Wiederhole täglich 20 Wörter für schnelles A1 ⚡",sc_ph5:"Heutige Serie: App öffnen und lernen 🔥"}});
}catch(__sc_i18n2_e){}
/* ---------- interface language keys batch 3 (same I18N system; queued) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_dash_words:"📚 كلمات",sc_dash_sents:"💬 جمل",sc_dash_mins:"⏱️ دقائق",sc_go_now:"ابدأ الآن",sc_step_review_l:"راجع",sc_step_review_r:"كلمة مستحقة",sc_step_review_why:"لديك كلمات كثيرة تنتظر المراجعة — SRS يضمن عدم نسيانها.",sc_step_mist_l:"صحح خطأك المتكرر:",sc_step_mist_why:"هذا الخطأ تكرر مرات — راجع وافهمه.",sc_step_mists_l:"راجع أخطاءك",sc_step_mists_why:"كل خطأ فرصة للتعلم — راجعها الآن.",sc_step_hard_l:"تدرب على",sc_step_hard_r:"كلمة صعبة",sc_step_hard_why:"الكلمات الصعبة تحتاج تدريبًا مركّزًا — التدريب الذكي يختارها تلقائيًا.",sc_step_new_l:"تعلم كلمات جديدة",sc_step_new_r:"متاحة",sc_step_new_why:"بناء قاعدة مفردات قوية هو الأساس — ابدأ بالكلمات الجديدة.",sc_step_goal_l:"أكمل هدفك اليومي:",sc_step_goal_r:"كلمة",sc_step_goal_why:"الاستمرارية اليومية تبني العادة.",sc_step_sent_l:"أكمل هدف الجمل:",sc_step_sent_r:"جملة",sc_step_sent_why:"الجمل تعلمك السياق والترتيب.",sc_step_first_l:"ابدأ سلسلة أيامك الأولى 🔥",sc_step_first_why:"أول يوم في السلسلة هو الأصعب — ابدأ بكلمة واحدة.",sc_step_last_l:"قوِّ نقاط ضعفك من آخر اختبار",sc_step_last_why:"التدريب الذكي يركز على ما أخطأت فيه.",sc_step_journey_l:"واصل رحلتك الألمانية",sc_step_journey_why:"تقدم ممتاز! تابع المسار المنظم من A1 إلى B2.",sc_focus_empty:"ممتاز! لا توجد نقاط ضعف واضحة حاليًا 🎉",sc_wa_due:"مراجعة مستحقة",sc_wa_hard:"كلمات صعبة",sc_wa_art:"أدوات التعريف",sc_wa_pl:"الجمع",sc_wa_v:"تصريف الأفعال",sc_wa_g:"قواعد",sc_wa_errs:"أخطاء",sc_streak_u:"يوم متتالية",sc_clear_mist_q:"مسح كل الأخطاء؟",sc_cleared:"تم المسح 🗑️",sc_stats_reset_q:"تصفير الإحصائيات؟",sc_reset_done:"تم التصفير 🗑️",sc_st_tot_words:"إجمالي الكلمات",sc_st_known:"محفوظة",sc_st_hard:"صعبة",sc_st_tests:"اختبارات",sc_st_acc:"نسبة النجاح",sc_st_days:"أيام المذاكرة",sc_st_best:"أطول Streak",sc2_days:"أحد,اثنين,ثلاثاء,أربعاء,خميس,جمعة,سبت",sc_week_title:"📊 التقرير الأسبوعي",sc_week_last:"آخر ٧ أيام: ",sc_week_tries:"محاولة",sc_week_ok:"صحيحة",sc_week_prev:"الأسبوع السابق: ",sc_week_diff:"الفرق: ",sc_week_try2:"محاولة / ",sc_week_nodata:"لا بيانات كافية بعد — أجب على بعض الأسئلة وسيظهر تقريرك هنا.",sc_week_export:"⬇️ تنزيل التقرير (.txt)",sc_exp_title:"تقرير Deutsch Master الأسبوعي — ",sc_exp_streak:"Streak: ",sc_exp_day_u:"يوم (الأطول: ",sc_exp_studydays:"أيام المذاكرة: ",sc_exp_known:"كلمات محفوظة: ",sc_exported:"تم تنزيل التقرير ⬇️",sc_export_fail:"تعذّر التنزيل",sc_plan_saved:"تم حفظ الخطة 💾",sc_add_need:"أدخل الكلمة الألمانية والترجمة على الأقل ⚠️",sc_add_dup:"الكلمة موجودة بالفعل: ",sc_added:"تمت إضافة الكلمة ✅",sc_exported2:"تم التصدير 📤",sc_imported:"تم الاستيراد ✅",sc_bad_file:"ملف غير صالح ❌",sc_wipe_all_q:"مسح كل البيانات نهائيًا؟",sc_wiped:"تم المسح 🗑️",sc_search_res:"نتيجة",sc_search_match:"مطابقة: ",sc_gs_say:"🔊 نطق",sc_gs_detail:"📖 التفاصيل",sc_gs_explain:"📚 شرح: ",sc_gs_none:"لا نتائج لـ ",sc_via_de:"بداية الكلمة",sc_via_full:"الكلمة مع الأداة",sc_via_plural:"الجمع",sc_via_ar:"المعنى العربي",sc_via_en:"المعنى الإنجليزي",sc_via_pron:"النطق",sc_via_ex:"المثال",sc_via_fuzzy:"اقتراح قريب",sc_dt_review:"🔁 تحتاج مراجعة",sc_dt_unfav:"💔 إزالة من المفضلة",sc_dt_great:"أحسنت! ✅",sc_dt_later:"ستُراجع لاحقًا 🔁",sc_conn_flash:"🃏 فلاش كارد",sc_conn_mist:"❌ في أخطائي",sc_conn_due:"🧠 مستحقة للمراجعة",sc_level_tag:"مستوى",sc_ex_count:"قاعدة",sc_exh_toc:"📖 فهرس شرح A1 — من الأسهل إلى الأصعب",sc_exh_toc_sub:"اضغط أي قاعدة لفتح شرحها المفصل 👇",sc_exh_goals:"🎯 ماذا سأتعلم؟",sc_exh_l1:"🟢 المستوى 1: الأساسيات",sc_exh_what:"1️⃣ ما هي القاعدة؟",sc_exh_why:"2️⃣ لماذا نستخدمها؟",sc_exh_ex:"5️⃣ أمثلة بسيطة",sc_exh_l2:"🟡 المستوى 2: التعمق",sc_exh_when:"3️⃣ متى نستخدمها؟",sc_exh_how:"4️⃣ كيف نستخدمها؟",sc_exh_daily:"6️⃣ أمثلة من الحياة اليومية",sc_exh_cmp:"9️⃣ مقارنة سريعة",sc_exh_l3:"🔴 المستوى 3: الأخطاء والمراجعة",sc_exh_notes:"7️⃣ ملاحظات مهمة ⭐",sc_exh_mist:"8️⃣ الأخطاء الشائعة",sc_exh_sum:"🔟 خلاصة القاعدة",sc_exh_drill:"✍️ تدريب سريع:",sc_exh_short:"الشرح المختصر",sc_exh_quiz:"❓ اختبار قصير:",sc_exh_learned:"📌 ماذا تعلمت؟",sc_exh_index:"📖 الفهرس",sc_exh_none:"لا يوجد",sc_exh_added:"أُضيف الدرس للمراجعة 🔁",sc_exh_simple:"ببساطة، فكر فيها كده: ",sc_exh_first:"كأنك تتعلم أول مرة 🌱",sc_exh_keep:"✅ احفظ هذه فقط: ",sc_exh_whyq:"ليه؟ ",sc_exh_rule:"القاعدة: ",sc_exh_words:"كلمات مهمة: "},en:{sc_dash_words:"📚 Words",sc_dash_sents:"💬 Sentences",sc_dash_mins:"⏱️ Minutes",sc_go_now:"Start now",sc_step_review_l:"Review",sc_step_review_r:"due words",sc_step_review_why:"You have many words awaiting review — SRS keeps them fresh.",sc_step_mist_l:"Fix your repeated mistake:",sc_step_mist_why:"This mistake recurred — review and understand it.",sc_step_mists_l:"Review your mistakes",sc_step_mists_why:"Every mistake is a chance to learn — review them now.",sc_step_hard_l:"Train",sc_step_hard_r:"hard words",sc_step_hard_why:"Hard words need focused training — smart training picks them automatically.",sc_step_new_l:"Learn new words",sc_step_new_r:"available",sc_step_new_why:"A strong vocabulary base is key — start with new words.",sc_step_goal_l:"Finish your daily goal:",sc_step_goal_r:"words",sc_step_goal_why:"Daily consistency builds the habit.",sc_step_sent_l:"Finish your sentences goal:",sc_step_sent_r:"sentences",sc_step_sent_why:"Sentences teach context and word order.",sc_step_first_l:"Start your first day-streak 🔥",sc_step_first_why:"The first streak day is the hardest — start with one word.",sc_step_last_l:"Strengthen your weak spots from the last quiz",sc_step_last_why:"Smart training focuses on what you missed.",sc_step_journey_l:"Continue your German journey",sc_step_journey_why:"Great progress! Follow the structured path from A1 to B2.",sc_focus_empty:"Great! No clear weak areas right now 🎉",sc_wa_due:"Due review",sc_wa_hard:"Hard words",sc_wa_art:"Articles",sc_wa_pl:"Plural",sc_wa_v:"Verb conjugation",sc_wa_g:"Grammar",sc_wa_errs:"mistakes",sc_streak_u:"day streak",sc_clear_mist_q:"Clear all mistakes?",sc_cleared:"Cleared 🗑️",sc_stats_reset_q:"Reset statistics?",sc_reset_done:"Reset done 🗑️",sc_st_tot_words:"Total words",sc_st_known:"Known",sc_st_hard:"Hard",sc_st_tests:"Quizzes",sc_st_acc:"Success rate",sc_st_days:"Study days",sc_st_best:"Longest streak",sc2_days:"Sun,Mon,Tue,Wed,Thu,Fri,Sat",sc_week_title:"📊 Weekly report",sc_week_last:"Last 7 days: ",sc_week_tries:"attempts",sc_week_ok:"correct",sc_week_prev:"Previous week: ",sc_week_diff:"Difference: ",sc_week_try2:"attempts / ",sc_week_nodata:"Not enough data yet — answer some questions and your report will appear here.",sc_week_export:"⬇️ Download report (.txt)",sc_exp_title:"Deutsch Master weekly report — ",sc_exp_streak:"Streak: ",sc_exp_day_u:"day(s) (longest: ",sc_exp_studydays:"Study days: ",sc_exp_known:"Known words: ",sc_exported:"Report downloaded ⬇️",sc_export_fail:"Download failed",sc_plan_saved:"Plan saved 💾",sc_add_need:"Enter at least the German word and its translation ⚠️",sc_add_dup:"Word already exists: ",sc_added:"Word added ✅",sc_exported2:"Exported 📤",sc_imported:"Imported ✅",sc_bad_file:"Invalid file ❌",sc_wipe_all_q:"Wipe all data permanently?",sc_wiped:"Wiped 🗑️",sc_search_res:"results",sc_search_match:"Match: ",sc_gs_say:"🔊 Pronounce",sc_gs_detail:"📖 Details",sc_gs_explain:"📚 Explanation: ",sc_gs_none:"No results for ",sc_via_de:"Word start",sc_via_full:"Word with article",sc_via_plural:"Plural",sc_via_ar:"Arabic meaning",sc_via_en:"English meaning",sc_via_pron:"Pronunciation",sc_via_ex:"Example",sc_via_fuzzy:"Close match",sc_dt_review:"🔁 Needs review",sc_dt_unfav:"💔 Remove from favorites",sc_dt_great:"Well done! ✅",sc_dt_later:"Will review later 🔁",sc_conn_flash:"🃏 Flashcards",sc_conn_mist:"❌ In my mistakes",sc_conn_due:"🧠 Due for review",sc_level_tag:"Level",sc_ex_count:"rules",sc_exh_toc:"📖 A1 lessons index — easiest first",sc_exh_toc_sub:"Tap any rule for its full lesson 👇",sc_exh_goals:"🎯 What will I learn?",sc_exh_l1:"🟢 Level 1: Basics",sc_exh_what:"1️⃣ What is the rule?",sc_exh_why:"2️⃣ Why do we use it?",sc_exh_ex:"5️⃣ Simple examples",sc_exh_l2:"🟡 Level 2: Details",sc_exh_when:"3️⃣ When do we use it?",sc_exh_how:"4️⃣ How do we use it?",sc_exh_daily:"6️⃣ Everyday examples",sc_exh_cmp:"9️⃣ Quick comparison",sc_exh_l3:"🔴 Level 3: Mistakes & review",sc_exh_notes:"7️⃣ Important notes ⭐",sc_exh_mist:"8️⃣ Common mistakes",sc_exh_sum:"🔟 Rule summary",sc_exh_drill:"✍️ Quick drill:",sc_exh_short:"Short version",sc_exh_quiz:"❓ Short quiz:",sc_exh_learned:"📌 What did you learn?",sc_exh_index:"📖 Index",sc_exh_none:"None",sc_exh_added:"Lesson added to review 🔁",sc_exh_simple:"Simply put: ",sc_exh_first:"As if learning it first time 🌱",sc_exh_keep:"✅ Just remember this: ",sc_exh_whyq:"Why? ",sc_exh_rule:"Rule: ",sc_exh_words:"Key words: "},de:{sc_dash_words:"📚 Wörter",sc_dash_sents:"💬 Sätze",sc_dash_mins:"⏱️ Minuten",sc_go_now:"Jetzt starten",sc_step_review_l:"Wiederhole",sc_step_review_r:"fällige Wörter",sc_step_review_why:"Viele Wörter warten auf Wiederholung — SRS hält sie frisch.",sc_step_mist_l:"Korrigiere deinen wiederholten Fehler:",sc_step_mist_why:"Dieser Fehler kam wieder — sieh ihn dir an.",sc_step_mists_l:"Sieh deine Fehler an",sc_step_mists_why:"Jeder Fehler ist eine Lernchance — jetzt wiederholen.",sc_step_hard_l:"Trainiere",sc_step_hard_r:"schwere Wörter",sc_step_hard_why:"Schwere Wörter brauchen gezieltes Training — das smarte Training wählt sie automatisch.",sc_step_new_l:"Lerne neue Wörter",sc_step_new_r:"verfügbar",sc_step_new_why:"Ein starker Wortschatz ist die Basis — starte mit neuen Wörtern.",sc_step_goal_l:"Erreiche dein Tagesziel:",sc_step_goal_r:"Wörter",sc_step_goal_why:"Tägliche Routine baut Gewohnheit auf.",sc_step_sent_l:"Erreiche dein Sätze-Ziel:",sc_step_sent_r:"Sätze",sc_step_sent_why:"Sätze lehren Kontext und Wortstellung.",sc_step_first_l:"Starte deine erste Tages-Serie 🔥",sc_step_first_why:"Der erste Serientag ist der schwerste — starte mit einem Wort.",sc_step_last_l:"Stärke deine Schwächen aus dem letzten Test",sc_step_last_why:"Das smarte Training konzentriert sich auf deine Fehler.",sc_step_journey_l:"Setze deine Deutsch-Reise fort",sc_step_journey_why:"Großer Fortschritt! Folge dem strukturierten Pfad von A1 bis B2.",sc_focus_empty:"Super! Aktuell keine klaren Schwächen 🎉",sc_wa_due:"Fällige Wiederholung",sc_wa_hard:"Schwere Wörter",sc_wa_art:"Artikel",sc_wa_pl:"Plural",sc_wa_v:"Verbkonjugation",sc_wa_g:"Grammatik",sc_wa_errs:"Fehler",sc_streak_u:"Tage-Serie",sc_clear_mist_q:"Alle Fehler löschen?",sc_cleared:"Gelöscht 🗑️",sc_stats_reset_q:"Statistiken zurücksetzen?",sc_reset_done:"Zurückgesetzt 🗑️",sc_st_tot_words:"Wörter gesamt",sc_st_known:"Gewusst",sc_st_hard:"Schwer",sc_st_tests:"Tests",sc_st_acc:"Erfolgsquote",sc_st_days:"Lerntage",sc_st_best:"Längste Serie",sc2_days:"So,Mo,Di,Mi,Do,Fr,Sa",sc_week_title:"📊 Wochenbericht",sc_week_last:"Letzte 7 Tage: ",sc_week_tries:"Versuche",sc_week_ok:"richtig",sc_week_prev:"Vorwoche: ",sc_week_diff:"Differenz: ",sc_week_try2:"Versuche / ",sc_week_nodata:"Noch nicht genug Daten — beantworte einige Fragen.",sc_week_export:"⬇️ Bericht laden (.txt)",sc_exp_title:"Deutsch-Master-Wochenbericht — ",sc_exp_streak:"Serie: ",sc_exp_day_u:"Tag(e) (längste: ",sc_exp_studydays:"Lerntage: ",sc_exp_known:"Gewusste Wörter: ",sc_exported:"Bericht geladen ⬇️",sc_export_fail:"Laden fehlgeschlagen",sc_plan_saved:"Plan gespeichert 💾",sc_add_need:"Gib mindestens Wort und Übersetzung ein ⚠️",sc_add_dup:"Wort existiert bereits: ",sc_added:"Wort hinzugefügt ✅",sc_exported2:"Exportiert 📤",sc_imported:"Importiert ✅",sc_bad_file:"Ungültige Datei ❌",sc_wipe_all_q:"Alle Daten endgültig löschen?",sc_wiped:"Gelöscht 🗑️",sc_search_res:"Treffer",sc_search_match:"Trefferart: ",sc_gs_say:"🔊 Anhören",sc_gs_detail:"📖 Details",sc_gs_explain:"📚 Erklärung: ",sc_gs_none:"Keine Treffer für ",sc_via_de:"Wortanfang",sc_via_full:"Wort mit Artikel",sc_via_plural:"Plural",sc_via_ar:"Arabische Bedeutung",sc_via_en:"Englische Bedeutung",sc_via_pron:"Aussprache",sc_via_ex:"Beispiel",sc_via_fuzzy:"Ähnlicher Treffer",sc_dt_review:"🔁 Muss wiederholt werden",sc_dt_unfav:"💔 Aus Favoriten entfernen",sc_dt_great:"Gut gemacht! ✅",sc_dt_later:"Wird später wiederholt 🔁",sc_conn_flash:"🃏 Flashcards",sc_conn_mist:"❌ Bei meinen Fehlern",sc_conn_due:"🧠 Zur Wiederholung fällig",sc_level_tag:"Niveau",sc_ex_count:"Regeln",sc_exh_toc:"📖 A1-Lektionsindex — vom Leichtesten",sc_exh_toc_sub:"Tippe auf eine Regel für die Lektion 👇",sc_exh_goals:"🎯 Was lerne ich?",sc_exh_l1:"🟢 Stufe 1: Grundlagen",sc_exh_what:"1️⃣ Was ist die Regel?",sc_exh_why:"2️⃣ Warum verwenden wir sie?",sc_exh_ex:"5️⃣ Einfache Beispiele",sc_exh_l2:"🟡 Stufe 2: Vertiefung",sc_exh_when:"3️⃣ Wann verwenden wir sie?",sc_exh_how:"4️⃣ Wie verwenden wir sie?",sc_exh_daily:"6️⃣ Alltagsbeispiele",sc_exh_cmp:"9️⃣ Kurzer Vergleich",sc_exh_l3:"🔴 Stufe 3: Fehler & Wiederholung",sc_exh_notes:"7️⃣ Wichtige Hinweise ⭐",sc_exh_mist:"8️⃣ Häufige Fehler",sc_exh_sum:"🔟 Regelzusammenfassung",sc_exh_drill:"✍️ Kurztraining:",sc_exh_short:"Kurzfassung",sc_exh_quiz:"❓ Kurztest:",sc_exh_learned:"📌 Was hast du gelernt?",sc_exh_index:"📖 Index",sc_exh_none:"Keine",sc_exh_added:"Lektion zur Wiederholung hinzugefügt 🔁",sc_exh_simple:"Einfach gesagt: ",sc_exh_first:"Als ob du es zum ersten Mal lernst 🌱",sc_exh_keep:"✅ Merke dir nur das: ",sc_exh_whyq:"Warum? ",sc_exh_rule:"Regel: ",sc_exh_words:"Wichtige Wörter: "}});
}catch(__sc_i18n3_e){}
/* ---------- interface language keys batch 4 (same I18N system; queued) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_exh_ex:"أهم مثال: ",sc_exh_avoid:"خطأ تجنبه: ",sc_exh_q:"سؤال سريع: ",sc_exh_later:"🔁 راجع الدرس لاحقًا"},en:{sc_exh_ex:"Key example: ",sc_exh_avoid:"Mistake to avoid: ",sc_exh_q:"Quick question: ",sc_exh_later:"🔁 Review lesson later"},de:{sc_exh_ex:"Wichtigstes Beispiel: ",sc_exh_avoid:"Zu vermeidender Fehler: ",sc_exh_q:"Kurze Frage: ",sc_exh_later:"🔁 Lektion später wiederholen"}});
}catch(__sc_i18n4_e){}
/* ---------- interface language keys batch 5 (same I18N system; queued) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_step_mist_n1:"هذا الخطأ تكرر",sc_step_mist_n2:"مرات — راجع وافهمه.",sc_step_goal2:"هدفك",sc_step_goal3:"كلمة/يوم",sc_step_sent2:"هدفك",sc_step_sent3:"جملة/يوم",sc_step_last_pct:"نتيجتك",sc_why_q:"لماذا؟ "},en:{sc_step_mist_n1:"This mistake recurred",sc_step_mist_n2:"times — review and understand it.",sc_step_goal2:"your goal",sc_step_goal3:"words/day",sc_step_sent2:"your goal",sc_step_sent3:"sentences/day",sc_step_last_pct:"Your score",sc_why_q:"Why? "},de:{sc_step_mist_n1:"Dieser Fehler kam wieder",sc_step_mist_n2:"Mal — sieh ihn dir an.",sc_step_goal2:"dein Ziel",sc_step_goal3:"Wörter/Tag",sc_step_sent2:"dein Ziel",sc_step_sent3:"Sätze/Tag",sc_step_last_pct:"Dein Ergebnis",sc_why_q:"Warum? "}});
}catch(__sc_i18n5_e){}
/* ---------- interface language keys batch 6 (same I18N system; queued) ---------- */
try{
(window.__earlyI18N=window.__earlyI18N||[]).push({ar:{sc_mist_your:"❌ خطأك:",sc_mist_rep:"تكرر"},en:{sc_mist_your:"❌ Your mistake:",sc_mist_rep:"repeated"},de:{sc_mist_your:"❌ Dein Fehler:",sc_mist_rep:"wiederholt"}});
}catch(__sc_i18n6_e){}
function viaLang(v){try{var m={de:"sc2_via_de",full:"sc2_via_full",plural:"sc2_via_plural",ar:"sc2_via_ar",en:"sc2_via_en",pron:"sc2_via_pron",ex:"sc2_via_ex",fuzzy:"sc2_via_fuzzy"};if(m[v]&&typeof window.t==="function"){var s=window.t(m[v]);if(s&&s!==m[v])return s;}}catch(e){}try{return VIA_AR[v]||v;}catch(e){return v;}}
function daysLang(){try{if(typeof window.t==="function"){var v=window.t("sc2_days");if(v&&v!=="sc2_days"&&v.indexOf(",")>0)return v.split(",");}}catch(e){}try{return daysAr;}catch(e){return[];}}
function catLang(c){try{if(typeof uilang==="function"&&uilang()!=="ar")return c||"";}catch(e){}try{return (typeof CAT_AR!=="undefined"&&CAT_AR[c])||c||"";}catch(e){return c||"";}}
/* Load-order-safe translator for code that can run before study.js is
   evaluated (top-level INIT renders). Post-load it behaves exactly like t();
   pre-load it returns the Arabic fallback (previous behavior), never throws. */
function __t(k,fb){try{if(typeof t==="function"){var v=t(k);if(v!==null&&v!==undefined&&v!==""&&v!==k)return v;}}catch(e){}return fb;}
function statusLang(st){try{var m={new:"s_new",review:"s_review",hard:"s_hard",known:"s_known",later:"s_later"};if(m[st]&&typeof t==="function"){var v=t(m[st]);if(v&&v!==m[st])return v;}}catch(e){}try{return STATUS_AR[st]||st;}catch(e){return st;}}
function wordTypeLang(ty){try{var m={"اسم":"t_noun","فعل":"t_verb","صفة":"t_adj","ضمير":"t_pron","أداة":"t_part","مفردات":"t_vocabw"};if(m[ty]&&typeof t==="function"){var v=t(m[ty]);if(v&&v!==m[ty])return v;}}catch(e){}return ty;}

/* ============ DATA ============ */
const CATEGORIES = ["Family","Food","Drinks","Home","School","University","Work","Travel","Shopping","Body","Health","Time","Days","Months","Numbers","Colors","Animals","Clothes","Languages","Media","Tech","People","Daily","General","Common Verbs","Adjectives"];
const CAT_AR = {Family:"العائلة",Food:"الطعام",Drinks:"المشروبات",Home:"البيت",School:"المدرسة",University:"الجامعة",Work:"العمل",Travel:"السفر",Shopping:"التسوق",Body:"الجسم",Health:"الصحة",Time:"الوقت",Days:"الأيام",Months:"الشهور",Numbers:"الأرقام",Colors:"الألوان",Animals:"الحيوانات",Clothes:"الملابس",Languages:"اللغات",Media:"الإعلام",Tech:"التقنية",People:"الأشخاص",Daily:"يومي",General:"عام","Common Verbs":"أفعال شائعة",Adjectives:"صفات"};

/* ===== DM-ACTIVE-BANK-START (generated by tools/build-flash-book-vocab.js) ===== */
/* ============================================================
   بيانات الكلمات النشطة - ACTIVE BANK
   المصدر النشط للبطاقات هو RAW_K1..RAW_K10 أدناه، مأخوذة حرفيًا من
   صور المستخدم 1,2,3,4,8,9,10,11 (2),12,13,16,17,18,19,20,21,22,23,25,26,29.
   ملف client/flash-book-vocab.js محفوظ كبيانات مرشحة للمراجعة فقط:
   غير محمّل في أي صفحة ولا يدخل بطاقات SRS.
   الصيغة: [الكلمة, الأداة, المعنى, النطق, النوع, التصنيف,
            (مثال), (ترجمته), (الجمع), (المعرّف الثابت)]
   ============================================================ */
const RAW_K1 = [
["buchstabieren","-","يتهجى","بوخشتابيرن","فعل","Common Verbs","Ich buchstabiere meinen Namen.","أنا أتهجى اسمي.","","kk1w41"],
["ergänzen","-","يُكمل","إرجينتسن","فعل","Common Verbs","Er ergänzt den Text.","هو يُكمل النص.","","kk1w42"],
["gehen","-","يذهب","جين","فعل","Common Verbs","Ich gehe nach Hause.","أنا أذهب إلى البيت.","","kk1w43"],
["grüßen","-","يُحيي","جروسن","فعل","Common Verbs","Ich grüße dich.","أنا أحييك.","","kk1w44"],
["heißen","-","يُسمى","هايسن","فعل","Common Verbs","Ich heiße Niklas.","اسمي نيكلاس.","","kk1w45"],
["hören","-","يسمع","هورن","فعل","Common Verbs","Wir hören gut.","نحن نسمع جيدًا.","","kk1w35"],
["kennen","-","يعرف","كنن","فعل","Common Verbs","Ich kenne ihn.","أنا أعرفه.","","kk1w46"],
["kommen","-","يأتي","كومن","فعل","Common Verbs","Er kommt morgen.","هو يأتي غدًا.","","kk1w31"],
["lernen","-","يتعلم","ليرنن","فعل","Common Verbs","Ich lerne Deutsch.","أنا أتعلم الألمانية.","","kk1w47"],
["lesen","-","يقرأ","ليزن","فعل","Common Verbs","Ich lese ein Buch.","أنا أقرأ كتابًا.","","kk1w48"],
["machen","-","يفعل / يصنع","ماخن","فعل","Common Verbs","Ich mache Hausaufgaben.","أنا أعمل الواجب المنزلي.","","kk1w49"],
["reagieren","-","يرد - يتفاعل","رياجيرن","فعل","Common Verbs","Er reagiert schnell.","هو يرد بسرعة.","","kk1w50"],
["sagen","-","يقول","زاجن","فعل","Common Verbs","Er sagt Hallo.","هو يقول مرحبًا.","","kk1w51"],
["schreiben","-","يكتب","شرايبن","فعل","Common Verbs","Ich schreibe einen Brief.","أنا أكتب رسالة.","","kk1w52"],
["sein","-","يكون","زاين","فعل","Common Verbs","Ich bin Mohammad.","أنا محمد.","","kk1w37"],
["spielen","-","يلعب","شبيلن","فعل","Common Verbs","Er spielt Fußball.","هو يلعب كرة القدم.","","kk1w53"],
["sprechen","-","يتحدث","شبريشن","فعل","Common Verbs","Ich spreche Deutsch.","أنا أتحدث الألمانية.","","kk1w39"],
["variieren","-","يُغيّر","فريرن","فعل","Common Verbs","Er variiert die Übung.","هو يُغيّر التمرين.","","kk1w54"],
["verabschieden","-","يُودّع","فيرأبشيدن","فعل","Common Verbs","Ich verabschiede mich.","أنا أودع.","","kk1w55"],
["verstehen","-","يفهم","فيرشتين","فعل","Common Verbs","Ich verstehe das nicht.","أنا لا أفهم هذا.","","kk1w56"],
["wohnen","-","يسكن","فونن","فعل","Common Verbs","Ich wohne in Frankfurt.","أنا أسكن في فرانكفورت.","","kk1w36"],
["zuordnen","-","يُرتّب","تسو أوردنن","فعل","Common Verbs","Ich ordne die Wörter zu.","أنا أرتب الكلمات.","","kk1w57"],
["Befinden","das","الحال","بفيندن","اسم","General","","","Befinden","kk1w58"],
["Butterbrot","das","ساندوتش الزبدة","بوتربروت","اسم","Food","","","Butterbrote","kk1w59"],
["Gespräch","das","المحادثة","جشبريش","اسم","General","","","Gespräche","kk1w60"],
["Handtuch","das","الفوطة","هانتوخ","اسم","Home","","","Handtücher","kk1w61"],
["Interview","das","المقابلة","إنترفيو","اسم","Work","","","Interviews","kk1w62"],
["Kursplakat","das","ملصق الكورس","كورس بلاكات","اسم","School","","","Kursplakate","kk1w63"],
["Land","das","البلد","لانت","اسم","Travel","","","Länder","kk0w3"],
["Redemittel","das","طريقة الحديث","ريده متل","اسم","School","","","Redemittel","kk1w64"],
["Telefon","das","التليفون","تيليفون","اسم","General","","","Telefone","kk1w65"],
["Verb","das","الفعل","فيرب","اسم","School","","","Verben","kk1w66"],
["Wort","das","الكلمة","فورت","اسم","School","","","Wörter","kk0w18"],
["Würstchen","das","السجق الصغير","فورستشن","اسم","Food","","","Würstchen","kk1w67"],
["Würstel","das","النقانق النمساوية","فورستل","اسم","Food","","","Würstel","kk1w68"],
["W-Wort","das","أداة الاستفهام","فيه فورت","اسم","School","","","W-Wörter","kk1w69"],
["Dialog","der","المحادثة","ديالوج","اسم","General","","","Dialoge","kk1w70"],
["Kindergarten","der","الحضانة","كندر جارتن","اسم","Family","","","Kindergärten","kk1w71"],
["Koffer","der","حقيبة السفر","كوفر","اسم","Travel","","","Koffer","kk1w72"],
["Nachname","der","اسم العائلة","ناخ نامه","اسم","General","","","Nachnamen","kk1w73"],
["Name","der","الاسم","نامه","اسم","General","","","Namen","kk0w7"],
["Punkt","der","النقطة","بونكت","اسم","General","","","Punkte","kk1w74"],
["Reiseführer","der","المرشد السياحي","رايزه فورر","اسم","Travel","","","Reiseführer","kk1w75"],
["Text","der","النص","تكست","اسم","School","","","Texte","kk1w76"],
["Unterstrich","der","شرطة سفلية","أونتر شتريش","اسم","School","","","Unterstriche","kk1w77"],
["Vorname","der","الاسم الأول","فور نامه","اسم","General","","","Vornamen","kk1w78"],
["Kranke","der","المريض","كرانكه","اسم","Family","","","Kranken","kk1w79"],
["Kranke","die","المريضة","","اسم","Family","","","Kranken","kbk1-001"],
["Antwort","die","الإجابة","أنتفورت","اسم","School","","","Antworten","kk1w80"],
["Autobahn","die","الطريق السريع","أوتوبان","اسم","Travel","","","Autobahnen","kk1w81"],
["E-Mail-Adresse","die","البريد الإلكتروني","إيميل أدرسه","اسم","General","","","E-Mail-Adressen","kk1w82"],
["Entschuldigung","die","المعذرة","إنتشولديجونج","اسم","General","","","Entschuldigungen","kk1w83"],
["Flasche","die","الزجاجة","فلاشه","اسم","Food","","","Flaschen","kk1w84"],
["Nudel","die","المكرونة","نودل","اسم","Food","","","Nudeln","kk1w85"],
["Person","die","الشخص","بيرزون","اسم","General","","","Personen","kk1w86"],
["Reiseführerin","die","المرشدة السياحية","رايزه فوررين","اسم","Travel","","","Reiseführerinnen","kk1w87"],
["Situation","die","الموقف","زيتواتسيون","اسم","General","","","Situationen","kk1w88"],
["Sprache","die","اللغة","شبراخه","اسم","Languages","","","Sprachen","kk1w89"],
["Stadt","die","المدينة","شتات","اسم","Travel","","","Städte","kk1w90"],
["Universität","die","الجامعة","أونيفيرزيتيت","اسم","University","","","Universitäten","kk1w91"],
["Tabelle","die","الجدول","تابله","اسم","School","","","Tabellen","kk1w92"],
["Uni","die","الجامعة","أوني","اسم","University","","","Unis","kk5w818"],
["Portugiese","-","برتغالي","بورتوجيزه","اسم","Languages","","","","kk1w171"],
["auf Deutsch","-","باللغة الألمانية","أوف دويتش","مفردات","Languages","Ich spreche auf Deutsch.","أنا أتحدث بالألمانية.","","kk1w190"],
["ander-","-","آخر","أندر","صفة","Adjectives","Ein anderes Mal.","مرة أخرى.","","kk1w175"],
["auch","-","أيضًا","أوخ","مفردات","General","Ich wohne auch in Berlin.","أنا أسكن في برلين أيضًا.","","kk1w176"],
["aus","-","من","أوس","أداة","General","Ich komme aus Ägypten.","أنا من مصر.","","kk1w177"],
["bekannt","-","معروف","بكانت","صفة","Adjectives","","","","kk1w165"],
["bitte","-","من فضلك / عفوًا","بته","مفردات","General","Ein bisschen langsamer, bitte.","أبطأ قليلًا من فضلك.","","kk1w178"],
["danke","-","شكرًا","دانكه","مفردات","General","Danke, gut.","شكرًا، بخير.","","kk1w179"],
["das","-","هذا / هذه","داس","أداة","General","Das ist Ali.","هذا علي.","","kk1w174"],
["deutsch","-","ألماني","دويتش","صفة","Languages","","","","kk1w166"],
["ein bisschen","-","قليلًا","آين بسشن","مفردات","General","Ich spreche ein bisschen Deutsch.","أتحدث القليل من الألمانية.","","kk1w180"],
["formell","-","رسمي","فورمِل","صفة","Adjectives","","","","kk1w167"],
["ganz","-","تمامًا","جانتس","مفردات","General","Ganz gut, danke.","بخير تمامًا، شكرًا.","","kk1w181"],
["gut","-","جيد","جوت","صفة","Adjectives","","","","kk1w197"],
["Herr","-","السيد ...","","مفردات","General","","","","kbk1-002"],
["Frau","-","السيدة ...","","مفردات","General","","","","kbk1-003"],
["in","-","في","إن","أداة","General","Ich bin in Berlin.","أنا في برلين.","","kk1w182"],
["informell","-","غير رسمي","إن فورمِل","صفة","Adjectives","","","","kk1w168"],
["international","-","عالمي","إنترناتسيونال","صفة","Adjectives","","","","kk1w169"],
["kurz","-","قصير","كورتس","صفة","Adjectives","","","","kk1w170"],
["langsam","-","بطيء - ببطء","لانجسام","صفة","Adjectives","","","","kk1w198"],
["man","-","المرء","مان","مفردات","General","Man lernt Deutsch.","المرء يتعلم الألمانية.","","kk1w173"],
["minus","-","سالب","مينوس","مفردات","Numbers","","","","kk1w199"],
["nicht","-","لا / أداة نفي","نيشت","أداة","General","Ich komme heute nicht.","لن آتي اليوم.","","kk1w183"],
["noch einmal","-","مرة أخرى","نوخ آينمال","مفردات","General","Noch einmal, bitte.","مرة أخرى من فضلك.","","kk1w184"],
["oder","-","أو","أودر","أداة","General","Tee oder Kaffee?","شاي أم قهوة؟","","kk1w185"],
["sehr","-","جدًا","زير","مفردات","General","Danke, sehr gut.","شكرًا، بخير جدًا.","","kk1w186"],
["und","-","و","أونت","أداة","General","Brot und Milch.","خبز وحليب.","","kk1w187"],
["zu","-","إلى","تسو","أداة","General","Zu Hause.","في البيت.","","kk1w188"],
["zu zweit","-","كل اثنين معًا","تسو تسفايت","مفردات","General","Wir lernen zu zweit.","نتعلم كل اثنين معًا.","","kk1w189"],
["guten Morgen","-","صباح الخير","جوتن مورجن","مفردات","General","Guten Morgen, Frau Weber!","صباح الخير سيدة فيبر!","","kk1w200"],
["guten Tag","-","طاب يومك","جوتن تاج","مفردات","General","Guten Tag, Herr Schmidt!","طاب يومك سيد شميدت!","","kk1w201"],
["guten Abend","-","مساء الخير","جوتن آبند","مفردات","General","Guten Abend! Wie geht es Ihnen?","مساء الخير! كيف حالك؟","","kk1w202"],
["hallo","-","أهلًا","هالو","مفردات","General","Hallo! Ich heiße Ali.","أهلًا! اسمي علي.","","kk1w203"],
["auf Wiedersehen","-","إلى اللقاء","أوف فيدر زين","مفردات","General","Tschüs! Auf Wiedersehen!","مع السلامة! إلى اللقاء!","","kk1w204"],
["gute Nacht","-","تصبح على خير","جوته ناخت","مفردات","General","Gute Nacht! Bis morgen!","تصبح على خير! إلى الغد!","","kk1w205"],
["tschüs","-","مع السلامة","تشوس","مفردات","General","Tschüs! Bis bald!","مع السلامة! إلى اللقاء قريبًا!","","kk1w206"],
["ciao","-","وداعًا","تشاو","مفردات","General","Ciao! Wir sehen uns!","وداعًا! نراك!","","kk1w207"],
["bis bald","-","إلى اللقاء","بيس بالد","مفردات","General","Bis bald! Tschüs!","إلى اللقاء قريبًا! مع السلامة!","","kk1w208"],
["was?","-","ما - ماذا؟","","أداة","General","","","","kbk1-004"],
["wer?","-","مَن؟ (تسأل عن الفاعل العاقل)","","أداة","General","","","","kbk1-005"],
["wie?","-","كيف؟","","أداة","General","","","","kbk1-006"],
["wie geht's?","-","كيف الحال","في جيتس","مفردات","General","Hallo! Wie geht's?","أهلًا! كيف الحال؟","","kk1w209"],
["wo?","-","أين؟","","أداة","General","","","","kbk1-007"],
["woher?","-","من أين؟","","أداة","General","","","","kbk1-008"],
["welch-?","-","أيّ؟","","أداة","General","","","","kbk1-009"],
["Arabisch","-","العربية","أرابش","اسم","Languages","","","","kk1w114"],
["Bulgarisch","-","البلغارية","بولجاريش","اسم","Languages","","","","kk1w115"],
["Deutsch","-","الألمانية","دويتش","اسم","Languages","","","","kk1w116"],
["Englisch","-","الإنجليزية","إنجليش","اسم","Languages","","","","kk1w117"],
["Französisch","-","الفرنسية","فرانتسوزش","اسم","Languages","","","","kk1w118"],
["Indonesisch","-","الإندونيسية","إندونيزِش","اسم","Languages","","","","kk1w119"],
["Italienisch","-","الإيطالية","إتالينِش","اسم","Languages","","","","kk1w120"],
["Japanisch","-","اليابانية","يابانِش","اسم","Languages","","","","kk1w121"],
["Polnisch","-","البولندية","بولنِش","اسم","Languages","","","","kk1w122"],
["Portugiesisch","-","البرتغالية","بورتوجيزِش","اسم","Languages","","","","kk1w123"],
["Rätoromanisch","-","الرومانية القديمة","ريتورومانِش","اسم","Languages","","","","kk1w124"],
["Russisch","-","الروسية","روسِش","اسم","Languages","","","","kk1w125"],
["Serbisch","-","الصربية","زيربِش","اسم","Languages","","","","kk1w126"],
["Spanisch","-","الإسبانية","شبانيش","اسم","Languages","","","","kk1w127"],
["Türkisch","-","التركية","توركِش","اسم","Languages","","","","kk1w128"],
["Ungarisch","-","المجرية","أونجاريش","اسم","Languages","","","","kk1w129"],
["Schweiz","die","سويسرا","شفايتز","اسم","Travel","","","","kk1w110"],
["Türkei","die","تركيا","توركاي","اسم","Travel","","","","kk1w111"],
["Ukraine","die","أوكرانيا","أوكراينه","اسم","Travel","","","","kk1w112"],
["USA","die","الولايات المتحدة الأمريكية","أو إس آي","اسم","Travel","Ich komme aus den USA.","أنا من أمريكا.","USA","kk1w113"],
["Algerien","-","الجزائر","ألجيرين","اسم","Travel","","","","kk1w98"],
["Brasilien","-","البرازيل","برازيلين","اسم","Travel","","","","kk1w99"],
["Deutschland","-","ألمانيا","دويتش لانت","اسم","Travel","","","","kk1w100"],
["Frankreich","-","فرنسا","فرانكرايش","اسم","Travel","","","","kk1w95"],
["Griechenland","-","اليونان","جريشن لانت","اسم","Travel","","","","kk1w96"],
["Italien","-","إيطاليا","إتالين","اسم","Travel","","","","kk1w101"],
["Japan","-","اليابان","يابان","اسم","Travel","","","","kk1w102"],
["Marokko","-","المغرب","ماروكو","اسم","Travel","","","","kk1w103"],
["Mexiko","-","المكسيك","ميكسيكو","اسم","Travel","","","","kk1w104"],
["Österreich","-","النمسا","أوسترايش","اسم","Travel","","","","kk1w94"],
["Polen","-","بولندا","بولن","اسم","Travel","","","","kk1w105"],
["Portugal","-","البرتغال","بور/forتوغال","اسم","Travel","","","","kk1w106"],
["Russland","-","روسيا","روسلانت","اسم","Travel","","","","kk1w107"],
["Spanien","-","إسبانيا","شبانيِن","اسم","Travel","","","","kk1w108"],
["Thailand","-","تايلاند","تايلانت","اسم","Travel","","","","kk1w109"]
];

const RAW_K2 = [
["achten","-","يُراعي / يلاحظ","أختن","فعل","Common Verbs","Er achtet auf die Regel.","هو يراعي القاعدة.","","kk2w210"],
["ankreuzen","-","يضع علامة ✓","آن كرويتسن","فعل","Common Verbs","Ich kreuze die Antwort an.","أضع علامة على الإجابة.","","kk2w211"],
["ansehen","-","يُشاهد","آن زين","فعل","Common Verbs","Ich sehe den Film an.","أنا أشاهد الفيلم.","","kk2w212"],
["antworten","-","يُجيب","أنتفورتن","فعل","Common Verbs","Ich antworte dir.","أنا أجيبك.","","kk2w213"],
["arbeiten","-","يعمل","أربايتن","فعل","Common Verbs","Mein Freund arbeitet von 6 bis 9 Uhr.","صديقي يعمل من 6 إلى 9.","","kk2w214"],
["berichten","-","يُخبر / يحكي","بريشتن","فعل","Common Verbs","Er berichtet über Berlin.","هو يحكي عن برلين.","","kk2w215"],
["es gibt","-","يوجد","إس جيبت","فعل","Common Verbs","Es gibt viele Wörter.","يوجد كلمات كثيرة.","","kk2w241"],
["fahren","-","يسافر / يقود","فارن","فعل","Common Verbs","Ich fahre nach Kairo.","أنا أسافر إلى القاهرة.","","kk2w216"],
["fotografieren","-","يُصور","فوتوجرافيرن","فعل","Common Verbs","Er fotografiert die Stadt.","هو يُصور المدينة.","","kk2w217"],
["freihaben","-","يأخذ راحة","فراي هابن","فعل","Common Verbs","Ich habe morgen frei.","لدي راحة غدًا.","","kk2w218"],
["gehen","-","يذهب","جين","فعل","Common Verbs","Ich gehe nach Hause.","أنا أذهب إلى البيت.","","kbk2-001"],
["haben","-","يمتلك","هابن","فعل","Common Verbs","Ich habe einen Laptop.","لدي لابتوب.","","kk1w38"],
["joggen","-","يركض","يوجن","فعل","Common Verbs","Er joggt im Park.","هو يركض في الحديقة.","","kk2w219"],
["kochen","-","يُطبخ","كوخن","فعل","Common Verbs","Ich koche gern.","أنا أحب الطبخ.","","kk2w220"],
["lieben","-","يحب","ليبن","فعل","Common Verbs","Ich liebe dich.","أنا أحبك.","","kk1w34"],
["markieren","-","يُعلّم على","ماركيرن","فعل","Common Verbs","Ich markiere das Wort.","أنا أُعلّم على الكلمة.","","kk2w221"],
["merken","-","يُلاحظ","ميركن","فعل","Common Verbs","Ich merke das.","أنا أُلاحظ هذا.","","kk2w222"],
["nachsprechen","-","يُردد خلف","ناخ شبريشن","فعل","Common Verbs","Sprich bitte nach!","ردد من فضلك!","","kk2w223"],
["nennen","-","يذكر / يُسمي","ننن","فعل","Common Verbs","Er nennt seinen Namen.","هو يذكر اسمه.","","kk2w224"],
["passen","-","يُناسب","باسن","فعل","Common Verbs","Das passt gut.","هذا يُناسب جيدًا.","","kk2w225"],
["präsentieren","-","يعرض","بريزنتيرن","فعل","Common Verbs","Er präsentiert das Projekt.","هو يعرض المشروع.","","kk2w226"],
["reisen","-","يُسافر","رايزن","فعل","Common Verbs","Ich reise gern.","أنا أحب السفر.","","kk2w227"],
["schwimmen","-","يسبح","شفمن","فعل","Common Verbs","Er schwimmt gut.","هو يسبح جيدًا.","","kk2w228"],
["singen","-","يُغني","زنجن","فعل","Common Verbs","Sie singt schön.","هي تُغني بشكل جميل.","","kk2w229"],
["stehen","-","يقف","شتين","فعل","Common Verbs","Er steht hier.","هو يقف هنا.","","kk2w230"],
["studieren","-","يدرس (جامعة)","شتوديرن","فعل","Common Verbs","Ich studiere Medizin.","أنا أدرس الطب.","","kk2w231"],
["suchen","-","يبحث عن","زوخن","فعل","Common Verbs","Ich suche mein Buch.","أنا أبحث عن كتابي.","","kk2w232"],
["tanzen","-","يرقص","تانتسن","فعل","Common Verbs","Sie tanzt gern.","هي تحب الرقص.","","kk2w233"],
["tauschen","-","يتبادل","تاوشن","فعل","Common Verbs","Wir tauschen die Bücher.","نتبادل الكتب.","","kk2w234"],
["unterstreichen","-","يضع خطًا تحت","أونتر شترايشن","فعل","Common Verbs","Ich unterstreiche das Wort.","أضع خطًا تحت الكلمة.","","kk2w235"],
["sich verabreden","-","يتفق على موعد","فيرأبريدن","فعل","Common Verbs","Wir haben einen Termin vereinbart.","اتفقنا على موعد.","","kk2w236"],
["vergleichen","-","يُقارن","فيرجلايشن","فعل","Common Verbs","Er vergleicht die Preise.","هو يُقارن الأسعار.","","kk2w237"],
["wählen","-","يختار","فيلن","فعل","Common Verbs","Ich wähle die Antwort.","أنا أختار الإجابة.","","kk2w238"],
["warten","-","ينتظر","فارتن","فعل","Common Verbs","Ich warte hier.","أنا أنتظر هنا.","","kk2w239"],
["zusammenpassen","-","يتناسب","تسوزامن باسن","فعل","Common Verbs","Das passt zusammen.","هذا يتناسب معًا.","","kk2w240"],
["Auto","das","السيارة","أوتو","اسم","Travel","","","Autos","kk2w243"],
["Beispiel","das","المثال","باي شبيل","اسم","School","","","Beispiele","kk2w244"],
["Buch","das","الكتاب","بوخ","اسم","School","","","Bücher","kk0w24"],
["Café","das","المقهى","كافيه","اسم","Food","","","Cafés","kk2w245"],
["Formular","das","الاستمارة","فورمولار","اسم","General","","","Formulare","kk2w246"],
["Foto","das","الصورة","فوتو","اسم","General","","","Fotos","kk2w247"],
["Geburtsdatum","das","تاريخ الميلاد","جيبورتس داتوم","اسم","General","","","Geburtsdaten","kk2w248"],
["Geld","das","المال","جلت","اسم","Shopping","","","Gelder","kk2w249"],
["Glas","das","الكوب / الزجاج","جلاس","اسم","Food","","","Gläser","kk2w250"],
["Hobby","das","الهواية","هوبي","اسم","General","","","Hobbys","kk2w251"],
["Jahr","das","العام","يار","اسم","Time","","","Jahre","kk2w252"],
["Kapitel","das","الفصل (في كتاب)","كابيتل","اسم","School","","","Kapitel","kk2w253"],
["Kino","das","السينما","كينو","اسم","General","","","Kinos","kk2w254"],
["Krankenhaus","das","المستشفى","كرانكن هاوس","اسم","General","","","Krankenhäuser","kk2w255"],
["Medikament","das","الدواء","ميديكامنت","اسم","General","","","Medikamente","kk2w256"],
["Museum","das","المتحف","موزيوم","اسم","Travel","","","Museen","kk2w257"],
["Restaurant","das","المطعم","رستوران","اسم","Food","","","Restaurants","kk2w258"],
["Schwimmbad","das","حمام السباحة","شفمبات","اسم","General","","","Schwimmbäder","kk2w259"],
["Seminar","das","الحلقة الدراسية","زيمينار","اسم","University","","","Seminare","kk2w260"],
["Stadion","das","الإستاد","شتاديون","اسم","General","","","Stadien","kk2w261"],
["Taxi","das","التاكسي","تاكسي","اسم","Travel","","","Taxis","kk2w262"],
["Theater","das","المسرح","تياتر","اسم","General","","","Theater","kk2w263"],
["Übungsbuch","das","كتاب التمرينات","أوبونجس بوخ","اسم","School","","","Übungsbücher","kk1w160"],
["Wochenende","das","نهاية الأسبوع","فوخن إنده","اسم","Time","","","Wochenenden","kk2w264"],
["Wörterbuch","das","القاموس","فورتر بوخ","اسم","School","","","Wörterbücher","kk2w265"],
["Zimmer","das","الحجرة","تسيمر","اسم","Home","","","Zimmer","kk2w266"],
["Abend","der","المساء","آبنت","اسم","Time","","","Abende","kk2w267"],
["Beruf","der","المهنة","بيروف","اسم","Work","","","Berufe","kk2w268"],
["Club","der","النادي","كلوب","اسم","General","","","Clubs","kk2w269"],
["Familienname","der","اسم العائلة","فاميليِن نامه","اسم","General","","","Familiennamen","kk2w270"],
["Freund","der","الصديق","فرويند","اسم","Family","","","Freunde","kk0w1"],
["Geburtsort","der","مكان الميلاد","جيبورتس أورت","اسم","General","","","Geburtsorte","kk2w271"],
["Kollege","der","زميل","كوليجه","اسم","Work","","","Kollegen","kk0w20"],
["Kommentar","der","التعليق","كومنتار","اسم","General","","","Kommentare","kk2w272"],
["Kurs","der","الكورس","كورس","اسم","School","","","Kurse","kk0w11"],
["Kursraum","der","قاعة الدراسة","كورس راوم","اسم","School","","","Kursräume","kk2w273"],
["Lernwortschatz","der","المفردات اللغوية","ليرن فورت شاتز","اسم","School","","","Lernwortschätze","kk2w274"],
["Moment","der","اللحظة","مومنت","اسم","Time","","","Momente","kk2w275"],
["Nachmittag","der","بعد الظهر","ناخ متاج","اسم","Time","","","Nachmittage","kk2w276"],
["Patient","der","المريض","باتسيِنت","اسم","General","","","Patienten","kk2w277"],
["Platz","der","المكان","بلاتز","اسم","General","","","Plätze","kk2w278"],
["Schlüssel","der","المفتاح","شلوسل","اسم","Home","","","Schlüssel","kk2w279"],
["Sportclub","der","النادي الرياضي","شبورت كلوب","اسم","General","","","Sportclubs","kk2w280"],
["Stift","der","القلم الجاف","شتيفت","اسم","School","","","Stifte","kk2w281"],
["Student","der","الطالب","شتودنت","اسم","University","","","Studenten","kk0w22"],
["Tag","der","اليوم","تاج","اسم","Time","","","Tage","kk2w282"],
["Termin","der","الموعد","تيرمين","اسم","Time","","","Termine","kk2w283"],
["Wochentag","der","يوم الأسبوع","فوخن تاج","اسم","Time","","","Wochentage","kk2w284"],
["Wohnort","der","محل الإقامة","فون أورت","اسم","Home","","","Wohnorte","kk2w285"],
["Adresse","die","العنوان","أدرسه","اسم","General","","","Adressen","kk2w341"],
["Angabe","die","البيانات","آنجابه","اسم","General","","","Angaben","kk2w342"],
["Anmeldung","die","التسجيل","آن ملدونج","اسم","General","","","Anmeldungen","kk2w343"],
["E-Mail","die","الإيميل","إيميل","اسم","General","","","E-Mails","kk2w344"],
["Kollegin","die","زميلة","كوليجِن","اسم","Work","","","Kolleginnen","kk2w371"],
["Farbe","die","اللون","فاربه","اسم","General","","","Farben","kk2w345"],
["Firma","die","الشركة","فيرما","اسم","Work","","","Firmen","kk2w346"],
["Form","die","الشكل","فورم","اسم","School","","","Formen","kk2w347"],
["Frage","die","السؤال","فراجه","اسم","School","","","Fragen","kk2w348"],
["Freundin","die","الصديقة","فرويندين","اسم","Family","","","Freundinnen","kk2w349"],
["Hausnummer","die","رقم المنزل","هاوس نومر","اسم","Home","","","Hausnummern","kk2w350"],
["Information","die","المعلومة","إنفورماتسيون","اسم","General","","","Informationen","kk0w5"],
["Lernkarte","die","البطاقة التعليمية","ليرن كارته","اسم","School","","","Lernkarten","kk2w351"],
["Leute","die","الناس","لويته","اسم","General","Die Leute sind nett.","الناس لطفاء.","Leute","kk2w352"],
["Möglichkeit","die","الإمكانية","موجليش كايت","اسم","General","","","Möglichkeiten","kk2w353"],
["Musik","die","الموسيقى","موزيك","اسم","General","","","Musik","kk2w354"],
["Notiz","die","الملاحظة","نوتيتز","اسم","School","","","Notizen","kk2w355"],
["Postleitzahl","die","الرقم البريدي","بوست لايت تسال","اسم","General","","","Postleitzahlen","kk2w356"],
["Rechnung","die","الفاتورة","ريشنونج","اسم","Shopping","","","Rechnungen","kk2w357"],
["Schule","die","المدرسة","شوله","اسم","School","","","Schulen","kk0w23"],
["Seite","die","الصفحة","زايته","اسم","School","","","Seiten","kk2w358"],
["Sensation","die","خبر مثير","زينزاتسيون","اسم","General","","","Sensationen","kk2w359"],
["Spaghetti","die","السباجيتي","شباجيتي","اسم","Food","Die Spaghetti sind lecker.","السباجيتي لذيذة.","Spaghetti","kk2w360"],
["Spritze","die","الحقنة","شبرتسه","اسم","General","","","Spritzen","kk2w361"],
["Straße","die","الشارع","شتراسه","اسم","Travel","","","Straßen","kk0w2"],
["Stunde","die","الساعة / الحصة","شتونده","اسم","Time","","","Stunden","kk2w362"],
["Tablette","die","قرص الدواء","تابلته","اسم","General","","","Tabletten","kk2w363"],
["Universität","die","الجامعة","أونيفيرزيتيت","اسم","University","","","Universitäten","kbk2-002"],
["Verabredung","die","الاتفاق على موعد","فيرأبريدونج","اسم","General","","","Verabredungen","kk2w364"],
["Woche","die","الأسبوع","فوخه","اسم","Time","","","Wochen","kk2w365"],
["Zeichnung","die","الرسم","تسايشنونج","اسم","General","","","Zeichnungen","kk2w366"],
["ab","-","ابتداءً من","آب","أداة","General","Ab Montag.","ابتداءً من الاثنين.","","kk2w373"],
["aber","-","لكن","آبر","أداة","General","Aber ich lerne.","لكنني أتعلم.","","kk2w374"],
["alle","-","كل","أله","مفردات","General","Alle lernen.","الجميع يتعلم.","","kk2w375"],
["alt","-","قديم / كبير في السن","آلت","صفة","Adjectives","","","","kk2w376"],
["bei","-","لدى / عند","باي","أداة","General","Ich bin bei dir.","أنا عندك.","","kk2w377"],
["bestimmt","-","بالتأكيد","بشتمت","مفردات","General","Bestimmt!","بالتأكيد!","","kk2w378"],
["durch","-","من خلال","دورش","أداة","General","Durch die Stadt.","من خلال المدينة.","","kk2w379"],
["eigene","-","خاص","أيجنه","صفة","Adjectives","","","","kk2w416"],
["eigener","-","خاص","","صفة","Adjectives","","","","kbk2-003"],
["für","-","من أجل","فور","أداة","General","Für dich.","من أجلك.","","kk2w380"],
["gegenseitig","-","متبادل","جيجن زايتِش","صفة","Adjectives","","","","kk2w381"],
["gern","-","بسرور","جيرن","مفردات","General","Ich lerne gern.","أنا أتعلم بسرور.","","kk2w382"],
["groß","-","كبير","جروس","صفة","Adjectives","","","","kk2w383"],
["hier","-","هنا","هير","مفردات","General","Ich bin hier.","أنا هنا.","","kk2w384"],
["immer","-","دائمًا","إمر","مفردات","Time","Immer gut.","دائمًا بخير.","","kk2w385"],
["ja","-","نعم","يا","مفردات","General","Ja, gern.","نعم، بسرور.","","kk2w386"],
["nein","-","لا","ناين","مفردات","General","Nein, danke.","لا، شكرًا.","","kk2w387"],
["jede","-","كل (مفرد)","يده","مفردات","General","Jede Woche.","كل أسبوع.","","kk2w388"],
["jeder","-","كل","","مفردات","General","","","","kbk2-004"],
["leider","-","للأسف","لايدر","مفردات","General","Leider nicht.","للأسف لا.","","kk2w389"],
["lustig","-","مضحك","لوستِش","صفة","Adjectives","","","","kk2w390"],
["männlich","-","مذكر","مينلِش","صفة","Adjectives","","","","kk2w391"],
["weiblich","-","أنثوي","فايبلِش","صفة","Adjectives","","","","kk2w392"],
["mehrere","-","عدة","ميرره","مفردات","General","Mehrere Tage.","عدة أيام.","","kk2w393"],
["meistens","-","غالبًا","مايستنس","مفردات","Time","Meistens gut.","غالبًا بخير.","","kk2w394"],
["mit","-","مع","مت","أداة","General","Ich komme mit dir.","أنا آتٍ معك.","","kk2w395"],
["morgen","-","غدًا","مورجن","مفردات","Time","Bis morgen!","إلى الغد!","","kk2w396"],
["neu","-","جديد","نوي","صفة","Adjectives","","","","kk2w397"],
["noch","-","ما زال","نوخ","مفردات","General","Noch nicht.","ليس بعد.","","kk2w398"],
["oft","-","غالبًا","أوفت","مفردات","Time","Ich lerne oft.","أنا أتعلم غالبًا.","","kk2w399"],
["persönlich","-","شخصي","بيرزونلِش","صفة","Adjectives","","","","kk2w400"],
["pro","-","لكل","برو","أداة","General","","","","kk2w417"],
["so","-","هكذا / جدًا","زو","مفردات","General","So gut!","جيد جدًا!","","kk2w401"],
["super","-","رائع","زوبر","صفة","Adjectives","","","","kk2w402"],
["toll","-","رائع","تول","صفة","Adjectives","","","","kk2w403"],
["viel","-","كثير","فيل","مفردات","General","Viel Glück!","حظًا سعيدًا!","","kk2w404"],
["viele","-","كثير","","مفردات","General","","","","kbk2-005"],
["von","-","من","فون","أداة","General","Von mir.","مني.","","kk2w405"],
["von ... bis ...","-","من ... إلى ...","","مفردات","General","","","","kbk2-006"],
["wirklich","-","حقًا","فيركلِش","مفردات","General","Wirklich?","حقًا؟","","kk2w406"],
["zu","-","إلى","تسو","أداة","General","Zu Hause.","في البيت.","","kbk2-007"],
["blau","-","أزرق","بلاو","صفة","Colors","","","","kk2w407"],
["grün","-","أخضر","جرون","صفة","Colors","","","","kk2w408"],
["rot","-","أحمر","روت","صفة","Colors","","","","kk2w409"],
["Arzt","der","الطبيب","آرتست","اسم","Work","","","Ärzte","kk2w287"],
["Koch","der","الطباخ","كوخ","اسم","Work","","","Köche","kk2w288"],
["Architekt","der","المهندس المعماري","أرخيتكت","اسم","Work","","","Architekten","kk2w289"],
["Elektriker","der","فني الكهرباء","إليكتريكر","اسم","Work","","","Elektriker","kk2w290"],
["Erzieher","der","المربي","إرتسيِر","اسم","Work","","","Erzieher","kk2w291"],
["Friseur","der","الحلاق","فريزور","اسم","Work","","","Friseure","kk2w292"],
["Handwerker","der","العامل اليدوي","هانت فيركر","اسم","Work","","","Handwerker","kk2w293"],
["Informatiker","der","متخصص الحاسوب","إنفورماتيكر","اسم","Work","","","Informatiker","kk2w294"],
["Ingenieur","der","المهندس","إنجينيور","اسم","Work","","","Ingenieure","kk2w295"],
["Journalist","der","الصحفي","يورنالست","اسم","Work","","","Journalisten","kk2w296"],
["Jurist","der","القانوني","يورست","اسم","Work","","","Juristen","kk2w297"],
["Kellner","der","الجرسون","كلنر","اسم","Work","","","Kellner","kk2w298"],
["Krankenpfleger","der","الممرض","كرانكن فليجر","اسم","Work","","","Krankenpfleger","kk2w299"],
["Lehrer","der","المعلم","ليرر","اسم","Work","","","Lehrer","kk2w300"],
["Mechaniker","der","الميكانيكي","ميشانيكر","اسم","Work","","","Mechaniker","kk2w301"],
["Polizist","der","الشرطي","بوليتسست","اسم","Work","","","Polizisten","kk2w302"],
["Taxifahrer","der","سائق التاكسي","تاكسي فارر","اسم","Work","","","Taxifahrer","kk2w303"],
["Verkäufer","der","البائع","فيركويفر","اسم","Work","","","Verkäufer","kk2w304"],
["Basketball","der","كرة السلة","باسكت بال","اسم","General","","","Basketbälle","kk2w306"],
["Fußball","der","كرة القدم","فوس بال","اسم","General","","","Fußbälle","kk2w305"],
["Yoga","der","اليوغا","","اسم","General","","","Yoga","kbk2-008"],
["Karate","das","الكاراتيه","كاراته","اسم","General","","","","kk2w308"],
["Tennis","das","التنس","تنس","اسم","General","","","","kk2w309"],
["Zumba","das","الزومبا","زومبا","اسم","General","","","","kk2w310"],
["Samstag","der","السبت","زامستاج","اسم","Days","","","Samstage","kk2w311"],
["Sonntag","der","الأحد","زونتاج","اسم","Days","","","Sonntage","kk2w312"],
["Montag","der","الاثنين","مونتاج","اسم","Days","","","Montage","kk2w313"],
["Dienstag","der","الثلاثاء","دينستاج","اسم","Days","","","Dienstage","kk2w314"],
["Mittwoch","der","الأربعاء","متفوخ","اسم","Days","","","Mittwoche","kk2w315"],
["Donnerstag","der","الخميس","دونرستاج","اسم","Days","","","Donnerstage","kk2w316"],
["Freitag","der","الجمعة","فرايتاج","اسم","Days","","","Freitage","kk2w317"],
["einhundert","-","مائة","أين هوندرت","مفردات","Numbers","","","","kk2w419"],
["eintausend","-","ألف","أين تاوزنت","مفردات","Numbers","","","","kk2w420"],
["Million","die","المليون","ميليون","اسم","Numbers","","","Millionen","kk2w367"],
["Milliarde","die","المليار","ميليارده","اسم","Numbers","","","Milliarden","kk2w368"],
["Satzmelodie","die","نغمة الجملة","زاتز ميلودي","اسم","School","","","Satzmelodien","kk2w369"],
["Endung","die","النهاية","إندونج","اسم","School","","","Endungen","kk2w370"],
["Artikelbild","das","شكل الأداة","أرتيكل بلت","اسم","School","","","Artikelbilder","kk2w372"]
];

const RAW_K3 = [
["aufstehen","-","يستيقظ","أوف شتين","فعل","Common Verbs","Ich stehe früh auf.","أنا أستيقظ مبكرًا.","","kk3w421"],
["bilden","-","يُكوّن","بلدن","فعل","Common Verbs","Wir bilden Sätze.","نحن نُكوّن جملًا.","","kk3w422"],
["dirigieren","-","يقود فرقة موسيقية","ديريجيرن","فعل","Common Verbs","Er dirigiert gut.","هو يقود الفرقة جيدًا.","","kk3w423"],
["eine Frage stellen","-","يطرح سؤالًا","آينه فراجه شتِلن","مفردات","School","Ich stelle eine Frage.","أنا أطرح سؤالًا.","","kk2w242"],
["finden","-","يجد / يرى","فِندن","فعل","Common Verbs","Ich finde das gut.","أنا أرى هذا جيدًا.","","kk3w424"],
["klopfen","-","يدق","كلوپفن","فعل","Common Verbs","Er klopft an die Tür.","هو يدق الباب.","","kk3w425"],
["kreisen über","-","يدور حول","كرايزن أوبا","فعل","Common Verbs","","","","kk3w534"],
["sehen","-","يرى","زين","فعل","Common Verbs","Ich sehe dich.","أنا أراك.","","kk1w40"],
["würfeln","-","يرمي الزهر","فورفلن","فعل","Common Verbs","Wir würfeln gern.","نحب رمي الزهر.","","kk3w426"],
["zeichnen","-","يرسم","تسايشنن","فعل","Common Verbs","Ich zeichne ein Haus.","أنا أرسم بيتًا.","","kk3w427"],
["zeigen","-","يُري","تسايجن","فعل","Common Verbs","Ich zeige dir die Stadt.","أنا أُريك المدينة.","","kk3w428"],
["Bild","das","الصورة","بلت","اسم","General","","","Bilder","kk3w429"],
["Ding","das","الشيء","دنج","اسم","General","","","Dinge","kk3w430"],
["Event","das","الحدث","إفنت","اسم","General","","","Events","kk3w431"],
["Fahrrad","das","الدراجة","فار رات","اسم","Travel","","","Fahrräder","kk2w334"],
["Festival","das","المهرجان","فستيفال","اسم","General","","","Festivals","kk3w447"],
["Flugzeug","das","الطائرة","فلوك تسويج","اسم","Travel","","","Flugzeuge","kk2w335"],
["Glück","das","الحظ / السعادة","جلوك","اسم","General","","","Glück","kk3w432"],
["Haus","das","البيت","هاوس","اسم","Home","","","Häuser","kk3w433"],
["Hotel","das","الفندق","هوتِل","اسم","Travel","","","Hotels","kk3w434"],
["Konzert","das","الحفلة الموسيقية","كونتسيرت","اسم","General","","","Konzerte","kk3w435"],
["Konzerthaus","das","قاعة الحفلات","كونتسيرت هاوس","اسم","General","","","Konzerthäuser","kk3w436"],
["Mal","das","المرة","مال","اسم","General","","","Male","kk3w437"],
["Meer","das","البحر","مير","اسم","Travel","","","Meere","kk3w438"],
["Orchester","das","الأوركسترا","أوركستر","اسم","General","","","Orchester","kk3w439"],
["Plakat","das","الملصق","بلاكات","اسم","General","","","Plakate","kk3w440"],
["Publikum","das","الجمهور","بوبليكوم","اسم","General","","","Publikum","kk3w441"],
["Rathaus","das","مجلس البلدية","رات هاوس","اسم","General","","","Rathäuser","kk3w442"],
["Requiem","das","الترنيمة الجنائزية","ريكفيِم","اسم","General","","","Requiems","kk3w443"],
["Schiff","das","السفينة","شيف","اسم","Travel","","","Schiffe","kk2w337"],
["Symbol","das","الرمز","زومبول","اسم","School","","","Symbole","kk3w444"],
["Theater-Festival","das","مهرجان مسرحي","تياتر فستيفال","اسم","General","","","Theater-Festivals","kk3w535"],
["Ticket","das","التذكرة","تيكت","اسم","General","","","Tickets","kk3w445"],
["Ziel","das","الهدف","تسيل","اسم","General","","","Ziele","kk3w446"],
["Arm","der","الذراع","آرم","اسم","Body","","","Arme","kk3w448"],
["Bahnhof","der","محطة القطار","بان هوف","اسم","Travel","","","Bahnhöfe","kk3w449"],
["Besucher","der","الزائر","بيزوخر","اسم","General","","","Besucher","kk3w450"],
["Bus","der","الأتوبيس","بوس","اسم","Travel","","","Busse","kk0w9"],
["Chor","der","الكورال","كور","اسم","General","","","Chöre","kk3w451"],
["Dank","der","الشكر","دانك","اسم","General","","","Dank","kk3w452"],
["Euro","der","اليورو","أويرو","اسم","Shopping","","","Euros","kk3w453"],
["Film","der","الفيلم","فِلم","اسم","General","","","Filme","kk3w454"],
["Filmfan","der","معجب الأفلام","فِلم فان","اسم","General","","","Filmfans","kk3w455"],
["Fluss","der","النهر","فلوس","اسم","Travel","","","Flüsse","kk3w456"],
["Gast","der","الضيف","جاست","اسم","Food","","","Gäste","kk3w457"],
["Hafen","der","الميناء","هافن","اسم","Travel","","","Häfen","kk3w458"],
["Imperativ","der","صيغة الأمر","إمبيراتيف","اسم","School","","","Imperative","kk3w459"],
["Konsonant","der","الحرف الساكن","كونزونانت","اسم","School","","","Konsonanten","kk3w460"],
["Markt","der","السوق","ماركت","اسم","Shopping","","","Märkte","kk3w461"],
["Mensch","der","الإنسان","مينش","اسم","General","","","Menschen","kk3w462"],
["Meter","der","المتر","ميتر","اسم","General","","","Meter","kk3w463"],
["Monat","der","الشهر","مونات","اسم","Time","","","Monate","kk3w464"],
["Ort","der","المكان","أورت","اسم","Travel","","","Orte","kk3w465"],
["Park","der","الحديقة العامة","بارك","اسم","Travel","","","Parks","kk3w466"],
["Plan","der","الخريطة","بلان","اسم","Travel","","","Pläne","kk3w467"],
["Regisseur","der","المخرج","ريجيسور","اسم","Work","","","Regisseure","kk3w468"],
["Satz","der","الجملة","زاتز","اسم","School","","","Sätze","kk3w469"],
["Schauspieler","der","الممثل","شاوشبيلر","اسم","Work","","","Schauspieler","kk3w470"],
["See","der","بحيرة","زيه","اسم","Travel","","","Seen","kk3w481"],
["Solist","der","العازف المنفرد","زولست","اسم","Work","","","Solisten","kk3w471"],
["Star","der","النجم","شتار","اسم","General","","","Stars","kk3w472"],
["Start","der","البداية","شتارت","اسم","General","","","Starts","kk3w473"],
["Test","der","الاختبار","تست","اسم","School","","","Tests","kk3w474"],
["Tisch","der","المنضدة","تيش","اسم","Home","","","Tische","kk3w475"],
["Turm","der","البرج","تورم","اسم","Travel","","","Türme","kk3w477"],
["Vokal","der","الحرف المتحرك","فوكال","اسم","School","","","Vokale","kk3w478"],
["Weg","der","الطريق","فيج","اسم","Travel","","","Wege","kk3w479"],
["Zug","der","القطار","تسوك","اسم","Travel","","","Züge","kk3w480"],
["Ausstellung","die","المعرض","أوس شتيلونج","اسم","General","","","Ausstellungen","kk3w482"],
["Bauzeit","die","وقت البناء","باو تسايت","اسم","General","","","Bauzeiten","kk3w483"],
["Bildgeschichte","die","قصة الصورة","بلت جِشِشته","اسم","School","","","Bildgeschichten","kk3w484"],
["Brücke","die","الجسر","بروكه","اسم","Travel","","","Brücken","kk3w485"],
["Fahrkarte","die","تذكرة السفر","فار كارته","اسم","Travel","","","Fahrkarten","kk3w486"],
["Gruppe","die","المجموعة","جروبه","اسم","General","","","Gruppen","kk3w487"],
["Jahreszeit","die","فصل السنة","يارس تسايت","اسم","Months","","","Jahreszeiten","kk3w488"],
["Kirche","die","الكنيسة","كيرشه","اسم","General","","","Kirchen","kk3w489"],
["Konzertkarte","die","تذكرة الحفلة","كونتسيرت كارته","اسم","General","","","Konzertkarten","kk3w490"],
["Kosten","die","التكاليف","كوستن","اسم","Shopping","Die Kosten sind hoch.","التكاليف مرتفعة.","Kosten","kk3w491"],
["Kunsthalle","die","قاعة الفنون","كونست هاله","اسم","General","","","Kunsthallen","kk3w492"],
["Lösung","die","الحل","لوزونج","اسم","School","","","Lösungen","kk3w493"],
["Mitte","die","الوسط","مته","اسم","General","","","Mitte","kk3w494"],
["Position","die","الموضع","بوزيتسيون","اسم","General","","","Positionen","kk3w495"],
["Produktion","die","الإنتاج","برودوكتسيون","اسم","General","","","Produktionen","kk3w496"],
["Stadttour","die","جولة المدينة","شتات تور","اسم","Travel","","","Stadttouren","kk3w497"],
["Station","die","المحطة","شتاتسيون","اسم","Travel","","","Stationen","kk3w498"],
["Taxifahrt","die","ركوب التاكسي","تاكسي فارت","اسم","Travel","","","Taxifahrten","kk3w499"],
["Wegbeschreibung","die","وصف الطريق","فيج بِشرايبونج","اسم","Travel","","","Wegbeschreibungen","kk3w500"],
["Welt","die","العالم","فلت","اسم","General","","","Welten","kk3w501"],
["See","die","بحر","زيه","اسم","Travel","","","Seen","kk3w502"],
["Straßenbahn","die","الترام","شتراسن بان","اسم","Travel","","","Straßenbahnen","kk2w338"],
["S-Bahn","die","قطار الضواحي","إس بان","اسم","Travel","","","S-Bahnen","kk2w339"],
["U-Bahn","die","المترو","أو بان","اسم","Travel","","","U-Bahnen","kk2w340"],
["aber","-","لكن","آبر","أداة","General","Aber ich lerne.","لكنني أتعلم.","","kbk3-001"],
["ähnlich","-","مشابه","إينلِش","صفة","Adjectives","","","","kk3w503"],
["also","-","إذًا","آلزو","مفردات","General","Also, los!","إذًا، هيا!","","kk3w527"],
["bis","-","حتى","بس","أداة","General","Bis bald!","إلى قريب!","","kk3w526"],
["bis zu","-","حتى","بيس تسو","مفردات","General","","","","kk3w536"],
["breit","-","عريض","برايت","صفة","Adjectives","","","","kk3w504"],
["circa","-","تقريبًا","تسيركا","مفردات","Numbers","Circa 5 Euro.","حوالي 5 يورو.","","kk3w516"],
["da","-","هنا / موجود","دا","مفردات","General","Da ist das Café.","ها هو المقهى.","","kk3w517"],
["deutschsprachig","-","ناطق بالألمانية","دويتش شبراخِش","صفة","Languages","","","","kk3w505"],
["dies-","-","هذا / هذه / هؤلاء","ديز","أداة","General","","","","kk3w537"],
["doppelt","-","مزدوج","دوبلت","صفة","Adjectives","","","","kk3w506"],
["einfach","-","بسيط","آينفاخ","صفة","Adjectives","","","","kk3w507"],
["erst-","-","أول","إرست","صفة","Adjectives","","","","kk3w538"],
["genau","-","بالضبط","جِناو","صفة","Adjectives","Genau!","بالضبط!","","kk3w508"],
["geradeaus","-","للأمام مباشرة","جراده أوس","مفردات","Travel","Fahren Sie geradeaus!","سِر للأمام مباشرة!","","kk3w522"],
["grüezi","-","مرحبًا (تستخدم في سويسرا)","جرويتسي","مفردات","General","Grüezi!","مرحبًا!","","kk3w531"],
["grüß Gott","-","حياك الله (في جنوب ألمانيا)","جروس جوت","مفردات","General","Grüß Gott!","حياك الله!","","kk3w530"],
["heute","-","اليوم","هويته","مفردات","Time","Heute ist Montag.","اليوم الاثنين.","","kk3w518"],
["hoch","-","مرتفع","هوخ","صفة","Adjectives","","","","kk3w509"],
["interessant","-","شيق","إنترسانت","صفة","Adjectives","","","","kk3w510"],
["jetzt","-","الآن","يتست","مفردات","Time","Jetzt lerne ich.","الآن أتعلم.","","kk3w519"],
["lang","-","طويل","لانج","صفة","Adjectives","","","","kk3w511"],
["links","-","يسارًا","لينكس","مفردات","Travel","Gehen Sie links!","اذهب يسارًا!","","kk3w520"],
["moin","-","صباح الخير (في شمال ألمانيا)","موين","مفردات","General","Moin!","صباح الخير!","","kk3w532"],
["nach","-","بعد / إلى","ناخ","أداة","General","Nach Hause.","إلى البيت.","","kk3w524"],
["passend","-","مناسب","باسنت","صفة","Adjectives","","","","kk3w512"],
["rechts","-","يمينًا","ريشتس","مفردات","Travel","Gehen Sie rechts!","اذهب يمينًا!","","kk3w521"],
["richtig","-","صحيح","ريشتِش","صفة","Adjectives","","","","kk3w513"],
["schnell","-","سريع","شنِل","صفة","Adjectives","","","","kk3w514"],
["schon","-","بالفعل","شون","مفردات","Time","Schon gut.","لا بأس.","","kk3w528"],
["schön","-","جميل","شون","صفة","Adjectives","","","","kk3w515"],
["so","-","هكذا / جدًا","زو","مفردات","General","So gut!","جيد جدًا!","","kbk3-002"],
["vielen Dank","-","شكرًا جزيلًا","فيلن دانك","مفردات","General","Vielen Dank!","شكرًا جزيلًا!","","kk3w529"],
["vor","-","قبل / أمام","فور","أداة","General","Vor dem Haus.","أمام البيت.","","kk3w525"],
["zu Fuß","-","سيرًا على الأقدام","تسو فوس","مفردات","Travel","Ich gehe zu Fuß.","أنا أذهب سيرًا.","","kk3w523"],
["Sommer","der","الصيف","زومر","اسم","Months","","","Sommer","kk2w319"],
["Winter","der","الشتاء","فينتر","اسم","Months","","","Winter","kk2w321"],
["Herbst","der","الخريف","هيربست","اسم","Months","","","Herbste","kk2w320"],
["Frühling","der","الربيع","فرولنج","اسم","Months","","","Frühlinge","kk2w318"],
["Januar","der","يناير","","اسم","Months","","","","kbk3-003"],
["Februar","der","فبراير","","اسم","Months","","","","kbk3-004"],
["März","der","مارس","","اسم","Months","","","","kbk3-005"],
["April","der","أبريل","","اسم","Months","","","","kbk3-006"],
["Mai","der","مايو","","اسم","Months","","","","kbk3-007"],
["Juni","der","يونيو","","اسم","Months","","","","kbk3-008"],
["Juli","der","يوليو","","اسم","Months","","","","kbk3-009"],
["August","der","أغسطس","","اسم","Months","","","","kbk3-010"],
["September","der","سبتمبر","","اسم","Months","","","","kbk3-011"],
["Oktober","der","أكتوبر","","اسم","Months","","","","kbk3-012"],
["November","der","نوفمبر","","اسم","Months","","","","kbk3-013"],
["Dezember","der","ديسمبر","","اسم","Months","","","","kbk3-014"]
];

const RAW_K4 = [
["beantworten","-","يُجيب على","بيأنتفورتن","فعل","Common Verbs","Ich beantworte deine Frage.","أنا أُجيب على سؤالك.","","kk4w539"],
["brauchen","-","يحتاج إلى","براوخن","فعل","Common Verbs","Ich brauche eine Tüte.","أنا أحتاج كيسًا.","","kk4w540"],
["drankommen","-","يأتي عليه الدور","دران كومن","فعل","Common Verbs","Jetzt kommst du dran.","الآن دورك.","","kk4w541"],
["einfallen","-","يخطر بباله","آين فالن","فعل","Common Verbs","Mir fällt nichts ein.","لا يخطر ببالي شيء.","","kk4w542"],
["einkaufen","-","يتسوق","آين كاوفن","فعل","Common Verbs","Ich kaufe gern ein.","أنا أحب التسوق.","","kk4w543"],
["erzählen","-","يحكي","إرتسيلن","فعل","Common Verbs","Er erzählt eine Geschichte.","هو يحكي قصة.","","kk4w544"],
["essen","-","يأكل","إسن","فعل","Common Verbs","Ich esse einen Apfel.","أنا آكل تفاحة.","","kk4w545"],
["finden","-","يجد / يرى","فِندن","فعل","Common Verbs","Ich finde das gut.","أنا أرى هذا جيدًا.","","kbk4-001"],
["frühstücken","-","يفطر","فرو شتوكن","فعل","Common Verbs","Ich frühstücke um 6 Uhr.","أنا أفطر السادسة.","","kk4w546"],
["führen","-","يُجري / يقود","فورن","فعل","Common Verbs","Wir führen ein Gespräch.","نحن نُجري محادثة.","","kk4w547"],
["grillen","-","يشوي","جرِلن","فعل","Common Verbs","Wir grillen heute.","نحن نشوي اليوم.","","kk4w548"],
["helfen","-","يُساعد","هِلفن","فعل","Common Verbs","Er hilft mir.","هو يُساعدني.","","kk4w549"],
["kaufen","-","يشتري","كاوفن","فعل","Common Verbs","Ich kaufe Brot.","أنا أشتري خبزًا.","","kk4w550"],
["kosten","-","يتكلف / ما سعره؟","كوستن","فعل","Common Verbs","Was kostet das?","ما سعر هذا؟","","kk4w551"],
["machen","-","يفعل / يصنع","ماخن","فعل","Common Verbs","Ich mache Hausaufgaben.","أنا أعمل الواجب المنزلي.","","kbk4-002"],
["möchten","-","يريد","موشتن","فعل","Common Verbs","Was möchten Sie?","ماذا تريد؟","","kk4w552"],
["mögen","-","يحب","موجن","فعل","Common Verbs","Ich mag Kaffee.","أنا أحب القهوة.","","kk4w553"],
["nehmen","-","يأخذ","نيمِن","فعل","Common Verbs","Ich nehme den Bus.","أنا آخذ الأتوبيس.","","kk4w554"],
["planen","-","يُخطط","بلانن","فعل","Common Verbs","Ich plane die Reise.","أنا أُخطط للرحلة.","","kk4w555"],
["probieren","-","يُجرب","بروبيرن","فعل","Common Verbs","Probier mal!","جرب!","","kk4w556"],
["recherchieren","-","يبحث","ريشيرشيرن","فعل","Common Verbs","Ich recherchiere im Internet.","أبحث في الإنترنت.","","kk4w557"],
["schälen","-","يُقشر","شيلن","فعل","Common Verbs","Ich schäle den Apfel.","أنا أُقشر التفاحة.","","kk4w558"],
["schlafen","-","ينام","شلافن","فعل","Common Verbs","Er schläft gut.","هو ينام جيدًا.","","kk4w559"],
["schmecken","-","يستطعم / طعمه","شمِكن","فعل","Common Verbs","Fleisch schmeckt sehr gut.","اللحم طعمه جيد جدًا.","","kk4w560"],
["schneiden","-","يقطع","شنايدن","فعل","Common Verbs","Ich schneide das Brot.","أنا أقطع الخبز.","","kk4w561"],
["stimmen","-","يصِح","شتمن","فعل","Common Verbs","Das stimmt.","هذا صحيح.","","kk4w562"],
["trinken","-","يشرب","ترينكن","فعل","Common Verbs","Ich trinke Wasser.","أنا أشرب الماء.","","kk4w563"],
["verbinden","-","يربط / يوصل","فيربندن","فعل","Common Verbs","Ich verbinde dich.","أنا أصلك بالهاتف.","","kk4w564"],
["waschen","-","يغسل","فاشن","فعل","Common Verbs","Ich wasche die Äpfel.","أنا أغسل التفاح.","","kk4w565"],
["wechseln","-","يُبدّل / يفك فلوس","فِكسلن","فعل","Common Verbs","Ich wechsle Geld.","أنا أفك نقودًا.","","kk4w566"],
["zubereiten","-","يُجهز (الطعام)","تسو بِرايتن","فعل","Common Verbs","Ich bereite das Essen zu.","أنا أُجهز الطعام.","","kk4w567"],
["Fleisch","das","اللحم","فلايش","اسم","Food","","","Fleisch","kk4w570"],
["Obst","das","الفاكهة","أوبست","اسم","Food","","","Obst","kk4w571"],
["Gemüse","das","الخضروات","جِموزه","اسم","Food","","","Gemüse","kk4w572"],
["Abendessen","das","طعام العشاء","آبنت إسن","اسم","Food","","","Abendessen","kk4w573"],
["Brot","das","الخبز","بروت","اسم","Food","","","Brote","kk4w574"],
["Brötchen","das","الخبز الصغير","بروتشن","اسم","Food","","","Brötchen","kk4w575"],
["Dessert","das","التحلية","ديسير","اسم","Food","","","Desserts","kk4w576"],
["Ei","das","البيضة","آي","اسم","Food","","","Eier","kk4w577"],
["Essen","das","الأكل","إسن","اسم","Food","","","Essen","kk4w578"],
["Fett","das","الدهون","فت","اسم","Food","","","Fette","kk4w579"],
["Fischgericht","das","وجبة السمك","فِش جِريشت","اسم","Food","","","Fischgerichte","kk4w580"],
["Frühstück","das","الإفطار","فرو شتوك","اسم","Food","","","Frühstücke","kk4w581"],
["Gericht","das","الوجبة","جِريشت","اسم","Food","","","Gerichte","kk4w582"],
["Geschäft","das","المحل / التجارة","جِشيفت","اسم","Shopping","","","Geschäfte","kk4w583"],
["Getränk","das","المشروب","جِترينك","اسم","Drinks","","","Getränke","kk4w584"],
["Hähnchen","das","الدجاجة المشوية","هينشن","اسم","Food","","","Hähnchen","kk4w585"],
["Huhn","das","الفراخ","هون","اسم","Food","","","Hühner","kk4w586"],
["Lebensmittel","das","المواد الغذائية","ليبنس متل","اسم","Food","","","Lebensmittel","kk4w587"],
["Maß","das","المقدار / المكيال","ماس","اسم","General","","","Maße","kk4w588"],
["Mittagessen","das","الغداء","مِتاج إسن","اسم","Food","","","Mittagessen","kk4w589"],
["Müsli","das","الموسلي","موسلي","اسم","Food","","","Müslis","kk4w590"],
["Öl","das","الزيت","أول","اسم","Food","","","Öle","kk0w27"],
["Paar","das","الزوج","بار","اسم","General","","","Paare","kk4w591"],
["Salz","das","الملح","زالتس","اسم","Food","","","Salze","kk4w592"],
["Stück","das","القطعة","شتوك","اسم","General","","","Stücke","kk4w593"],
["Sushi","das","السوشي","سوشي","اسم","Food","","","Sushis","kk4w594"],
["Team","das","الفريق","تيم","اسم","General","","","Teams","kk4w595"],
["Thema","das","الموضوع","تيما","اسم","School","","","Themen","kk0w14"],
["Apfel","der","تفاحة","أبفل","اسم","Food","","","Äpfel","kk0w19"],
["Becher","der","الكوب","بِشر","اسم","Home","","","Becher","kk4w600"],
["Cent","der","السنت","سِنت","اسم","Shopping","","","Cents","kk4w601"],
["Champignon","der","فطر عيش الغراب","شامبنيون","اسم","Food","","","Champignons","kk4w602"],
["Chef","der","الرئيس","شِف","اسم","Work","","","Chefs","kk4w603"],
["Döner","der","الشاورما التركية","دونر","اسم","Food","","","Döner","kk4w604"],
["Einkauf","der","التسوق","آين كاوف","اسم","Shopping","","","Einkäufe","kk4w605"],
["Einkaufswagen","der","عربة التسوق","آين كاوفس فاجن","اسم","Shopping","","","Einkaufswagen","kk4w606"],
["Einkaufszettel","der","قائمة المشتريات","آين كاوفس تسيتل","اسم","Shopping","","","Einkaufszettel","kk4w607"],
["Kassenzettel","der","فاتورة الشراء","كاسن تسيتل","اسم","Shopping","","","Kassenzettel","kk4w608"],
["Emmentaler","der","الجبن السويسري","إمنتالر","اسم","Food","","","Emmentaler","kk4w609"],
["Essig","der","الخل","إسِش","اسم","Food","","","Essige","kk4w610"],
["Fisch","der","السمك","فِش","اسم","Food","","","Fische","kk4w611"],
["Kaffee","der","القهوة","كافيه","اسم","Drinks","","","Kaffees","kk4w612"],
["Käse","der","الجبنة","كيزه","اسم","Food","","","Käse","kk4w613"],
["Kuchen","der","الكيكة","كوخن","اسم","Food","","","Kuchen","kk4w614"],
["Mittag","der","الظهر","مِتاج","اسم","Time","","","Mittage","kk4w615"],
["Morgen","der","الصباح","مورجن","اسم","Time","","","Morgen","kk0w28"],
["Orangensaft","der","عصير البرتقال","أورانجن زافت","اسم","Drinks","","","Orangensäfte","kk4w616"],
["Pfeffer","der","الفلفل","بفِفر","اسم","Food","","","","kk4w617"],
["Preis","der","السعر","برايس","اسم","Shopping","","","Preise","kk4w618"],
["Reis","der","الأرز","رايس","اسم","Food","","","Reis","kk4w619"],
["Saft","der","العصير","زافت","اسم","Drinks","","","Säfte","kk4w620"],
["Salat","der","السلطة","زالات","اسم","Food","","","Salate","kk4w621"],
["Schinken","der","لحم الخنزير","شِنكن","اسم","Food","","","Schinken","kk4w622"],
["Spaß","der","المتعة","شباس","اسم","General","","","Spaß","kk4w623"],
["Supermarkt","der","السوبر ماركت","زوپر ماركت","اسم","Shopping","","","Supermärkte","kk4w624"],
["Tee","der","الشاي","تيه","اسم","Drinks","","","Tees","kk4w625"],
["Hahn","der","الديك","هان","اسم","Animals","","","Hähne","kk4w599"],
["Henne","die","الدجاجة","هِنه","اسم","Animals","","","Hennen","kk4w638"],
["Zucker","der","السكر","تسُوكر","اسم","Food","","","Zucker","kk4w596"],
["Joghurt","der","زبادي","يوجورت","اسم","Food","","","Joghurts","kk4w597"],
["Joghurt","das","زبادي","","اسم","Food","","","Joghurts","kbk4-003"],
["Keks","der","بسكويت","كيكس","اسم","Food","","","Kekse","kk4w598"],
["Keks","das","بسكويت","","اسم","Food","","","Kekse","kbk4-004"],
["Altstadt","die","المدينة القديمة","آلت شتات","اسم","Travel","","","Altstädte","kk4w626"],
["Arbeit","die","العمل","أربايت","اسم","Work","","","Arbeiten","kk4w627"],
["Arbeitszeit","die","وقت العمل","أربايتس تسايت","اسم","Work","","","Arbeitszeiten","kk4w628"],
["Assoziation","die","ارتباط الأفكار","أسوتسياتسيون","اسم","School","","","Assoziationen","kk4w629"],
["Bäckerei","die","المخبز","بِكراي","اسم","Shopping","","","Bäckereien","kk4w630"],
["Banane","die","الموزة","بانانه","اسم","Food","","","Bananen","kk4w631"],
["Birne","die","الكمثرى","بيرنه","اسم","Food","","","Birnen","kk4w632"],
["Butter","die","الزبدة","بوتر","اسم","Food","","","Butter","kk4w633"],
["Dose","die","العلبة / الكانز","دوزه","اسم","Food","","","Dosen","kk4w634"],
["Einladung","die","الدعوة","آين لادونج","اسم","General","","","Einladungen","kk4w635"],
["Grillparty","die","حفلة الشواء","جريل بارتي","اسم","Food","","","Grillpartys","kk4w636"],
["Gurke","die","الخيار","جوركه","اسم","Food","","","Gurken","kk4w637"],
["Kantine","die","الكانتين","كانتينه","اسم","Food","","","Kantinen","kk4w639"],
["Kartoffel","die","البطاطس","كارتوفل","اسم","Food","","","Kartoffeln","kk4w640"],
["Limonade","die","عصير الليمون","ليموناده","اسم","Drinks","","","Limonaden","kk4w641"],
["Mahlzeit","die","الوجبة","مال تسايت","اسم","Food","","","Mahlzeiten","kk4w642"],
["Marmelade","die","المربى","مارميلاده","اسم","Food","","","Marmeladen","kk4w643"],
["Methode","die","الطريقة","ميتوده","اسم","School","","","Methoden","kk4w644"],
["Metzgerei","die","محل الجزارة","ميتسجِراي","اسم","Shopping","","","Metzgereien","kk4w645"],
["Milch","die","اللبن","مِلش","اسم","Drinks","","","Milch","kk4w646"],
["Mindmap","die","الخارطة الذهنية","مايند ماب","اسم","School","","","Mindmaps","kk4w647"],
["Muttersprache","die","اللغة الأم","موتر شبراخه","اسم","Languages","","","Muttersprachen","kk4w648"],
["Nachricht","die","الخبر / الرسالة","ناخريشت","اسم","General","","","Nachrichten","kk4w649"],
["Olive","die","الزيتون","أوليفه","اسم","Food","","","Oliven","kk4w650"],
["Packung","die","العبوة","باكونج","اسم","Shopping","","","Packungen","kk4w651"],
["Pizza","die","البيتزا","بيتزا","اسم","Food","","","Pizzen","kk4w652"],
["Pommes frites","die","البطاطس المقلية","بوم فريت","اسم","Food","Die Pommes frites sind lecker.","البطاطس المقلية لذيذة.","Pommes frites","kk4w653"],
["Sahne","die","القشطة","زانه","اسم","Food","","","Sahne","kk4w654"],
["Schokolade","die","الشيكولاتة","شوكولاده","اسم","Food","","","Schokoladen","kk4w655"],
["Suppe","die","الشوربة","زوبه","اسم","Food","","","Suppen","kk4w656"],
["Tomate","die","طماطم","توماته","اسم","Food","","","Tomaten","kk0w21"],
["Tüte","die","الكيس","توته","اسم","Shopping","","","Tüten","kk4w657"],
["Uhr","die","الساعة (آلة)","أور","اسم","Time","","","Uhren","kk4w658"],
["Stunde","die","ساعة (٦٠ ق)","شتونده","اسم","Time","","","Stunden","kbk4-005"],
["Verpackung","die","التغليف","فيرباكونج","اسم","Shopping","","","Verpackungen","kk4w659"],
["Vorliebe","die","الميل / المُفضل","فورليبه","اسم","General","","","Vorlieben","kk4w660"],
["Wortgruppe","die","كلمات مترابطة","فورت جروبه","اسم","School","","","Wortgruppen","kk4w661"],
["Wurst","die","السجق","فورست","اسم","Food","","","Würste","kk4w662"],
["Zeit","die","الوقت","تسايت","اسم","Time","","","Zeiten","kk4w663"],
["Zwiebel","die","البصل","تسفيبل","اسم","Food","","","Zwiebeln","kk4w664"],
["Cola","die","الكولا","كولا","اسم","Drinks","","","Colas","kk4w665"],
["Cola","das","الكولا","","اسم","Drinks","","","Colas","kbk4-006"],
["abends","-","كل مساء","آبنتس","مفردات","Time","Abends lerne ich.","كل مساء أتعلم.","","kk4w666"],
["allein","-","وحيد","ألاين","صفة","Adjectives","Ich bin allein.","أنا وحيد.","","kk0w29"],
["alles","-","كل شيء","ألس","مفردات","General","Ist das alles?","هل هذا كل شيء؟","","kk4w667"],
["als","-","كـ","آلس","أداة","General","Als Lehrer.","كمعلم.","","kk4w668"],
["asiatisch","-","آسيوي","أزياتِش","صفة","Adjectives","","","","kk4w669"],
["bis später","-","إلى اللقاء","بس شبيتر","مفردات","General","Bis später!","إلى اللقاء!","","kk4w670"],
["dort","-","هناك","دورت","مفردات","General","Dort ist der Markt.","هناك السوق.","","kk4w671"],
["echt","-","حقيقي","إشت","صفة","Adjectives","","","","kk4w672"],
["etwas","-","شيئًا ما","إتفاس","مفردات","General","Sonst noch etwas?","هل ترغب في شيء آخر؟","","kk4w673"],
["fertig","-","مُنتهٍ","فيرتِش","صفة","Adjectives","","","","kk4w674"],
["frisch","-","طازج","فريش","صفة","Adjectives","","","","kk4w675"],
["gerne","-","بكل سرور","جيرنه","مفردات","General","Sehr gerne!","بكل سرور!","","kk4w676"],
["gesund","-","صحي","جِزونت","صفة","Adjectives","","","","kk4w677"],
["gleich","-","حالًا","جلايش","مفردات","Time","Ich komme gleich.","سآتي حالًا.","","kk4w678"],
["gleichfalls","-","بالمثل","جلايش فالس","مفردات","General","Danke, gleichfalls!","شكرًا، وبالمثل!","","kk4w679"],
["guten Appetit!","-","بالهناء والشفاء","","مفردات","Food","","","","kbk4-007"],
["halb","-","نصف","هالب","مفردات","Time","Es ist halb vier.","الساعة الثالثة والنصف.","","kk4w681"],
["klein","-","صغير","كلاين","صفة","Adjectives","","","","kk4w682"],
["kreativ","-","مبدع","كرياتيف","صفة","Adjectives","","","","kk4w683"],
["länger","-","أطول","لينجر","صفة","Adjectives","","","","kk4w684"],
["lecker","-","لذيذ","لِكر","صفة","Adjectives","","","","kk4w685"],
["manchmal","-","أحيانًا","مانشمال","مفردات","Time","Manchmal koche ich.","أحيانًا أطبخ.","","kk4w686"],
["mehr","-","أكثر","مير","مفردات","General","Noch mehr?","المزيد؟","","kk4w687"],
["natürlich","-","طبعًا","ناتورلِش","مفردات","General","Natürlich!","طبعًا!","","kk4w688"],
["nett","-","لطيف","نت","صفة","Adjectives","","","","kk4w689"],
["nichts","-","لا شيء","نيشتس","مفردات","General","Nichts!","لا شيء!","","kk4w690"],
["normalerweise","-","في العادة","نورمالر فايزه","مفردات","Time","Normalerweise frühstücke ich.","في العادة أفطر.","","kk4w691"],
["nur","-","فقط","نور","مفردات","General","Nur das.","فقط هذا.","","kk4w692"],
["prost","-","في صحتك","بروست","مفردات","Food","Prost!","في صحتك!","","kk4w693"],
["rund um","-","حول","روند أوم","مفردات","General","Alles rund um Mode.","كل شيء حول الموضة.","","kk4w694"],
["satt","-","شبعان","زات","صفة","Adjectives","","","","kk4w695"],
["seit","-","منذ","زايت","أداة","Time","Seit Montag.","منذ الاثنين.","","kk4w696"],
["sonst","-","وإلا","زونست","مفردات","General","Sonst nichts, danke.","لا شيء آخر، شكرًا.","","kk4w697"],
["stressig","-","مجهد","شترِسِش","صفة","Adjectives","","","","kk4w698"],
["süß","-","حلو","زوس","صفة","Adjectives","","","","kk4w699"],
["teuer","-","غالٍ","توير","صفة","Adjectives","","","","kk4w700"],
["thematisch","-","حسب الموضوع","تيماتِش","صفة","School","","","","kk4w701"],
["unregelmäßig","-","غير منتظم","أون ريجل ميسِش","صفة","Adjectives","","","","kk4w702"],
["vielleicht","-","ربما","فِلايشت","مفردات","General","Vielleicht morgen.","ربما غدًا.","","kk4w703"],
["wach","-","مستيقظ","فاخ","صفة","Adjectives","","","","kk4w704"],
["wenig","-","قليل","فينِش","مفردات","General","Wenig Zeit.","وقت قليل.","","kk4w705"],
["wichtig","-","مهم","فِشتِش","صفة","Adjectives","","","","kk4w706"],
["wie viel","-","كم (للكمية)","في فيل","مفردات","General","Wie viel kostet das?","كم سعر هذا؟","","kk4w707"],
["wie viele","-","كم (للعدد)","في فيله","مفردات","General","Wie viele Äpfel?","كم تفاحة؟","","kk4w708"],
["zurück","-","إلى الخلف","تسو روك","مفردات","General","Zurück, bitte!","ارجع من فضلك!","","kk4w709"],
["zusammen","-","معًا","تسوزامن","مفردات","General","Wir lernen zusammen.","نتعلم معًا.","","kk4w710"]
];

const RAW_K5 = [
["beschreiben","-","يصف","بِشرايبن","فعل","Common Verbs","Er beschreibt die Stadt.","هو يصف المدينة.","","kk5w715"],
["besuchen","-","يزور","بيزوخن","فعل","Common Verbs","Der Freund besucht ihn.","الصديق يزوره.","","kk5w716"],
["bitten um","-","يطلب","بِتن أوم","فعل","Common Verbs","Ich bitte um Entschuldigung.","أنا أطلب المعذرة.","","kk5w717"],
["bleiben","-","يبقى","بلايبن","فعل","Common Verbs","Sie bleibt meine Freundin.","هي ستبقى صديقتي.","","kk4w569"],
["duschen","-","يستحم","دوشن","فعل","Common Verbs","Ich dusche morgens.","أنا أستحم صباحًا.","","kk5w714"],
["entschuldigen","-","يعتذر","إنتشولديجن","فعل","Common Verbs","Entschuldigen Sie bitte!","اعذرني من فضلك!","","kk5w718"],
["gehen","-","يذهب","جين","فعل","Common Verbs","Ich gehe nach Hause.","أنا أذهب إلى البيت.","","kbk5-001"],
["haben","-","يمتلك","هابن","فعل","Common Verbs","Ich habe einen Laptop.","لدي لابتوب.","","kbk5-002"],
["können","-","يستطيع أن","كونن","فعل","Common Verbs","Ich kann Deutsch sprechen.","أنا أستطيع التحدث بالألمانية.","","kk5w711"],
["machen","-","يفعل / يصنع","ماخن","فعل","Common Verbs","Ich mache Hausaufgaben.","أنا أعمل الواجب المنزلي.","","kbk5-003"],
["müssen","-","يجب أن","موسن","فعل","Common Verbs","Ich muss lernen.","يجب أن أتعلم.","","kk5w712"],
["nummerieren","-","يُرقّم","نومريرن","فعل","Common Verbs","Ich nummeriere die Seiten.","أنا أُرقّم الصفحات.","","kk5w728"],
["sitzen","-","يجلس","زِتسن","فعل","Common Verbs","Ich sitze hier.","أنا أجلس هنا.","","kk5w727"],
["telefonieren","-","يتصل هاتفيًا","تيليفونيرن","فعل","Common Verbs","Ich telefoniere mit dir.","أنا أتصل بك.","","kk5w719"],
["treffen","-","يُقابل","ترِفن","فعل","Common Verbs","Der Lehrer trifft den Schüler.","المعلم يُقابل التلميذ.","","kk5w720"],
["tun","-","يفعل","تون","فعل","Common Verbs","Was kann ich für Sie tun?","ماذا يمكنني أن أفعل لك؟","","kk5w721"],
["überlegen","-","يُفكر","أوبر ليجن","فعل","Common Verbs","Ich überlege kurz.","أنا أفكر قليلًا.","","kk5w722"],
["vereinbaren","-","يتفق على","فيرآينبارن","فعل","Common Verbs","Wir vereinbaren ein Treffen.","نتفق على لقاء.","","kk5w723"],
["vorbereiten","-","يُحضّر","فور بِرايتن","فعل","Common Verbs","Ich bereite die Prüfung vor.","أنا أُحضّر للامتحان.","","kk5w724"],
["zubereiten","-","يُجهز (الطعام)","تسو بِرايتن","فعل","Common Verbs","Ich bereite das Essen zu.","أنا أُجهز الطعام.","","kbk5-004"],
["wollen","-","يريد أن","فولن","فعل","Common Verbs","Ich will einen Termin.","أنا أريد موعدًا.","","kk5w713"],
["ziehen","-","يسحب","تسيِن","فعل","Common Verbs","Ziehen Sie eine Karte!","اسحب كارتًا!","","kk5w725"],
["zu Mittag essen","-","يتناول طعام الغداء","تسو مِتاج إسن","مفردات","Food","Wir essen zu Mittag.","نحن نتغدى.","","kk5w726"],
["Baby","das","الرضيع","بيبي","اسم","Family","","","Babys","kk5w732"],
["Büro","das","المكتب","بوروه","اسم","Work","","","Büros","kk5w733"],
["Gästebuch","das","دفتر الضيوف","جِسته بوخ","اسم","Home","","","Gästebücher","kk5w734"],
["Kind","das","الطفل","كِند","اسم","Family","","","Kinder","kk5w735"],
["Mädchen","das","الفتاة","ميتشن","اسم","Family","","","Mädchen","kk0w6"],
["Modalverb","das","فعل الكيفية","مودال فيرب","اسم","School","","","Modalverben","kk5w736"],
["Motorrad","das","الدراجة النارية","موتور رات","اسم","Travel","","","Motorräder","kk2w336"],
["Problem","das","المشكلة","بروبلِم","اسم","General","","","Probleme","kk5w737"],
["Pronomen","das","الضمير","برونومن","اسم","School","","","Pronomen","kk5w738"],
["Satzende","das","نهاية الجملة","زاتز إنده","اسم","School","","","Satzenden","kk5w739"],
["Saxofon","das","الساكسفون","زاكسوفون","اسم","General","","","Saxofone","kk5w740"],
["Spiel","das","اللعبة","شبيل","اسم","General","","","Spiele","kk5w741"],
["Telefongespräch","das","المحادثة الهاتفية","تيليفون جِشبريش","اسم","General","","","Telefongespräche","kk5w742"],
["Training","das","التدريب","تريننج","اسم","General","","","Trainings","kk5w743"],
["Viertel","das","الربع / الحي","فيرتل","اسم","Time","","","Viertel","kk5w744"],
["Alltag","der","الحياة اليومية","آلتاج","اسم","General","","","Alltag","kk5w745"],
["Ball","der","الكرة","بال","اسم","General","","","Bälle","kk5w746"],
["Eintrag","der","التدوينة","آين تراج","اسم","School","","","Einträge","kk5w747"],
["Englisch-Test","der","اختبار الإنجليزية","إنجليش تست","اسم","School","","","Englisch-Tests","kk5w748"],
["Geburtstag","der","عيد الميلاد","جيبورتس تاج","اسم","Family","","","Geburtstage","kk5w749"],
["Geigenunterricht","der","درس الكمان","جايجن أونتر ريشت","اسم","School","","","Geigenunterricht","kk5w750"],
["Hamster","der","الهامستر","هامستر","اسم","Animals","","","Hamster","kk5w751"],
["Hund","der","الكلب","هوند","اسم","Animals","","","Hunde","kk5w752"],
["Junge","der","الصبي","يونجه","اسم","Family","","","Jungen","kk5w753"],
["Kalender","der","التقويم","كاليندر","اسم","Home","","","Kalender","kk5w754"],
["Kunde","der","العميل","كونده","اسم","Work","","","Kunden","kk5w755"],
["Mathe-Test","der","اختبار الرياضيات","ماته تست","اسم","School","","","Mathe-Tests","kk5w756"],
["Sonntagnachmittag","der","بعد ظهر الأحد","زونتاج ناخ متاج","اسم","Time","","","Sonntagnachmittage","kk5w757"],
["Sport","der","الرياضة","شبورت","اسم","General","","","Sport","kk2w286"],
["Sprachkurs","der","كورس اللغة","شبراخ كورس","اسم","School","","","Sprachkurse","kk5w758"],
["Stapel","der","الكومة","شتابل","اسم","Home","","","Stapel","kk5w759"],
["Stress","der","التوتر","شترِس","اسم","General","","","Stress","kk5w760"],
["Techniker","der","الفني","تِشنيكر","اسم","Work","","","Techniker","kk5w761"],
["Vater","der","الأب","فاتر","اسم","Family","","","Väter","kk5w762"],
["Verwandte","der","القريب","فيرفانتر","اسم","Family","","","Verwandten","kk5w763"],
["Verwandte","die","القريبة","","اسم","Family","","","Verwandten","kbk5-005"],
["Aussage","die","القول / الجملة","أوس زاجه","اسم","School","","","Aussagen","kk5w773"],
["Bar","die","البار","بار","اسم","General","","","Bars","kk5w774"],
["Besprechung","die","الاجتماع","بِشبرِشونج","اسم","Work","","","Besprechungen","kk5w775"],
["Bibliothek","die","المكتبة","بيبليوتيك","اسم","School","","","Bibliotheken","kk5w776"],
["Familie","die","العائلة","فاميليا","اسم","Family","","","Familien","kk5w777"],
["Fantasie","die","الخيال","فانتازي","اسم","General","","","Fantasie","kk5w778"],
["Geige","die","الكمان","جايجه","اسم","School","","","Geigen","kk5w779"],
["halbe Stunde","die","نصف ساعة","هالبه شتونده","اسم","Time","Eine halbe Stunde.","نصف ساعة.","halbe Stunden","kk5w780"],
["Hausaufgabe","die","الواجب المنزلي","هاوس أوف جابه","اسم","School","","","Hausaufgaben","kk5w781"],
["Höflichkeit","die","التأدب","هوفلِشكايت","اسم","General","","","Höflichkeit","kk5w782"],
["Homepage","die","الصفحة الرئيسية","هوم بيدج","اسم","School","","","Homepages","kk5w783"],
["Idee","die","الفكرة","إديه","اسم","General","","","Ideen","kk5w784"],
["Karte","die","كارت - تذكرة","كارته","اسم","General","","","Karten","kk6w936"],
["Maus","die","الفأر","ماوس","اسم","Animals","","","Mäuse","kk5w785"],
["Mensa","die","مطعم الجامعة","مِنزا","اسم","University","","","Mensen","kk5w786"],
["Minute","die","الدقيقة","مينوته","اسم","Time","","","Minuten","kk5w787"],
["Musikschule","die","مدرسة الموسيقى","موزيك شوله","اسم","School","","","Musikschulen","kk5w788"],
["Party","die","الحفلة","بارتي","اسم","General","","","Partys","kk5w789"],
["Praxis","die","العيادة","براكسِس","اسم","General","","","Praxen","kk5w790"],
["Pünktlichkeit","die","الانضباط","بونكتلِشكايت","اسم","General","","","Pünktlichkeit","kk5w791"],
["Regel","die","القاعدة","ريجل","اسم","School","","","Regeln","kk5w792"],
["Rollenkarte","die","بطاقة الدور","رولن كارته","اسم","School","","","Rollenkarten","kk5w793"],
["Satzklammer","die","جزءا الفعل","زاتز كلامر","اسم","School","","","Satzklammern","kk5w794"],
["Sekunde","die","الثانية","زيكونده","اسم","Time","","","Sekunden","kk5w795"],
["Sprachschule","die","مدرسة اللغة","شبراخ شوله","اسم","School","","","Sprachschulen","kk5w796"],
["Tageszeit","die","وقت اليوم","تاجس تسايت","اسم","Time","","","Tageszeiten","kk5w814"],
["Tour","die","الرحلة","تور","اسم","Travel","","","Touren","kk5w815"],
["Trompete","die","البوق","ترومبيته","اسم","General","","","Trompeten","kk5w816"],
["Uhr","die","الساعة (آلة)","أور","اسم","Time","","","Uhren","kbk5-006"],
["Uhrzeit","die","وقت الساعة","أور تسايت","اسم","Time","","","Uhrzeiten","kk5w817"],
["Uni","die","الجامعة","أوني","اسم","University","","","Unis","kbk5-007"],
["Verspätung","die","التأخير","فيرشبيتونج","اسم","Time","","","Verspätungen","kk5w819"],
["Zeitangabe","die","ظرف الزمان","تسايت آنجابه","اسم","School","","","Zeitangaben","kk5w820"],
["Zeitung","die","الصحيفة","تسايتونج","اسم","General","","","Zeitungen","kk5w821"],
["ab","-","ابتداءً من","آب","أداة","General","Ab Montag.","ابتداءً من الاثنين.","","kbk5-008"],
["abwechselnd","-","بالتناوب","آب فِكسلنت","مفردات","General","Abwechselnd lesen.","نقرأ بالتناوب.","","kk5w824"],
["auf Wiederhören","-","إلى اللقاء (تليفونيا)","أوف فيدر هورن","مفردات","General","Auf Wiederhören! Bis morgen!","إلى اللقاء! إلى الغد!","","kk5w844"],
["cool","-","رائع","كول","صفة","Adjectives","","","","kk5w825"],
["da","-","هنا / موجود","دا","مفردات","General","Da ist das Café.","ها هو المقهى.","","kbk5-009"],
["dreimal","-","ثلاث مرات","دراي مال","مفردات","Time","Dreimal täglich.","ثلاث مرات يوميًا.","","kk5w826"],
["Es tut mir leid","-","أنا آسف","","مفردات","General","","","","kbk5-010"],
["falsch","-","خطأ","فالش","صفة","Adjectives","","","","kk5w827"],
["höflich","-","مؤدب","هوفلِش","صفة","Adjectives","","","","kk5w828"],
["inoffiziell","-","غير رسمي","إن أوفيتسيِل","صفة","Adjectives","","","","kk1w164"],
["krank","-","مريض","كرانك","صفة","Adjectives","","","","kk5w830"],
["kurz","-","قصير","كورتس","صفة","Adjectives","","","","kbk5-011"],
["lange","-","طويلًا","لانجه","مفردات","Time","Wie lange?","كم من الوقت؟","","kk5w831"],
["ledig","-","أعزب","ليدِش","صفة","Family","","","","kk2w410"],
["Liebe Grüße","-","تحياتي القلبية","ليبه جروسه","مفردات","General","Liebe Grüße, dein Ali","تحياتي القلبية، علي","","kk5w845"],
["nach","-","بعد / إلى","ناخ","أداة","General","Nach Hause.","إلى البيت.","","kbk5-012"],
["nächst-","-","التالي","نيخست","صفة","Time","Nächste Woche.","الأسبوع القادم.","","kk5w832"],
["noch mal","-","مرة أخرى","نوخ مال","مفردات","General","Noch mal, bitte!","مرة أخرى من فضلك!","","kk5w833"],
["offen","-","مفتوح","أوفن","صفة","Adjectives","","","","kk5w834"],
["offiziell","-","رسمي","أوفيتسيِل","صفة","Adjectives","","","","kk1w163"],
["plus","-","زائد","بلوس","مفردات","Numbers","Zwei plus zwei.","اثنان زائد اثنان.","","kk5w835"],
["pünktlich","-","منضبط","بونكتلِش","صفة","Time","Bitte pünktlich!","كن منضبطًا من فضلك!","","kk5w836"],
["schade","-","للأسف","شاده","مفردات","General","Schade!","يا خسارة!","","kk5w837"],
["spät","-","متأخر","شبيت","صفة","Time","Er kommt zu spät.","هو يأتي متأخرًا.","","kk5w838"],
["süß","-","حلو","زوس","صفة","Adjectives","","","","kbk5-013"],
["unhöflich","-","غير مؤدب","أون هوفلِش","صفة","Adjectives","","","","kk5w829"],
["verheiratet","-","متزوج","فيرهايراتت","صفة","Family","","","","kk2w411"],
["verschieden","-","مختلف","فيرشيدن","صفة","Adjectives","","","","kk5w839"],
["vor","-","قبل / أمام","فور","أداة","General","Vor dem Haus.","أمام البيت.","","kbk5-014"],
["vorher","-","قبل ذلك","فور هير","مفردات","Time","Wie vorher.","كما قبل.","","kk5w840"],
["wie lange","-","كم المدة؟","في لانجه","مفردات","Time","Wie lange arbeitest du?","كم تعمل؟","","kk5w841"],
["willkommen","-","مرحبًا","فِل كومن","مفردات","General","Willkommen!","مرحبًا بك!","","kk5w842"],
["zu","-","إلى","تسو","أداة","General","Zu Hause.","في البيت.","","kbk5-015"],
["zu Hause","-","في البيت","تسو هاوزه","مفردات","Home","Ich bin zu Hause.","أنا في البيت.","","kk5w843"],
["Großvater","der","الجد","جروس فاتر","اسم","Family","","","Großväter","kk5w764"],
["Opa","der","الجد","أوبا","اسم","Family","","","Opas","kk5w765"],
["Sohn","der","الابن","زون","اسم","Family","","","Söhne","kk5w766"],
["Bruder","der","الأخ","برودر","اسم","Family","","","Brüder","kk5w767"],
["Enkel","der","الحفيد","إنكل","اسم","Family","","","Enkel","kk5w768"],
["Ehemann","der","الزوج","إيه مان","اسم","Family","","","Ehemänner","kk5w769"],
["Onkel","der","العم / الخال","أونكل","اسم","Family","","","Onkel","kk5w770"],
["Neffe","der","ابن الأخ","نِفه","اسم","Family","","","Neffen","kk5w771"],
["Cousin","der","ابن العم","كوزان","اسم","Family","","","Cousins","kk5w772"],
["Großmutter","die","الجدة","جروس موتر","اسم","Family","","","Großmütter","kk5w797"],
["Oma","die","الجدة","أوما","اسم","Family","","","Omas","kk5w798"],
["Mutter","die","الأم","موتر","اسم","Family","","","Mütter","kk5w799"],
["Tochter","die","الابنة","توختر","اسم","Family","","","Töchter","kk5w800"],
["Schwester","die","الأخت","شفيستر","اسم","Family","","","Schwestern","kk5w801"],
["Enkelin","die","الحفيدة","إنكِلِن","اسم","Family","","","Enkelinnen","kk5w802"],
["Ehefrau","die","الزوجة","إيه فراو","اسم","Family","","","Ehefrauen","kk5w803"],
["Tante","die","العمة / الخالة","تانته","اسم","Family","","","Tanten","kk5w804"],
["Nichte","die","ابنة الأخ","نِشته","اسم","Family","","","Nichten","kk5w805"],
["Cousine","die","بنت العم","كوزينه","اسم","Family","","","Cousinen","kk5w806"],
["Eltern","die","الوالدان","إلترن","اسم","Family","Meine Eltern wohnen hier.","والداي يسكنان هنا.","Eltern","kk5w807"],
["Großeltern","die","الجدان","جروس إلترن","اسم","Family","Meine Großeltern sind nett.","جداي لطيفان.","Großeltern","kk5w808"],
["Geschwister","die","الإخوة","جِشفيستر","اسم","Family","Haben Sie Geschwister?","هل لديك إخوة؟","Geschwister","kk5w809"],
["Kinder","die","الأطفال","كِندر","اسم","Family","Die Kinder spielen.","الأطفال يلعبون.","Kinder","kk5w810"],
["Enkelkinder","die","الأحفاد","إنكل كِندر","اسم","Family","Die Enkelkinder sind klein.","الأحفاد صغار.","Enkelkinder","kk5w811"],
["Verwandten","die","الأقرباء","فيرفانتن","اسم","Family","Die Verwandten kommen.","الأقرباء قادمون.","Verwandten","kk5w812"]
];

const RAW_K6 = [
["abholen","-","يحضر - يستلم","","فعل","Common Verbs","","","","kk6w846"],
["anfangen","-","يبدأ","","فعل","Common Verbs","","","","kk6w847"],
["anrufen","-","يتصل تليفونيًا بـ","","فعل","Common Verbs","","","","kk6w848"],
["aufhören","-","يتوقف","","فعل","Common Verbs","","","","kk6w849"],
["aufpassen","-","ينتبه - يحذر","","فعل","Common Verbs","","","","kk6w850"],
["aufstellen","-","يقف","","فعل","Common Verbs","","","","kk6w851"],
["beginnen","-","يبدأ","","فعل","Common Verbs","","","","kk6w852"],
["bestellen","-","يطلب (في مطعم أو متجر)","","فعل","Common Verbs","","","","kk6w853"],
["bezahlen","-","يدفع","","فعل","Common Verbs","","","","kk6w854"],
["bringen","-","يحضر","","فعل","Common Verbs","","","","kk6w855"],
["einladen","-","يدعو","","فعل","Common Verbs","","","","kk6w856"],
["einsammeln","-","يجمع","","فعل","Common Verbs","","","","kk6w857"],
["enden","-","ينتهي","","فعل","Common Verbs","","","","kk6w858"],
["fehlen","-","ينقص - يفتقد","","فعل","Common Verbs","","","","kk6w859"],
["feiern","-","يحتفل بـ","","فعل","Common Verbs","","","","kk6w860"],
["geben","-","يعطي","","فعل","Common Verbs","","","","kk6w861"],
["gehen","-","يذهب","جين","فعل","Common Verbs","","","","kk6w862"],
["genießen","-","يستمتع بـ","","فعل","Common Verbs","","","","kk6w863"],
["glauben","-","يعتقد - يظن","","فعل","Common Verbs","","","","kk6w864"],
["klettern","-","يتسلق","","فعل","Common Verbs","","","","kk6w865"],
["klingen","-","يبدو","","فعل","Common Verbs","","","","kk6w866"],
["laufen","-","يجري - يسير","","فعل","Common Verbs","","","","kk6w867"],
["los sein","-","يحدث / حر - مفكوك","","مفردات","General","","","","kk6w868"],
["mitbringen","-","يحضر معه","","فعل","Common Verbs","","","","kk6w869"],
["mitkommen","-","يأتي مع","","فعل","Common Verbs","","","","kk6w870"],
["mitmachen","-","يشارك (يعمل مع)","","فعل","Common Verbs","","","","kk6w871"],
["ordnen","-","ينظم - يرتب","","فعل","Common Verbs","","","","kk6w872"],
["passieren","-","يحدث","","فعل","Common Verbs","","","","kk6w873"],
["schenken","-","يعطي هدية","","فعل","Common Verbs","","","","kk6w874"],
["schicken","-","يرسل","","فعل","Common Verbs","","","","kk6w875"],
["stimmen","-","يصح","شتمن","فعل","Common Verbs","","","","kk6w876"],
["wandern","-","يتجول","","فعل","Common Verbs","","","","kk6w877"],
["werden","-","يُصبح","فيردن","فعل","Common Verbs","","","","kk6w878"],
["wissen","-","يعرف","","فعل","Common Verbs","","","","kk6w879"],
["zahlen","-","يدفع / يعد","","فعل","Common Verbs","","","","kk6w880"],
["Beisl","das","حانة (في النمسا)","","اسم","Food","","","Beisl","kk6w881"],
["Datum","das","تاريخ","","اسم","General","","","Daten","kk6w882"],
["Double Feature","das","ميزة مزدوجة","","اسم","General","","","Double Features","kk6w883"],
["Eis","das","ثلج / آيس كريم","","اسم","Food","","","Eis","kk6w884"],
["Ereignis","das","حدث - واقعة","","اسم","General","","","Ereignisse","kk6w885"],
["Fest","das","احتفال - عيد","","اسم","General","","","Feste","kk6w886"],
["Fitness-Studio","das","صالة للياقة بدنية","","اسم","General","","","Fitness-Studios","kk6w887"],
["Fußballspiel","das","مباراة كرة قدم","","اسم","General","","","Fußballspiele","kk6w888"],
["Geschenk","das","هدية","","اسم","General","","","Geschenke","kk6w889"],
["Kaffeehaus","das","مقهى","","اسم","Food","","","Kaffeehäuser","kk6w890"],
["Lokal","das","مطعم صغير","","اسم","Food","","","Lokale","kk6w891"],
["Messer","das","سكين","","اسم","Home","","","Messer","kk6w892"],
["Open-Air-Kino","das","سينما الهواء الطلق","","اسم","General","","","Open-Air-Kinos","kk6w893"],
["Picknick","das","نزهة (مع وجبة في الخلاء)","","اسم","Food","","","Picknicks","kk6w894"],
["Programm","das","برنامج","","اسم","General","","","Programme","kk6w895"],
["Ratebild","das","صورة للتخمين","","اسم","General","","","Ratebilder","kbk6-001"],
["Schnitzel","das","شريحة لحم محمرة","","اسم","Food","","","Schnitzel","kk6w897"],
["Trinkgeld","das","بقشيش","","اسم","Food","","","Trinkgelder","kk6w898"],
["Wetter","das","الطقس","","اسم","General","","","Wetter","kk6w899"],
["Ausflug","der","نزهة - فسحة","","اسم","Travel","","","Ausflüge","kk6w900"],
["Beginn","der","بداية","","اسم","General","","","Beginn","kk6w901"],
["Besuch","der","زيارة","","اسم","General","","","Besuche","kk6w902"],
["Betreff","der","الموضوع - الشأن","","اسم","General","","","Betreffe","kk6w903"],
["Biergarten","der","حديقة عامة (فيها بيرة ومشروبات)","","اسم","Food","","","Biergärten","kk6w904"],
["Durst","der","العطش","","اسم","Food","","","Durst","kk6w905"],
["Eintritt","der","الدخول","","اسم","General","","","Eintritte","kk6w906"],
["Franken","der","الفرنك السويسري (عملة)","","اسم","Shopping","","","Franken","kk6w907"],
["Halbmarathon","der","نصف ماراثون","","اسم","General","","","Halbmarathons","kk6w908"],
["Hunger","der","الجوع","","اسم","Food","","","Hunger","kk6w909"],
["Konzertbeginn","der","بداية الحفلة الموسيقية","","اسم","General","","","Konzertbeginn","kk6w910"],
["Löffel","der","ملعقة","","اسم","Home","","","Löffel","kk6w911"],
["Marathon","der","ماراثون","","اسم","General","","","Marathons","kk6w912"],
["Regen","der","مطر","","اسم","General","","","Regen","kk6w913"],
["Ski","der","التزحلق على الجليد / الزلاجة","","اسم","Travel","","","Ski","kk6w914"],
["Spielplatz","der","ساحة لعب","","اسم","General","","","Spielplätze","kk6w915"],
["Teil","der","جزء","","اسم","General","","","Teile","kk6w916"],
["Teller","der","طبق - صحن","","اسم","Home","","","Teller","kk6w917"],
["Treffpunkt","der","مكان الالتقاء","","اسم","General","","","Treffpunkte","kk6w918"],
["Überraschungstag","der","يوم المفاجأة","","اسم","General","","","Überraschungstage","kk6w919"],
["Sandwich","der","ساندويتش","","اسم","Food","","","Sandwichs","kk6w920"],
["Sandwich","das","ساندويتش","","اسم","Food","","","Sandwichs","kbk6-002"],
["Salami","die","سجق مدخن","","اسم","Food","","","Salamis","kk6w921"],
["Salami","der","سجق مدخن","","اسم","Food","","","Salamis","kbk6-003"],
["Aktivität","die","نشاط - فاعلية","","اسم","General","","","Aktivitäten","kk6w922"],
["Anmeldung","die","تسجيل (في موقع أو استمارة)","آن ملدونج","اسم","General","","","Anmeldungen","kk6w923"],
["Anrede","die","تحية افتتاحية","","اسم","General","","","Anreden","kk6w924"],
["Anzeige","die","إعلان","","اسم","General","","","Anzeigen","kk6w925"],
["Apfelsaftschorle","die","عصير تفاح بالمياه الغازية","","اسم","Drinks","","","Apfelsaftschorlen","kk6w926"],
["Atmosphäre","die","الجو العام / المناخ","","اسم","General","","","Atmosphäre","kk6w929"],
["Bank","die","مقعد / دكة","","اسم","General","","","Bänke","kk6w930"],
["Bestellung","die","طلب (في مطعم أو متجر)","","اسم","Food","","","Bestellungen","kk6w931"],
["Einladungs-Mail","die","إيميل الدعوة","","اسم","General","","","Einladungs-Mails","kk6w932"],
["Fahrradtour","die","جولة بالدراجات","","اسم","Travel","","","Fahrradtouren","kk6w933"],
["Freizeitaktivität","die","نشاط في وقت الفراغ","","اسم","General","","","Freizeitaktivitäten","kk6w934"],
["Gabel","die","شوكة","","اسم","Home","","","Gabeln","kk6w935"],
["Karte","die","كارت - تذكرة","كارته","اسم","General","","","Karten","kbk6-004"],
["Kneipe","die","حانة","","اسم","Food","","","Kneipen","kk6w937"],
["Beiz","die","حانة (في سويسرا)","","اسم","Food","","","Beizen","kk6w938"],
["Kultur-Nacht","die","ليلة ثقافية","","اسم","General","","","Kultur-Nächte","kk6w939"],
["Lust","die","مزاج - رغبة","","اسم","General","","","Lust","kk6w940"],
["Mail","die","إيميل","","اسم","General","","","Mails","kk6w941"],
["Museumsnacht","die","ليلة في متحف (فعالية بأسعار مخفضة)","","اسم","General","","","Museumsnächte","kk6w942"],
["Nacht","die","الليل","","اسم","Time","","","Nächte","kk6w943"],
["Natur","die","الطبيعة","","اسم","General","","","Natur","kk6w944"],
["Ordinalzahl","die","عدد ترتيبي","","اسم","School","","","Ordinalzahlen","kk6w945"],
["Pantomime","die","تمثيل صامت (بالحركات)","","اسم","General","","","Pantomime","kk6w946"],
["Pommes","die","بطاطس مقلية","","اسم","Food","","","Pommes","kk6w947"],
["Präposition","die","حرف جر","","اسم","School","","","Präpositionen","kk6w948"],
["Selbstbedienung","die","خدمة نفسك بنفسك","","اسم","Food","","","Selbstbedienung","kk6w949"],
["Serviette","die","منديل أو فوطة السفرة","","اسم","Food","","","Servietten","kk6w950"],
["Sonne","die","الشمس","","اسم","General","","","Sonne","kk6w951"],
["Speisekarte","die","منيو","","اسم","Food","","","Speisekarten","kk6w952"],
["Strandbar","die","بار على الشاطئ","","اسم","Travel","","","Strandbars","kk6w953"],
["Tasse","die","فنجان - كوب","","اسم","Home","","","Tassen","kk6w954"],
["Tomatensuppe","die","شوربة طماطم","","اسم","Food","","","Tomatensuppen","kk6w955"],
["Überraschung","die","مفاجأة","","اسم","General","","","Überraschungen","kk6w956"],
["Achtung","-","الانتباه - الحذر","","مفردات","General","","","","kk6w957"],
["an","-","بجانب","","أداة","General","","","","kbk6-005"],
["besonder-","-","خاص - مميز","","صفة","Adjectives","","","","kk6w959"],
["besonders","-","خصوصا","","مفردات","General","","","","kk6w960"],
["Co","-","وشركاه / ومن على شاكلته","","مفردات","General","","","","kk6w961"],
["danke schön","-","شكرا جزيلا","","مفردات","General","","","","kk6w962"],
["denn","-","لأن / إذا","","أداة","General","","","","kk6w963"],
["draußen","-","بالخارج","","مفردات","General","","","","kk6w964"],
["echt","-","حقيقي - أصلي / حقا","إشت","صفة","Adjectives","","","","kk6w965"],
["früh","-","مبكرا","","مفردات","Time","","","","kk6w966"],
["geöffnet","-","مفتوح","","صفة","Adjectives","","","","kk6w967"],
["getrennt","-","منفصل","","صفة","Adjectives","","","","kk6w968"],
["herzlich","-","قلبي - ودّي","","صفة","Adjectives","","","","kk6w969"],
["hi","-","أهلا","","مفردات","General","","","","kk6w970"],
["hoffentlich","-","يا حبذا - على أمل (يا ريت)","","مفردات","General","","","","kk6w971"],
["kalt","-","بارد","","صفة","Adjectives","","","","kk6w972"],
["klar","-","واضح - مفهوم - بالطبع","","صفة","Adjectives","","","","kk6w973"],
["natürlich","-","طبيعي / بالطبع","ناتورلِش","مفردات","General","","","","kk6w974"],
["selbst","-","بنفسه","","مفردات","General","","","","kk6w975"],
["trennbar","-","منفصل","","صفة","School","","","","kk6w976"],
["typisch","-","نموذجي - مثالي","","صفة","Adjectives","","","","kk6w977"],
["überall","-","في كل مكان","","مفردات","General","","","","kk6w978"],
["verboten","-","ممنوع - محرم","","صفة","Adjectives","","","","kk6w979"],
["voll","-","ممتلئ","","صفة","Adjectives","","","","kk6w980"],
["warm","-","دافئ","","صفة","Adjectives","","","","kk6w981"],
["warum","-","لماذا","","أداة","General","","","","kk6w982"],
["wieder","-","مرة أخرى","","مفردات","General","","","","kk6w983"]
];

const RAW_K7 = [
["anmachen","-","يشغل (نار أو نور)","","فعل","Common Verbs","","","","kk7w984"],
["ausmachen","-","يطفئ (نار أو نور)","","فعل","Common Verbs","","","","kk7w985"],
["aufmachen","-","يفتح (شيء له جانبان: باب، ...)","","فعل","Common Verbs","","","","kk7w986"],
["zumachen","-","يغلق (شيء له جانبان: باب، ...)","","فعل","Common Verbs","","","","kk7w987"],
["annehmen","-","يستلم - يقبل - يفترض","","فعل","Common Verbs","","","","kk7w988"],
["bedeuten","-","يعني","","فعل","Common Verbs","","","","kk7w989"],
["dauern","-","يستمر","","فعل","Common Verbs","","","","kk7w990"],
["denken","-","يفكر - يعتقد","","فعل","Common Verbs","","","","kk7w991"],
["diskutieren","-","يناقش","","فعل","Common Verbs","","","","kk7w992"],
["drucken","-","يطبع","","فعل","Common Verbs","","","","kk7w993"],
["eingeben","-","يدخل (بيانات، كلمة سر)","","فعل","Common Verbs","","","","kk7w994"],
["erklären","-","يوضح","","فعل","Common Verbs","","","","kk7w995"],
["formulieren","-","يُصيغ","","فعل","Common Verbs","","","","kk7w996"],
["hochfahren","-","يُشغّل (كمبيوتر)","","فعل","Common Verbs","","","","kk7w997"],
["holen","-","يُحضر","","فعل","Common Verbs","","","","kk7w998"],
["interessieren","-","يهتم بـ","","فعل","Common Verbs","","","","kk7w999"],
["kennen lernen","-","يتعرف على","","فعل","Common Verbs","","","","kk7w1000"],
["korrigieren","-","يصحح","","فعل","Common Verbs","","","","kk7w1001"],
["mitnehmen","-","يأخذ معه","","فعل","Common Verbs","","","","kk7w1002"],
["öffnen","-","يفتح (ملفًا)","","فعل","Common Verbs","","","","kk7w1003"],
["reden","-","يتكلم","","فعل","Common Verbs","","","","kk7w1004"],
["regnen","-","يمطر","","فعل","Common Verbs","","","","kk7w1005"],
["schreiben an","-","يكتب إلى","","فعل","Common Verbs","","","","kk7w1006"],
["speichern","-","يسيّف - يحفظ (على الكمبيوتر)","","فعل","Common Verbs","","","","kk7w1007"],
["überweisen","-","يحول نقدًا","","فعل","Common Verbs","","","","kk7w1008"],
["verwenden","-","يستخدم","","فعل","Common Verbs","","","","kk7w1009"],
["zeigen","-","يُري - يعرض","","فعل","Common Verbs","","","","kk7w1010"],
["Fernsehen","das","تليفزيون","","اسم","General","","","Fernsehen","kk7w1011"],
["Gesprächsthema","das","موضوع النقاش","","اسم","General","","","Gesprächsthemen","kk7w1012"],
["Jahrestreffen","das","اللقاء السنوي","","اسم","General","","","Jahrestreffen","kk7w1013"],
["Konto","das","الحساب البنكي","","اسم","Work","","","Konten","kk7w1014"],
["Leben","das","الحياة","","اسم","General","","","Leben","kk7w1015"],
["Lied","das","الأغنية","","اسم","General","","","Lieder","kk7w1016"],
["Mitglied","das","عضو (في حزب، عائلة ...)","","اسم","General","","","Mitglieder","kk7w1017"],
["Netz","das","الشبكة","","اسم","General","","","Netz","kk7w1018"],
["Paket","das","الطرد - الحزمة","","اسم","Shopping","","","Pakete","kk7w1019"],
["Passwort","das","كلمة المرور","","اسم","School","","","Passwörter","kk7w1020"],
["Praktikum","das","التدريب العملي","","اسم","Work","","","Praktika","kk7w1021"],
["Sommerfest","das","حفلة صيفية","","اسم","General","","","Sommerfeste","kk7w1022"],
["Sprachinstitut","das","معهد اللغة","","اسم","School","","","Sprachinstitute","kk7w1023"],
["WLAN","das","واي فاي [في لان]","","اسم","General","","","WLAN","kk7w1024"],
["Wortinnere","das","داخل الكلمة","","اسم","School","","","Wortinnere","kk7w1025"],
["Absender","der","المُرسل","","اسم","Work","","","Absender","kk7w1026"],
["Akku","der","بطارية","","اسم","General","","","Akkus","kk7w1027"],
["Arbeitsalltag","der","العمل اليومي","","اسم","Work","","","Arbeitsalltag","kbk7-001"],
["Aufzug","der","اسانسير","","اسم","Home","","","Aufzüge","kk7w1029"],
["Automat","der","الماكينة الأتوماتيكية / ATM","","اسم","Shopping","","","Automaten","kk7w1030"],
["Bäcker","der","خباز","","اسم","Work","","","Bäcker","kk7w1031"],
["Bericht","der","تقرير","","اسم","Work","","","Berichte","kk7w1032"],
["Blog","der","مدونة في الإنترنت (بلوج)","","اسم","General","","","Blogs","kk7w1033"],
["Brief","der","خطاب","","اسم","General","","","Briefe","kk7w1034"],
["Briefstandard","der","معيار الخطاب","","اسم","School","","","Briefstandards","kk7w1035"],
["Drucker","der","طابعة (برنتر)","","اسم","Work","","","Drucker","kk7w1036"],
["Empfänger","der","المستلم","","اسم","Work","","","Empfänger","kk7w1037"],
["Fehler","der","خطأ","","اسم","School","","","Fehler","kk7w1038"],
["Hausmeister","der","بواب","","اسم","Work","","","Hausmeister","kk7w1039"],
["Kontakt","der","تواصل","","اسم","General","","","Kontakte","kk7w1040"],
["Kundenbesuch","der","زيارة العملاء","","اسم","Work","","","Kundenbesuche","kk7w1041"],
["Mist","der","روث / اللعنة!","","اسم","General","","","Mist","kk7w1042"],
["Mitarbeiter","der","زميل في العمل","","اسم","Work","","","Mitarbeiter","kk7w1043"],
["Nachbar","der","جار","","اسم","General","","","Nachbarn","kk7w1044"],
["Silbenanfang","der","بداية مقطع (في كلمة)","","اسم","School","","","Silbenanfänge","kk7w1045"],
["Small Talk","der","محادثة قصيرة","","اسم","General","","","Small Talks","kk7w1046"],
["Stadtpark","der","حديقة المدينة","","اسم","Travel","","","Stadtparks","kk7w1047"],
["Ticketkauf","der","شراء التذاكر","","اسم","Travel","","","Ticketkäufe","kk7w1048"],
["Urlaub","der","أجازة - عطلة","","اسم","Travel","","","Urlaube","kk7w1049"],
["Wortanfang","der","بداية الكلمة","","اسم","School","","","Wortanfänge","kk7w1050"],
["Zahnarzt","der","طبيب أسنان","","اسم","Work","","","Zahnärzte","kk7w1051"],
["Zufall","der","صدفة","","اسم","General","","","Zufälle","kk7w1052"],
["Erwachsene","der","الشخص (البالغ)","","اسم","General","","","Erwachsenen","kk7w1053"],
["Erwachsene","die","الشخص (البالغة)","","اسم","General","","","Erwachsenen","kbk7-002"],
["Anredeformel","die","صيغة التحية","","اسم","School","","","Anredeformeln","kk7w1054"],
["Apfelschorle","die","عصير تفاح بالمياه الغازية","","اسم","Drinks","","","Apfelschorlen","kk7w1055"],
["Aussprache","die","النطق","","اسم","School","","","Aussprache","kk7w1056"],
["Bank","die","بنك","","اسم","Shopping","","","Banken","kk7w1057"],
["Bank","die","مقعد - دكة","","اسم","Home","","","Bänke","kk7w1058"],
["Computerarbeit","die","العمل على كمبيوتر","","اسم","Work","","","Computerarbeit","kk7w1059"],
["Dame","die","سيدة","","اسم","General","","","Damen","kk7w1060"],
["Datei","die","ملف","","اسم","School","","","Dateien","kk7w1061"],
["Grußformel","die","التحية","","اسم","School","","","Grußformeln","kk7w1062"],
["Kontonummer","die","رقم الحساب البنكي","","اسم","Work","","","Kontonummern","kk7w1063"],
["Krankheit","die","مرض","","اسم","Body","","","Krankheiten","kk7w1064"],
["Kreditkarte","die","بطاقة ائتمان","","اسم","Shopping","","","Kreditkarten","kk7w1065"],
["Kurzform","die","صيغة موجزة","","اسم","School","","","Kurzformen","kk7w1066"],
["Medien","die","الميديا","","اسم","General","","","Medien","kk7w1067"],
["Meisten","die","الغالبية","","اسم","General","","","Meisten","kk7w1068"],
["Mittagspause","die","استراحة الغذاء","","اسم","Time","","","Mittagspausen","kk7w1069"],
["Musikgruppe","die","فرقة موسيقية","","اسم","General","","","Musikgruppen","kk7w1070"],
["Ortsangabe","die","بيانات المكان - العنوان","","اسم","School","","","Ortsangaben","kk7w1071"],
["Pause","die","استراحة - فسحة","","اسم","Time","","","Pausen","kk7w1072"],
["Politik","die","سياسة","","اسم","General","","","Politik","kk7w1073"],
["Post","die","البريد","","اسم","General","","","Post","kk7w1074"],
["Präsentation","die","بريزينتيشن","","اسم","Work","","","Präsentationen","kk7w1075"],
["Reihenfolge","die","ترتيب - تسلسل","","اسم","School","","","Reihenfolgen","kk7w1076"],
["Religion","die","الدين","","اسم","General","","","Religionen","kk7w1077"],
["Serie","die","مسلسل تليفزيوني - سلسلة","","اسم","General","","","Serien","kk7w1078"],
["Spezialität","die","خصوصية / أكلة مميزة","","اسم","Food","","","Spezialitäten","kk7w1079"],
["Unterschrift","die","التوقيع","","اسم","Work","","","Unterschriften","kk7w1080"],
["Zahnärztin","die","طبيبة أسنان","","اسم","Work","","","Zahnärztinnen","kk7w1081"],
["aktuell","-","حالي - الوقت الراهن","","صفة","Adjectives","","","","kk7w1082"],
["als","-","كـ (في المقارنة) = as","","أداة","General","","","","kk7w1083"],
["anders","-","مختلف","","مفردات","General","","","","kk7w1084"],
["argentinisch","-","أرجنتيني","","صفة","Adjectives","","","","kk7w1085"],
["auswendig","-","عن ظهر قلب","","مفردات","General","","","","kk7w1086"],
["bar","-","نقدًا","","مفردات","Shopping","","","","kk7w1087"],
["beliebt","-","محبوب - مفضل","","صفة","Adjectives","","","","kk7w1088"],
["bis dann","-","أراك لاحقًا","","مفردات","General","","","","kk7w1089"],
["doch","-","بلى (إزالة/إثبات)","","أداة","General","","","","kk7w1090"],
["eigentlich","-","في الواقع","","مفردات","General","","","","kk7w1091"],
["endlich","-","في النهاية","","مفردات","General","","","","kk7w1092"],
["freundlich","-","لطيف - ودود","","صفة","Adjectives","","","","kk7w1093"],
["ganz","-","كل (من جميع أنحاء العالم)","","مفردات","General","","","","kk7w1094"],
["gar","-","إطلاقًا - أبدًا","","مفردات","General","","","","kk7w1095"],
["geehrt","-","مبجل - موقر","","صفة","Adjectives","","","","kk7w1096"],
["genug","-","كافٍ","","مفردات","General","","","","kk7w1097"],
["gestern","-","أمس","","مفردات","Time","","","","kk7w1098"],
["heiß","-","ساخن","","صفة","Adjectives","","","","kk7w1099"],
["klar","-","واضح","","صفة","Adjectives","","","","kk7w1100"],
["langweilig","-","ممل","","صفة","Adjectives","","","","kk7w1101"],
["leer","-","فارغ","","صفة","Adjectives","","","","kk7w1102"],
["leicht","-","سهل - خفيف","","صفة","Adjectives","","","","kk7w1103"],
["nach Hause","-","إلى البيت","","مفردات","Home","","","","kk7w1104"],
["neutral","-","محايد - حيادي","","صفة","Adjectives","","","","kk7w1105"],
["oder","-","أو / (oder?) أليس كذلك؟","","أداة","General","","","","kk7w1106"],
["offline","-","غير متصل","","صفة","General","","","","kk7w1107"],
["samstags","-","كل يوم سبت","","مفردات","Time","","","","kk7w1108"],
["schon wieder","-","مرة أخرى","","مفردات","General","","","","kk7w1109"],
["schrecklich","-","مرعب، فظيع","","صفة","Adjectives","","","","kk7w1110"],
["schwer","-","صعب - ثقيل","","صفة","Adjectives","","","","kk7w1111"],
["später","-","فيما بعد","","مفردات","Time","","","","kk7w1112"],
["Südamerika","-","أمريكا الجنوبية","","اسم","Travel","","","","kk7w1113"],
["supernett","-","في منتهى الروعة","","صفة","Adjectives","","","","kk7w1114"],
["wem","-","مَن (تسأل عن الداتيف)","","أداة","General","","","","kk7w1115"],
["wohin","-","إلى أين","","أداة","General","","","","kk7w1116"]
];

const RAW_K8 = [
["Auge","das","عين","","اسم","Body","","","Augen","kk8w1117"],
["Bein","das","ساق","","اسم","Body","","","Beine","kk8w1118"],
["Blut","das","دم","","اسم","Body","","","Blut","kk8w1119"],
["Erbrechen","das","قيء","","اسم","Health","","","Erbrechen","kk8w1120"],
["Fieber","das","حمى - سخنية","","اسم","Health","","","Fieber","kk8w1121"],
["Gehirn","das","مخ","","اسم","Body","","","Gehirne","kk8w1122"],
["Gelenk","das","مفصل","","اسم","Body","","","Gelenke","kk8w1123"],
["Gewebe","das","نسيج","","اسم","Body","","","Gewebe","kk8w1124"],
["Herz","das","قلب","","اسم","Body","","","Herzen","kk8w1125"],
["Immunsystem","das","الجهاز المناعي","","اسم","Health","","","Immunsysteme","kk8w1126"],
["Krankenhaus","das","مستشفى","","اسم","Health","","","Krankenhäuser","kk8w1127"],
["Ohr","das","أذن","","اسم","Body","","","Ohren","kk8w1128"],
["Organ","das","عضو","","اسم","Body","","","Organe","kk8w1129"],
["Symptom","das","عَرَض (أعراض)","","اسم","Health","","","Symptome","kk8w1130"],
["Virus","das","فيروس","","اسم","Health","","","Viren","kbk8-001"],
["Virus","der","فيروس","","اسم","Health","","","Viren","kbk8-002"],
["Arm","der","ذراع","","اسم","Body","","","Arme","kk8w1132"],
["Arzt","der","طبيب","","اسم","Health","","","Ärzte","kk8w1133"],
["Blutdruck","der","ضغط الدم","","اسم","Health","","","Blutdrücke","kk8w1134"],
["Darm","der","أمعاء","","اسم","Body","","","Därme","kk8w1135"],
["Durchfall","der","إسهال","","اسم","Health","","","Durchfälle","kk8w1136"],
["Finger","der","إصبع","","اسم","Body","","","Finger","kk8w1137"],
["Fuß","der","قدم","","اسم","Body","","","Füße","kk8w1138"],
["Herzinfarkt","der","نوبة قلبية","","اسم","Health","","","Herzinfarkte","kk8w1139"],
["Husten","der","سعال","","اسم","Health","","","Husten","kk8w1140"],
["Knochen","der","عظم","","اسم","Body","","","Knochen","kk8w1141"],
["Körper","der","جسم","","اسم","Body","","","Körper","kk8w1142"],
["Krankenwagen","der","سيارة إسعاف","","اسم","Health","","","Krankenwagen","kk8w1143"],
["Magen","der","معدة","","اسم","Body","","","Mägen","kk8w1144"],
["Mund","der","فم","","اسم","Body","","","Münder","kk8w1145"],
["Muskel","der","عضلة","","اسم","Body","","","Muskeln","kk8w1146"],
["Nerv","der","عصب","","اسم","Body","","","Nerven","kk8w1147"],
["Notfall","der","حالة طوارئ","","اسم","Health","","","Notfälle","kk8w1148"],
["Patient","der","مريض","","اسم","Health","","","Patienten","kk8w1149"],
["Rücken","der","ظهر","","اسم","Body","","","Rücken","kk8w1150"],
["Schlaganfall","der","سكتة دماغية","","اسم","Health","","","Schlaganfälle","kk8w1151"],
["Schmerz","der","ألم","","اسم","Health","","","Schmerzen","kk8w1152"],
["Schnupfen","der","زكام - رشح","","اسم","Health","","","Schnupfen","kk8w1153"],
["Stoffwechsel","der","التمثيل الغذائي","","اسم","Health","","","Stoffwechsel","kk8w1154"],
["Stress","der","إجهاد","","اسم","Health","","","Stress","kk8w1155"],
["Tod","der","الموت","","اسم","Health","","","Tod","kk8w1156"],
["Tumor","der","ورم (حميد أو خبيث)","","اسم","Health","","","Tumoren","kk8w1157"],
["Ultraschall","der","موجات فوق صوتية","","اسم","Health","","","Ultraschalle","kk8w1158"],
["Zahn","der","سِنّ","","اسم","Body","","","Zähne","kk8w1159"],
["Zeh","der","إصبع القدم","","اسم","Body","","","Zehen","kk8w1160"],
["Allergie","die","حساسية","","اسم","Health","","","Allergien","kk8w1161"],
["Angst","die","خوف","","اسم","Health","","","Ängste","kk8w1162"],
["Ansteckung","die","عدوى","","اسم","Health","","","Ansteckungen","kk8w1163"],
["Arterie","die","شريان","","اسم","Body","","","Arterien","kk8w1164"],
["Ärztin","die","طبيبة","","اسم","Health","","","Ärztinnen","kk8w1165"],
["Asthma","die","ربو","","اسم","Health","","","Asthma","kbk8-003"],
["Atmung","die","تنفس","","اسم","Health","","","Atmung","kk8w1167"],
["Bakterie","die","بكتيريا","","اسم","Health","","","Bakterien","kk8w1168"],
["Bandscheibe","die","غضروف","","اسم","Body","","","Bandscheiben","kk8w1169"],
["Behandlung","die","علاج (عام)","","اسم","Health","","","Behandlungen","kk8w1170"],
["Blutung","die","نزيف","","اسم","Health","","","Blutungen","kk8w1171"],
["Blutuntersuchung","die","فحص الدم","","اسم","Health","","","Blutuntersuchungen","kk8w1172"],
["Depression","die","اكتئاب","","اسم","Health","","","Depressionen","kk8w1173"],
["Desinfektion","die","تعقيم","","اسم","Health","","","Desinfektionen","kk8w1174"],
["Diabetes","die","مرض السكري","","اسم","Health","","","Diabetes","kbk8-004"],
["Diagnose","die","تشخيص","","اسم","Health","","","Diagnosen","kk8w1176"],
["Entzündung","die","التهاب","","اسم","Health","","","Entzündungen","kk8w1177"],
["Epidemie","die","وباء","","اسم","Health","","","Epidemien","kk8w1178"],
["Erkältung","die","نزلة برد (خفيفة)","","اسم","Health","","","Erkältungen","kk8w1179"],
["Grippe","die","إنفلونزا (شديدة جدًا)","","اسم","Health","","","Grippen","kk8w1180"],
["Hand","die","يد","","اسم","Body","","","Hände","kk8w1181"],
["Genesung","die","تعافٍ - تحسن (تدريجي)","","اسم","Health","","","Genesung","kk8w1182"],
["Heilung","die","شفاء (كامل)","","اسم","Health","","","Heilung","kk8w1183"],
["Haut","die","جلد","","اسم","Body","","","Häute","kk8w1184"],
["Immunität","die","مناعة","","اسم","Health","","","Immunität","kk8w1185"],
["Impfung","die","تطعيم","","اسم","Health","","","Impfungen","kk8w1186"],
["Infektion","die","عدوى","","اسم","Health","","","Infektionen","kk8w1187"],
["Klinik","die","عيادة","","اسم","Health","","","Kliniken","kk8w1188"],
["Krankenversicherung","die","التأمين الصحي","","اسم","Health","","","Krankenversicherung","kk8w1189"],
["Krankheit","die","مرض","","اسم","Health","","","Krankheiten","kk8w1190"],
["Krebs","die","سرطان","","اسم","Health","","","Krebs","kbk8-005"],
["Leber","die","كبد","","اسم","Body","","","Lebern","kk8w1192"],
["Lumbalbandscheibe","die","انزلاق غضروفي قطني","","اسم","Body","","","Lumbalbandscheiben","kk8w1193"],
["Lunge","die","رئة","","اسم","Body","","","Lungen","kk8w1194"],
["Medizin","die","دواء / طب","","اسم","Health","","","Medizin","kk8w1195"],
["Migräne","die","صداع نصفي","","اسم","Health","","","Migräne","kk8w1196"],
["Müdigkeit","die","تعب","","اسم","Health","","","Müdigkeit","kk8w1197"],
["Narbe","die","ندبة (أثر جرح)","","اسم","Health","","","Narben","kk8w1198"],
["Narkose","die","تخدير","","اسم","Health","","","Narkosen","kk8w1199"],
["Nase","die","أنف","","اسم","Body","","","Nasen","kk8w1200"],
["Nebenwirkung","die","آثار جانبية","","اسم","Health","","","Nebenwirkungen","kk8w1201"],
["Niere","die","كلية","","اسم","Body","","","Nieren","kk8w1202"],
["Operation","die","عملية جراحية","","اسم","Health","","","Operationen","kk8w1203"],
["Pandemie","die","جائحة","","اسم","Health","","","Pandemien","kk8w1204"],
["Physiotherapie","die","علاج طبيعي","","اسم","Health","","","Physiotherapien","kk8w1205"],
["Psychotherapie","die","علاج نفسي","","اسم","Health","","","Psychotherapien","kk8w1206"],
["Quarantäne","die","حجر صحي","","اسم","Health","","","Quarantänen","kk8w1207"],
["Rehabilitation","die","إعادة تأهيل","","اسم","Health","","","Rehabilitationen","kk8w1208"],
["Röntgenaufnahme","die","صورة إشعاعية","","اسم","Health","","","Röntgenaufnahmen","kk8w1209"],
["Schulter","die","كتف","","اسم","Body","","","Schultern","kk8w1210"],
["Schwellung","die","تورم (عام)","","اسم","Health","","","Schwellungen","kk8w1211"],
["Sehne","die","وتر","","اسم","Body","","","Sehnen","kk8w1212"],
["Spritze","die","حقنة","","اسم","Health","","","Spritzen","kk8w1213"],
["Tablette","die","قرص دواء","","اسم","Health","","","Tabletten","kk8w1214"],
["Therapie","die","علاج","","اسم","Health","","","Therapien","kk8w1215"],
["Übelkeit","die","غثيان","","اسم","Health","","","Übelkeit","kk8w1216"],
["Überdosierung","die","جرعة زائدة","","اسم","Health","","","Überdosierungen","kk8w1217"],
["Untersuchung","die","فحص - كشف","","اسم","Health","","","Untersuchungen","kk8w1218"],
["Urinprobe","die","عينة بول","","اسم","Health","","","Urinproben","kk8w1219"],
["Vene","die","وريد","","اسم","Body","","","Venen","kk8w1220"],
["Verdauung","die","هضم","","اسم","Health","","","Verdauung","kk8w1221"],
["Verstopfung","die","إمساك (انسداد)","","اسم","Health","","","Verstopfungen","kk8w1222"],
["Wirbelsäule","die","عمود فقري","","اسم","Body","","","Wirbelsäule","kk8w1223"],
["Wunde","die","جرح","","اسم","Health","","","Wunden","kk8w1224"],
["Zelle","die","خلية","","اسم","Body","","","Zellen","kk8w1225"],
["Zunge","die","لسان","","اسم","Body","","","Zungen","kk8w1226"],
["Prävention","die","وقاية (صحية ورسمية أكثر)","","اسم","Health","","","Prävention","kk8w1227"],
["Vorsorge","die","وقاية - احتياط (عامة أكثر)","","اسم","Health","","","Vorsorge","kk8w1228"],
["anmachen","-","يشغل (نار أو نور)","","فعل","Common Verbs","","","","kk8w1229"],
["ausmachen","-","يطفئ (نار أو نور)","","فعل","Common Verbs","","","","kk8w1230"],
["aufmachen","-","يفتح (شيء له جانبان: باب، ...)","","فعل","Common Verbs","","","","kk8w1231"],
["zumachen","-","يغلق (شيء له جانبان: باب، ...)","","فعل","Common Verbs","","","","kk8w1232"],
["abwechseln","-","يغيّر - يبدّل","","فعل","Common Verbs","","","","kk8w1233"],
["anziehen","-","يرتدي - يلبس","","فعل","Common Verbs","","","","kk8w1234"],
["aufhängen","-","يعلّق - ينشر (غسيل) - يشنق","","فعل","Common Verbs","","","","kk8w1235"],
["aufschreiben","-","يسجل - يدون","","فعل","Common Verbs","","","","kk8w1236"],
["ausdrücken","-","يعبّر عن","","فعل","Common Verbs","","","","kk8w1237"],
["baden","-","يستحم","","فعل","Common Verbs","","","","kk8w1238"],
["bekommen","-","يستلم - يحصل على","","فعل","Common Verbs","","","","kk8w1239"],
["bewegen","-","يحرّك","","فعل","Common Verbs","","","","kk8w1240"],
["dazugehören","-","يتبع ذلك","","فعل","Common Verbs","","","","kk8w1241"],
["dürfen","-","يُسمح له بأن","","فعل","Common Verbs","","","","kk8w1242"],
["einschlafen","-","يدخل في النوم - يغفو","","فعل","Common Verbs","","","","kk8w1243"],
["erschließen","-","يستنتج - يستخرج","","فعل","Common Verbs","","","","kk8w1244"],
["geben","-","يعطي","","فعل","Common Verbs","Der Arzt gibt Anweisungen.","الطبيب يعطي إرشادات.","","kk8w1245"],
["sich hinlegen","-","يرقد - يضطجع","","فعل","Common Verbs","","","","kk8w1246"],
["holen","-","يجلب - يحضر","","فعل","Common Verbs","Hol ein Glas Wasser.","أحضر كوبًا من الماء.","","kk8w1247"],
["husten","-","يكح - يسعل","","فعل","Common Verbs","","","","kk8w1248"],
["kontrollieren","-","يفحص - يفتش","","فعل","Common Verbs","","","","kk8w1249"],
["leben","-","يعيش","","فعل","Common Verbs","","","","kk8w1250"],
["losgehen","-","يبدأ - ينصرف","","فعل","Common Verbs","","","","kk8w1251"],
["nehmen","-","يأخذ","","فعل","Common Verbs","Den Hustensaft müssen Sie abends nehmen.","يجب أن تتناول شراب السعال مساءً.","","kk8w1252"],
["rauchen","-","يدخن","","فعل","Common Verbs","","","","kk8w1253"],
["rausgehen","-","يذهب خارجًا","","فعل","Common Verbs","","","","kk8w1254"],
["riechen","-","يفوح برائحة - يشم","","فعل","Common Verbs","","","","kk8w1255"],
["saubermachen","-","ينظف","","فعل","Common Verbs","","","","kk8w1256"],
["schaffen","-","ينجز - يتم","","فعل","Common Verbs","","","","kk8w1257"],
["sollen","-","ينبغي أن","","فعل","Common Verbs","","","","kk8w1258"],
["untersuchen","-","يفحص","","فعل","Common Verbs","","","","kk8w1259"],
["vergessen","-","ينسى","","فعل","Common Verbs","","","","kk8w1260"],
["vermissen","-","يفتقد - يشتاق","","فعل","Common Verbs","","","","kk8w1261"],
["vermuten","-","يخمن","","فعل","Common Verbs","","","","kk8w1262"],
["versuchen","-","يحاول","","فعل","Common Verbs","","","","kk8w1263"],
["vorlesen","-","يقرأ - يتلو (أمام أحد)","","فعل","Common Verbs","","","","kk8w1264"],
["wegräumen","-","يزيل - يبعد","","فعل","Common Verbs","","","","kk8w1265"],
["weh tun","-","يوجع - يؤلم","","فعل","Common Verbs","","","","kk8w1266"],
["weitermachen","-","يواصل","","فعل","Common Verbs","","","","kk8w1267"],
["wiedergeben","-","ينقل - يوضح","","فعل","Common Verbs","","","","kk8w1268"],
["wiederholen","-","يكرر","","فعل","Common Verbs","","","","kk8w1269"],
["wiegen","-","يزن","","فعل","Common Verbs","","","","kk8w1270"],
["zerlegen","-","يُجزّئ - يفكك","","فعل","Common Verbs","","","","kk8w1271"],
["Alter","das","العمر","","اسم","Health","","","Alter","kk8w1272"],
["Bett","das","سرير","","اسم","Home","","","Betten","kk8w1273"],
["Ergebnis","das","نتيجة","","اسم","General","","","Ergebnisse","kk8w1274"],
["Experiment","das","تجربة","","اسم","General","","","Experimente","kk8w1275"],
["Fenster","das","شباك","","اسم","Home","","","Fenster","kk8w1276"],
["Gebot","das","أمر - وصية","","اسم","General","","","Gebote","kk8w1277"],
["Gesicht","das","وجه","","اسم","Body","","","Gesichter","kk8w1278"],
["Gewicht","das","وزن","","اسم","Health","","","Gewichte","kk8w1279"],
["Haar","das","شعر","","اسم","Body","","","Haare","kk8w1280"],
["Hausmittel","das","علاج منزلي - طب شعبي","","اسم","Health","","","Hausmittel","kk8w1281"],
["Knie","das","ركبة","","اسم","Body","","","Knie","kk8w1282"],
["Kompositum","das","كلمات مركبة","","اسم","School","","","Komposita","kk8w1283"],
["Labor","das","معمل","","اسم","Health","","","Labore","kk8w1284"],
["Pflaster","das","بلاستر","","اسم","Health","","","Pflaster","kk8w1285"],
["Rezept","das","روشتة","","اسم","Health","","","Rezepte","kk8w1286"],
["Suppenhuhn","das","دجاجة للشوربة","","اسم","Food","","","Suppenhühner","kk8w1287"],
["Verbot","das","منع - حظر - تحريم","","اسم","General","","","Verbote","kk8w1288"],
["Arztbesuch","der","زيارة الطبيب","","اسم","Health","","","Arztbesuche","kk8w1289"],
["Ausdruck","der","تعبير - مصطلح","","اسم","General","","","Ausdrücke","kk8w1290"],
["Comic","der","قصص مصورة (كوميكس)","","اسم","Media","","","Comics","kk8w1291"],
["Doktor","der","دكتور","","اسم","Health","","","Doktoren","kk8w1292"],
["Forumsbeitrag","der","مشاركة في منتدى","","اسم","Media","","","Forumsbeiträge","kk8w1293"],
["Honig","der","عسل","","اسم","Food","","","Honig","kk8w1294"],
["Hustensaft","der","دواء الكحة","","اسم","Health","Den Hustensaft müssen Sie abends nehmen.","يجب أن تتناول شراب السعال مساءً.","Hustensäfte","kk8w1295"],
["Kontext","der","السياق","","اسم","School","","","Kontexte","kk8w1296"],
["Kopf","der","رأس","","اسم","Body","","","Köpfe","kk8w1297"],
["Körperteil","der","عضو في الجسم","","اسم","Body","","","Körperteile","kk8w1298"],
["Laborant","der","فني معمل","","اسم","Work","","","Laboranten","kk8w1299"],
["Notarzt","der","طبيب طوارئ","","اسم","Health","","","Notärzte","kk8w1300"],
["Physiotherapeut","der","أخصائي علاج طبيعي","","اسم","Health","","","Physiotherapeuten","kk8w1301"],
["Saft","der","عصير / دواء شراب","","اسم","Food","Nehmen Sie einen Saft gegen den Husten.","خذ شرابًا لعلاج السعال.","Säfte","kk8w1302"],
["Sportler","der","رياضي","","اسم","People","","","Sportler","kk8w1303"],
["Sportschuh","der","حذاء رياضي","","اسم","Clothes","","","Sportschuhe","kk8w1304"],
["Therapeut","der","المعالج - طبيب معالج","","اسم","Health","","","Therapeuten","kk8w1305"],
["Tipp","der","نصيحة","","اسم","General","","","Tipps","kk8w1306"],
["Tropfen","der","قطرة (دواء - ماء - مطر)","","اسم","Health","","","Tropfen","kk8w1307"],
["Unfall","der","حادثة","","اسم","Health","","","Unfälle","kk8w1308"],
["Verband","der","ضمادة (على جرح)","","اسم","Health","","","Verbände","kk8w1309"],
["Zettel","der","قطعة ورق","","اسم","General","","","Zettel","kk8w1310"],
["Verletzte","der","المجروح - المصاب","","اسم","Health","","","Verletzten","kbk8-006"],
["Verletzte","die","المصابة - المجروحة","","اسم","Health","","","Verletzten","kbk8-007"],
["Anweisung","die","إرشاد - توجيه","","اسم","Work","","","Anweisungen","kk8w1312"],
["Apotheke","die","صيدلية","","اسم","Health","","","Apotheken","kk8w1313"],
["App","die","تطبيق","","اسم","Tech","","","Apps","kk8w1314"],
["Aufforderung","die","طلب","","اسم","General","","","Aufforderungen","kk8w1315"],
["Bauchschmerzen","die","ألم في البطن (مغص)","","اسم","Health","","","Bauchschmerzen","kk8w1316"],
["Bitte","die","طلب","","اسم","General","Ich habe eine Bitte: ...","لدي طلب: ...","Bitten","kk8w1317"],
["Chips","die","شيبسي","","اسم","Food","","","Chips","kk8w1318"],
["Erlaubnis","die","تصريح - إذن - سماح","","اسم","General","","","Erlaubnisse","kk8w1319"],
["Fitness-App","die","تطبيق لياقة بدنية","","اسم","Health","","","Fitness-Apps","kk8w1320"],
["Freizeit","die","وقت الفراغ","","اسم","Daily","","","Freizeit","kk8w1321"],
["Größe","die","الحجم","","اسم","General","","","Größen","kk8w1322"],
["Halsschmerzen","die","ألم في الحلق","","اسم","Health","","","Halsschmerzen","kk8w1323"],
["Hilfe","die","مساعدة","","اسم","General","Danke für Ihre Hilfe.","شكرًا لمساعدتكم.","Hilfen","kk8w1324"],
["Hühnersuppe","die","شوربة دجاج","","اسم","Food","","","Hühnersuppen","kk8w1325"],
["Kontrolle","die","مراقبة - تفتيش - تحكم / فحص","","اسم","General","","","Kontrollen","kk8w1326"],
["Kopfschmerzen","die","ألم في الرأس (صداع)","","اسم","Health","","","Kopfschmerzen","kk8w1327"],
["Nelke","die","قرنفل","","اسم","Food","","","Nelken","kk8w1328"],
["Rolle","die","دور (للشخص)","","اسم","General","Tauschen Sie die Rollen.","تبادلوا الأدوار.","Rollen","kk8w1329"],
["Rückenschmerzen","die","آلام في الظهر","","اسم","Health","","","Rückenschmerzen","kk8w1330"],
["Salbe","die","مرهم","","اسم","Health","","","Salben","kk8w1331"],
["Schlaftablette","die","قرص منوم","","اسم","Health","","","Schlaftabletten","kk8w1332"],
["Sprachnachricht","die","رسالة صوتية (هاتف، واتساب)","","اسم","Tech","","","Sprachnachrichten","kk8w1333"],
["Strategie","die","استراتيجية - خطة","","اسم","General","","","Strategien","kk8w1334"],
["Süßigkeit","die","حلوى","","اسم","Food","","","Süßigkeiten","kk8w1335"],
["Tafel","die","سبورة","","اسم","School","Schreiben Sie den Satz an die Tafel.","اكتبوا الجملة على السبورة.","Tafeln","kk8w1336"],
["Übung","die","تدريب - تمرين","","اسم","School","","","Übungen","kk8w1337"],
["Zahnschmerzen","die","آلام الأسنان","","اسم","Health","","","Zahnschmerzen","kk8w1338"],
["aktiv","-","نشيط","","صفة","Adjectives","","","","kk8w1339"],
["anstrengend","-","مرهق - مجهد - متعب","","صفة","Adjectives","","","","kk8w1340"],
["strengend","-","مرهق - مجهد - متعب","","صفة","Adjectives","","","","kk8w1341"],
["streng","-","صارم - قاسي","","صفة","Adjectives","","","","kk8w1342"],
["egal","-","سيان - سواء","","صفة","Adjectives","","","","kk8w1343"],
["erkältet","-","مصاب بالبرد","","صفة","Adjectives","","","","kk8w1344"],
["erlaubt","-","مسموح","","صفة","Adjectives","","","","kk8w1345"],
["faul","-","كسول","","صفة","Adjectives","","","","kk8w1346"],
["fit","-","بصحة جيدة","","صفة","Adjectives","","","","kk8w1347"],
["gefährlich","-","خطير","","صفة","Adjectives","","","","kk8w1348"],
["gegen","-","ضد (مع الدواء)","","أداة","General","","","","kk8w1349"],
["gerade","-","للتو - حالًا","","مفردات","General","","","","kk8w1350"],
["glücklich","-","سعيد - محظوظ","","صفة","Adjectives","","","","kk8w1351"],
["Gute Besserung!","-","أتمنى لك الشفاء (ألف سلامة)","","مفردات","Health","","","","kk8w1352"],
["hungrig","-","جوعان","","صفة","Adjectives","Morgens bin ich richtig hungrig.","أكون جائعًا جدًا في الصباح.","","kk8w1353"],
["hurra","-","هتاف تشجيع","","مفردات","General","","","","kk8w1354"],
["inhalieren","-","يستنشق بخارًا","","فعل","Common Verbs","","","","kk8w1355"],
["jemand","-","شخص ما","","ضمير","General","","","","kk8w1356"],
["leise","-","بصوت منخفض","","صفة","Adjectives","","","","kk8w1357"],
["mindestens","-","على الأقل","","مفردات","General","","","","kk8w1358"],
["müde","-","مجهد","","صفة","Adjectives","","","","kk8w1359"],
["perfekt","-","ممتاز","","صفة","Adjectives","","","","kk8w1360"],
["regelmäßig","-","بانتظام - منتظم","","صفة","Adjectives","","","","kk8w1361"],
["richtig","-","صحيح","","صفة","Adjectives","","","","kk8w1362"],
["ruhig","-","هادئ","","صفة","Adjectives","Seid bitte ruhig!","كونوا هادئين من فضلكم.","","kk8w1363"],
["schlecht","-","سيئ","","صفة","Adjectives","Mir ist so schlecht.","أشعر بسوء شديد.","","kk8w1364"],
["schwer","-","ثقيل","","صفة","Adjectives","Wie groß und wie schwer bist du?","كم طولك وكم وزنك؟","","kk8w1365"],
["sicher","-","أكيد / آمن","","صفة","Adjectives","","","","kk8w1366"],
["sofort","-","حالًا - فورًا","","مفردات","General","","","","kk8w1367"],
["sportlich","-","رياضي","","صفة","Adjectives","","","","kk8w1368"],
["täglich","-","يوميًا","","مفردات","Time","","","","kk8w1369"],
["total","-","تمامًا - كليًا","","مفردات","General","","","","kk8w1370"],
["verletzt","-","مجروح","","صفة","Health","","","","kk8w1371"],
["zweimal","-","مرتين","","مفردات","General","","","","kk8w1372"],
["Bauch","der","بطن","","اسم","Body","","","Bäuche","kk8w1373"],
["Hals","der","الرقبة - الحلق","","اسم","Body","","","Hälse","kk8w1374"],
["Mond","der","قمر","","اسم","General","","","Monde","kk8w1375"]
];

const RAW_K9 = [
["aussehen","-","يبدو","","فعل","Common Verbs","","","","kbk9-001"],
["besichtigen","-","يزور، يشاهد (مكان)","","فعل","Common Verbs","","","","kbk9-002"],
["ein Formular ausfüllen","-","يملأ استمارة","","فعل","Common Verbs","","","","kbk9-003"],
["sich freuen","-","يفرح - يسعد","","فعل","Common Verbs","","","","kbk9-004"],
["packen","-","يعبئ، يحزم أمتعته","","فعل","Common Verbs","","","","kbk9-005"],
["scheinen","-","تُشرق","","فعل","Common Verbs","","","","kbk9-006"],
["schließen","-","يُغلق - يعقد - يُنهي","","فعل","Common Verbs","","","","kbk9-007"],
["stellen","-","يضع","","فعل","Common Verbs","","","","kbk9-008"],
["umziehen","-","ينتقل من مسكن لآخر","","فعل","Common Verbs","","","","kbk9-009"],
["unterschreiben","-","يوقع","","فعل","Common Verbs","","","","kbk9-010"],
["vermieten","-","يؤجر","","فعل","Common Verbs","","","","kbk9-011"],
["zumachen","-","يغلق (شيء له جانبان)","","فعل","Common Verbs","","","","kbk9-012"],
["Apartment","das","الشقة السكنية","","اسم","Home","","","Apartments","kbk9-013"],
["Bad","das","الحمام","","اسم","Home","","","Bäder","kbk9-014"],
["Erdgeschoss","das","الطابق الأرضي","","اسم","Home","","","Erdgeschosse","kbk9-015"],
["Fachwerkhaus","das","منزل خشبي","","اسم","Home","","","Fachwerkhäuser","kbk9-016"],
["Gerät","das","الجهاز","","اسم","Home","","","Geräte","kbk9-017"],
["Heft","das","الدفتر - الكراسة","","اسم","School","","","Hefte","kbk9-018"],
["Hochhaus","das","عمارة شاهقة - برج","","اسم","Home","","","Hochhäuser","kbk9-019"],
["Holz","das","الخشب","","اسم","Home","","","Hölzer","kbk9-020"],
["Licht","das","الضوء، النور","","اسم","Home","","","Lichter","kbk9-021"],
["Loft","das","الدور العلوي","","اسم","Home","","","Lofts","kbk9-022"],
["Luft","die","الهواء","","اسم","General","","","Luft","kbk9-023"],
["Missfallen","das","استياء","","اسم","General","","","Missfallen","kbk9-024"],
["Regal","das","الرف","","اسم","Home","","","Regale","kbk9-025"],
["Reihenhaus","das","أحد بيوت مصفوفة ذات شكل واحد","","اسم","Home","","","Reihenhäuser","kbk9-026"],
["Sofa","das","الكنبة","","اسم","Home","","","Sofas","kbk9-027"],
["Zentrum","das","المركز - وسط المدينة","","اسم","General","","","Zentren","kbk9-028"],
["Balkon","der","البلكونة","","اسم","Home","","","Balkone","kbk9-029"],
["Baum","der","الشجرة","","اسم","General","","","Bäume","kbk9-030"],
["Bewohner","der","الساكن","","اسم","General","","","Bewohner","kbk9-031"],
["Blick","der","نظرة - منظر","","اسم","General","","","Blicke","kbk9-032"],
["Fernseher","der","التليفزيون","","اسم","Home","","","Fernseher","kbk9-033"],
["Flur","der","الطرقة","","اسم","Home","","","Flure","kbk9-034"],
["Garten","der","الحديقة","","اسم","Home","","","Gärten","kbk9-035"],
["Gefallen","der","الاعجاب","","اسم","General","","","Gefallen","kbk9-036"],
["Glückwunsch","der","التهنئة","","اسم","General","","","Glückwünsche","kbk9-037"],
["Herd","der","البوتاجاز","","اسم","Home","","","Herde","kbk9-038"],
["Kühlschrank","der","الثلاجة","","اسم","Home","","","Kühlschränke","kbk9-039"],
["Lieblingsort","der","المكان المفضل","","اسم","General","","","Lieblingsorte","kbk9-040"],
["Nachteil","der","عيب","","اسم","General","","","Nachteile","kbk9-041"],
["Vorteil","der","ميزة","","اسم","General","","","Vorteile","kbk9-042"],
["Raum","der","القاعة - المكان","","اسم","Home","","","Räume","kbk9-043"],
["Samstagabend","der","مساء السبت","","اسم","Time","","","Samstagabende","kbk9-044"],
["Schrank","der","دولاب - وحدة تخزين","","اسم","Home","","","Schränke","kbk9-045"],
["Schreibtisch","der","المكتب","","اسم","Home","","","Schreibtische","kbk9-046"],
["Sessel","der","كرسي بمسندين","","اسم","Home","","","Sessel","kbk9-047"],
["Stock","der","الطابق","","اسم","Home","","","Stöcke","kbk9-048"],
["Stuhl","der","الكرسي","","اسم","Home","","","Stühle","kbk9-049"],
["Teppich","der","السجادة","","اسم","Home","","","Teppiche","kbk9-050"],
["Textbaustein","der","وحدات النص","","اسم","School","","","Textbausteine","kbk9-051"],
["Umzug","der","الانتقال إلى مسكن آخر","","اسم","Home","","","Umzüge","kbk9-052"],
["Vermieter","der","المؤجر","","اسم","Home","","","Vermieter","kbk9-053"],
["Vertrag","der","العقد","","اسم","General","","","Verträge","kbk9-054"],
["Wunsch","der","الأمنية","","اسم","General","","","Wünsche","kbk9-055"],
["Altbauwohnung","die","مسكن قديم","","اسم","Home","","","Altbauwohnungen","kbk9-056"],
["Äußerung","die","القول - التعبير","","اسم","General","","","Äußerungen","kbk9-057"],
["Begeisterung","die","حماس","","اسم","General","","","Begeisterung","kbk9-058"],
["Blume","die","الوردة","","اسم","General","","","Blumen","kbk9-059"],
["Decke","die","السقف","","اسم","Home","","","Decken","kbk9-060"],
["Dusche","die","الدش","","اسم","Home","","","Duschen","kbk9-061"],
["Einweihungsfeier","die","حفل الافتتاح","","اسم","General","","","Einweihungsfeiern","kbk9-062"],
["Feier","die","الحفلة - الاحتفال","","اسم","General","","","Feiern","kbk9-063"],
["Kaffeemaschine","die","ماكينة القهوة","","اسم","Home","","","Kaffeemaschinen","kbk9-064"],
["Kiste","die","الصندوق","","اسم","Home","","","Kisten","kbk9-065"],
["Küche","die","المطبخ","","اسم","Home","","","Küchen","kbk9-066"],
["Lage","die","الموقع / الوضع","","اسم","Home","","","Lagen","kbk9-067"],
["Lampe","die","المصباح","لامبه","اسم","Home","","","Lampen","kk3w476"],
["Miete","die","الإيجار","","اسم","Home","","","Mieten","kbk9-068"],
["Möbel","die","الأثاث - الموبيليا","","اسم","Home","","","Möbel","kbk9-069"],
["Nähe","die","القرب","","اسم","Home","","","Nähe","kbk9-070"],
["Pflanze","die","النبات","","اسم","General","","","Pflanzen","kbk9-071"],
["Spülmaschine","die","غسالة الأطباق","","اسم","Home","","","Spülmaschinen","kbk9-072"],
["Terrasse","die","الشرفة","","اسم","Home","","","Terrassen","kbk9-073"],
["Toilette","die","الحمام","","اسم","Home","","","Toiletten","kbk9-074"],
["Treppe","die","درج - سلم","","اسم","Home","","","Treppen","kbk9-075"],
["Tür","die","الباب","تور","اسم","Home","","","Türen","kk0w16"],
["Überschrift","die","عنوان (كتاب أو مقال أو فقرة)","","اسم","School","","","Überschriften","kbk9-076"],
["Waschmaschine","die","غسالة الملابس","","اسم","Home","","","Waschmaschinen","kbk9-077"],
["Wechselpräposition","die","حروف جر متغيرة (A./D.)","","اسم","School","","","Wechselpräpositionen","kbk9-078"],
["WG","die","السكن الجماعي","","اسم","Home","","","WGs","kbk9-079"],
["Wohnfläche","die","مساحة السكن","","اسم","Home","","","Wohnflächen","kbk9-080"],
["Wohnform","die","شكل السكن","","اسم","Home","","","Wohnformen","kbk9-081"],
["Wohn-Situation","die","الوضع السكني","","اسم","Home","","","Wohn-Situationen","kbk9-082"],
["Wohnung","die","المسكن","","اسم","Home","","","Wohnungen","kbk9-083"],
["Wohnungsanzeige","die","إعلان عن مسكن","","اسم","Home","","","Wohnungsanzeigen","kbk9-084"],
["Wohnungssuche","die","البحث عن مسكن","","اسم","Home","","","Wohnungssuche","kbk9-085"],
["aus (D.)","-","من (منشأ أو خامة)","","أداة","General","","","","kbk9-112"],
["bald","-","في القريب","","مفردات","General","","","","kbk9-113"],
["besonders","-","خاصة","","مفردات","General","","","","kbk9-114"],
["billig","-","رخيص","","صفة","Adjectives","","","","kbk9-115"],
["direkt","-","مباشرة","","صفة","Adjectives","","","","kbk9-116"],
["doch","-","بالفعل (توابل)","","مفردات","General","","","","kbk9-117"],
["dunkel","-","مظلم، معتم / داكن (مع الألوان)","","صفة","Adjectives","","","","kbk9-118"],
["ein paar","-","بعض","","مفردات","General","","","","kbk9-119"],
["elegant","-","أنيق","","صفة","Adjectives","","","","kbk9-120"],
["fehlend","-","ناقص - مفقود","","صفة","Adjectives","","","","kbk9-121"],
["gemütlich","-","مريح","","صفة","Adjectives","","","","kbk9-122"],
["genau","-","بالضبط - مضبوط","","صفة","Adjectives","","","","kbk9-123"],
["günstig","-","مناسب","","صفة","Adjectives","","","","kbk9-124"],
["hässlich","-","قبيح","","صفة","Adjectives","","","","kbk9-125"],
["hell","-","مُضِئ / فاتح (مع الألوان)","","صفة","Adjectives","","","","kbk9-126"],
["hinter (A. / D.)","-","خلف","","أداة","General","","","","kbk9-092"],
["ideal","-","مثالي","","صفة","Adjectives","","","","kbk9-127"],
["jung","-","صغير السن - شاب","","صفة","Adjectives","","","","kbk9-128"],
["maximal","-","بأقصى حد","","صفة","Adjectives","","","","kbk9-129"],
["neben (A. / D.)","-","بجانب (وغير ملاصق)","","أداة","General","","","","kbk9-089"],
["negativ","-","سلبي","","صفة","Adjectives","","","","kbk9-130"],
["nicht mehr","-","لم يعد على الإطلاق","","مفردات","General","","","","kbk9-131"],
["nie","-","أبداً","","مفردات","Time","","","","kbk9-132"],
["oben","-","بالأعلى","","مفردات","General","","","","kbk9-133"],
["positiv","-","إيجابي","","صفة","Adjectives","","","","kbk9-134"],
["qm (Quadratmeter)","-","المتر المربع","","مفردات","General","","","","kbk9-135"],
["renoviert","-","مجدد - مصلح - مرمم","","صفة","Adjectives","","","","kbk9-136"],
["top","-","ممتاز، رائع","","صفة","Adjectives","","","","kbk9-137"],
["über (A. / D.)","-","عبر - فوق (وغير ملاصق)","","أداة","General","","","","kbk9-090"],
["ungefähr","-","تقريبا","","مفردات","General","","","","kbk9-138"],
["unter (A. / D.)","-","تحت","","أداة","General","","","","kbk9-091"],
["weit","-","واسع / بعيد","","صفة","Adjectives","","","","kbk9-139"],
["zentral","-","مركزي","","صفة","Adjectives","","","","kbk9-140"],
["ziehen","-","ينتقل إلى مسكن / يسحب","","فعل","Common Verbs","","","","kbk9-106"],
["zufrieden","-","راضي","","صفة","Adjectives","","","","kbk9-141"],
["zurzeit","-","في الوقت الحالي","","مفردات","Time","","","","kbk9-142"],
["zwischen (A. / D.)","-","بين","","أداة","General","","","","kbk9-094"],
["braun","-","بني","","صفة","Colors","","","","kbk9-143"],
["gelb","-","أصفر","","صفة","Colors","","","","kbk9-144"],
["grau","-","رمادي","","صفة","Colors","","","","kbk9-145"],
["lila","-","بنفسجي","","صفة","Colors","","","","kbk9-146"],
["orange","-","برتقالي","","صفة","Colors","","","","kbk9-147"],
["schwarz","-","أسود","","صفة","Colors","","","","kbk9-148"],
["weiß","-","أبيض","","صفة","Colors","","","","kbk9-149"],
["Arbeitszimmer","das","حجرة المكتب","","اسم","Home","","","Arbeitszimmer","kbk9-150"],
["Kinderzimmer","das","غرفة الأطفال","","اسم","Home","","","Kinderzimmer","kbk9-151"],
["Lieblingszimmer","das","الغرفة المفضلة","","اسم","Home","","","Lieblingszimmer","kbk9-152"],
["Wohnzimmer","das","غرفة المعيشة (الصالة)","","اسم","Home","","","Wohnzimmer","kbk9-153"],
["Schlafzimmer","das","غرفة النوم","","اسم","Home","","","Schlafzimmer","kbk9-154"]
];

const RAW_K10 = [
["betreuen","-","يشرف على","","فعل","Common Verbs","","","","kbk10-001"],
["fliegen","-","يطير / يسافر بالطائرة","","فعل","Common Verbs","","","","kbk10-002"],
["geben","-","يعطي","","فعل","Common Verbs","Der Arzt gibt Anweisungen.","الطبيب يعطي إرشادات.","","kbk10-003"],
["haben","-","يمتلك - عنده","هابن","فعل","Common Verbs","Ich habe einen Laptop.","لدي لابتوب.","","kbk10-004"],
["laufen","-","يجري - يسير","","فعل","Common Verbs","","","","kbk10-005"],
["malen","-","يلون - يطلي","","فعل","Common Verbs","","","","kbk10-006"],
["sich melden","-","يُبلغ - يجيب على التليفون","","فعل","Common Verbs","","","","kbk10-007"],
["mischen","-","يخلط","","فعل","Common Verbs","","","","kbk10-008"],
["nachfragen","-","يستفسر عن","","فعل","Common Verbs","","","","kbk10-009"],
["nehmen","-","يأخذ","","فعل","Common Verbs","Den Hustensaft müssen Sie abends nehmen.","يجب أن تتناول شراب السعال مساءً.","","kbk10-010"],
["segeln","-","يبحر","","فعل","Common Verbs","","","","kbk10-011"],
["sein","-","يكون","زاين","فعل","Common Verbs","Ich bin Mohammad.","أنا محمد.","","kbk10-012"],
["stattfinden","-","يُعقد - يُقام","","فعل","Common Verbs","","","","kbk10-013"],
["trainieren","-","يتمرن - يتدرب","","فعل","Common Verbs","","","","kbk10-014"],
["verbinden","-","يربط - يوصل - (تليفونيًا)","فيربندن","فعل","Common Verbs","Ich verbinde dich.","أنا أصلك بالهاتف.","","kbk10-015"],
["verdienen","-","يتقاضى أجرًا - يكتسب (مال)","","فعل","Common Verbs","","","","kbk10-016"],
["verkaufen","-","يبيع","","فعل","Common Verbs","","","","kbk10-017"],
["vorbei (sein)","-","ينقضي","","فعل","Common Verbs","","","","kbk10-018"],
["vorspielen","-","يؤدي (مشهد) - يعزف أمام - يدعي","","فعل","Common Verbs","","","","kbk10-019"],
["Angebot","das","العرض","","اسم","Work","","","Angebote","kbk10-020"],
["Ausland","das","الخارج (خارج البلاد)","","اسم","Travel","","","Ausland","kbk10-021"],
["Computerproblem","das","مشكلة في الكمبيوتر","","اسم","Tech","","","Computerprobleme","kbk10-022"],
["Ende","das","النهاية","","اسم","General","","","Enden","kbk10-023"],
["Festspiel","das","مهرجان - عرض احتفالي","","اسم","General","","","Festspiele","kbk10-024"],
["Internet","das","الانترنت","","اسم","Tech","","","Internet","kbk10-025"],
["Job-Portal","das","البوابة الالكترونية للتوظيف","","اسم","Work","","","Job-Portale","kbk10-026"],
["Karussell","das","أرجوحة الخيل في الملاهي","","اسم","General","","","Karusselle","kbk10-027"],
["Kaufhaus","das","متجر","","اسم","Shopping","","","Kaufhäuser","kbk10-028"],
["Kulturfestival","das","مهرجان ثقافي","","اسم","General","","","Kulturfestivals","kbk10-029"],
["Perfekt","das","زمن ماضي","","اسم","School","","","Perfekt","kbk10-030"],
["Profil","das","الشخصية - الصفات المميزة للشخص","","اسم","Work","","","Profile","kbk10-031"],
["Projekt","das","المشروع","","اسم","Work","","","Projekte","kbk10-032"],
["Semester","das","الثرم","","اسم","University","","","Semester","kbk10-033"],
["Studio","das","أستوديو","","اسم","University","","","Studios","kbk10-034"],
["Studium","das","الدراسة الجامعية","","اسم","University","","","Studien","kbk10-035"],
["Unicafé","das","مقهى الجامعة","","اسم","University","","","Unicafés","kbk10-036"],
["Anfang","der","البداية","","اسم","General","","","Anfänge","kbk10-037"],
["Anhang","der","ملحق - مرفق","","اسم","General","","","Anhänge","kbk10-038"],
["Anruf","der","مكالمة تليفونية","","اسم","General","","","Anrufe","kbk10-039"],
["Anschluss","der","وصلة - اتصال","","اسم","General","","","Anschlüsse","kbk10-040"],
["Arbeitsplatz","der","مكان العمل","","اسم","Work","","","Arbeitsplätze","kbk10-041"],
["Ehemann","der","الزوج","إيه مان","اسم","Family","","","Ehemänner","kbk10-042"],
["Ehefrau","die","الزوجة","إيه فراو","اسم","Family","","","Ehefrauen","kbk10-043"],
["Feierabend","der","نهاية الدوام","","اسم","Work","","","Feierabende","kbk10-044"],
["Händler","der","تاجر","","اسم","Work","","","Händler","kbk10-045"],
["Hotelchef","der","مدير الفندق","","اسم","Work","","","Hotelchefs","kbk10-046"],
["Job","der","الوظيفة","","اسم","Work","","","Jobs","kbk10-047"],
["Künstler","der","الفنان","","اسم","Work","","","Künstler","kbk10-048"],
["Professor","der","أستاذ جامعي","","اسم","University","","","Professoren","kbk10-049"],
["Punkt","der","نقطة - علامة - درجة","بونكت","اسم","School","","","Punkte","kbk10-050"],
["Saison-Job","der","وظيفة موسمية","","اسم","Work","","","Saison-Jobs","kbk10-051"],
["Segellehrer","der","مدرب إبحار","","اسم","Work","","","Segellehrer","kbk10-052"],
["Sekretär","der","السكرتير","","اسم","Work","","","Sekretäre","kbk10-053"],
["Spaziergang","der","التجول","","اسم","Daily","","","Spaziergänge","kbk10-054"],
["Statist","der","كومبارس","","اسم","Media","","","Statisten","kbk10-055"],
["Stollen","der","كعكة عيد الميلاد","","اسم","Food","","","Stollen","kbk10-056"],
["Tennisplatz","der","ساحة لعب التنس","","اسم","General","","","Tennisplätze","kbk10-057"],
["Unterricht","der","التدريس - المحاضرة","","اسم","School","","","Unterricht","kbk10-058"],
["Weihnachtsmarkt","der","سوق عيد الميلاد","","اسم","General","","","Weihnachtsmärkte","kbk10-059"],
["Zuschauer","der","المشاهد","","اسم","People","","","Zuschauer","kbk10-060"],
["Agentur für Arbeit","die","وكالة العمل والتشغيل","","اسم","Work","","","Agentur für Arbeit","kbk10-061"],
["Attraktion","die","الجذب - الشيء الجذاب","","اسم","General","","","Attraktionen","kbk10-062"],
["Aufgabe","die","الواجب - المهمة","","اسم","School","","","Aufgaben","kbk10-063"],
["Baustelle","die","موقع بناء أو إنشاءات","","اسم","Work","","","Baustellen","kbk10-064"],
["Bewerbung","die","التقدم بطلب على وظيفة","","اسم","Work","","","Bewerbungen","kbk10-065"],
["Bühne","die","خشبة المسرح","","اسم","General","","","Bühnen","kbk10-066"],
["Computerfirma","die","شركة كمبيوتر","","اسم","Work","","","Computerfirmen","kbk10-067"],
["Durchwahl","die","الاتصال المباشر","","اسم","Work","","","Durchwahlen","kbk10-068"],
["Heimat","die","الموطن","","اسم","General","","","Heimat","kbk10-069"],
["Karriere","die","مسيرة مهنية ناجحة","","اسم","Work","","","Karrieren","kbk10-070"],
["Kursstatistik","die","احصائية في الدورة التعليمية","","اسم","School","","","Kursstatistiken","kbk10-071"],
["Liste","die","قائمة","","اسم","General","","","Listen","kbk10-072"],
["Nachrichten","die","الأخبار (النشرة)","","اسم","Media","","","Nachrichten","kbk10-073"],
["Oper","die","الأوبرا","","اسم","General","","","Opern","kbk10-074"],
["Ortsveränderung","die","تغيير الموقع","","اسم","General","","","Ortsveränderungen","kbk10-075"],
["Prüfung","die","الامتحان","","اسم","School","","","Prüfungen","kbk10-076"],
["Radiosendung","die","برنامج راديو","","اسم","Media","","","Radiosendungen","kbk10-077"],
["Statistik","die","الاحصائية","","اسم","School","","","Statistiken","kbk10-078"],
["Stelle","die","الوظيفة","","اسم","Work","","","Stellen","kbk10-079"],
["Veranstaltung","die","فعالية - حدث","","اسم","General","","","Veranstaltungen","kbk10-080"],
["Ware","die","البضاعة","","اسم","Shopping","","","Waren","kbk10-081"],
["Werkstatt","die","ورشة","","اسم","Work","","","Werkstätten","kbk10-082"],
["arbeitslos","-","عاطل - بدون عمل","","صفة","Adjectives","","","","kbk10-083"],
["beide","-","كلا - كلاهما","","مفردات","General","","","","kbk10-084"],
["berühmt","-","مشهور","","صفة","Adjectives","","","","kbk10-085"],
["besetzt","-","مشغول","","صفة","Adjectives","","","","kbk10-086"],
["bestimmt","-","محدد - بالتحديد","بشتمت","صفة","Adjectives","Bestimmt!","بالتأكيد!","","kbk10-087"],
["durch","-","من خلال","دورش","أداة","General","Durch die Stadt.","من خلال المدينة.","","kbk10-088"],
["ebenso","-","بالمثل - كذلك","","مفردات","General","","","","kbk10-089"],
["eilig","-","مستعجل","","صفة","Adjectives","","","","kbk10-090"],
["fleißig","-","مجتهد","","صفة","Adjectives","","","","kbk10-091"],
["freundlich","-","لطيف - ودود","","صفة","Adjectives","","","","kbk10-092"],
["früher","-","سابقًا","","مفردات","Time","","","","kbk10-093"],
["her","-","هنا - إلى هنا","","مفردات","General","","","","kbk10-094"],
["insgesamt","-","إجمالًا","","مفردات","General","","","","kbk10-095"],
["kaum","-","تقريبًا لا - بالكاد","","مفردات","General","","","","kbk10-096"],
["leer","-","فارغ","","صفة","Adjectives","","","","kbk10-097"],
["letzt-","-","الماضي","","صفة","Adjectives","","","","kbk10-098"],
["mal","-","مرة","","مفردات","General","","","","kbk10-099"],
["normal","-","عادي","","صفة","Adjectives","","","","kbk10-100"],
["nur noch","-","ما زال فقط","","مفردات","General","","","","kbk10-101"],
["wie bitte","-","عفوا؟","","مفردات","General","","","","kbk10-102"],
["wirklich","-","حقيقي - واقعي","فيركلِش","مفردات","General","Wirklich?","حقًا؟","","kbk10-103"]
];
/* ===== DM-ACTIVE-BANK-END ===== */

/* ============ الجمع الكامل لكل اسم "De|art" -> الجمع ============ */
const PLURAL_A = {
"Freund|der":"Freunde","Straße|die":"Straßen","Land|das":"Länder","Arbeiter|der":"Arbeiter","Information|die":"Informationen","Mädchen|das":"Mädchen","Name|der":"Namen","Karte|die":"Karten","Bus|der":"Busse","Klub|der":"Klubs","Kurs|der":"Kurse","Krokodil|das":"Krokodile","Wolf|der":"Wölfe","Thema|das":"Themen","Läufer|der":"Läufer","Tür|die":"Türen","Mann|der":"Männer","Wort|das":"Wörter","Apfel|der":"Äpfel","Kollege|der":"Kollegen","Tomate|die":"Tomaten","Student|der":"Studenten","Schule|die":"Schulen","Buch|das":"Bücher","Räuber|der":"Räuber","Bett|das":"Betten","Öl|das":"Öle","Morgen|der":"Morgen",
"Befinden|das":"Befinden","Butterbrot|das":"Butterbrote","Gespräch|das":"Gespräche","Handtuch|das":"Handtücher","Interview|das":"Interviews","Kursplakat|das":"Kursplakate","Redemittel|das":"Redemittel","Telefon|das":"Telefone","Verb|das":"Verben","Würstchen|das":"Würstchen","Würstel|das":"Würstel","W-Wort|das":"W-Wörter","Dialog|der":"Dialoge","Kindergarten|der":"Kindergärten","Koffer|der":"Koffer","Nachname|der":"Nachnamen","Punkt|der":"Punkte","Reiseführer|der":"Reiseführer","Text|der":"Texte","Unterstrich|der":"Unterstriche","Vorname|der":"Vornamen","Kranke|der":"Kranken","Antwort|die":"Antworten","Autobahn|die":"Autobahnen","E-Mail-Adresse|die":"E-Mail-Adressen","Entschuldigung|die":"Entschuldigungen","Flasche|die":"Flaschen","Nudel|die":"Nudeln","Person|die":"Personen","Reiseführerin|die":"Reiseführerinnen","Situation|die":"Situationen","Sprache|die":"Sprachen","Stadt|die":"Städte","Universität|die":"Universitäten","Tabelle|die":"Tabellen","Herkunft|die":"Herkünfte","Telefonnummer|die":"Telefonnummern","Handynummer|die":"Handynummern","Frau|die":"Frauen","Wörter|die":"Wörter","Kursbuch|das":"Kursbücher","Übungsbuch|das":"Übungsbücher","Testheft|das":"Testhefte","Aufsatz|der":"Aufsätze",
"Auto|das":"Autos","Beispiel|das":"Beispiele","Café|das":"Cafés","Formular|das":"Formulare","Foto|das":"Fotos","Geburtsdatum|das":"Geburtsdaten","Geld|das":"Gelder","Glas|das":"Gläser","Hobby|das":"Hobbys","Jahr|das":"Jahre","Kapitel|das":"Kapitel","Kino|das":"Kinos","Krankenhaus|das":"Krankenhäuser","Medikament|das":"Medikamente","Museum|das":"Museen","Restaurant|das":"Restaurants","Schwimmbad|das":"Schwimmbäder","Seminar|das":"Seminare","Stadion|das":"Stadien","Taxi|das":"Taxis","Theater|das":"Theater","Wochenende|das":"Wochenenden","Wörterbuch|das":"Wörterbücher","Zimmer|das":"Zimmer","Abend|der":"Abende","Beruf|der":"Berufe","Club|der":"Clubs","Familienname|der":"Familiennamen","Geburtsort|der":"Geburtsorte","Kommentar|der":"Kommentare","Kursraum|der":"Kursräume","Lernwortschatz|der":"Lernwortschätze","Moment|der":"Momente","Nachmittag|der":"Nachmittage","Patient|der":"Patienten","Platz|der":"Plätze","Schlüssel|der":"Schlüssel","Sportclub|der":"Sportclubs","Stift|der":"Stifte","Tag|der":"Tage","Termin|der":"Termine","Wochentag|der":"Wochentage","Wohnort|der":"Wohnorte","Arzt|der":"Ärzte","Koch|der":"Köche","Architekt|der":"Architekten","Elektriker|der":"Elektriker","Erzieher|der":"Erzieher","Friseur|der":"Friseure","Handwerker|der":"Handwerker","Informatiker|der":"Informatiker","Ingenieur|der":"Ingenieure","Journalist|der":"Journalisten","Jurist|der":"Juristen","Kellner|der":"Kellner","Krankenpfleger|der":"Krankenpfleger","Lehrer|der":"Lehrer","Mechaniker|der":"Mechaniker","Polizist|der":"Polizisten","Taxifahrer|der":"Taxifahrer","Verkäufer|der":"Verkäufer","Fußball|der":"Fußbälle","Basketball|der":"Basketbälle","Samstag|der":"Samstage","Sonntag|der":"Sonntage","Montag|der":"Montage","Dienstag|der":"Dienstage","Mittwoch|der":"Mittwoche","Donnerstag|der":"Donnerstage","Freitag|der":"Freitage","Frühling|der":"Frühlinge","Sommer|der":"Sommer","Herbst|der":"Herbste","Winter|der":"Winter","Fahrrad|das":"Fahrräder","Flugzeug|das":"Flugzeuge","Motorrad|das":"Motorräder","Schiff|das":"Schiffe","Straßenbahn|die":"Straßenbahnen","S-Bahn|die":"S-Bahnen","U-Bahn|die":"U-Bahnen","Adresse|die":"Adressen","Angabe|die":"Angaben","Anmeldung|die":"Anmeldungen","E-Mail|die":"E-Mails","Farbe|die":"Farben","Firma|die":"Firmen","Form|die":"Formen","Frage|die":"Fragen","Freundin|die":"Freundinnen","Hausnummer|die":"Hausnummern","Lernkarte|die":"Lernkarten","Leute|die":"Leute","Möglichkeit|die":"Möglichkeiten","Notiz|die":"Notizen","Postleitzahl|die":"Postleitzahlen","Rechnung|die":"Rechnungen","Seite|die":"Seiten","Sensation|die":"Sensationen","Spaghetti|die":"Spaghetti","Spritze|die":"Spritzen","Stunde|die":"Stunden","Tablette|die":"Tabletten","Verabredung|die":"Verabredungen","Woche|die":"Wochen","Zeichnung|die":"Zeichnungen","Million|die":"Millionen","Milliarde|die":"Milliarden","Satzmelodie|die":"Satzmelodien","Endung|die":"Endungen","Kollegin|die":"Kolleginnen","Artikelbild|das":"Artikelbilder"
};
const PLURAL_B = {
"Bild|das":"Bilder","Ding|das":"Dinge","Event|das":"Events","Haus|das":"Häuser","Hotel|das":"Hotels","Konzert|das":"Konzerte","Konzerthaus|das":"Konzerthäuser","Mal|das":"Male","Meer|das":"Meere","Orchester|das":"Orchester","Plakat|das":"Plakate","Rathaus|das":"Rathäuser","Requiem|das":"Requiems","Symbol|das":"Symbole","Ticket|das":"Tickets","Ziel|das":"Ziele","Festival|das":"Festivals","Arm|der":"Arme","Bahnhof|der":"Bahnhöfe","Besucher|der":"Besucher","Chor|der":"Chöre","Film|der":"Filme","Filmfan|der":"Filmfans","Fluss|der":"Flüsse","Gast|der":"Gäste","Hafen|der":"Häfen","Imperativ|der":"Imperative","Konsonant|der":"Konsonanten","Markt|der":"Märkte","Mensch|der":"Menschen","Meter|der":"Meter","Monat|der":"Monate","Ort|der":"Orte","Park|der":"Parks","Plan|der":"Pläne","Regisseur|der":"Regisseure","Satz|der":"Sätze","Schauspieler|der":"Schauspieler","Solist|der":"Solisten","Star|der":"Stars","Start|der":"Starts","Test|der":"Tests","Tisch|der":"Tische","Lampe|die":"Lampen","Turm|der":"Türme","Vokal|der":"Vokale","Weg|der":"Wege","Zug|der":"Züge","See|der":"Seen","Ausstellung|die":"Ausstellungen","Bauzeit|die":"Bauzeiten","Bildgeschichte|die":"Bildgeschichten","Brücke|die":"Brücken","Fahrkarte|die":"Fahrkarten","Gruppe|die":"Gruppen","Jahreszeit|die":"Jahreszeiten","Kirche|die":"Kirchen","Konzertkarte|die":"Konzertkarten","Kosten|die":"Kosten","Kunsthalle|die":"Kunsthallen","Lösung|die":"Lösungen","Mitte|die":"Mitten","Position|die":"Positionen","Produktion|die":"Produktionen","Stadttour|die":"Stadttouren","Station|die":"Stationen","Taxifahrt|die":"Taxifahrten","Wegbeschreibung|die":"Wegbeschreibungen","Welt|die":"Welten","See|die":"Seen",
"Fleisch|das":"Fleisch","Obst|das":"Obst","Gemüse|das":"Gemüse","Abendessen|das":"Abendessen","Brot|das":"Brote","Brötchen|das":"Brötchen","Dessert|das":"Desserts","Ei|das":"Eier","Essen|das":"Essen","Fett|das":"Fette","Fischgericht|das":"Fischgerichte","Frühstück|das":"Frühstücke","Gericht|das":"Gerichte","Geschäft|das":"Geschäfte","Getränk|das":"Getränke","Hähnchen|das":"Hähnchen","Huhn|das":"Hühner","Lebensmittel|das":"Lebensmittel","Maß|das":"Maße","Mittagessen|das":"Mittagessen","Müsli|das":"Müslis","Paar|das":"Paare","Salz|das":"Salze","Stück|das":"Stücke","Sushi|das":"Sushis","Team|das":"Teams","Joghurt|der":"Joghurts","Keks|der":"Kekse","Hahn|der":"Hähne","Becher|der":"Becher","Cent|der":"Cents","Champignon|der":"Champignons","Chef|der":"Chefs","Döner|der":"Döner","Einkauf|der":"Einkäufe","Einkaufswagen|der":"Einkaufswagen","Einkaufszettel|der":"Einkaufszettel","Kassenzettel|der":"Kassenzettel","Emmentaler|der":"Emmentaler","Essig|der":"Essige","Fisch|der":"Fische","Kaffee|der":"Kaffees","Käse|der":"Käse","Kuchen|der":"Kuchen","Mittag|der":"Mittage","Orangensaft|der":"Orangensäfte","Preis|der":"Preise","Saft|der":"Säfte","Salat|der":"Salate","Schinken|der":"Schinken","Spaß|der":"Späße","Supermarkt|der":"Supermärkte","Tee|der":"Tees","Altstadt|die":"Altstädte","Arbeit|die":"Arbeiten","Arbeitszeit|die":"Arbeitszeiten","Assoziation|die":"Assoziationen","Bäckerei|die":"Bäckereien","Banane|die":"Bananen","Birne|die":"Birnen","Dose|die":"Dosen","Einladung|die":"Einladungen","Grillparty|die":"Grillpartys","Gurke|die":"Gurken","Henne|die":"Hennen","Kantine|die":"Kantinen","Kartoffel|die":"Kartoffeln","Limonade|die":"Limonaden","Mahlzeit|die":"Mahlzeiten","Marmelade|die":"Marmeladen","Methode|die":"Methoden","Metzgerei|die":"Metzgereien","Mindmap|die":"Mindmaps","Muttersprache|die":"Muttersprachen","Nachricht|die":"Nachrichten","Olive|die":"Oliven","Packung|die":"Packungen","Pizza|die":"Pizzen","Pommes frites|die":"Pommes frites","Schokolade|die":"Schokoladen","Suppe|die":"Suppen","Tüte|die":"Tüten","Uhr|die":"Uhren","Verpackung|die":"Verpackungen","Vorliebe|die":"Vorlieben","Wortgruppe|die":"Wortgruppen","Wurst|die":"Würste","Zeit|die":"Zeiten","Zwiebel|die":"Zwiebeln","Cola|die":"Colas",
"Baby|das":"Babys","Büro|das":"Büros","Gästebuch|das":"Gästebücher","Kind|das":"Kinder","Modalverb|das":"Modalverben","Problem|das":"Probleme","Pronomen|das":"Pronomen","Satzende|das":"Satzenden","Saxofon|das":"Saxofone","Spiel|das":"Spiele","Telefongespräch|das":"Telefongespräche","Training|das":"Trainings","Viertel|das":"Viertel","Alltag|der":"Alltage","Ball|der":"Bälle","Eintrag|der":"Einträge","Englisch-Test|der":"Englisch-Tests","Geburtstag|der":"Geburtstage","Hamster|der":"Hamster","Hund|der":"Hunde","Junge|der":"Jungen","Kalender|der":"Kalender","Kunde|der":"Kunden","Mathe-Test|der":"Mathe-Tests","Sonntagnachmittag|der":"Sonntagnachmittage","Sprachkurs|der":"Sprachkurse","Stapel|der":"Stapel","Techniker|der":"Techniker","Vater|der":"Väter","Verwandte|der":"Verwandten","Großvater|der":"Großväter","Opa|der":"Opas","Sohn|der":"Söhne","Bruder|der":"Brüder","Enkel|der":"Enkel","Ehemann|der":"Ehemänner","Onkel|der":"Onkel","Neffe|der":"Neffen","Cousin|der":"Cousins","Aussage|die":"Aussagen","Bar|die":"Bars","Besprechung|die":"Besprechungen","Bibliothek|die":"Bibliotheken","Familie|die":"Familien","Fantasie|die":"Fantasien","Geige|die":"Geigen","halbe Stunde|die":"halbe Stunden","Hausaufgabe|die":"Hausaufgaben","Höflichkeit|die":"Höflichkeiten","Homepage|die":"Homepages","Idee|die":"Ideen","Maus|die":"Mäuse","Mensa|die":"Mensen","Minute|die":"Minuten","Musikschule|die":"Musikschulen","Party|die":"Partys","Praxis|die":"Praxen","Regel|die":"Regeln","Rollenkarte|die":"Rollenkarten","Satzklammer|die":"Satzklammern","Sekunde|die":"Sekunden","Sprachschule|die":"Sprachschulen","Großmutter|die":"Großmütter","Oma|die":"Omas","Mutter|die":"Mütter","Tochter|die":"Töchter","Schwester|die":"Schwestern","Enkelin|die":"Enkelinnen","Ehefrau|die":"Ehefrauen","Tante|die":"Tanten","Nichte|die":"Nichten","Cousine|die":"Cousinen","Eltern|die":"Eltern","Großeltern|die":"Großeltern","Geschwister|die":"Geschwister","Kinder|die":"Kinder","Enkelkinder|die":"Enkelkinder","Verwandten|die":"Verwandten","Eheleute|die":"Eheleute","Tageszeit|die":"Tageszeiten","Tour|die":"Touren","Trompete|die":"Trompeten","Uhrzeit|die":"Uhrzeiten","Uni|die":"Unis","Verspätung|die":"Verspätungen","Zeitangabe|die":"Zeitangaben","Zeitung|die":"Zeitungen","Grüße|die":"Grüße","Theater-Festival|das":"Theater-Festivals"
};
/* K6/K7 image packets. Keys are article-qualified for the same reason as
   PLURAL_A/B: bare "Bank|die" cannot represent both printed meanings, so the
   two "die Bank" rows carry their plural explicitly on the row instead. */
const PLURAL_K67 = {
"Beisl|das":"Beisl","Datum|das":"Daten","Double Feature|das":"Double Features","Eis|das":"","Ereignis|das":"Ereignisse","Fest|das":"Feste",
"Fitness-Studio|das":"Fitness-Studios","Fußballspiel|das":"Fußballspiele","Geschenk|das":"Geschenke","Kaffeehaus|das":"Kaffeehäuser","Lokal|das":"Lokale","Messer|das":"Messer",
"Open-Air-Kino|das":"Open-Air-Kinos","Picknick|das":"Picknicks","Programm|das":"Programme","Rätselbild|das":"Rätselbilder","Schnitzel|das":"Schnitzel","Trinkgeld|das":"Trinkgelder",
"Wetter|das":"Wetter","Ausflug|der":"Ausflüge","Beginn|der":"","Besuch|der":"Besuche","Betreff|der":"Betreffe","Biergarten|der":"Biergärten",
"Durst|der":"","Eintritt|der":"Eintritte","Franken|der":"Franken","Halbmarathon|der":"Halbmarathons","Hunger|der":"","Konzertbeginn|der":"",
"Löffel|der":"Löffel","Marathon|der":"Marathons","Regen|der":"Regen","Ski|der":"Ski","Spielplatz|der":"Spielplätze","Teil|der":"Teile",
"Teller|der":"Teller","Treffpunkt|der":"Treffpunkte","Überraschungstag|der":"Überraschungstage","Sandwich|der":"Sandwichs","Salami|die":"Salamis","Aktivität|die":"Aktivitäten",
"Anmeldung|die":"Anmeldungen","Anrede|die":"Anreden","Anzeige|die":"Anzeigen","Apfelsaftschorle|die":"Apfelsaftschorlen","Apfelschorle|die":"Apfelschorlen","Atmosphäre|die":"","Bank|die":"Bänke",
"Bestellung|die":"Bestellungen","Einladungs-Mail|die":"Einladungs-Mails","Fahrradtour|die":"Fahrradtouren","Freizeitaktivität|die":"Freizeitaktivitäten","Gabel|die":"Gabeln","Karte|die":"Karten",
"Kneipe|die":"Kneipen","Beiz|die":"Beizen","Kultur-Nacht|die":"Kultur-Nächte","Lust|die":"","Mail|die":"Mails","Museumsnacht|die":"Museumsnächte",
"Nacht|die":"Nächte","Natur|die":"","Ordinalzahl|die":"Ordinalzahlen","Pantomime|die":"","Pommes|die":"Pommes","Präposition|die":"Präpositionen",
"Selbstbedienung|die":"","Serviette|die":"Servietten","Sonne|die":"","Speisekarte|die":"Speisekarten","Strandbar|die":"Strandbars","Tasse|die":"Tassen",
"Tomatensuppe|die":"Tomatensuppen","Überraschung|die":"Überraschungen","Fernsehen|das":"","Gesprächsthema|das":"Gesprächsthemen","Jahrestreffen|das":"Jahrestreffen","Konto|das":"Konten",
"Leben|das":"Leben","Lied|das":"Lieder","Mitglied|das":"Mitglieder","Netz|das":"","Paket|das":"Pakete","Passwort|das":"Passwörter",
"Praktikum|das":"Praktika","Sommerfest|das":"Sommerfeste","Sprachinstitut|das":"Sprachinstitute","WLAN|das":"","Wortinnere|das":"","Absender|der":"Absender",
"Akku|der":"Akkus","Arbeitstag|der":"","Aufzug|der":"Aufzüge","Automat|der":"Automaten","Bäcker|der":"Bäcker","Bericht|der":"Berichte",
"Blog|der":"Blogs","Brief|der":"Briefe","Briefstandard|der":"Briefstandards","Drucker|der":"Drucker","Empfänger|der":"Empfänger","Fehler|der":"Fehler",
"Hausmeister|der":"Hausmeister","Kontakt|der":"Kontakte","Kundenbesuch|der":"Kundenbesuche","Mist|der":"","Mitarbeiter|der":"Mitarbeiter","Nachbar|der":"Nachbarn",
"Silbenanfang|der":"Silbenanfänge","Small Talk|der":"Small Talks","Stadtpark|der":"Stadtparks","Ticketkauf|der":"Ticketkäufe","Urlaub|der":"Urlaube","Wortanfang|der":"Wortanfänge",
"Zahnarzt|der":"Zahnärzte","Zufall|der":"Zufälle","Erwachsene|der":"Erwachsenen","Anredeformel|die":"Anredeformeln","Aussprache|die":"","Computerarbeit|die":"",
"Dame|die":"Damen","Datei|die":"Dateien","Grußformel|die":"Grußformeln","Kontonummer|die":"Kontonummern","Krankheit|die":"Krankheiten","Kreditkarte|die":"Kreditkarten",
"Kurzform|die":"Kurzformen","Medien|die":"Medien","Meisten|die":"Meisten","Mittagspause|die":"Mittagspausen","Musikgruppe|die":"Musikgruppen","Ortsangabe|die":"Ortsangaben",
"Pause|die":"Pausen","Politik|die":"","Post|die":"","Präsentation|die":"Präsentationen","Reihenfolge|die":"Reihenfolgen","Religion|die":"Religionen",
"Serie|die":"Serien","Spezialität|die":"Spezialitäten","Unterschrift|die":"Unterschriften","Zahnärztin|die":"Zahnärztinnen"
};
/* Kapitel 8 plurals printed on the health vocabulary sheets. */
const PLURAL_K8 = {
"Auge|das":"Augen","Bein|das":"Beine","Gehirn|das":"Gehirne","Gelenk|das":"Gelenke","Gewebe|das":"Gewebe","Herz|das":"Herzen","Immunsystem|das":"Immunsysteme","Krankenhaus|das":"Krankenhäuser","Ohr|das":"Ohren","Organ|das":"Organe","Symptom|das":"Symptome","Virus|das/der":"Viren",
"Arm|der":"Arme","Arzt|der":"Ärzte","Blutdruck|der":"Blutdrücke","Darm|der":"Därme","Durchfall|der":"Durchfälle","Finger|der":"Finger","Fuß|der":"Füße","Herzinfarkt|der":"Herzinfarkte","Husten|der":"Husten","Knochen|der":"Knochen","Körper|der":"Körper","Krankenwagen|der":"Krankenwagen","Magen|der":"Mägen","Mund|der":"Münder","Muskel|der":"Muskeln","Nerv|der":"Nerven","Notfall|der":"Notfälle","Patient|der":"Patienten","Rücken|der":"Rücken","Schlaganfall|der":"Schlaganfälle","Schmerz|der":"Schmerzen","Tumor|der":"Tumoren","Ultraschall|der":"Ultraschalle","Zahn|der":"Zähne","Zeh|der":"Zehen",
"Allergie|die":"Allergien","Angst|die":"Ängste","Ansteckung|die":"Ansteckungen","Arterie|die":"Arterien","Ärztin|die":"Ärztinnen","Bakterie|die":"Bakterien","Bandscheibe|die":"Bandscheiben","Behandlung|die":"Behandlungen","Blutuntersuchung|die":"Blutuntersuchungen","Depression|die":"Depressionen","Desinfektion|die":"Desinfektionen","Diagnose|die":"Diagnosen","Entzündung|die":"Entzündungen","Epidemie|die":"Epidemien","Erkältung|die":"Erkältungen","Grippe|die":"Grippen","Hand|die":"Hände","Haut|die":"Häute","Impfung|die":"Impfungen","Infektion|die":"Infektionen","Klinik|die":"Kliniken","Krankheit|die":"Krankheiten","Leber|die":"Lebern","Lumbalbandscheibe|die":"Lumbalbandscheiben","Lunge|die":"Lungen","Narbe|die":"Narben","Nase|die":"Nasen","Niere|die":"Nieren","Operation|die":"Operationen","Pandemie|die":"Pandemien","Physiotherapie|die":"Physiotherapien","Psychotherapie|die":"Psychotherapien","Röntgenaufnahme|die":"Röntgenaufnahmen","Schulter|die":"Schultern","Schwellung|die":"Schwellungen","Sehne|die":"Sehnen","Spritze|die":"Spritzen","Tablette|die":"Tabletten","Therapie|die":"Therapien","Überdosierung|die":"Überdosierungen","Urinprobe|die":"Urinproben","Vene|die":"Venen","Wunde|die":"Wunden","Zelle|die":"Zellen","Zunge|die":"Zungen","Prävention|die":"Präventionen",
"Bett|das":"Betten","Ergebnis|das":"Ergebnisse","Experiment|das":"Experimente","Fenster|das":"Fenster","Gebot|das":"Gebote","Gesicht|das":"Gesichter","Haar|das":"Haare","Hausmittel|das":"Hausmittel","Knie|das":"Knie","Kompositum|das":"Komposita","Labor|das":"Labore","Pflaster|das":"Pflaster","Rezept|das":"Rezepte","Suppenhuhn|das":"Suppenhühner","Verbot|das":"Verbote",
"Arztbesuch|der":"Arztbesuche","Ausdruck|der":"Ausdrücke","Comic|der":"Comics","Doktor|der":"Doktoren","Forumsbeitrag|der":"Forumsbeiträge","Hustensaft|der":"Hustensäfte","Kontext|der":"Kontexte","Kopf|der":"Köpfe","Körperteil|der":"Körperteile","Laborant|der":"Laboranten","Notarzt|der":"Notärzte","Physiotherapeut|der":"Physiotherapeuten","Saft|der":"Säfte","Sportler|der":"Sportler","Sportschuh|der":"Sportschuhe","Therapeut|der":"Therapeuten","Tipp|der":"Tipps","Tropfen|der":"Tropfen","Unfall|der":"Unfälle","Verband|der":"Verbände","Zettel|der":"Zettel","Verletzte|der/die":"Verletzten","Bauch|der":"Bäuche","Hals|der":"Hälse","Mond|der":"Monde",
"Anweisung|die":"Anweisungen","Apotheke|die":"Apotheken","App|die":"Apps","Aufforderung|die":"Aufforderungen","Bauchschmerzen|die":"Bauchschmerzen","Bitte|die":"Bitten","Chips|die":"Chips","Erlaubnis|die":"Erlaubnisse","Fitness-App|die":"Fitness-Apps","Größe|die":"Größen","Halsschmerzen|die":"Halsschmerzen","Hilfe|die":"Hilfen","Hühnersuppe|die":"Hühnersuppen","Kontrolle|die":"Kontrollen","Kopfschmerzen|die":"Kopfschmerzen","Nelke|die":"Nelken","Rolle|die":"Rollen","Rückenschmerzen|die":"Rückenschmerzen","Salbe|die":"Salben","Schlaftablette|die":"Schlaftabletten","Sprachnachricht|die":"Sprachnachrichten","Strategie|die":"Strategien","Süßigkeit|die":"Süßigkeiten","Tafel|die":"Tafeln","Übung|die":"Übungen","Zahnschmerzen|die":"Zahnschmerzen"
};
const PLURAL = Object.assign({},PLURAL_A,PLURAL_B,PLURAL_K67,PLURAL_K8);
/* Word -> sheet image (only for words added from the doutsch sheets; others have none) */
const WORD_IMG = {
"gut|-":"img/words/6.jpeg","langsam|-":"img/words/6.jpeg","minus|-":"img/words/6.jpeg",
"guten Morgen|-":"img/words/7.jpeg","guten Tag|-":"img/words/7.jpeg","guten Abend|-":"img/words/7.jpeg",
"hallo|-":"img/words/7.jpeg","auf Wiedersehen|-":"img/words/7.jpeg","gute Nacht|-":"img/words/7.jpeg",
"tschüs|-":"img/words/7.jpeg","ciao|-":"img/words/7.jpeg","bis bald|-":"img/words/7.jpeg",
"wie geht's?|-":"img/words/7.jpeg",
"eigene|-":"img/words/9.jpeg","pro|-":"img/words/9.jpeg","von ... bis|-":"img/words/9.jpeg",
"einhundert|-":"img/words/9.jpeg","eintausend|-":"img/words/9.jpeg",
"single|-":"img/words/10.jpeg",
"kreisen über|-":"img/words/11.jpeg","Theater-Festival|das":"img/words/11.jpeg",
"bis zu|-":"img/words/12.jpeg","dies-|-":"img/words/12.jpeg","erst-|-":"img/words/12.jpeg",
"auf Wiederhören|-":"img/words/25.jpeg","Liebe Grüße|-":"img/words/25.jpeg"
};
/* ============ KAPITEL ============ */
const KAPITEL = [
{id:"K0",name:"Einführung – مقدمة",icon:"🌟"},
{id:"K1",name:"Kapitel 1 – Guten Tag",icon:"👋"},
{id:"K2",name:"Kapitel 2 – Freunde und Kollegen",icon:"👥"},
{id:"K3",name:"Kapitel 3 – In Hamburg",icon:"🏙️"},
{id:"K4",name:"Kapitel 4 – Guten Appetit",icon:"🍽️"},
{id:"K5",name:"Kapitel 5 – Alltag und Familie",icon:"🏠"},
{id:"K6",name:"Kapitel 6 – Zeit mit Freunden",icon:"🎉"},
{id:"K7",name:"Kapitel 7 – Arbeitsalltag",icon:"💼"},
{id:"K8",name:"Kapitel 8 – Fit und gesund",icon:"💪"},
{id:"K9",name:"Kapitel 9 – Meine Wohnung",icon:"🏠"},
{id:"K10",name:"Kapitel 10 – Studium und Beruf",icon:"🎓"},
{id:"KX",name:"➕ كلماتي المضافة",icon:"⭐"}
];
function kapName(k){
  /* KAPITEL is static: index once, O(1) per card instead of O(K) find.
     Called per card across vocab/sentences/verbs/grammar renders. */
  function kapLoc(nm){try{if(typeof uilang==="function"&&uilang()!=="ar"&&typeof t==="function"){nm=String(nm).replace("➕ كلماتي المضافة","➕ "+t("sc_kap_my")).replace("– مقدمة","– Intro");}}catch(e){}return nm;}
  try{
    let m=kapName._m;
    if(!m){ m=new Map(); try{KAPITEL.forEach(x=>m.set(x.id,x));}catch(e){} kapName._m=m; }
    const f=m.get(k);
    return f?kapLoc(f.icon+" "+f.id+" • "+f.name):k||"";
  }catch(e){
    const f=KAPITEL.find(x=>x.id===k);return f?kapLoc(f.icon+" "+f.id+" • "+f.name):k||"";
  }
}
/* الصيغ الكاملة: der Tisch / die Tische */
function fullDe(w){return (w.art!=="-"?w.art+" ":"")+w.de;}
function pluralFull(w){if(!w.plural)return "";var p=String(w.plural);if(/^(der|die|das)\s/.test(p))return p;return ((w.art&&w.art!=="-"?w.art+" ":"")+p);}
/* Type normalization: source records use English types ("noun"); older views
   compared against Arabic ("اسم"). Accept both so noun plurals display. */
function isNounType(t){return t==="noun"||t==="اسم";}
function wordById(id){
  /* Indexed lookup: the old version concatenated the whole bank
     (VOCAB.concat(customWords)) on EVERY call — O(W) alloc + O(W) scan per
     call, and callers invoke it per list item (sentences filter, detail
     opens). The Map stores live object references, so in-place edits stay
     visible; it rebuilds only when membership can change (custom-words
     array identity or length, i.e. add/remove/import/identity switch). */
  try{
    const cw=(typeof S!=="undefined"&&S&&S.customWords)||[];
    let c=wordById._c;
    if(!c||c.cw!==cw||c.n!==(cw.length+(typeof VOCAB!=="undefined"?VOCAB.length:0))){
      const m=new Map();
      try{
        if(typeof VOCAB!=="undefined")VOCAB.forEach(w=>{if(w&&w.id)m.set(w.id,w);});
        /* Bank wins on id collision (same order as VOCAB.concat(custom).find). */
        cw.forEach(w=>{if(w&&w.id&&!m.has(w.id))m.set(w.id,w);});
      }catch(e){}
      c={cw:cw,n:(cw.length+(typeof VOCAB!=="undefined"?VOCAB.length:0)),m:m};
      wordById._c=c;
    }
    return c.m.get(id);
  }catch(e){
    return allWords().find(w=>w.id===id);
  }
}
function pluralDistractors(w){
  const correct=pluralFull(w);
  const bare=String(w.plural||"").replace(/^(der|die|das)\s+/,"");
  const set=[correct,"die "+w.de,((w.art==="der"?"die":"der")+" "+bare),("das "+bare)];
  const uniq=[];set.forEach(s=>{if(uniq.indexOf(s)<0)uniq.push(s);});
  let i=0;while(uniq.length<4){i++;const cand=("die "+w.de+(i===1?"en":(i===2?"e":"er")));if(uniq.indexOf(cand)<0)uniq.push(cand);}
  return shuffle(uniq.slice(0,4));
}
/* مولّد الأمثلة: مثال فريد لكل كلمة — سياق حقيقي مناسب لمستوى A1/A2 مع ترجمة عربية.
   حتمي (نفس الناتج كل مرة): الاختيار بهاش الكلمة + رقمها، والجملة تحتوي الكلمة نفسها فلا تطابق أبدًا. */
function hashStr(s){let h=0;for(let i=0;i<s.length;i++){h=((h*31)+s.charCodeAt(i))|0;}return h<0?-h:h;}
function artAkk(a){return a==="der"?"den":a;}
function artDat(a){return a==="der"?"dem":a==="die"?"der":a==="das"?"dem":a;}
function meinDat(a){return a==="der"?"meinem":a==="die"?"meiner":"meinem";}
function capA(a){return a.charAt(0).toUpperCase()+a.slice(1);}
const ADV_AR={heute:"اليوم",morgen:"غدًا",jetzt:"الآن",oft:"غالبًا",gern:"بسرور","jeden Tag":"كل يوم",gestern:"أمس",schon:"من قبل","am Sonntag":"يوم الأحد"};
function fillTpl(t,c,adv,advAr){return t.split("{A}").join(capA(c.art)).split("{art}").join(c.art).split("{akk}").join(artAkk(c.art)).split("{dat}").join(artDat(c.art)).split("{datMein}").join(meinDat(c.art)).split("{de}").join(c.de).split("{ar}").join(c.ar).split("{adv}").join(adv||"").split("{advAr}").join(advAr||"").replace(/  +/g," ").trim();}
function pickFrame(frames,h,n){return frames[(h+n*7)%frames.length];}
const NOUN_UNIV=[
{de:"Ich kenne {akk} {de} gut.",ar:"أعرف {ar} جيدًا."},
{de:"Ich brauche {akk} {de} {adv}.",ar:"أحتاج {ar} {advAr}.",adv:["heute","morgen","jetzt"]},
{de:"Ich suche {akk} {de}.",ar:"أبحث عن {ar}."},
{de:"Ich habe {akk} {de} nicht gefunden.",ar:"لم أجد {ar}."},
{de:"Siehst du {akk} {de}?",ar:"هل ترى {ar}؟"},
{de:"Kennst du {akk} {de}?",ar:"هل تعرف {ar}؟"},
{de:"Wo ist {art} {de}?",ar:"أين {ar}؟"},
{de:"Ich mag {akk} {de} sehr.",ar:"أحب {ar} كثيرًا."},
{de:"Wir sprechen über {akk} {de}.",ar:"نتحدث عن {ar}."},
{de:"Ich denke oft an {akk} {de}.",ar:"أفكر كثيرًا في {ar}."},
{de:"Ich warte auf {akk} {de}.",ar:"أنتظر {ar}."},
{de:"Er fragt nach {dat} {de}.",ar:"هو يسأل عن {ar}."},
{de:"Ich erzähle von {dat} {de}.",ar:"أحكي عن {ar}."},
{de:"Ich sehe {akk} {de} {adv}.",ar:"أرى {ar} {advAr}.",adv:["jeden Tag","oft","gern"]},
{de:"Hast du {akk} {de} schon gesehen?",ar:"هل رأيت {ar} من قبل؟"},
{de:"Ich möchte {akk} {de} nicht.",ar:"لا أريد {ar}."},
{de:"Kannst du {akk} {de} sehen?",ar:"هل يمكنك رؤية {ar}؟"},
{de:"Ich muss {akk} {de} finden.",ar:"يجب أن أجد {ar}."},
{de:"Wir haben {akk} {de} {adv} gesehen.",ar:"رأينا {ar} {advAr}.",adv:["gestern","heute","oft"]},
{de:"Er liebt {akk} {de}.",ar:"هو يحب {ar}."},
{de:"Er zeigt mir {akk} {de}.",ar:"هو يُريني {ar}."},
{de:"Wir brauchen {akk} {de} nicht.",ar:"لا نحتاج {ar}."},
{de:"Ich hole {akk} {de} {adv}.",ar:"سأُحضر {ar} {advAr}.",adv:["heute","morgen","jetzt"]},
{de:"Hast du {akk} {de} dabei?",ar:"هل {ar} معك؟"},
{de:"Ich verstehe {akk} {de} nicht.",ar:"لا أفهم {ar}."},
{de:"Er kennt {akk} {de} nicht.",ar:"هو لا يعرف {ar}."},
{de:"Was machst du mit {dat} {de}?",ar:"ماذا تفعل بـ {ar}؟"},
{de:"Wie findest du {akk} {de}?",ar:"ما رأيك في {ar}؟"}];
const FAMILY_EXTRA=[
{de:"Ich besuche {akk} {de} {adv}.",ar:"أزور {ar} {advAr}.",adv:["am Sonntag","heute","morgen"]},
{de:"Ich rufe {akk} {de} {adv} an.",ar:"أتصل بـ {ar} {advAr}.",adv:["heute","morgen","oft"]},
{de:"Ich helfe {datMein} {de}.",ar:"أساعد {ar}."}];
const FOOD_EXTRA=[
{de:"{A} {de} schmeckt gut.",ar:"مذاق {ar} جيد."},
{de:"Ich kaufe {akk} {de} im Supermarkt.",ar:"أشتري {ar} من السوبرماركت."},
{de:"Möchtest du {akk} {de}?",ar:"هل تريد {ar}؟"}];
const FOOD_ONLY={de:"Wir essen {akk} {de} gern.",ar:"نأكل {ar} بسرور."};
const DRINK_ONLY={de:"Wir trinken {akk} {de} gern.",ar:"نشرب {ar} بسرور."};
const DAY_FRAMES=[
{de:"Heute ist {de}.",ar:"اليوم {ar}."},
{de:"Am {de} habe ich Zeit.",ar:"يوم {ar} لدي وقت."},
{de:"Wir treffen uns am {de}.",ar:"نلتقي يوم {ar}."},
{de:"Am {de} arbeite ich nicht.",ar:"يوم {ar} لا أعمل."},
{de:"Bist du am {de} da?",ar:"هل أنت موجود يوم {ar}؟"},
{de:"Der Kurs ist am {de}.",ar:"الكورس يوم {ar}."}];
const COUNTRY_FRAMES=[
{de:"Ich komme aus {de}.",ar:"أنا من {ar}."},
{de:"Er wohnt in {de}.",ar:"هو يسكن في {ar}."},
{de:"Wir fahren nach {de}.",ar:"نسافر إلى {ar}."},
{de:"Kennst du {de}?",ar:"هل تعرف {ar}؟"},
{de:"Die Reise nach {de} ist schön.",ar:"الرحلة إلى {ar} جميلة."},
{de:"Er lebt in {de}.",ar:"هو يعيش في {ar}."},
{de:"Ich möchte nach {de} reisen.",ar:"أريد السفر إلى {ar}."},
{de:"Bist du aus {de}?",ar:"هل أنت من {ar}؟"},
{de:"Das Wetter in {de} ist gut.",ar:"الطقس في {ar} جيد."},
{de:"Ich arbeite in {de}.",ar:"أعمل في {ar}."}];
const LANG_FRAMES=[
{de:"Ich spreche {de}.",ar:"أتحدث {ar}."},
{de:"Ich lerne {de}.",ar:"أتعلم {ar}."},
{de:"Er spricht {de}.",ar:"هو يتحدث {ar}."},
{de:"Lernst du {de}?",ar:"هل تتعلم {ar}؟"},
{de:"Ich übe {de} jeden Tag.",ar:"أتدرب على {ar} كل يوم."},
{de:"Mein {de} ist gut.",ar:"مستواي في {ar} جيد."},
{de:"Sprichst du {de}?",ar:"هل تتحدث {ar}؟"},
{de:"Wir lernen {de} zusammen.",ar:"نتعلم {ar} معًا."},
{de:"Ich verstehe {de} nicht.",ar:"لا أفهم {ar}."},
{de:"Magst du {de}?",ar:"هل تحب {ar}؟"}];
const MONTH_FRAMES=[
{de:"Mein Geburtstag ist im {de}.",ar:"عيد ميلادي في {ar}."},
{de:"Das Wetter im {de} ist schön.",ar:"الطقس في {ar} جميل."},
{de:"Wir reisen im {de}.",ar:"نسافر في {ar}."},
{de:"Im {de} lerne ich viel.",ar:"في {ar} أتعلم كثيرًا."},
{de:"Der Kurs beginnt im {de}.",ar:"يبدأ الكورس في {ar}."},
{de:"Bist du im {de} da?",ar:"هل أنت موجود في {ar}؟"},
{de:"Im {de} habe ich Urlaub.",ar:"في {ar} لدي إجازة."},
{de:"Im {de} ist es warm.",ar:"في {ar} الجو دافئ."}];
const NUMBER_FRAMES=[
{de:"Die Zahl {de} ist klein.",ar:"الرقم {ar} صغير."},
{de:"Ich schreibe {de}.",ar:"أكتب {ar}."},
{de:"Die Hausnummer ist {de}.",ar:"رقم المنزل هو {ar}."},
{de:"Die Antwort ist {de}.",ar:"الإجابة هي {ar}."},
{de:"Das kostet {de} Euro.",ar:"سعر هذا {ar} يورو."},
{de:"Ich zähle: eins, zwei, {de}.",ar:"أعد: واحد، اثنان، {ar}."},
{de:"Ich wähle die Nummer {de}.",ar:"أختار الرقم {ar}."},
{de:"Kennst du die Zahl {de}?",ar:"هل تعرف الرقم {ar}؟"}];
/* الصفات: فاعل ألماني صحيح + ترجمة عربية بصيغة ثابتة لا تتأثر بالجنس */
const SUBJ_T=[["der","Film","الفيلم"],["das","Buch","الكتاب"],["der","Tag","اليوم"],["das","Wetter","الطقس"],["das","Essen","الطعام"],["der","Kuchen","الكعك"],["der","Hund","الكلب"],["der","Zug","القطار"],["die","Frage","السؤال"],["die","Antwort","الجواب"],["die","Übung","التمرين"],["die","Tür","الباب"],["das","Haus","البيت"],["das","Brot","الخبز"],["der","Tee","الشاي"],["der","Käse","الجبن"],["der","Preis","السعر"],["der","Test","الاختبار"],["der","Stift","القلم"],["die","Wand","الحائط"],["die","Farbe","اللون"],["die","Woche","الأسبوع"],["das","Verb","الفعل"],["der","Artikel","الأداة"]];
const SUBJ_P=[["Er","هو"],["Ich","أنا"],["Wir","نحن"],["Mein Bruder","أخي"],["Mein Vater","أبي"],["Mein Mann","زوجي"],["Mein Sohn","ابني"],["Mein Freund","صديقي"],["Der Mann","الرجل"],["Der Lehrer","المعلم"]];
function subjNom(s){if(s[0]==="Er"||s[0]==="Ich"||s[0]==="Wir"||s[0].indexOf("Mein")===0)return s[0];if(s[0]==="Der Mann"||s[0]==="Der Lehrer")return s[0];return capA(s[0])+" "+s[1];}
function subjAkk(s){if(s[0]==="Er"||s[0]==="Ich"||s[0]==="Wir")return s[0];if(s[0].indexOf("Mein")===0)return s[0];if(s[0]==="Der Mann"||s[0]==="Der Lehrer")return "den "+s[0].split(" ")[1];return (s[0]==="der"?"den":s[0])+" "+s[1];}
const ADJ_P_ONLY=["ledig","verheiratet","geschieden","verwitwet","verlobt","schwanger","krank","satt","wach","Portugiese"];
const ADJ_COLOR=["blau","grün","rot"];
const ADJ_TASTE=["lecker","süß","frisch"];
function autoExample(de,art,type,cat,ar,n){
  const idx=(typeof n==="number")?n:0;
  const h0=hashStr(de+"|"+art+"|"+cat)^((idx*2654435761)|0);
  const H=h0<0?-h0:h0;
  const H2=(function(){const x=hashStr(cat+"#"+de);return x<0?-x:x;})();
  if(type==="صفة"){
    if(de==="gegenseitig")return ["Wir helfen uns gegenseitig.","نساعد بعضنا."];
    if(de==="verschieden")return ["Jeder Tag ist verschieden.","كل يوم مختلف."];
    if(de==="männlich"||de==="weiblich")return ["Der Artikel ist "+de+".","الأداة "+ar+"."];
    let poolS,skel;
    if(ADJ_P_ONLY.indexOf(de)>=0){poolS=SUBJ_P;skel=H%5;}
    else if(ADJ_COLOR.indexOf(de)>=0){poolS=[SUBJ_T[20],SUBJ_T[19],SUBJ_T[18]];skel=H%4;}
    else if(ADJ_TASTE.indexOf(de)>=0){poolS=[SUBJ_T[4],SUBJ_T[5],SUBJ_T[13],SUBJ_T[14],SUBJ_T[15]];skel=H%4;}
    else if((H>>3)%2===0){poolS=SUBJ_T;skel=(H>>2)%5;}
    else{poolS=SUBJ_P;skel=(H>>2)%5;}
    const s=poolS[(H2>>8)%poolS.length];
    const sar=s[2]||s[0];
    if(poolS===SUBJ_T){
      if(skel===0)return [subjNom(s)+" ist "+de+".",sar+" "+ar+"."];
      if(skel===1)return ["Ich finde "+subjAkk(s)+" "+de+".","أجد "+sar+" "+ar+"."];
      if(skel===2)return ["Ist "+subjNom(s)+" "+de+"?","هل "+sar+" "+ar+"؟"];
      if(skel===3)return [subjNom(s)+" ist nicht "+de+".",sar+" ليس "+ar+"."];
      return ["Wir finden "+subjAkk(s)+" "+de+".","نجد "+sar+" "+ar+"."];
    }
    if(skel===0)return [subjNom(s)+" ist "+de+".",sar+" "+ar+"."];
    if(skel===1)return ["Bist du "+de+"?","هل أنت "+ar+"؟"];
    if(skel===2)return ["Wir sind "+de+".","نحن "+ar+"."];
    if(skel===3)return ["Ich bin "+de+".","أنا "+ar+"."];
    return ["Ist er "+de+"?","هل هو "+ar+"؟"];
  }
  if(art==="-"&&type==="اسم"&&cat==="Travel")return simplePick(COUNTRY_FRAMES,de,ar,H);
  if(art==="-"&&type==="اسم"&&cat==="Languages")return simplePick(LANG_FRAMES,de,ar,H);
  if(cat==="Months")return simplePick(MONTH_FRAMES,de,ar,H);
  if(cat==="Numbers")return simplePick(NUMBER_FRAMES,de,ar,H);
  if(type==="فعل")return ["Ich möchte "+de+".","(أريد) "+ar];
  if(type==="اسم"&&art!=="-"){
    const c={art:art,de:de,ar:ar};
    let pool=NOUN_UNIV;
    if(cat==="Family")pool=FAMILY_EXTRA.concat(NOUN_UNIV);
    else if(cat==="Food"||cat==="Drinks")pool=FOOD_EXTRA.concat([(cat==="Drinks"?DRINK_ONLY:FOOD_ONLY)]).concat(NOUN_UNIV);
    else if(cat==="Days")pool=DAY_FRAMES.concat(NOUN_UNIV);
    const f=pickFrame(pool,H,idx);
    let adv="",advAr="";
    if(f.adv){adv=f.adv[(H>>4)%f.adv.length];advAr=ADV_AR[adv]||adv;}
    return [fillTpl(f.de,c,adv,advAr),fillTpl(f.ar,c,adv,advAr)];
  }
  if(cat==="Days")return ["Am "+de+" lerne ich.","أتعلم يوم "+ar+"."];
  if(cat==="Languages")return ["Ich spreche "+de+".","أنا أتحدث "+ar+"."];
  if(cat==="Travel"&&art==="-")return ["Ich komme aus "+de+".","أنا من "+ar+"."];
  return [de+".",ar];
}
function simplePick(frames,de,ar,H){const f=frames[H%frames.length];return [f.de.split("{de}").join(de).split("{ar}").join(ar),f.ar.split("{de}").join(de).split("{ar}").join(ar)];}
function buildVocab(){
  const blocks=[["K1",RAW_K1],["K2",RAW_K2],["K3",RAW_K3],["K4",RAW_K4],["K5",RAW_K5],["K6",RAW_K6],["K7",RAW_K7],["K8",RAW_K8],["K9",RAW_K9],["K10",RAW_K10]];
  const out=[],seen={};let n=0;
  blocks.forEach(function(b){
    const kap=b[0];
    /* Exact duplicates are scoped to one chapter: the printed lists repeat
       words across chapters on purpose, and "die Bank" carries two meanings
       in K7. The Arabic gloss is part of the key so those two rows survive. */
    b[1].forEach(function(r){
      const key=kap+"|"+r[0]+"|"+r[1]+"|"+r[2];
      if(seen[key])return;seen[key]=1;n++;
      const auto=autoExample(r[0],r[1],r[4],r[5],r[2],n);
      /* RAW_K1..RAW_K10 is the explicit image-sourced bank (see the data
         comment above). Index 9 is the stable id generated by
         tools/build-flash-book-vocab.js; reusing it keeps browser SRS and
         favourites attached when a row moves or the file is regenerated.
         flashSource is the deck-scoping marker: generated, curriculum,
         library and user-added rows never receive it. */
      out.push({id:r[9]||("k"+kap.toLowerCase()+"w"+n),de:r[0],art:r[1],ar:r[2],pron:r[3],type:r[4],cat:r[5],ex:r[6]||auto[0],exAr:r[7]||auto[1],kap:kap,level:"A1",plural:r[8]||PLURAL[r[0]+"|"+r[1]]||"",img:WORD_IMG[r[0]+"|"+r[1]]||"",flashSource:"image"});
    });
  });
  return out;
}
const VOCAB = buildVocab();

/* ============ الجمل من صورك - مقسمة لكل Kapitel [de, ar, pron, kap] ============ */
const RAW_SENT = [
["Ich liebe dich.","أنا أحبك.","إش ليبه دِش","K1"],
["Sie wohnt in Tanta.","هي تسكن في طنطا.","زي فونت إن تانتا","K1"],
["Du kommst morgen.","أنت تأتي غدًا.","دو كومست مورجن","K1"],
["Mona liebt Schokolade.","منى تحب الشيكولاتة.","مونا ليبت شوكولاده","K1"],
["Wir hören gut.","نحن نسمع جيدًا.","فير هورن جوت","K1"],
["Er lebt in England.","هو يعيش في إنجلترا.","إر ليبت إن إنجلانت","K1"],
["Ich spreche Deutsch.","أنا أتحدث الألمانية.","إش شبريشه دويتش","K1"],
["Du sprichst Deutsch gut.","أنت تتحدث الألمانية جيدًا.","دو شبريخست دويتش جوت","K1"],
["Du bist mein Bruder.","أنت أخي.","دو بست ماين برودر","K1"],
["Ich bin Mohammad.","أنا محمد.","إش بن محمد","K1"],
["Ich habe einen Laptop.","لدي لابتوب.","إش هابه آينن لابتوب","K1"],
["Guten Morgen!","صباح الخير!","جوتن مورجن","K1"],
["Guten Tag!","طاب يومك!","جوتن تاج","K1"],
["Guten Abend!","مساء الخير!","جوتن آبنت","K1"],
["Hallo!","أهلًا!","هالو","K1"],
["Auf Wiedersehen!","إلى اللقاء!","أوف فيدرزين","K1"],
["Gute Nacht!","تصبح على خير!","جوته ناخت","K1"],
["Tschüs!","مع السلامة!","تشوس","K1"],
["Bis bald!","إلى قريب!","بس بالت","K1"],
["Wie heißt du?","ما اسمك؟","في هايست دو","K1"],
["Ich heiße Niklas.","اسمي نيكلاس.","إش هايسه نيكلاس","K1"],
["Ich bin Julia.","أنا جوليا.","إش بن يوليا","K1"],
["Woher kommst du?","من أين أنت؟","فوهير كومست دو","K1"],
["Ich komme aus Spanien.","أنا من إسبانيا.","إش كومه أوس شبانين","K1"],
["Ich komme aus Ägypten.","أنا من مصر.","إش كومه أوس إيجيبتن","K1"],
["Ich bin aus der Türkei.","أنا من تركيا.","إش بن أوس دير توركاي","K1"],
["Welche Sprachen sprichst du?","أي لغات تتحدث؟","فلشه شبراخن شبريخست دو","K1"],
["Ich spreche Deutsch und Russisch.","أتحدث الألمانية والروسية.","إش شبريشه دويتش أوند روسِش","K1"],
["Ich spreche Spanisch und ein bisschen Deutsch.","أتحدث الإسبانية وقليلًا من الألمانية.","","K1"],
["Wo wohnst du?","أين تسكن؟","فو فونست دو","K1"],
["Ich wohne in Berlin.","أنا أسكن في برلين.","إش فونه إن برلين","K1"],
["In Berlin auch.","في برلين أيضًا.","إن برلين أوخ","K1"],
["Freut mich!","تشرفت!","فرويت مِش","K1"],
["Wie geht's?","كيف الحال؟","في جيتس","K1"],
["Danke, sehr gut.","شكرًا، بخير جدًا.","دانكه زير جوت","K1"],
["Ganz gut. Und dir?","بخير. وأنت؟","جانتس جوت أوند دير","K1"],
["Das ist Ali.","هذا علي.","داس إست علي","K1"],
["Das sind meine Freunde.","هؤلاء أصدقائي.","داس زِند ماينه فروينده","K1"],
["Wer ist das?","من هذا؟","فير إست داس","K1"],
["Ich weiß nicht.","لا أعرف.","إش فايس نيشت","K1"],
["Ich verstehe das nicht.","أنا لا أفهم هذا.","إش فيرشتيه داس نيشت","K1"],
["Ein bisschen langsamer, bitte.","أبطأ قليلًا من فضلك.","","K1"],
["Wie bitte?","عفوًا؟","في بته","K1"],
["Ich bin verwitwet.","أنا أرمل.","إش بن فيرفتفت","K2"],
["Nein, ich bin single.","لا، أنا أعزب.","ناين إش بن سنجل","K2"],
["Sie ist in Kairo geboren.","هي وُلدت في القاهرة.","زي إست إن كايرو جيبورن","K2"],
["Was ist deine Lieblingsjahreszeit?","ما فصلك المفضل؟","","K2"],
["Das ist der Hafen von Hamburg.","هذا ميناء هامبورج.","داس إست دير هافن فون هامبورج","K3"],
["Das ist ein Hafen.","هذا ميناء (ما).","داس إست آين هافن","K3"],
["Haben Sie Kinder?","هل لديك أطفال؟","هابن زي كندر","K3"],
["Ja, ich habe ein Kind.","نعم، لدي طفل.","يا إش هابه آين كند","K3"],
["Nein, ich habe keine Kinder.","لا، ليس لدي أطفال.","ناين إش هابه كاينه كندر","K3"],
["Das ist kein Fluss.","هذا ليس نهرًا.","داس إست كاين فلوس","K3"],
["Fragen Sie!","اسأل (رسمي)!","فراجن زي","K3"],
["Gehen Sie links!","اذهب يسارًا!","جين زي لينكس","K3"],
["Fahren Sie geradeaus!","سِر للأمام!","فارن زي جراده أوس","K3"],
["Ich studiere Deutsch im Jahr 2055.","أدرس الألمانية عام 2055.","","K3"],
["Wie alt bist du?","كم عمرك؟","في آلت بست دو","K3"],
["Ich bin 15 Jahre alt.","عمري 15 سنة.","إش بن فونفتسين ياره آلت","K3"],
["Wo ist bitte das Café?","أين المقهى من فضلك؟","","K3"],
["Jetzt kommst du dran.","الآن دورك.","يتست كومست دو دران","K4"],
["Wir führen ein Gespräch.","نحن نُجري محادثة.","فير فورن آين جشبريش","K4"],
["Ich bin der Lehrer.","أنا المعلم.","إش بن دير ليرر","K4"],
["Er wird mein Mann.","هو سيُصبح زوجي.","","K4"],
["Sie bleibt meine Freundin.","هي ستبقى صديقتي.","","K4"],
["Wer besucht meinen Bruder?","من يزور أخي؟","فير بزوخت ماينن برودر","K4"],
["Der Freund besucht ihn.","الصديق يزوره.","دير فرويند بزوخت إين","K4"],
["Wen liebt der Sohn?","الابن يحب من؟","فين ليبت دير زون","K4"],
["Der Sohn liebt die Mutter.","الابن يحب الأم.","دير زون ليبت دي موتر","K4"],
["Wen trifft der Lehrer?","المعلم يُقابل من؟","","K4"],
["Der Lehrer trifft den Schüler.","المعلم يُقابل التلميذ.","","K4"],
["Was isst du?","ماذا تأكل؟","فاس إست دو","K4"],
["Ich esse einen Apfel.","أنا آكل تفاحة.","إش إسه آينن أبفل","K4"],
["Was kostet das?","ما سعر هذا؟","فاس كوستت داس","K4"],
["Ist das alles?","هل هذا كل شيء؟","إست داس ألس","K4"],
["Wer kommt dran?","من عليه الدور؟","فير كومت دران","K4"],
["Was möchten Sie?","ماذا تريد حضرتك؟","فاس موشتن زي","K4"],
["Wo finde ich Reis?","أين أجد الأرز؟","","K4"],
["Ich brauche noch eine Tüte.","أحتاج كيسًا آخر.","إش براوخه نوخ آينه توته","K4"],
["Guten Appetit!","بالهناء والشفاء!","جوتن أبيتيت","K4"],
["Danke, gleichfalls!","شكرًا وبالمثل!","دانكه جلايش فالس","K4"],
["Nein danke, ich bin satt.","لا شكرًا، أنا شبعان.","ناين دانكه إش بن زات","K4"],
["Fleisch schmeckt sehr gut.","اللحم طعمه جيد جدًا.","فلايش شمِكت زير جوت","K4"],
["Fleisch ist sehr lecker.","اللحم لذيذ جدًا.","","K4"],
["Mein Freund isst kein Fleisch.","صديقي لا يأكل اللحم.","","K4"],
["Du kannst toll Deutsch sprechen.","تستطيع التحدث بالألمانية ببراعة.","","K5"],
["Kann ich ein Glas Wasser trinken?","هل يمكنني شرب كوب ماء؟","","K5"],
["Ich frühstücke um 6 Uhr.","أنا أفطر السادسة.","إش فرو شتوكه أوم زكس أور","K5"],
["Mein Freund arbeitet von 6 bis 9 Uhr.","صديقي يعمل من 6 إلى 9.","","K5"],
["Haben Sie Geschwister?","هل لديك إخوة؟","هابن زي جِشفيستر","K5"],
["Ja, ich habe einen Bruder.","نعم، لدي أخ.","يا إش هابه آينن برودر","K5"],
["Nein, ich habe keine Geschwister.","لا، ليس لدي إخوة.","","K5"],
["Entschuldigung, ich bin zu spät.","عذرًا، لقد تأخرت.","إنتشولديجونج إش بن تسو شبيت","K5"],
["Es tut mir leid.","أنا آسف.","إس توت مير لايد","K5"],
["Kein Problem.","لا مشكلة.","كاين بروبلم","K5"],
["Macht nichts.","لا بأس.","ماخت نيشتس","K5"],
["Das nächste Mal bitte pünktlich!","المرة القادمة كن منضبطًا!","","K5"],
["Ich bitte um Entschuldigung.","أنا أطلب المعذرة.","إش بته أوم إنتشولديجونج","K5"],
["Was kann ich für Sie tun?","ماذا يمكنني أن أفعل لك؟","","K5"],
["Wir haben einen Termin vereinbart.","لقد اتفقنا على موعد.","","K5"],
["Ziehen Sie eine Karte!","اسحب كارتًا!","تسيِن زي آينه كارته","K5"],
["Wie viel Uhr ist es?","كم الساعة؟","في فيل أور إست إس","K5"],
["Euer Hund ist so süß.","كلبكم لطيف جدًا.","أوير هوند إست زو زوس","K5"],
["Er kommt zu spät.","هو يأتي متأخرًا.","إر كومت تسو شبيت","K5"],
["Liebe Grüße!","تحياتي القلبية!","ليبه جروسه","K5"],
["Ich lerne Deutsch.","أنا أتعلم الألمانية.","إش ليرنه دويتش","K1"],
["Sprechen Sie Englisch?","هل تتحدث الإنجليزية؟","شبريشن زي إنجليش","K1"]
];
/* ============ القواعد من صورك - مقسمة لكل Kapitel ============ */
const RAW_GRAM = [
["der / die / das","K0","كل اسم في الألمانية له جنس (أداة) يُحفظ معه: مذكر der، مؤنث die، محايد das. ولا يوجد سبب منطقي — الحفظ هو الحل.","der Freund|الصديق","die Straße|الشارع","das Land|البلد","ما أداة كلمة Tisch؟","der|die|das","0","Tisch مذكر: der Tisch."],
["الجمع في الألمانية","K0","الجمع مختلف لكل اسم ويُحفظ مع المفرد، وأداة الجمع دائمًا die. مثال: das Land تصبح die Länder.","das Land => die Länder|البلد => البلاد","die Straße => die Straßen|الشارع => الشوارع","ما جمع Land؟","Länder|Lands|Landens","0","das Land جمعها die Länder."],
["الحرف الكبير","K0","أول حرف يكون كبيرًا دائمًا في 4 حالات: أول الجملة، اسم العلم، الاسم (المعرف وغيره)، ضمير المخاطب الرسمي Sie.","das Buch|الاسم يُكتب كبيرًا","Sie|حضرتك تُكتب كبيرة","أي كلمة تُكتب كبيرة دائمًا؟","Buch|bin|und","0","الأسماء تُكتب بحرف كبير: das Buch."],
["ضمائر الفاعل","K1","ich أنا، du أنت، er هو، es هو (للمحايد)، sie هي، wir نحن، ihr أنتم، sie هم، Sie حضرتك.","ich - du - er|أنا - أنت - هو","wir - ihr - Sie|نحن - أنتم - حضرتك","ما معنى wir؟","نحن|أنتم|هم","0","wir = نحن."],
["الأفعال المنتظمة","K1","نحذف en من المصدر ثم نضيف: ich بـ e، du بـ st، er بـ t، wir بالمصدر، ihr بـ t، sie بالمصدر.","ich komme|أنا آتي","du kommst|أنت تأتي","صرف lernen مع du؟","du lerne|du lernst|du lernt","1","du تأخذ st: du lernst."],
["الأفعال الشاذة","K1","نفس النهايات لكن الجذر يتغير أحيانًا — وأهمها sein و haben و sprechen.","ich bin|أنا أكون","ich habe|أنا أملك","أكمل: ich ___ (يكون)؟","bin|bist|ist","0","مع ich نقول: ich bin."],
["التحيات رسمي/غير رسمي","K1","التحية الرسمية كاملة (Guten Morgen) وغير الرسمية مختصرة (Morgen) أو Hallo و Tschüs.","Guten Morgen!|صباح الخير! (رسمي)","Hallo! Tschüs!|أهلًا! مع السلامة! (غير رسمي)","ما التحية الرسمية صباحًا؟","Guten Morgen|Hallo|Tschüs","0","Guten Morgen هي الصيغة الرسمية."],
["السؤال عن الاسم والموطن واللغة","K1","عن الاسم: Wie heißen Sie؟ عن الموطن: Woher kommen Sie؟ (مع aus + البلد) عن اللغة: Was sprechen Sie؟","Ich komme aus Ägypten.|أنا من مصر.","Was sprechen Sie?|ماذا تتحدث؟","Woher kommen Sie تسأل عن؟","الموطن|الاسم|العمر","0","woher = من أين: السؤال عن الموطن."],
["das بمعنيين","K1","das أداة المحايد (das Buch) وأيضًا اسم إشارة (هذا/هذه/هؤلاء): Das ist Ali / Das sind Frauen.","Das ist Ali.|هذا علي.","Das sind Frauen.|هؤلاء نساء.","Das sind Frauen تعني؟","هؤلاء نساء|هذا رجل|هذه امرأة","0","مع الجمع das تعني هؤلاء."],
["W-Fragen","K1","أدوات الاستفهام: Was ماذا، Wer من، Wo أين، Woher من أين، Wie كيف، Wann متى. والفعل ثانيًا.","Wo wohnst du?|أين تسكن؟","Wer ist das?|من هذا؟","ما معنى Wo؟","أين|متى|كيف","0","Wo = أين."],
["أدوات البلاد","K2","معظم البلاد بدون أداة (Deutschland) لكن بعضها مؤنث: die Schweiz و die Türkei و die Ukraine.","Ich komme aus Spanien.|أنا من إسبانيا.","Ich bin aus der Türkei.|أنا من تركيا.","ما أداة Schweiz؟","die|der|das","0","سويسرا مؤنثة: die Schweiz."],
["أيام الأسبوع","K2","أيام الأسبوع مذكرة وتُستخدم مع حرف الجر am: am Montag.","Am Montag lerne ich.|أتعلم يوم الاثنين.","Heute ist Sonntag.|اليوم الأحد.","أكمل: ___ Montag؟","am|im|um","0","أيام الأسبوع تأخذ am."],
["المعرفة والنكرة","K3","المعرفة der/die/das لشيء معروف، والنكرة ein/eine لشيء غير معروف، والجمع النكرة بدون أداة.","Das ist der Hafen.|هذا هو الميناء (معروف).","Das ist ein Hafen.|هذا ميناء (غير معروف).","أكمل (معرفة): Das ist ___ Hafen؟","der|ein|kein","0","المعرفة للمذكر: der Hafen."],
["النفي kein / keine","K3","ننفي الاسم النكرة بـ kein (مذكر/محايد) و keine (مؤنث/جمع).","Ich habe ein Kind.|لدي طفل.","Ich habe keine Kinder.|ليس لدي أطفال.","أكمل: Ich habe ___ Kinder؟","keine|kein|nicht","0","Kinder جمع: keine Kinder."],
["الأمر الرسمي","K3","مع Sie نضع الفعل بالمصدر أولًا ثم Sie ثم علامة تعجب.","Fragen Sie!|اسأل!","Gehen Sie links!|اذهب يسارًا!","ما الأمر الرسمي من fragen؟","Fragen Sie!|Fragst du!|Frage!","0","الأمر الرسمي: المصدر + Sie."],
["الفعل في المرتبة الثانية","K3","القاعدة الذهبية: الفعل المُصرّف يأتي ثانيًا دائمًا في الجملة الخبرية.","Ich lerne heute.|أتعلم اليوم.","Heute lerne ich.|اليوم أتعلم.","أين يأتي الفعل المُصرّف؟","الثانية|الأولى|الأخيرة","0","الفعل المُصرّف ثانيًا دائمًا."],
["حروف الزمن im / am","K3","مع الشهور والفصول: im (im Sommer) ومع الأيام والأوقات: am (am Montag) عدا Nacht فهي in der Nacht.","Im Sommer.|في الصيف.","Am Freitag.|يوم الجمعة.","أكمل: ___ Sommer؟","Im|Am|Um","0","الفصول تأخذ im."],
["nicht أم kein","K3","nicht تنفي الفعل والصفة والاسم المعرف، و kein تنفي الاسم النكرة فقط.","Ich studiere nicht.|أنا لا أدرس.","Hast du kein Auto?|أليس لديك سيارة؟","كيف تنفي الفعل liebe؟","ich liebe nicht|ich kein liebe|ich liebe kein","0","الفعل يُنفى بـ nicht بعده."],
["السؤال عن العمر","K3","نسأل: Wie alt bist du؟ ونجيب: Ich bin … Jahre alt.","Wie alt bist du?|كم عمرك؟","Ich bin 15 Jahre alt.|عمري 15 سنة.","كيف تسأل عن العمر؟","Wie alt bist du?|Wie heißt du?|Wo wohnst du?","0","العمر: Wie alt bist du؟"],
["Akkusativ","K4","حالة المفعول: التغيير فقط في المذكر (der→den و ein→einen و kein→keinen و mein→meinen).","Ich esse einen Apfel.|آكل تفاحة.","Wen liebt der Sohn?|الابن يحب من؟","أكمل: Ich habe ___ Apfel؟","einen|ein|einem","0","المذكر مفعول: einen Apfel."],
["أفعال Nominativ","K4","أفعال sein و werden و bleiben يأتي بعدها Nominativ (بدون تغيير).","Ich bin der Lehrer.|أنا المعلم.","Er wird mein Mann.|سيُصبح زوجي.","أكمل: Ich bin ___ Lehrer؟","der|den|dem","0","بعد sein تبقى der."],
["ضمائر Akkusativ","K4","الضمائر تتغير في المفعول: mich و dich و ihn و uns و euch.","Ich liebe dich.|أنا أحبك.","Der Freund besucht ihn.|الصديق يزوره.","أكمل: Ich liebe ___؟","dich|du|dein","0","المفعول من du هو dich."],
["wer / wen / was","K4","نسأل عن الفاعل العاقل بـ wer، وعن المفعول العاقل بـ wen، وعن غير العاقل بـ was.","Wer besucht ihn?|من يزوره؟","Was isst du?|ماذا تأكل؟","نسأل عن المفعول العاقل بـ؟","Wen|Wer|Was","0","المفعول العاقل: wen."],
["محادثة الأسعار","K4","في المحل: Was kostet das؟ (كم السعر) و Sonst noch etwas؟ (شيء آخر) و Guten Appetit!","Was kostet das?|كم سعر هذا؟","Sonst noch etwas?|شيء آخر؟","Was kostet das تسأل عن؟","السعر|الوقت|الاسم","0","kosten = يتكلف: السؤال عن السعر."],
["Modalverben","K5","فعل الكيفية (können/müssen/wollen) ليس أساسيًا بل يأتي معه الفعل الأساسي بالمصدر في آخر الجملة.","Ich kann Deutsch sprechen.|أستطيع التحدث بالألمانية.","Ich muss lernen.|يجب أن أتعلم.","أين يأتي الفعل الأساسي مع المساعد؟","المصدر آخر الجملة|مُصرّف ثانيًا|محذوف","0","الأساسي بالمصدر في آخر الجملة."],
["um / von…bis","K5","مع الساعة تمامًا: um (um 6 Uhr) ومن…إلى: von…bis ونسأل بـ wann و wie lange.","Ich frühstücke um 6 Uhr.|أفطر السادسة.","Von 6 bis 9 Uhr.|من 6 إلى 9.","أكمل: ___ 6 Uhr؟","um|am|im","0","الساعة تمامًا تأخذ um."],
["Possessiv في Nom و Akk","K5","ضمائر الملكية تتغير مع المذكر المفعول: mein→meinen و dein→deinen.","Mein Name ist Ahmed.|اسمي أحمد.","Wer besucht meinen Bruder?|من يزور أخي؟","أكمل (أمي): ___ Mutter ist nett؟","Meine|Mein|Meinen","0","Mutter مؤنث: Meine Mutter."],
["الساعة رسمي/غير رسمي","K5","الرسمية ein Uhr والعامية eins، والنصف يُحسب للساعة القادمة: halb vier = 3:30.","Es ist ein Uhr.|الساعة الواحدة.","Es ist halb vier.|الثالثة والنصف.","halb vier تعني؟","3:30|4:30|4:00","0","النصف للساعة القادمة: 3:30."],
["الاعتذار والرد","K5","نعتذر: Es tut mir leid / Entschuldigen Sie، ونرد: Kein Problem / Macht nichts / Schon gut.","Es tut mir leid.|أنا آسف.","Kein Problem.|لا مشكلة.","ما الرد على Entschuldigung؟","Kein Problem.|Guten Tag.|Danke.","0","الرد: Kein Problem (لا مشكلة)."],
["Dativ مع mit/bei/aus","K5","حروف mit و bei و aus و von و seit تأخذ Dativ دائمًا.","Ich komme mit dir.|آتي معك.","Ich bin bei dir.|أنا عندك.","أي حالة بعد mit؟","Dativ|Akkusativ|Nominativ","0","mit دائمًا + Dativ."],
["Ja/Nein-Fragen","K1","السؤال يبدأ بالفعل المُصرّف ثم الفاعل، والجواب ja أو nein.","Kommst du morgen?|هل تأتي غدًا؟","Bist du müde?|هل أنت متعب؟","كيف تسأل: هل تتحدث الألمانية؟","Sprichst du Deutsch?|Du sprichst Deutsch?|Sprechen du Deutsch?","0","الفعل أولًا: Sprichst du Deutsch؟"],
["Nominativ","K4","Nominativ هي حالة الفاعل — صورة القاموس بدون تغيير: der/die/das.","Der Mann schläft.|الرجل نائم.","Ein Kind lacht.|طفل يضحك.","ما حالة الفاعل؟","Nominativ|Akkusativ|Dativ","0","الفاعل دائمًا Nominativ."],
["Imperativ mit du","K3","الأمر مع الصديق يستخدم جذر الفعل: Komm! Sprich!","Komm her!|تعال هنا!","Warte kurz!|انتظر قليلًا!","آمر صديقًا أن يأتي؟","Komm!|Kommen Sie!|Du kommst!","0","مع الصديق: الجذر + !"],
["trennbare Verben","K4","الفعل المنفصل تنفصل قطعته وتذهب لآخر الجملة: Ich stehe früh auf.","Ich stehe früh auf.|أستيقظ مبكرًا.","Ruf mich an!|اتصل بي!","أين تذهب القطعة؟","آخر الجملة|أول الجملة|تُحذف","0","القطعة دائمًا في الآخر."],
["doch / nein / ja","K1","doch تعني بلى — رد إيجابي على سؤال منفي.","Du bist nicht müde? — Doch!|ألست متعبًا؟ — بل أنا متعب!","Kommst du? — Ja!|هل تأتي؟ — نعم!","Du lernst nicht؟ (وأنت تتعلم)","Doch!|Nein!|Tschüs!","0","الرد على النفي بالموافقة = doch."],
["Präpositionen A1","K3","nach للاتجاه، in للمكان، aus للأصل، mit للصحبة، für للغرض.","Ich fahre nach Berlin.|أسافر إلى برلين.","Ich wohne in Kairo.|أسكن في القاهرة.","أكمل: Ich fahre ___ Berlin.","nach|in|aus","0","الاتجاه لمدينة = nach."],
["Uhrzeit und Datum","K5","الساعة بـ um، واليوم بـ am، والتاريخ der + رقم + شهر.","Der Termin ist um 9 Uhr.|الموعد التاسعة.","Heute ist Montag.|اليوم الاثنين.","أكمل: ___ Freitag habe ich Zeit.","Am|Um|Im","0","اليوم يأخذ am."],
["Zahlen","K1","الأرقام 0-12 تُحفظ، ثم تركيب: 21 = einundzwanzig.","Ich bin zwanzig Jahre alt.|عمري عشرون.","Das kostet fünf Euro.|سعره خمسة يورو.","كيف أقول 24؟","vierundzwanzig|zwanzigvier|vierzigzwei","0","آحاد + und + عشرات."],
["Alphabet und Aussprache","K0","الألمانية تُنطق كما تُكتب غالبًا: sch = ش، و ch حسب ما قبلها.","Die Schule ist groß.|المدرسة كبيرة.","Ich buchstabiere meinen Namen.|أتهجى اسمي.","كيف تُنطق sch؟","ش|س|ك","0","sch = ش دائمًا."],
["Modalverben im Detail","K5","können قدرة، müssen وجوب، wollen رغبة، möchten أدب: المساعد ثانيًا + الأساسي مصدرًا آخرًا.","Kannst du mir helfen?|هل يمكنك مساعدتي؟","Ich muss morgen arbeiten.|يجب أن أعمل غدًا.","أكمل بأدب: Ich ___ einen Kaffee.","möchte|will|muss","0","الطلب المهذب = möchten."]
];
/* ============ محرك بناء الجمل والقواعد والأفعال ============ */
function buildSent(){
  return RAW_SENT.map(function(s,i){return{id:"s"+(i+1),de:s[0],ar:s[1],pron:s[2]||"",kap:s[3],level:"A1"};});
}
function buildGram(){
  return RAW_GRAM.map(function(g,i){
    const n=g.length;
    const exes=g.slice(3,n-4).map(function(e){const p=String(e).split("|");return[p[0]||"",p[1]||""];});
    return{id:"g"+(i+1),title:g[0],kap:g[1],body:g[2],ex:exes,
      quiz:{q:g[n-4],opts:String(g[n-3]).split("|"),correct:parseInt(g[n-2],10),explain:g[n-1]}};
  });
}
const SENTENCES = buildSent();
const GRAMMAR = buildGram();
/* تصريف الأفعال التلقائي (منتظم + شاذ + منفصل + منعكس) */
const IRREG = {
"sein":["bin","bist","ist","sind","seid","sind"],
"haben":["habe","hast","hat","haben","habt","haben"],
"werden":["werde","wirst","wird","werden","werdet","werden"],
"sprechen":["spreche","sprichst","spricht","sprechen","sprecht","sprechen"],
"sehen":["sehe","siehst","sieht","sehen","seht","sehen"],
"essen":["esse","isst","isst","essen","esst","essen"],
"nehmen":["nehme","nimmst","nimmt","nehmen","nehmt","nehmen"],
"lesen":["lese","liest","liest","lesen","lest","lesen"],
"fahren":["fahre","fährst","fährt","fahren","fahrt","fahren"],
"schlafen":["schlafe","schläfst","schläft","schlafen","schlaft","schlafen"],
"helfen":["helfe","hilfst","hilft","helfen","helft","helfen"],
"treffen":["treffe","triffst","trifft","treffen","trefft","treffen"],
"waschen":["wasche","wäschst","wäscht","waschen","wascht","waschen"],
"fallen":["falle","fällst","fällt","fallen","fallt","fallen"],
"können":["kann","kannst","kann","können","könnt","können"],
"müssen":["muss","musst","muss","müssen","müsst","müssen"],
"wollen":["will","willst","will","wollen","wollt","wollen"],
"möchten":["möchte","möchtest","möchte","möchten","möchtet","möchten"],
"mögen":["mag","magst","mag","mögen","mögt","mögen"],
"tun":["tue","tust","tut","tun","tut","tun"]
};
const SEPS=["zurück","zusammen","fern","ab","an","auf","aus","bei","ein","mit","nach","vor","zu","fest","los","weiter","heim"];
const INSEP=["antworten"];
function conjugateVerb(inf){
  let refl=false,sep="",leadWords="",core=inf;
  if(core.indexOf("sich ")===0){refl=true;core=core.slice(5);}
  if(core.indexOf(" ")>=0){
    const parts=core.split(" "),last=parts[parts.length-1];
    if(last.length>3&&/(en|ern|eln)$/.test(last)){leadWords=parts.slice(0,-1).join(" ");core=last;}
    else return null;
  }
  if(INSEP.indexOf(core)<0){
    for(let i=0;i<SEPS.length;i++){const p=SEPS[i];
      if(core.indexOf(p)===0&&core.length>p.length+3){const rest=core.slice(p.length);
        if(/(en|n)$/.test(rest)){sep=p;core=rest;break;}}}
  }
  let forms;
  if(IRREG[core])forms=IRREG[core];
  else{
    let base;
    if(/(eln|ern)$/.test(core))base=core.slice(0,-1);
    else if(/en$/.test(core))base=core.replace(/en$/,"");
    else return null;
    const ez=/(d|t)$/.test(base)||base==="zeichn";
    const st=/(s|ß|x|z)$/.test(base);
    const e=ez?"e":"";
    forms=[base+"e",base+e+(st?"t":"st"),base+e+"t",core,base+e+"t",core];
  }
  const suf=sep?" "+sep:"";
  const R=refl?[" mich"," dich"," sich"," uns"," euch"," sich"]:["","","","","",""];
  const P=["ich ","du ","er/sie/es ","wir ","ihr ","sie/Sie "];
  const K=["ich","du","er","wir","ihr","sie"];
  const conj={};
  for(let i=0;i<6;i++)conj[K[i]]=P[i]+forms[i]+(leadWords?" "+leadWords:"")+suf+R[i];
  return conj;
}
function allVerbs(){
  const seen={},out=[];let n=0;
  allWords().forEach(function(w){
    if(w.type!=="فعل"||seen[w.de])return;seen[w.de]=1;n++;
    const c=conjugateVerb(w.de);
    out.push({id:"v"+n,inf:w.de,ar:w.ar,en:w.en||"",pron:w.pron,kap:w.kap||"KX",conj:c,phrase:!c});
  });
  return out;
}
/* ============ STATE ============ */
const LS_KEY = "deutsch_master_v2";
function defaultState(){return{customWords:[],status:{},favs:[],quizHistory:[],totalCorrect:0,totalAnswered:0,testsTaken:0,studyDays:{},streak:{count:0,last:"",longest:0},planner:{words:20,sentences:10,minutes:30,day:"",dw:0,ds:0,dm:0},settings:{theme:"dark",speed:1,color:"default",germanVoiceURI:""},review:{},xp:0,bestPct:0,maxCombo:0,mistakes:{},lastQuiz:null,flashSession:null};}
function normalizeState(p){
  const base=defaultState();
  const src=(p&&typeof p==="object"&&!Array.isArray(p))?p:{};
  const st=Object.assign(base,src);
  // Shape coercion: a corrupted store (bad localStorage edit, partial cloud
  // merge with explicit nulls) must never leave readers with a wrong-typed
  // field. Every known key is forced back to its default type; unknown keys
  // (srs, events, flashDir, ...) pass through untouched (never deleted).
  // NOTE: `shape` must be a PRISTINE defaultState() — `base` above is already
  // polluted by Object.assign, so it cannot serve as the type reference.
  const shape=defaultState();
  Object.keys(shape).forEach(function(k){
    var b=shape[k], v=st[k];
    if(Array.isArray(b)){ if(!Array.isArray(v)) st[k]=b; }
    else if(b&&typeof b==="object"){ if(!v||typeof v!=="object"||Array.isArray(v)) st[k]=b; }
    else if(typeof b==="number"){ if(typeof v!=="number"||isNaN(v)) st[k]=b; }
  });
  var _st=(st.streak&&typeof st.streak==="object"&&!Array.isArray(st.streak))?st.streak:{};
  st.streak=Object.assign({count:0,last:"",longest:0},_st);
  var _pl=(st.planner&&typeof st.planner==="object"&&!Array.isArray(st.planner))?st.planner:{};
  st.planner=Object.assign(defaultState().planner,_pl);
  var _se=(st.settings&&typeof st.settings==="object"&&!Array.isArray(st.settings))?st.settings:{};
  st.settings=Object.assign({theme:"dark",speed:1,color:"default",germanVoiceURI:""},_se);
  return st;
}
let S = defaultState();
try{const raw=localStorage.getItem(LS_KEY);if(raw){S=normalizeState(JSON.parse(raw));}}catch(e){}
try{const old=localStorage.getItem("deutsch_master_v1");if(old&&!localStorage.getItem(LS_KEY)){const p=JSON.parse(old);if(p.streak)S.streak=p.streak;if(p.studyDays)S.studyDays=p.studyDays;if(p.settings)S.settings=Object.assign({theme:"dark",speed:1},p.settings);if(p.planner)S.planner=p.planner;if(p.customWords)S.customWords=p.customWords;save();}}catch(e){}
/* ============ IDENTITY-SCOPED STATE ============
   Guest/offline progress lives in LS_KEY (unchanged key, unchanged behavior).
   Each signed-in account additionally keeps its own snapshot at
   LS_KEY + ":uid:" + <Supabase user id> (never the email address).
   The auth layer (app-init) drives DMIdentity; learning code keeps calling
   save()/S exactly as before — save() always targets the ACTIVE identity key.
   Switching identities never deletes anything: the outgoing live state is
   snapshotted first, and a one-time backup preserves pre-identity data. */
var DM_ACTIVE_UID = null;
function dmStateKey(uid){ return uid ? (LS_KEY + ":uid:" + uid) : LS_KEY; }
function activeStateKey(){ return dmStateKey(DM_ACTIVE_UID); }
/* Returns true when the snapshot reached storage. Callers (e.g. the
   AnkiDroid editor) must not report "saved" when this is false, e.g. on
   quota exhaustion where setItem throws. Backward compatible: previous
   callers ignore the return value. */
function save(){try{localStorage.setItem(activeStateKey(),JSON.stringify(S));return true;}catch(e){return false;}}
/* Write coalescing: rapid-fire save() calls (every quiz answer, status tap)
   collapse into ONE trailing write. First call in a burst still writes
   synchronously with a real true/false result (quota contract preserved for
   explicit saves like the AnkiDroid editor); calls within the 250ms window
   return optimistic true and are flushed by the trailing write + pagehide. */
var _saveLastWrite=0,_saveFlushT=null,_savePendingWrite=false;
function saveNow(){try{localStorage.setItem(activeStateKey(),JSON.stringify(S));return true;}catch(e){return false;}}
function saveFlushed(){
  try{if(_saveFlushT){clearTimeout(_saveFlushT);_saveFlushT=null;}}catch(e){}
  _savePendingWrite=false;_saveLastWrite=Date.now();
  return saveNow();
}
var _saveOrig=save;
save=function(){
  var now=Date.now();
  if(now-_saveLastWrite<250){
    if(!_savePendingWrite){
      _savePendingWrite=true;
      try{_saveFlushT=setTimeout(saveFlushed,250);}catch(e){_savePendingWrite=false;}
    }
    return true;
  }
  _saveLastWrite=now;
  return _saveOrig();
};
try{
  window.addEventListener("pagehide",function(){try{if(_savePendingWrite)saveFlushed();}catch(e){}});
  document.addEventListener("visibilitychange",function(){try{if(document.hidden&&_savePendingWrite)saveFlushed();}catch(e){}});
}catch(e){}
function setActiveIdentityOnly(uid){ DM_ACTIVE_UID = uid || null; }
function loadIdentitySnapshot(uid){
  var raw=null;
  try{ raw=localStorage.getItem(dmStateKey(uid)); }catch(e){ raw=null; }
  var parsed=null;
  try{ parsed=raw?JSON.parse(raw):null; }catch(e){ parsed=null; }
  S = parsed ? normalizeState(parsed) : defaultState();
  /* Durability: identity switches must persist synchronously. The coalesced
     save() above may defer writes up to 250ms (flushed by timer/pagehide),
     which is unsafe here — a timer stub, throttled background tab, or fast
     logout/login could otherwise leave the account key missing or stale and
     leak the previous identity's live state. saveNow() always writes now. */
  try{ saveNow(); }catch(e){ try{ save(); }catch(e2){} }
  return S;
}
try{
  window.DMIdentity = {
    activeUid: function(){ return DM_ACTIVE_UID; },
    activeKey: activeStateKey,
    stateKey: dmStateKey,
    // Persist live S under the CURRENT active key (call BEFORE switching).
    // Synchronous on purpose: snapshot guards identity transitions, so it
    // must not go through the coalesced save() (see loadIdentitySnapshot).
    snapshot: function(){ try{ return saveFlushed(); }catch(e){ try{return saveNow();}catch(e2){return false;} } },
    // One-time safety backup of pre-identity local progress (never overwrites).
    ensureBackup: function(){
      try{
        var bk=LS_KEY+":backup:pre-identity";
        if(!localStorage.getItem(bk)){
          var raw=localStorage.getItem(LS_KEY);
          if(raw) localStorage.setItem(bk,raw);
        }
      }catch(e){}
    },
    // Point future save() calls at uid WITHOUT replacing live S (continuity
    // path: the caller keeps the current live state, then snapshots it).
    setActiveOnly: function(uid){ setActiveIdentityOnly(uid); },
    // Full switch: point at uid AND replace live S with its snapshot/defaults.
    activate: function(uid){
      // Flush pending writes under the outgoing identity before switching.
      try{ saveFlushed(); }catch(e){ try{ saveNow(); }catch(e2){} }
      setActiveIdentityOnly(uid);
      loadIdentitySnapshot(uid);
      try{ applyAll(); }catch(e){}
      return S;
    },
    hasSnapshot: function(uid){ try{ return !!localStorage.getItem(dmStateKey(uid)); }catch(e){ return false; } }
  };
}catch(e){}
/* Live bridge for optional integrations (auth/cloud-sync read window.S).
   A getter is used so it stays correct across S reassignments (import/wipe). */
try{Object.defineProperty(window,"S",{configurable:true,get:function(){return S;}});}catch(e){try{window.S=S;}catch(e2){}}
function todayStr(d){const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");}
function allWords(){return VOCAB.concat(S.customWords||[]);}
/* Perf: cached word-bank views (invalidated by bank growth only).
   allWords() allocates a 22k+ concat per call and is invoked several times
   per keystroke (dmWordHits, verbs, global search); allVerbs() additionally
   re-conjugates every verb per call. These caches make repeat calls O(1);
   merges only ever append, so a length check correctly invalidates them. */
let _dmWordsCache=null,_dmWordsCacheN=-1,_dmWordsCacheC=-1;
function dmWords(){
  try{
    var n=(typeof VOCAB!=="undefined"&&VOCAB)?VOCAB.length:-1;
    var c=0; try{ c=(S&&S.customWords)?S.customWords.length:0; }catch(e){}
    if(_dmWordsCache&&_dmWordsCacheN===n&&_dmWordsCacheC===c)return _dmWordsCache;
    var w=allWords(); _dmWordsCache=w; _dmWordsCacheN=n; _dmWordsCacheC=c; return w;
  }catch(e){ try{return allWords();}catch(e2){return [];} }
}
let _dmVerbCache=null,_dmVerbCacheN=-1;
function dmVerbs(){
  try{
    var w=dmWords(), n=w.length;
    if(_dmVerbCache&&_dmVerbCacheN===n)return _dmVerbCache;
    _dmVerbCache=allVerbs(); _dmVerbCacheN=n; return _dmVerbCache;
  }catch(e){ try{return allVerbs();}catch(e2){return [];} }
}
/* Incremental normalized rows for the small banks scanned per keystroke
   (verbs ~900, grammar ~1000): append-on-growth like dmWordHits._idx /
   sentA1SearchRows, so per-keystroke work is indexOf-only with zero dmNorm
   or string-concat cost per item. */
let _dmVerbRows=null,_dmVerbRowsN=0;
function dmVerbRows(){
  try{
    var vs=dmVerbs(), rows=_dmVerbRows||[], start=0;
    if(!_dmVerbRows||_dmVerbRowsN>vs.length){ rows=[]; start=0; }
    else{ start=_dmVerbRowsN; }
    for(var i=start;i<vs.length;i++){ try{ var v=vs[i]; rows.push({v:v,n:dmNorm((v.inf||"")+" "+(v.ar||""))}); }catch(e){} }
    _dmVerbRows=rows; _dmVerbRowsN=vs.length; return rows;
  }catch(e){ return []; }
}
let _dmGramRows=null,_dmGramRowsN=0;
function dmGramRows(){
  try{
    if(typeof GRAMMAR==="undefined")return [];
    var rows=_dmGramRows||[], start=0, n=GRAMMAR.length;
    if(!_dmGramRows||_dmGramRowsN>n){ rows=[]; start=0; }
    else{ start=_dmGramRowsN; }
    for(var i=start;i<n;i++){ try{ var g=GRAMMAR[i]; rows.push({g:g,n:dmNorm((g.title||"")+" "+(g.body||""))}); }catch(e){} }
    _dmGramRows=rows; _dmGramRowsN=n; return rows;
  }catch(e){ return []; }
}
if(typeof window!=="undefined"){ try{window.dmWords=dmWords;window.dmVerbs=dmVerbs;window.dmVerbRows=dmVerbRows;window.dmGramRows=dmGramRows;}catch(e){} }
/* Dashboard snapshot accessor for leaves (study/adv/home/curriculum).
   Returns the current render chain's counts when fresh (same generation +
   same bank length), else null -> caller falls back to own scans. */
function dmDashSnap(){try{
  var s=window.__dashSnap;if(!s||s.gen!==(window.__dashGen||0))return null;
  var n=(typeof VOCAB!=="undefined"&&VOCAB?VOCAB.length:0)+((S&&S.customWords)?S.customWords.length:0);
  if(s.n!==n)return null;
  return s;
}catch(e){return null;}}
try{if(typeof window!=="undefined")window.dmDashSnap=dmDashSnap;}catch(e){}

function getStatus(id){try{return ((S&&S.status)||{})[id]||"new";}catch(e){return "new";}}
function setStatus(id,st){try{if(!S.status||typeof S.status!=="object")S.status={};S.status[id]=st;save();}catch(e){}}
const STATUS_AR={new:"🆕 جديدة",review:"🔁 مراجعة",hard:"🔴 صعبة",known:"✅ محفوظة",later:"⏳ لاحقًا"};

/* ============ HELPERS ============ */
function $(id){return document.getElementById(id);}
function toast(msg,cls){try{const box=$("toasts");if(!box)return;const t=document.createElement("div");t.className="toast "+(cls||"");t.textContent=msg;box.appendChild(t);setTimeout(()=>{try{t.remove();}catch(e){}},2600);}catch(e){}}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const tmp=a[i];a[i]=a[j];a[j]=tmp;}return a;}
/* Fairness helper: shuffled DISPLAY order for option indices (Fisher-Yates).
   Render buttons in the returned order with data-i = ORIGINAL index, then
   compare the clicked original index to the stored correct index.
   Never assume position 0 is correct. */
function dmQuizOrder(n){return shuffle(Array.from({length:n},function(_,i){return i;}));}
function currentRate(){try{const v=parseFloat((S&&S.settings&&S.settings.speed)||($("speedSelect")&&$("speedSelect").value)||1);return (v>0&&v<=2)?v:1;}catch(e){return 1;}}
/* Unified German pronunciation engine: Native Android TTS -> Web Speech API -> Audio fallback */
var _deVoice=null;
function loadGermanVoice(){
  try{
    if(!("speechSynthesis" in window)||!window.speechSynthesis)return null;
    const vs=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];
    if(!vs||!vs.length)return _deVoice;
    const german=getGermanVoices(vs);
    if(german.length)_deVoice=german[0];
    return _deVoice;
  }catch(e){return _deVoice;}
}
/* German voice discovery: normalize BCP-47 (de, de-DE, de-AT, de-CH, de_DE), dedup by voiceURI. Never invents voices. */
function isGermanLang(lang){
  try{
    const l=String(lang||"").trim().toLowerCase().replace(/_/g,"-");
    return l==="de"||l.indexOf("de-")===0;
  }catch(e){return false;}
}
function getGermanVoices(vs){
  try{
    const list=vs||((("speechSynthesis" in window)&&window.speechSynthesis&&window.speechSynthesis.getVoices)?window.speechSynthesis.getVoices():[]);
    const seen={};
    const out=[];
    (list||[]).forEach(function(v){
      try{
        if(!v||!isGermanLang(v.lang))return;
        const key=v.voiceURI||(v.name+"|"+v.lang);
        if(seen[key])return;
        seen[key]=1;
        out.push(v);
      }catch(e){}
    });
    const rank=function(v){
      const l=String((v&&v.lang)||"").trim().toLowerCase().replace(/_/g,"-");
      if(l==="de-de")return 0;
      if(l==="de")return 1;
      if(l==="de-at")return 2;
      if(l==="de-ch")return 3;
      return 4;
    };
    out.sort(function(a,b){
      const r=rank(a)-rank(b);
      if(r!==0)return r;
      const al=a&&a.localService?0:1;
      const bl=b&&b.localService?0:1;
      return al-bl;
    });
    return out;
  }catch(e){return [];}
}
/* Central voice resolver: persisted voiceURI -> ranked German voice -> cached -> null. */
function getPreferredGermanVoice(){
  try{
    const uri=(S&&S.settings&&S.settings.germanVoiceURI)||"";
    const german=getGermanVoices();
    if(!german.length)return null;
    if(uri){
      const found=german.find(function(v){return v.voiceURI===uri;});
      if(found){_deVoice=found;return found;}
    }
    _deVoice=german[0];
    return german[0];
  }catch(e){
    try{
      const german=getGermanVoices();
      if(german.length){_deVoice=german[0];return german[0];}
    }catch(e2){}
    return null;
  }
}
function setGermanVoiceURI(uri){
  try{
    if(!S.settings||typeof S.settings!=="object")S.settings={};
    S.settings.germanVoiceURI=uri||"";
    save();
  }catch(e){}
}
/* Voice loading lifecycle: idle | loading | loaded | empty | unavailable. Chrome/Android/WebView
   often return [] on first getVoices(); voices arrive later via onvoiceschanged. [] at boot
   never means "no voices" until bounded retries are exhausted (empty) or Web Speech is
   missing entirely (unavailable). */
var _voiceLoadingState="idle";
var _voiceLoadRetryCount=0;
var _voiceLoadMaxRetries=5;
var _voiceLoadRetryDelay=300;
function setVoiceLoadingState(state){
  _voiceLoadingState=state;
  try{
    const select=$("germanVoiceSelect");
    if(select&&state==="loading"&&!select.options.length){
      const opt=document.createElement("option");
      opt.value="";
      opt.textContent=(typeof t==="function"?t("set_voice_loading"):null)||"Loading voices…";
      select.appendChild(opt);
    }
  }catch(e){}
}
function scheduleVoiceLoadRetry(){
  if(_voiceLoadRetryCount>=_voiceLoadMaxRetries)return;
  _voiceLoadRetryCount++;
  setTimeout(function(){
    try{
      if(("speechSynthesis" in window)&&window.speechSynthesis){
        const vs=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];
        if(vs&&vs.length){
          populateGermanVoiceSelect();
        }else{
          scheduleVoiceLoadRetry();
        }
      }
    }catch(e){}
  },_voiceLoadRetryDelay*_voiceLoadRetryCount);
}
try{
  if("speechSynthesis" in window&&window.speechSynthesis){
    try{
      const initial=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];
      if(initial&&initial.length){
        loadGermanVoice();
        populateGermanVoiceSelect();
      }else{
        setVoiceLoadingState("loading");
        scheduleVoiceLoadRetry();
      }
    }catch(e){}
    try{
      window.speechSynthesis.onvoiceschanged=function(){
        try{
          loadGermanVoice();
          populateGermanVoiceSelect();
        }catch(e){}
      };
    }catch(e){}
  }
}catch(e){}
function populateGermanVoiceSelect(){
  try{
    const select=$("germanVoiceSelect");
    if(!select){updateVoiceStatus();return;}
    if(!hasWebSpeech()){
      _voiceLoadingState="unavailable";
      select.innerHTML="";
      const opt=document.createElement("option");
      opt.value="";
      opt.disabled=true;
      opt.textContent=(typeof t==="function"?t("set_voice_unavailable"):null)||"System speech is unavailable in this browser";
      select.appendChild(opt);
      select.disabled=true;
      updateVoiceStatus();
      return;
    }
    select.disabled=false;
    const german=getGermanVoices();
    if(!german.length){
      if(_voiceLoadingState==="loading"&&_voiceLoadRetryCount<_voiceLoadMaxRetries){
        select.innerHTML="";
        const opt=document.createElement("option");
        opt.value="";
        opt.disabled=true;
        opt.textContent=(typeof t==="function"?t("set_voice_loading"):null)||"Loading voices…";
        select.appendChild(opt);
        select.disabled=true;
        scheduleVoiceLoadRetry();
        updateVoiceStatus();
        return;
      }
      _voiceLoadingState="empty";
      select.innerHTML="";
      const opt=document.createElement("option");
      opt.value="";
      opt.disabled=true;
      opt.textContent=(typeof t==="function"?t("set_voice_none"):null)||"No German voices are currently available";
      select.appendChild(opt);
      updateVoiceStatus();
      return;
    }
    _voiceLoadingState="loaded";
    const currentURI=(S&&S.settings&&S.settings.germanVoiceURI)||"";
    select.innerHTML="";
    const defaultOpt=document.createElement("option");
    defaultOpt.value="";
    defaultOpt.textContent=(typeof t==="function"?t("set_voice_default"):null)||"Default voice";
    if(!currentURI)defaultOpt.selected=true;
    select.appendChild(defaultOpt);
    german.forEach(function(v){
      const opt=document.createElement("option");
      opt.value=v.voiceURI||v.name;
      let label=v.name||v.voiceURI||v.lang;
      if(v.lang)label+=" ("+v.lang+")";
      if(v.localService)label+=" "+((typeof t==="function"?t("set_voice_local"):null)||"(local)");
      opt.textContent=label;
      if(currentURI&&v.voiceURI===currentURI)opt.selected=true;
      select.appendChild(opt);
    });
    updateVoiceStatus();
  }catch(e){}
}
/* Settings status line: mirrors selector state, never blocks the app. */
function updateVoiceStatus(){
  try{
    const el=$("voiceStatus");
    if(!el)return;
    const hint=$("voiceHint");
    if(_voiceLoadingState==="loaded"){
      el.textContent=(typeof t==="function"?t("set_voice_ok"):null)||"✓ German voice available";
      if(hint)hint.textContent="";
    }else if(_voiceLoadingState==="loading"){
      el.textContent=(typeof t==="function"?t("set_voice_loading"):null)||"Loading voices…";
      if(hint)hint.textContent="";
    }else if(_voiceLoadingState==="unavailable"){
      el.textContent="⚠ "+((typeof t==="function"?t("set_voice_unavailable"):null)||"System speech is unavailable in this browser");
      if(hint)hint.textContent=(typeof t==="function"?t("set_voice_hint"):null)||"";
    }else{
      el.textContent="⚠ "+((typeof t==="function"?t("set_voice_none"):null)||"No German voices are currently available");
      if(hint)hint.textContent=(typeof t==="function"?t("set_voice_hint"):null)||"";
    }
  }catch(e){}
}
function refreshGermanVoices(){
  try{
    _voiceLoadRetryCount=0;
    _voiceLoadingState="idle";
    if(("speechSynthesis" in window)&&window.speechSynthesis){
      try{window.speechSynthesis.getVoices();}catch(e){}
      const vs=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];
      if(vs&&vs.length){
        loadGermanVoice();
        populateGermanVoiceSelect();
      }else{
        setVoiceLoadingState("loading");
        scheduleVoiceLoadRetry();
        populateGermanVoiceSelect();
      }
    }else{
      populateGermanVoiceSelect();
    }
    toast((typeof t==="function"?t("set_voice_refreshed"):null)||"Voice list refreshed","ok");
  }catch(e){}
}
function getVoiceDiagnostics(){
  try{
    const all=(("speechSynthesis" in window)&&window.speechSynthesis&&window.speechSynthesis.getVoices)?window.speechSynthesis.getVoices():[];
    return{
      supported:("speechSynthesis" in window),
      totalVoices:all?all.length:0,
      germanVoices:getGermanVoices(all).map(function(v){return{name:v.name,lang:v.lang,voiceURI:v.voiceURI,localService:!!v.localService};}),
      selectedURI:(S&&S.settings&&S.settings.germanVoiceURI)||"",
      loadingState:_voiceLoadingState
    };
  }catch(e){return{supported:false,totalVoices:0,germanVoices:[],selectedURI:"",loadingState:_voiceLoadingState};}
}
function hasNativeTTS(){try{return (typeof window.AndroidTTS!=="undefined")&&window.AndroidTTS&&typeof window.AndroidTTS.speak==="function";}catch(e){return false;}}
function speakWithNative(text,rate){
  window.AndroidTTS.stop?window.AndroidTTS.stop():null;
  try{if(typeof window.AndroidTTS.setRate==="function"){try{window.AndroidTTS.setRate(rate);}catch(e){}}}catch(e){}
  window.AndroidTTS.speak(text);
  return true;
}
function hasWebSpeech(){
  try{
    return ("speechSynthesis" in window)&&window.speechSynthesis&&typeof SpeechSynthesisUtterance!=="undefined";
  }catch(e){return false;}
}
function speakWithWeb(text,rate){
  try{
    if(!text)return false;
    const r=(typeof rate==="number"&&isFinite(rate)&&rate>0&&rate<=2)?rate:1;
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang="de-DE";u.rate=r;
    const gv=getPreferredGermanVoice();
    if(gv){
      try{
        const live=getGermanVoices();
        const stillThere=live.some(function(v){return (v.voiceURI&&v.voiceURI===gv.voiceURI)||(v.name===gv.name&&v.lang===gv.lang);});
        if(stillThere&&isGermanLang(gv.lang))u.voice=gv;
      }catch(e){}
    }
    /* No explicit German voice (none installed, or voices still loading):
       speak with lang="de-DE" and the browser default voice instead of
       returning false — the utterance language hint lets the browser pick
       a matching voice when one exists. */
    try{u.onerror=function(){try{window.speechSynthesis.cancel();}catch(e){} try{toast(window.t("sc_tts_fail"),"err");}catch(e2){}};}catch(e){}
    try{window.speechSynthesis.speak(u);}catch(e){return false;}
    return true;
  }catch(e){return false;}
}
function stopAllSpeech(){
  try{if(hasNativeTTS()&&window.AndroidTTS.stop)window.AndroidTTS.stop();}catch(e){}
  try{if(("speechSynthesis" in window)&&window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}
}
function speakGerman(text){
  const t=String(text==null?"":text).trim();
  if(!t)return;
  const rate=currentRate();
  try{stopAllSpeech();}catch(e){}
  if(hasNativeTTS()){
    try{if(speakWithNative(t,rate))return;}catch(e){}
  }
  if(hasWebSpeech()){
    try{if(speakWithWeb(t,rate))return;}catch(e){}
  }
  toast(window.t("sc_tts_fail"),"err");
}
function speak(text){speakGerman(text);}
/* Single mic slot: starting a new SpeechRecognition session always stops the
   previous one first (prevents overlapping sessions on double-tap / fast nav).
   Helpers are global so all mic entry points share the discipline. */
var _dmMicActive=null;
function dmMicStart(r){
  try{
    if(_dmMicActive&&_dmMicActive!==r){
      try{_dmMicActive.onresult=null;_dmMicActive.onerror=null;_dmMicActive.onend=null;}catch(e){}
      try{_dmMicActive.stop();}catch(e){}
      try{if(_dmMicActive.abort)_dmMicActive.abort();}catch(e){}
    }
  }catch(e){}
  _dmMicActive=r||null;
  return r;
}
function dmMicEnd(r){try{if(!r||_dmMicActive===r)_dmMicActive=null;}catch(e){}}
/* Arabic TTS mirror of speakGerman: ar voice + ar fallback, same no-overlap rules. */
function speakAr(text){
  const t=String(text==null?"":text).trim();
  if(!t)return;
  const rate=currentRate();
  try{stopAllSpeech();}catch(e){}
  try{
    if(typeof window.AndroidTTS!=="undefined"&&window.AndroidTTS&&typeof window.AndroidTTS.speak==="function"){
      try{if(typeof window.AndroidTTS.setRate==="function"){try{window.AndroidTTS.setRate(rate);}catch(e){}}}catch(e){}
      window.AndroidTTS.speak(t);return;
    }
  }catch(e){}
  if(hasWebSpeech()){
    try{
      window.speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(t);
      u.lang="ar";u.rate=rate;
      try{u.onerror=function(){try{toast(window.t("sc_tts_fail"),"err");}catch(e){}};}catch(e){}
      try{
        const vs=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];
        const f=vs.find(v=>v.lang&&v.lang.toLowerCase().indexOf("ar")===0);
        if(f)u.voice=f;
      }catch(e){}
      window.speechSynthesis.speak(u);return;
    }catch(e){}
  }
  try{toast(window.t("sc_tts_fail"),"err");}catch(e){}
}
/* real=true (default): genuine learning activity → streak + study day.
   real=false ("light"): trivial UI actions (audio preview, saving settings) →
   no streak, no study day. Prevents streak inflation without real study. */
function markStudyDay(real){
  if(real===false)return;
  const t=todayStr();
  S.studyDays[t]=true;
  if(S.streak.last!==t){
    const y=new Date();y.setDate(y.getDate()-1);
    if(S.streak.last===todayStr(y)){S.streak.count+=1;}
    else if(!S.streak.last){S.streak.count=1;}
    else{
      // UTC-midnight diff: immune to DST/local-time edge cases.
      const a=Date.UTC(+t.slice(0,4),+t.slice(5,7)-1,+t.slice(8,10));
      const b=Date.UTC(+S.streak.last.slice(0,4),+S.streak.last.slice(5,7)-1,+S.streak.last.slice(8,10));
      const diff=Math.round((a-b)/86400000);S.streak.count=(diff===1)?S.streak.count+1:1;
    }
    S.streak.last=t;
    if(S.streak.count>S.streak.longest)S.streak.longest=S.streak.count;
  }
  if(S.planner.day!==t){S.planner.day=t;S.planner.dw=0;S.planner.ds=0;S.planner.dm=0;}
  save();renderStreak();
}
function renderStreak(){
  $("topStreak").textContent="🔥 "+(S.streak.count||0);
  var unit=(typeof window.t==="function")?window.t("sc_streak_u"):"";
  $("sideStreak").textContent="🔥 "+(S.streak.count||0)+(unit?" "+unit:"");
}

/* ============ NAV ============ */
/* Lazy-init for heavy sections: their grids render on first visit instead of
   at startup, so initial load stays fast and one section's error can never
   blank the others (each render is also individually guarded). */
const DM_LAZY={vocab:renderVocab,sentences:renderSentences,verbs:renderVerbs,grammar:renderGrammar,explain:renderExplainIndex};
const dmRendered={};
function ensureSection(n){if(DM_LAZY[n]&&!dmRendered[n]){dmRendered[n]=1;try{DM_LAZY[n]();}catch(e){console.error(e);}}}
/* ---------- dataset-version-aware deferred rendering (ADDITIVE) ----------
   DMDataRev (owned + bumped by curriculum.js merges) counts content revisions
   per domain. Each merge-dependent renderer stamps the revisions it rendered
   at; dmSectionStale() compares only that section's domains. Merges refresh
   the VISIBLE section immediately and leave hidden sections for their next
   visit (dmRefreshSectionIfStale, called from showPage below and from the
   merge path). No second store, no duplicate caches — revisions describe the
   existing banks, and every bank cache already self-invalidates on growth. */
/* NOTE on dashboard deps: renderDashboard proper (and its callees
   renderNextBestStep/renderFocusRow/computeWeakAreas) reads words, statuses,
   SRS, mistakes and quiz stats — never SENTENCES. Sentence-derived dashboard
   numbers (cmdBankCount/cntSents) refresh unconditionally on EVERY dashboard
   visit via the pre-existing applyLang->cmdRender path, so mapping "sentences"
   here would only reintroduce a ~190ms full dashboard rebuild on
   sentence-only merges for zero freshness gain. */
var DM_MERGE_DEPS={vocab:["vocab","filters"],sentences:["sentences"],verbs:["vocab"],grammar:["grammar"],explain:["explain","grammar"],dashboard:["vocab"],review:["vocab"],stats:["vocab"]};
var dmRenderedRev={};
try{window.__dmRenderStat=window.__dmRenderStat||{full:0,scoped:0};}catch(e){}
function dmRevSnap(){var s={};try{var r=window.DMDataRev||{};["vocab","sentences","grammar","explain","filters","reading"].forEach(function(d){s[d]=(typeof r[d]==="number")?r[d]:0;});}catch(e){}return s;}
function dmStampRev(sec){try{dmRenderedRev[sec]=dmRevSnap();}catch(e){}return true;}
function dmSectionStale(sec){
  try{
    var deps=DM_MERGE_DEPS[sec];if(!deps||!deps.length)return false;
    var cur=dmRevSnap(),was=dmRenderedRev[sec];
    if(!was)return true; /* rendered but never stamped (e.g. renderer threw): retry is safe. */
    for(var i=0;i<deps.length;i++){if((cur[deps[i]]||0)!==(was[deps[i]]||0))return true;}
  }catch(e){}
  return false;
}
function dmActivePage(){try{var a=document.querySelector(".page.active");if(a&&a.id&&a.id.indexOf("page-")==0)return a.id.slice(5);}catch(e){}return null;}
function dmRefreshSectionIfStale(n,why){
  /* Returns true when it rendered. Central deferred-refresh hook: re-renders
     a section ONLY on measured data staleness, preserving live filters
     (renderers read current inputs) and scroll (page-state restores after
     showPage). Bypasses skipRender as-left guards on purpose: data currency
     wins, with identical filter/scroll preservation as a merge renderAll. */
  try{
    if(!n||!DM_MERGE_DEPS[n])return false;
    if(typeof dmRendered!=="undefined"&&dmRendered&&DM_LAZY&&DM_LAZY[n]&&!dmRendered[n])return false; /* ensureSection just rendered it (it stamps). */
    if(!dmSectionStale(n))return false;
    var done=false;
    if(DM_LAZY&&DM_LAZY[n]&&typeof DM_LAZY[n]==="function"){try{DM_LAZY[n]();done=true;}catch(e){console.error(e);}}
    else if(n==="dashboard"&&typeof renderDashboard==="function"){try{renderDashboard();done=true;}catch(e){console.error(e);}}
    else if(n==="review"&&typeof renderReview==="function"){try{renderReview();done=true;}catch(e){console.error(e);}}
    else if(n==="stats"&&typeof renderStats==="function"){try{renderStats();done=true;}catch(e){console.error(e);}}
    if(done){dmStampRev(n);try{if(why==="merge"&&window.__dmRenderStat)window.__dmRenderStat.scoped++;}catch(e){}return true;}
  }catch(e){}
  return false;
}
function dmRefreshVisibleAfterMerge(){
  /* Merge path: refresh the visible section iff its data changed. Returns the
     refreshed page name (or null) for the merge diary. */
  try{
    var pg=dmActivePage();
    if(pg&&dmRefreshSectionIfStale(pg,"merge"))return pg;
  }catch(e){}
  return null;
}
/* DM-005: lazy packs merge in bursts (idle prefetch + on-demand kinds). The
   review badge lives outside page renderers and used to update only when the
   review page was visited. Recompute the global badge on EVERY merge event and
   throttle only the expensive visible-section re-render. Putting the badge
   behind the throttle let a delayed/starved timer leave it stale while the
   dashboard counts were already current. */
let dmCounterT=null,dmCounterAt=0;
function dmLibStatus(){
  try{if(window.Curriculum&&typeof Curriculum.libStatus==="function")return Curriculum.libStatus();}catch(e){}
  return null;
}
function dmLibText(k,fallback){
  try{if(typeof t==="function"){var v=t(k);if(v&&v!==k)return v;}}catch(e){}
  return fallback;
}
function dmUpdateReviewBadge(){
  try{
    const badge=$("navReviewBadge");
    if(!badge)return null;
    const lib=dmLibStatus();
    if(lib&&lib.phase==="loading"){
      badge.textContent="…";
      badge.setAttribute("data-lib-phase","loading");
      badge.title=dmLibText("x_lib_loading","Loading library…");
      return null;
    }
    badge.removeAttribute("data-lib-phase");
    badge.removeAttribute("title");
    const due=dueCount();
    badge.textContent=String(due);
    return due;
  }catch(e){return null;}
}
/* G1: one visible state for the lazy library. Counts are provisional while
   the idle packs merge; terminal failure is shown instead of a fake total. */
function dmRenderLibState(detail){
  try{
    const el=$("dmLibState");
    if(!el)return;
    const st=detail||dmLibStatus();
    if(!st)return;
    const phase=st.phase||"loading";
    const key=phase==="loading"?"x_lib_loading":phase==="partial"?"x_lib_partial":phase==="unavailable"?"x_lib_unavailable":"x_lib_ready";
    const fallback=phase==="loading"?"⏳ Loading the vocabulary library… counts are provisional":phase==="partial"?"⚠️ Library incomplete — some packs failed to load.":phase==="unavailable"?"⛔ Library unavailable — counts are not available.":"✅ Library fully loaded";
    el.textContent=dmLibText(key,fallback);
    el.setAttribute("data-phase",phase);
    el.setAttribute("data-pending",String((st.pending||[]).length));
    el.style.display="block";
    if(phase==="loading"){
      el.style.background="rgba(245,179,1,.12)";
      el.style.borderColor="rgba(245,179,1,.35)";
    }else if(phase==="ready"){
      el.style.background="rgba(34,197,94,.12)";
      el.style.borderColor="rgba(34,197,94,.35)";
      clearTimeout(dmRenderLibState._t);
      dmRenderLibState._t=setTimeout(function(){try{el.style.display="none";}catch(e){}},3500);
    }else{
      el.style.background="rgba(239,68,68,.12)";
      el.style.borderColor="rgba(239,68,68,.35)";
    }
    dmUpdateReviewBadge();
  }catch(e){}
}
try{window.addEventListener("dm-lib-state",function(e){dmRenderLibState(e.detail);});}catch(e){}
function dmRefreshCounters(){
  try{
    dmUpdateReviewBadge();
    const pg=dmActivePage();
    if(pg==="dashboard"){
      /* DM-005: cmdJourney builds #cmdRail once and then returns early, so a
         merge-only refresh left its "known / total" line on the boot snapshot.
         Force that one rail to repaint from the live bank. */
      try{var _rail=$("cmdRail");if(_rail)_rail._built=false;}catch(e0){}
      if(window.DMHome&&typeof window.DMHome.render==="function")window.DMHome.render();
      else renderDashboard();
    }else if(pg&&DM_MERGE_DEPS[pg]){
      dmRefreshSectionIfStale(pg,"merge");
    }
  }catch(e){}
}
function dmRefreshCountersSoon(){
  /* Badge first, always. The rest (page re-render) stays throttled: a burst
     of ~100 packs costs one dashboard rebuild, not one per pack. */
  try{dmUpdateReviewBadge();}catch(e){}
  try{
    const now=Date.now();
    if(!dmCounterAt||now-dmCounterAt>450){dmCounterAt=now;dmRefreshCounters();return;}
    clearTimeout(dmCounterT);
    dmCounterT=setTimeout(function(){dmCounterAt=Date.now();dmRefreshCounters();},450);
  }catch(e){}
}
try{
  window.addEventListener("dm-lib-lazy-ready",dmRefreshCountersSoon);
  window.addEventListener("dm-lib-kind-ready",dmRefreshCountersSoon);
  /* A trailing timer can be starved in a background tab. When the tab becomes
     visible again, reconcile all count surfaces from the live banks. */
  document.addEventListener("visibilitychange",function(){if(!document.hidden)dmRefreshCounters();});
}catch(e){}
function showPage(name){
  try{if(typeof stopQTimer==="function")stopQTimer();}catch(e){}
  try{window.DM_PAGE_TOKEN=(window.DM_PAGE_TOKEN||0)+1;}catch(e){}
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
  try{ensureSection(name);}catch(e){console.error(e);}
  /* Flashcards keep a persistent deck (never rebuilt on visit); re-render the
     current card so it follows the interface language (incl. after a switch,
     which invalidates the preserved-DOM cache but must not reshuffle). */
  try{if(name==="flashcards"){if(typeof backfillWordEn==="function")backfillWordEn();if(flashList&&flashList.length){if(typeof renderFlash==="function")renderFlash();}else if(typeof buildFlash==="function")buildFlash();}}catch(e){console.error(e);}
  try{if(typeof dmRefreshSectionIfStale==="function")dmRefreshSectionIfStale(name,"visit");}catch(e){console.error(e);}
  try{if(window.DMDrawer&&typeof window.DMDrawer.close==="function"){window.DMDrawer.close();}else{const _sb=$("sidebar");if(_sb)_sb.classList.remove("open");const _so=$("sidebarOverlay");if(_so)_so.classList.remove("show");try{document.body.classList.remove("drawer-open");}catch(e){}}}catch(e){}
  /* Page-state preservation: when DMPageState will restore a saved scroll
     position for this page, do NOT scroll to top first (avoids jump/flicker).
     First visits and explicit content opens still start at the top. */
  var _dmKeepScroll=false;
  try{_dmKeepScroll=!!(window.DMPageState&&typeof window.DMPageState.willRestore==="function"&&window.DMPageState.willRestore(name));}catch(e){}
  if(!_dmKeepScroll){
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){try{window.scrollTo(0,0);}catch(_){}}
  }
  requestAnimationFrame(observeReveals);
}
document.querySelectorAll(".nav-item").forEach(b=>{if(b.hasAttribute("data-action"))return;b.addEventListener("click",()=>showPage(b.dataset.page));});
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.getAttribute("data-goto"))));
/* ============ DRAWER (single authoritative sidebar controller) ============
   States: #sidebar.open + #sidebarOverlay.show + body.drawer-open.
   Closed = fully off-viewport via CSS transform (+ visibility hidden +
   pointer-events none in sovereign.css/style.css), so it never occupies
   layout, covers content, traps touches, or leaves a click-blocking layer.
   RTL: drawer docks right, hides rightwards — direction preserved. */
(function initDMDrawer(){
  try{
    if(window.__dmDrawerInit) return;
    window.__dmDrawerInit=true;
    function els(){return {sb:document.getElementById("sidebar"),ov:document.getElementById("sidebarOverlay"),btn:document.getElementById("menuBtn")};}
    /* Drawer mode exists only at <=860px (see CSS @media(max-width:860px)).
       On desktop the sidebar is a permanently visible docked column
       (position:sticky, no off-viewport transform), so it must NEVER carry
       inert=true or aria-hidden="true" — either flag silently makes every
       .nav-item unclickable while looking perfectly normal. */
    function isDocked(){try{return window.innerWidth>860;}catch(e){return false;}}
    function syncA11y(open){
      try{
        const {sb,btn}=els();
        if(isDocked()){
          if(btn) btn.setAttribute("aria-expanded","false");
          if(sb){
            sb.setAttribute("aria-hidden","false");
            if("inert" in sb) sb.inert=false;
          }
          return;
        }
        if(btn) btn.setAttribute("aria-expanded",open?"true":"false");
        if(sb){
          sb.setAttribute("aria-hidden",open?"false":"true");
          if("inert" in sb) sb.inert=!open;
        }
      }catch(e){}
    }
    function open(){
      try{
        const {sb,ov}=els();
        if(sb) sb.classList.add("open");
        if(ov) ov.classList.add("show");
        try{document.body.classList.add("drawer-open");}catch(e){}
        syncA11y(true);
      }catch(e){}
    }
    function close(returnFocus){
      try{
        const {sb,ov,btn}=els();
        if(sb) sb.classList.remove("open");
        if(ov) ov.classList.remove("show");
        try{document.body.classList.remove("drawer-open");}catch(e){}
        syncA11y(false);
        if(returnFocus&&btn&&typeof btn.focus==="function"){try{btn.focus({preventScroll:true});}catch(e){}}
      }catch(e){}
    }
    function isOpen(){try{if(isDocked())return false;const {sb}=els();return !!(sb&&sb.classList.contains("open"));}catch(e){return false;}}
    function toggle(){if(isDocked()){close();return;}if(isOpen())close();else open();}
    window.DMDrawer={open,close,toggle,isOpen};
    try{
      const {btn,ov}=els();
      if(btn&&!btn.__dmDrawerWired){btn.__dmDrawerWired=true;btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","sidebar");btn.addEventListener("click",toggle);}
      if(ov&&!ov.__dmDrawerWired){ov.__dmDrawerWired=true;ov.addEventListener("click",()=>close());}
      if(!window.__dmDrawerEscWired){window.__dmDrawerEscWired=true;document.addEventListener("keydown",e=>{try{if((e.key==="Escape"||e.key==="Esc")&&isOpen()){e.preventDefault();close(true);}}catch(_){}});}
      /* Crossing back to desktop must never strand a body scroll-lock or a
         stale open class: desktop sidebar is a docked column, not a drawer. */
      if(!window.__dmDrawerResizeWired){
        window.__dmDrawerResizeWired=true;
        let _dmMq=null;
        try{_dmMq=window.matchMedia("(min-width:861px)");}catch(e){_dmMq=null;}
        const onWide=()=>{try{if(window.innerWidth>860)close();}catch(e){}};
        if(_dmMq&&typeof _dmMq.addEventListener==="function")_dmMq.addEventListener("change",e=>{try{if(e.matches)close();}catch(_){}});
        else if(_dmMq&&typeof _dmMq.addListener==="function")_dmMq.addListener(e=>{try{if(e.matches)close();}catch(_){}});
        else window.addEventListener("resize",onWide);
      }
    }catch(e){}
    /* Initial state: CLOSED. Never auto-open on load/refresh; also repairs a
       stale open class should one ever be serialized into markup. */
    try{close();}catch(e){}
  }catch(e){}
})();

/* ============ THEME / SPEED ============ */
function applyTheme(){document.documentElement.setAttribute("data-theme",S.settings.theme);$("themeBtn").textContent=S.settings.theme==="dark"?"🌙":"☀️";try{applyColor();}catch(e){}}
/* ============ COLOR THEMES ============ */
function hexRgb(h){h=String(h||"").replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");const n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255].join(",");}
const THEMES=[
/* Obsidian × Cobalt × Champagne identity: every theme stays inside the brand
   palette. Unknown legacy ids fall back to THEMES[0] (themeById below). */
{id:"default",name:"Obsidian Cobalt",c1:"#285DFF",c2:"#4DA3FF",gold:"#D8B56A",p2:"#1D46C8"},
{id:"royal",name:"Royal Navy",c1:"#1D46C8",c2:"#4DA3FF",gold:"#D8B56A",p2:"#172750"},
{id:"cobalt",name:"Cobalt Depth",c1:"#285DFF",c2:"#B9E6FF",gold:"#D8B56A",p2:"#1D46C8"},
{id:"ice",name:"Ice Blue",c1:"#4DA3FF",c2:"#B9E6FF",gold:"#D8B56A",p1:"#285DFF",p2:"#1D46C8"},
{id:"champagne",name:"Champagne",c1:"#D8B56A",c2:"#E7CC91",gold:"#D8B56A",p1:"#1D46C8",p2:"#172750"},
{id:"platinum",name:"Platinum Ice",c1:"#285DFF",c2:"#B9E6FF",gold:"#8A6A2E",p2:"#1D46C8",base:"light"},
{id:"midnight",name:"Midnight Navy",c1:"#172750",c2:"#285DFF",gold:"#D8B56A",p2:"#0B1020"},
{id:"luxurygold",name:"Luxury Gold",c1:"#8A6A2E",c2:"#D8B56A",gold:"#E7CC91",p1:"#1D46C8",p2:"#172750",surf:{bg:"#0B1020",bg2:"#0F1730"}},
{id:"obsidian",name:"Obsidian",c1:"#B7C1D1",c2:"#4DA3FF",gold:"#D8B56A",p1:"#285DFF",p2:"#1D46C8",surf:{bg:"#0B1020",bg2:"#0F1730"}},
{id:"sapphireglass",name:"Sapphire Glass",c1:"#1D46C8",c2:"#4DA3FF",gold:"#D8B56A",p2:"#172750",surf:{border:"rgba(185,198,220,.20)"}}];
function themeById(id){return THEMES.find(t=>t.id===id)||THEMES[0];}
function applyColor(id){
  const t=themeById(id||(S.settings&&S.settings.color)||"default");
  const r=document.documentElement.style;
  r.setProperty("--violet",t.c1);r.setProperty("--neon",t.c2);r.setProperty("--cyan",t.c2);
  r.setProperty("--gold",t.gold);r.setProperty("--p1",t.p1||t.c1);r.setProperty("--p2",t.p2);
  r.setProperty("--v1",hexRgb(t.p1||t.c1));r.setProperty("--v2",hexRgb(t.c2));r.setProperty("--v3",hexRgb(t.gold));
  r.setProperty("--grad","linear-gradient(135deg,"+t.c1+","+t.c2+")");
  /* Optional per-theme surfaces (absent = legacy behavior, fully backward compatible).
     Previously applied overrides are always cleared first so switching back to a
     classic theme restores the base surfaces exactly. */
  ["--bg","--bg2","--card","--border","--text","--muted"].forEach(k=>r.removeProperty(k));
  if(t.base&&(typeof S!=="undefined")&&S&&S.settings&&S.settings.theme!==t.base){
    S.settings.theme=t.base;try{save();}catch(e){}
    document.documentElement.setAttribute("data-theme",t.base);
    const tb=$("themeBtn");if(tb)tb.textContent=t.base==="dark"?"🌙":"☀️";
  }
  if(t.surf){for(const k in t.surf){if(Object.prototype.hasOwnProperty.call(t.surf,k))r.setProperty("--"+k,t.surf[k]);}}
}
function setColor(id){S.settings.color=id;save();applyColor(id);renderThemes();toast(window.t("sc_set_color"),"ok");}
function renderThemes(){
  const box=$("themeGrid");if(!box)return;
  const cur=(S.settings&&S.settings.color)||"default";
  box.innerHTML=THEMES.map(t=>'<div class="theme-card'+(t.id===cur?" selected":"")+'" data-th="'+t.id+'"><div class="theme-prev" style="background:linear-gradient(135deg,'+t.c1+','+t.c2+')"></div><div class="theme-sw"><span style="background:'+t.c1+'"></span><span style="background:'+t.c2+'"></span><span style="background:'+t.gold+'"></span></div><div class="theme-name">'+t.name+'</div><div class="theme-hex">'+t.c1+' • '+t.c2+'</div></div>').join("");
  box.querySelectorAll("[data-th]").forEach(c=>c.addEventListener("click",()=>setColor(c.getAttribute("data-th"))));
}
$("themeBtn").addEventListener("click",()=>{S.settings.theme=S.settings.theme==="dark"?"light":"dark";save();applyTheme();});
$("themeBtn2").addEventListener("click",()=>{S.settings.theme=S.settings.theme==="dark"?"light":"dark";save();applyTheme();toast(window.t("sc_set_theme"),"ok");});
function syncSpeed(v){S.settings.speed=parseFloat(v);$("speedSelect").value=String(S.settings.speed);$("speedSelect2").value=String(S.settings.speed);save();}
$("speedSelect").addEventListener("change",e=>syncSpeed(e.target.value));
$("speedSelect2").addEventListener("change",e=>syncSpeed(e.target.value));
$("testVoice").addEventListener("click",()=>{
  try{
    speak("Ich lerne Deutsch. Guten Tag!");
    const gv=getPreferredGermanVoice();
    if(gv)toast((gv.name||gv.voiceURI||"")+" 🔊","ok");
    else toast((typeof t==="function"?t("set_voice_none"):null)||"No German voices are currently available","");
  }catch(e){try{speak("Ich lerne Deutsch. Guten Tag!");}catch(e2){}}
});
try{
  const gvs=$("germanVoiceSelect");
  if(gvs)gvs.addEventListener("change",e=>{try{if(!e.target.value||e.target.disabled){setGermanVoiceURI("");return;}}catch(err){}setGermanVoiceURI(e.target.value);speak("Ich lerne Deutsch. Guten Tag!");});
}catch(e){}
try{
  const gvr=$("refreshVoices");
  if(gvr)gvr.addEventListener("click",refreshGermanVoices);
}catch(e){}

/* ============ TYPING ============ */
const PHRASES=["der Tisch = الطاولة 🍎","احفظ الأداة مع الكلمة دائمًا! der / die / das","Ich lerne Deutsch 🇩🇪","راجع 20 كلمة يوميًا لتصل إلى A1 بسرعة ⚡","Streak اليوم: افتح التطبيق وذاكر 🔥"];
let phraseI=0,charI=0,del=false;
/* Idle guard for the hero typing animation: the loop historically ran its
   35/70ms DOM-write cadence forever — hidden tab, backgrounded PWA, or any
   other page open. When nothing is visible we skip the write/advance and
   re-check once per second; the visible animation keeps its exact timing. */
function typingIdle(){try{if(typeof document!=="undefined"&&document.hidden)return true;}catch(e){}try{var d=document.querySelector?document.querySelector("#page-dashboard"):null;if(d&&d.classList&&!d.classList.contains("active"))return true;}catch(e){}return false;}
function dmPhrases(){try{if(typeof uilang==="function"&&typeof window.t==="function"&&uilang()!=="ar"){var a=[window.t("sc_ph1"),window.t("sc_ph2"),window.t("sc_ph3"),window.t("sc_ph4"),window.t("sc_ph5")];if(a.every(function(x){return x&&x.indexOf("sc_ph")!==0;}))return a;}}catch(e){}return PHRASES;}
function typingLoop(){const el=$("typingText");if(!el)return;if(typingIdle()){setTimeout(typingLoop,1000);return;}const arr=dmPhrases();if(phraseI>=arr.length)phraseI=0;const p=arr[phraseI];el.textContent=p.slice(0,charI);if(!del){charI++;if(charI>p.length+8)del=true;}else{charI--;if(charI<=0){del=false;phraseI=(phraseI+1)%arr.length;}}setTimeout(typingLoop,del?35:70);}

/* ============ REVEAL ============ */
let observer=null;
function observeReveals(){
  if(!("IntersectionObserver" in window)){document.querySelectorAll(".reveal").forEach(e=>e.classList.add("visible"));return;}
  if(!observer)observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.1});
  /* Perf: scope to the visible page. The old full-document query re-matched
     ~10k nodes on every navigation; reveals in hidden pages are picked up
     when their page is shown (showPage always re-runs this). Same final
     state, fraction of the work. */
  let root=null;
  try{root=document.querySelector(".page.active")||document;}catch(e){root=document;}
  try{root.querySelectorAll(".reveal:not(.visible)").forEach(e=>observer.observe(e));}catch(e){}
}

/* ============ WORD CARD ============ */
function wordCard(w){
  const st=getStatus(w.id);const fav=dmFavSet().has(w.id);
  const art=wordArticle(w).toLowerCase();
  const artCls=art==="der"?"der":art==="die"?"die":art==="das"?"das":"none";
  const artTxt=art==="-"||!art?"–":art;
  const full=(art&&art!=="-"?art+" ":"")+w.de;
  const d=document.createElement("div");d.className="word-card glass";
  /* data-wid lets the single delegated #vocabGrid listener resolve the word
     (per-card/per-button listeners were ~9 per card). */
  try{d.setAttribute("data-wid",w.id);}catch(e){}
  const hasArt=!!art&&art!=="-";
  const deLine=hasArt?'<span class="article '+artCls+'">'+artTxt+'</span><span class="word-de">'+escapeHtml(w.de)+'</span>':'<span class="word-de">'+escapeHtml(w.de)+'</span>';
  const plLine=(isNounType(w.type)&&w.plural)?'<div class="de-plural"><span class="article '+artCls+' sm">'+artTxt+'</span><span>'+escapeHtml(w.plural)+'</span><button class="mini-btn" data-act="speakPl" title="'+t("sc_say_pl")+'">🔊</button></div>':'';
  const imgLine=w.img?'<img class="word-img" src="'+escapeHtml(w.img)+'" alt="'+escapeHtml(full)+'" loading="lazy">':'';
  d.innerHTML=
    '<div class="de-line" data-act="detail" title="'+t("sc_detail_title")+'">'+deLine+
    '<button class="mini-btn" data-act="copy" title="'+escapeHtml(t("sc_copy")+": "+full)+'" aria-label="'+escapeHtml(t("sc_copy")+": "+full)+'">📋</button>'+
    '<button class="mini-btn" data-act="speak" title="'+t("sc_say")+'">🔊</button>'+
    '<button class="mini-btn fav '+(fav?"active":"")+'" data-act="fav" title="'+t("sc_fav")+'">❤️</button></div>'+
    plLine+imgLine+
    '<div class="word-ar">'+escapeHtml(wordMeaning(w))+'</div>'+
    '<div class="word-pron">'+t("sc_pron")+escapeHtml(w.pron)+'</div>'+
    '<div class="word-ex"><div class="ex-de">'+escapeHtml(w.ex)+'</div><div>'+escapeHtml(wordExMeaning(w))+'</div></div>'+
    '<div class="word-meta"><span class="tag kap-tag">'+kapName(w.kap||"KX")+'</span><span class="tag">'+((typeof uilang==="function"&&uilang()!=="ar")?escapeHtml(catLang(w.cat)):escapeHtml(w.cat)+' • '+(CAT_AR[w.cat]||""))+'</span><span class="tag">'+escapeHtml(wordTypeLang(w.type))+'</span><span class="tag">'+escapeHtml(w.level||"A1")+'</span><span class="status-tag '+st+'">'+statusLang(st)+'</span></div>'+
    '<div class="card-actions">'+
    '<button class="mini-btn" data-act="known">'+t("sc_card_known")+'</button>'+
    '<button class="mini-btn" data-act="hard">'+t("sc_card_hard")+'</button>'+
    '<button class="mini-btn" data-act="review">'+t("sc_card_review")+'</button>'+
    '<button class="mini-btn" data-act="later">'+t("sc_card_later")+'</button>'+
    '<button class="mini-btn" data-act="speakEx">'+t("sc_card_ex")+'</button>'+
    '<button class="mini-btn" data-act="quiz">'+t("sc_card_quiz")+'</button></div>';
  return d;
}
/* Per-render favorites Set: O(1) membership per card instead of O(F) indexOf.
   Rebuilt by renderVocab before building cards; falls back to live S.favs. */
function dmFavSet(){
  try{
    const f=(typeof S!=="undefined"&&S&&S.favs)||[];
    let c=dmFavSet._c;
    if(!c||c.f!==f||c.n!==f.length){ c={f:f,n:f.length,s:new Set(f)}; dmFavSet._c=c; }
    return c.s;
  }catch(e){ return {has:function(){return false;}}; }
}
/* Single delegated click handler for #vocabGrid: identical dispatch to the
   former per-card/per-button listeners (same functions, same order, same
   toasts). Attached once; survives innerHTML re-renders. */
function dmVocabGridClick(ev){
  try{
    const g=$("vocabGrid");
    if(!g)return;
    const t=ev.target&&ev.target.closest?ev.target:null;
    if(!t)return;
    const card=t.closest(".word-card");
    if(!card||!g.contains(card))return;
    let wid=null;
    try{wid=card.getAttribute("data-wid");}catch(e){}
    const w=wid?wordById(wid):null;
    if(!w)return;
    const b=t.closest("button[data-act]");
    if(b&&g.contains(b)){
      const a=b.getAttribute("data-act");
      if(a==="detail")return;
      const full=(w.art!=="-"?w.art+" ":"")+w.de;
      if(a==="speak")speak(full);
      else if(a==="speakPl")speak(pluralFull(w));
      else if(a==="speakEx")speak(w.ex);
      else if(a==="fav")toggleFav(w.id);
      else if(a==="quiz")quickArticleQuiz(w);
      else if(a==="copy"){
        /* One-click copy of this entry's German headword (article included).
           Use the existing toast system; success only after writeText resolves. */
        const okMsg=window.t("sc_copy_ok"),failMsg=window.t("sc_copy_fail");
        try{
          if(navigator.clipboard&&typeof navigator.clipboard.writeText==="function"){
            navigator.clipboard.writeText(full).then(
              function(){toast(okMsg,"ok");},
              function(){toast(failMsg,"err");}
            );
          }else{toast(failMsg,"err");}
        }catch(e){toast(failMsg,"err");}
      }
      else{setStatus(w.id,a==="known"?"known":a);markStudyDay();renderAll();toast(a==="known"?t("sc_status_saved"):t("sc_status_updated"),"ok");}
      return;
    }
    const line=t.closest(".de-line");
    if(line&&card.contains(line)){
      const full=(w.art!=="-"?w.art+" ":"")+w.de;
      if(w.type==="اسم"||w.art!=="-")openWordDetail(w.id);else speak(full);
    }
  }catch(e){}
}
function escapeHtml(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function toggleFav(id){
  const i=S.favs.indexOf(id);
  if(i>=0)S.favs.splice(i,1);else S.favs.push(id);
  save();renderAll();
  toast(i>=0?t("sc_fav_removed"):t("sc_fav_added"),"ok");
}

/* ============ VOCAB ============ */
function fillCategories(){
  const opts=CATEGORIES.map(c=>'<option value="'+c+'">'+((typeof uilang==="function"&&uilang()!=="ar")?c:(c+' • '+(CAT_AR[c]||"")))+'</option>').join("");
  $("filterCategory").innerHTML='<option value="">'+__t("f_allcats","كل التصنيفات")+'</option>'+opts;
  $("flashCategory").innerHTML='<option value="">'+__t("f_allcats","كل التصنيفات")+'</option>'+opts;
  $("nwCat").innerHTML=opts;
}
function fillKapitels(){
  /* Perf 104k bank: cached view (same elements/order) + single counting
     pass (was: one full-bank filter per Kapitel, ~15 x 106k). Identical
     option strings and counts. */
  const words=dmWords();
  const counts={};let kx=0;
  for(let i=0;i<words.length;i++){const kp=words[i].kap||"KX";if(kp==="KX")kx++;else counts[kp]=(counts[kp]||0)+1;}
  const opts=KAPITEL.map(k=>{
    const n=k.id==="KX"?kx:(counts[k.id]||0);
    return '<option value="'+k.id+'">'+kapName(k.id)+" ("+n+")</option>";
  }).join("");
  ["filterKapitel","sentenceKapitel","verbKapitel","grammarKapitel","explainKapitel"].forEach(function(id){const el=$(id);if(!el)return;const cur=el.value;el.innerHTML='<option value="">'+__t("f_allkap","كل الكيبات")+'</option>'+opts;el.value=cur;});
  /* The flashcard deck has its own eligible pool (image-sourced rows only),
     so it must never inherit the full-bank counts above. */
  try{fillFlashKapitels();}catch(e){console.error(e);}
}
function filteredVocab(){
  const raw=($("vocabSearch").value||"");
  const qn=dmNorm(raw);
  const c=$("filterCategory").value,t=$("filterType").value,s=$("filterStatus").value,a=$("filterArticle").value;
  const k=$("filterKapitel")?$("filterKapitel").value:"";
  const lv=$("filterLevel")?$("filterLevel").value:"";
  const passAttr=function(w){
    if(lv&&(w.level||"A1")!==lv)return false;
    if(c&&w.cat!==c)return false;
    if(t&&w.type!==t)return false;
    if(s&&getStatus(w.id)!==s)return false;
    if(a&&w.art!==a)return false;
    if(k&&(w.kap||"KX")!==k)return false;
    return true;
  };
  /* Empty query: natural bank order (unchanged behavior; cached view). */
  if(!qn){filteredVocab._last={raw:raw,qn:"",hadLocal:false};return dmWords().filter(passAttr);}
  /* Live instant search with strict prefix-first ranking (same engine as the
     header global search): exact > prefix > word-boundary > substring >
     translation > fuzzy. So "hau" ranks "das Haus" first instead of returning
     bank order where any example sentence containing "hau" could win. */
  const out=[];
  const hits=dmWordHits(qn,"mixed");
  hits.forEach(function(h){if(passAttr(h.w))out.push(h.w);});
  /* Metadata for the external fallback: only a query with ZERO local hits
     (direct or fuzzy) may show it. Filter-excluded hits still count as local
     matches, so the normal empty state is used instead. */
  filteredVocab._last={raw:raw,qn:qn,hadLocal:hits.length>0};
  return out;
}
/* Paginated: renders first page only (~60 cards) so startup and every
   keystroke stay fast; "show more" appends the rest on demand. Count pill
   always reflects the FULL filtered total. */
let vocabLimit=60;const VOCAB_PAGE=60;let vocabT=null;
/* Refresh-vs-query guard (search/scroll-reset fix): renderVocab() is called
   both for new queries (debounced input) and for unrelated refreshes
   (renderAll after status taps, cloud-sync merges, background pack loads).
   Resetting the page limit on every call collapsed "show more" progress and
   shrank the grid, which yanked scroll position. The limit now resets ONLY
   when the actual query/filter signature changed; refresh renders with an
   identical signature keep the user's page and scroll position. */
let _vocabSig=null;
function vocabFilterSig(){
  try{
    return dmNorm($("vocabSearch").value||"")+"|"+$("filterCategory").value+"|"+$("filterType").value+"|"+
      $("filterStatus").value+"|"+$("filterArticle").value+"|"+
      ($("filterKapitel")?$("filterKapitel").value:"")+"|"+($("filterLevel")?$("filterLevel").value:"");
  }catch(e){return "";}
}
/* ---------- on-demand full-vocab loading (ADDITIVE, Phase 2 fix) ----------
   Boot carries only sync packs; the idle prefetch is budget-capped, so the
   pill used to freeze at a partial total. On first vocab render, pull the
   remaining vocab packs in the background with honest progress (loaded + "…"),
   then re-render from the live bank only if the vocab page is still visible
   (same guard as the merge path — never renders hidden pages). Search stays
   incremental (dmWordHits appends on growth), rendering stays paginated. */
let _vocabFullLoadStarted=false;
let _vocabProgT=0;
function ensureFullVocab(){
  try{
    if(_vocabFullLoadStarted)return;
    var M=window.DM_LIB_MORE;
    if(!M||typeof M.loadKindProgress!=="function")return;
    try{if(M.kindLoaded("vocab"))return;}catch(e){return;}
    _vocabFullLoadStarted=true;
    M.loadKindProgress("vocab",function(done,total){
      try{
        /* Honest progress WITHOUT corrupting the numeric pill (tests and
           users read vocabCount as a number): refresh the pill with the
           loaded count and show pack progress in a sibling span.
           Throttled: pack loads fire in bursts and every call rebuilds the
           grid (scroll churn); the pill stays live, the grid re-renders at
           most once per 1.5s plus once on completion. Limit is preserved
           by the renderVocab signature guard. */
        if(!document.querySelector("#page-vocab.active"))return;
        var now=0;try{now=Date.now();}catch(e){}
        if(!_vocabProgT||now-_vocabProgT>1500){_vocabProgT=now;try{renderVocab(true);}catch(e){}}
        else{try{var _pc=filteredVocab().length;var _pill0=document.getElementById("vocabCount");if(_pill0)_pill0.textContent=_pc;}catch(e){}}
        var pill=document.getElementById("vocabCount");
        if(pill&&!document.getElementById("vocabLoadProg")&&pill.parentNode){
          var sp=document.createElement("span");
          sp.id="vocabLoadProg";sp.className="count-pill";
          sp.style.cssText="white-space:nowrap;opacity:.75";
          pill.parentNode.appendChild(sp);
        }
        var prog=document.getElementById("vocabLoadProg");
        if(prog)prog.textContent="⏳ "+done+"/"+total;
      }catch(e){}
    }).then(function(){
      try{
        var prog=document.getElementById("vocabLoadProg");
        if(prog&&prog.parentNode)prog.parentNode.removeChild(prog);
      }catch(e){}
      try{
        if(document.querySelector("#page-vocab.active")&&typeof renderVocab==="function")renderVocab(true);
        else if(typeof dmStampRev==="function"){/* hidden: revision already bumped; next visit refreshes */}
      }catch(e){}
    });
  }catch(e){}
}
function renderVocab(more){
  try{ensureFullVocab();}catch(e){}
  try{if(typeof backfillWordEn==="function")backfillWordEn();}catch(e){}
  /* Reset the page ONLY for a genuinely new query/filter set (see
     _vocabSig guard above); explicit show-more (more=true) and unrelated
     refresh renders keep the current page. */
  var _sig="";try{_sig=vocabFilterSig();}catch(e){}
  if(!more&&_sig!==_vocabSig)vocabLimit=VOCAB_PAGE;
  _vocabSig=_sig;
  const list=filteredVocab();
  const _vm=filteredVocab._last||{};
  $("vocabCount").textContent=list.length;
  const g=$("vocabGrid");g.innerHTML="";
  if(!list.length){
    g.innerHTML='<div class="panel glass">'+window.t("sc_empty_vocab")+'</div>';
    /* Local miss: show the clearly-labelled external fallback (exact query,
       machine translation, contextual links). Never for an empty query or
       when local/fuzzy hits exist but were excluded by filters. */
    try{
      if(_vm.qn&&!_vm.hadLocal&&window.DMSearch&&typeof window.DMSearch.renderVocabFallback==="function"){
        window.DMSearch.renderVocabFallback(g,_vm.raw);
      }else if(window.DMSearch&&typeof window.DMSearch.hideVocabFallback==="function"){
        window.DMSearch.hideVocabFallback();
      }
    }catch(e){}
    try{if(typeof dmStampRev==="function")dmStampRev("vocab");}catch(e){}return;
  }
  try{if(window.DMSearch&&typeof window.DMSearch.hideVocabFallback==="function")window.DMSearch.hideVocabFallback();}catch(e){}
  /* Single batched insert (DocumentFragment): identical DOM, one reflow. */
  const frag=document.createDocumentFragment();
  list.slice(0,vocabLimit).forEach(w=>frag.appendChild(wordCard(w)));
  g.appendChild(frag);
  if(list.length>vocabLimit){
    const b=document.createElement("button");
    b.className="btn btn-ghost";b.style.display="block";b.style.margin="12px auto";
    b.textContent=t("sc_sent_more")+(list.length-vocabLimit)+" ⬇)";
    b.addEventListener("click",()=>{vocabLimit+=VOCAB_PAGE;try{renderVocab(true);}catch(e){console.error(e);}});
    g.appendChild(b);
  }
  try{if(typeof dmStampRev==="function")dmStampRev("vocab");}catch(e){}
}
function renderVocabSoon(){try{clearTimeout(vocabT);}catch(e){}vocabT=setTimeout(()=>{try{renderVocab();}catch(e){console.error(e);}},160);}
["vocabSearch","filterCategory","filterType","filterStatus","filterArticle","filterKapitel","filterLevel"].forEach(id=>{const el=$(id);if(el&&!el._dmVocabWired){el._dmVocabWired=true;el.addEventListener("input",renderVocabSoon);}});
/* Delegated vocab-grid clicks: attached once (survives innerHTML rebuilds),
   replaces ~9 listeners per card. */
try{
  const _vg=$("vocabGrid");
  if(_vg&&!_vg._dmDelegated){ _vg._dmDelegated=true; _vg.addEventListener("click",dmVocabGridClick); }
}catch(e){}

/* ============ DASHBOARD ============ */
function animateCount(el,to){
  if(!el)return;
  const from=parseInt(el.textContent||"0",10)||0;
  /* Cancel a previous in-flight animation on the same element: renderAll
     fires often (quiz answers, status taps); overlapping intervals would
     fight over the same textContent and churn timers. */
  try{ if(el._dmCountIv){clearInterval(el._dmCountIv);el._dmCountIv=null;} }catch(e){}
  if(from===to){el.textContent=to;return;}
  const step=Math.max(1,Math.ceil(Math.abs(to-from)/20));let cur=from;
  const iv=setInterval(()=>{cur+=to>from?step:-step;if((to>from&&cur>=to)||(to<from&&cur<=to)){cur=to;clearInterval(iv);try{if(el._dmCountIv===iv)el._dmCountIv=null;}catch(e){}}el.textContent=cur;},40);
  try{el._dmCountIv=iv;}catch(e){}
}
function renderDashboard(){
  /* Perf 104k bank: dmWords() is the cached allWords() view (same elements,
     same order; invalidated by bank growth only). Direct allWords() concats
     here cost ~5 full-bank copies per visible merge refresh. */
  const words=dmWords();
  /* Perf: one status pass + one dueWords() shared with computeNextBestStep
     below (was: separate known-scan here, plus known/hard/new scans and a
     second full dueWords scan+sort inside computeNextBestStep). Identical
     numbers — statuses cannot change mid-render (single thread). */
  /* Perf 104k bank: ONE counting pass shared with every dashboard leaf
     (study/adv/home/curriculum widgets each rescanned the bank). A sync
     generation token scopes the snapshot to this render chain: statuses
     cannot change mid-render (single thread), and any later render
     overwrites it first. Leaves fall back to own scans when absent. */
  let known=0,hard=0,fresh=0,due=0,srsDueN=0;
  const byLevel={};
  const snapT=todayStr();
  for(let i=0;i<words.length;i++){
    const w=words[i],id=w.id;
    const st=getStatus(id);
    if(st==="known")known++;else if(st==="hard")hard++;else if(st==="new")fresh++;
    const L=w.level||"A1";let a=byLevel[L];if(!a)a=byLevel[L]={tot:0,kn:0};
    a.tot++;if(st==="known")a.kn++;
    const rec=S.srs&&S.srs[id];
    if(rec&&rec.due&&rec.due<=snapT)due++;
    else if(srsOverdue(id,snapT))due++;
    else if(st!=="known")due++;
    else{const r=(S.review&&S.review[id])||{c:0,w:0};if(r.w!==0&&r.w>r.c)due++;}
    const s2=(S.srs&&S.srs[id]),m2=S.mistakes&&S.mistakes[id];
    if(s2&&s2.due<=snapT)srsDueN++;
    else if(!s2&&m2&&m2.n>=2)srsDueN++;
  }
  try{
    window.__dashGen=(window.__dashGen||0)+1;
    window.__dashSnap={gen:window.__dashGen,words:words,n:words.length,known:known,hard:hard,fresh:fresh,due:due,srsDue:srsDueN,byLevel:byLevel,t:snapT};
  }catch(e){}
  const days=Object.keys(S.studyDays).length;
  const pct=words.length?Math.round(known/words.length*100):0;
  animateCount($("dSaved"),known);animateCount($("dReview"),due);
  animateCount($("dDays"),days);animateCount($("dTests"),S.testsTaken||0);
  animateCount($("dCorrect"),S.totalCorrect||0);animateCount($("dStreak"),S.streak.count||0);
  $("heroProgressPct").textContent=pct+"%";
  setTimeout(()=>{try{if($("heroProgressPct").textContent===pct+"%")$("heroProgressFill").style.width=pct+"%";}catch(e){}},100);
  $("dSavedBar").style.width=pct+"%";
  $("dReviewBar").style.width=Math.min(100,words.length?due/words.length*100:0)+"%";
  $("dDaysBar").style.width=Math.min(100,days/30*100)+"%";
  $("dTestsBar").style.width=Math.min(100,(S.testsTaken||0)/20*100)+"%";
  const acc=S.totalAnswered?Math.round(S.totalCorrect/S.totalAnswered*100):0;
  $("dCorrectBar").style.width=acc+"%";
  $("dStreakBar").style.width=Math.min(100,(S.streak.count||0)/30*100)+"%";
  const L=levelFor(S.xp||0);
  $("lvlNum").textContent=L.lvl;$("lvlName").textContent=L.name;
  $("xpNum").textContent=S.xp||0;
  $("xpNext").textContent=L.cur+" / "+L.need;
  setTimeout(()=>{try{if(($("xpNext").textContent||"")===L.cur+" / "+L.need)$("xpFill").style.width=Math.min(100,L.cur/Math.max(1,L.need)*100)+"%";}catch(e){}},100);
  $("accNum").textContent=acc+"%";
  $("bestNum").textContent=(S.bestPct||0)+"%";
  $("comboNum").textContent=(S.maxCombo||0);
  $("lastQuizTxt").textContent=S.lastQuiz?(window.t("sc_last_quiz")+S.lastQuiz.type+" — "+S.lastQuiz.score+"/"+S.lastQuiz.total+" ("+S.lastQuiz.pct+"%) ⭐+"+S.lastQuiz.xp+" "+window.t("sc_on")+" "+S.lastQuiz.date):window.t("sc_no_quiz_yet");
  const p=S.planner;const t=todayStr();
  const dw=p.day===t?p.dw:0,ds=p.day===t?p.ds:0,dm=p.day===t?p.dm:0;
  $("dashPlanner").innerHTML='<div class="stat-bar-row"><span class="lbl">'+window.t("sc_dash_words")+'</span><div class="bar"><div class="fill" style="width:'+Math.min(100,dw/Math.max(1,p.words)*100)+'%;background:linear-gradient(90deg,#285DFF,#4DA3FF)"></div></div><b>'+dw+'/'+p.words+'</b></div>'+
  '<div class="stat-bar-row"><span class="lbl">'+window.t("sc_dash_sents")+'</span><div class="bar"><div class="fill" style="width:'+Math.min(100,ds/Math.max(1,p.sentences)*100)+'%;background:linear-gradient(90deg,#1E7A55,#2FA97C)"></div></div><b>'+ds+'/'+p.sentences+'</b></div>'+
  '<div class="stat-bar-row"><span class="lbl">'+window.t("sc_dash_mins")+'</span><div class="bar"><div class="fill" style="width:'+Math.min(100,dm/Math.max(1,p.minutes)*100)+'%;background:linear-gradient(90deg,#8A6A2E,#D8B56A)"></div></div><b>'+dm+'/'+p.minutes+'</b></div>';
  renderNextBestStep({words:words,known:known,due:due,hard:hard,fresh:fresh});
  renderFocusRow({words:words,known:known,due:due,hard:hard,fresh:fresh});
  try{if(typeof dmStampRev==="function")dmStampRev("dashboard");}catch(e){}
}

function computeNextBestStep(pre){
  /* Optional precomputed context from renderDashboard (single status pass +
     one dueWords). Standalone callers get identical values via the fallback
     scans. */
  const words=(pre&&pre.words)||allWords();
  const known=(pre&&typeof pre.known==="number")?pre.known:words.filter(w=>getStatus(w.id)==="known").length;
  const due=(pre&&typeof pre.due==="number")?pre.due:dueWords().length;
  const mistakesCount=Object.keys(S.mistakes||{}).length;
  const hardCount=(pre&&typeof pre.hard==="number")?pre.hard:words.filter(w=>getStatus(w.id)==="hard").length;
  const newCount=(pre&&typeof pre.fresh==="number")?pre.fresh:words.filter(w=>getStatus(w.id)==="new").length;
  const acc=S.totalAnswered?Math.round(S.totalCorrect/S.totalAnswered*100):0;
  const streak=S.streak.count||0;
  const lastQuiz=S.lastQuiz;
  const today=todayStr();
  const dw=S.planner.day===today?S.planner.dw:0;
  const ds=S.planner.day===today?S.planner.ds:0;

  if(due>10){
    return {action:"review",label:window.t("sc_step_review_l")+" "+due+" "+window.t("sc_step_review_r"),goto:"review",icon:"🧠",reason:window.t("sc_step_review_why")};
  }
  if(mistakesCount>0){
    const topMistake=Object.entries(S.mistakes).sort((a,b)=>b[1].n-a[1].n)[0];
    if(topMistake && topMistake[1].n>=2){
      return {action:"mistakes",label:window.t("sc_step_mist_l")+" "+(topMistake[1].de||""),goto:"mistakes",icon:"❌",reason:window.t("sc_step_mist_n1")+" "+topMistake[1].n+" "+window.t("sc_step_mist_n2")};
    }
    return {action:"mistakes",label:window.t("sc_step_mists_l")+" ("+mistakesCount+")",goto:"mistakes",icon:"❌",reason:window.t("sc_step_mists_why")};
  }
  if(hardCount>5){
    return {action:"practice",label:window.t("sc_step_hard_l")+" "+hardCount+" "+window.t("sc_step_hard_r"),goto:"practice",icon:"🎯",reason:window.t("sc_step_hard_why")};
  }
  if(newCount>0 && known/words.length<0.3){
    return {action:"vocab",label:window.t("sc_step_new_l")+" ("+newCount+" "+window.t("sc_step_new_r")+")",goto:"vocab",icon:"📚",reason:window.t("sc_step_new_why")};
  }
  if(dw < (S.planner.words||20)){
    return {action:"vocab",label:window.t("sc_step_goal_l")+" "+((S.planner.words||20)-dw)+" "+window.t("sc_step_goal_r"),goto:"vocab",icon:"📚",reason:window.t("sc_step_goal_why")+" — "+window.t("sc_step_goal2")+" "+(S.planner.words||20)+" "+window.t("sc_step_goal3")};
  }
  if(ds < (S.planner.sentences||10)){
    return {action:"sentences",label:window.t("sc_step_sent_l")+" "+((S.planner.sentences||10)-ds)+" "+window.t("sc_step_sent_r"),goto:"sentences",icon:"💬",reason:window.t("sc_step_sent_why")+" — "+window.t("sc_step_sent2")+" "+(S.planner.sentences||10)+" "+window.t("sc_step_sent3")};
  }
  if(streak===0){
    return {action:"vocab",label:window.t("sc_step_first_l"),goto:"vocab",icon:"🔥",reason:window.t("sc_step_first_why")};
  }
  if(lastQuiz && lastQuiz.pct<60){
    return {action:"practice",label:window.t("sc_step_last_l"),goto:"practice",icon:"🎯",reason:window.t("sc_step_last_pct")+" "+lastQuiz.pct+"% — "+window.t("sc_step_last_why")};
  }
  return {action:"journey",label:window.t("sc_step_journey_l"),goto:"journey",icon:"🗺️",reason:window.t("sc_step_journey_why")};
}

function renderNextBestStep(pre){
  const step=computeNextBestStep(pre);
  const el=$("cmdNextBody");
  if(!el)return;
  el.innerHTML='<div class="cmd-next-card glass">'+
    '<div class="cmd-next-icon">'+step.icon+'</div>'+
    '<div class="cmd-next-text"><b>'+step.label+'</b><div class="muted">'+step.reason+'</div></div>'+
    '<button class="btn btn-primary" data-goto="'+step.goto+'">'+window.t("sc_go_now")+'</button>'+
    '</div>';
  el.querySelector("button").addEventListener("click",()=>showPage(step.goto));
}

function computeWeakAreas(pre){
  /* Optional precomputed context from renderDashboard (same sharing pattern
     as computeNextBestStep). Standalone callers recompute as before. */
  const words=(pre&&pre.words)||allWords();
  const areas=[];
  const mistakes=S.mistakes||{};
  const hardN=(pre&&typeof pre.hard==="number")?pre.hard:words.filter(w=>getStatus(w.id)==="hard").length;
  const newWords=(pre&&typeof pre.fresh==="number")?pre.fresh:words.filter(w=>getStatus(w.id)==="new").length;
  const dueCount=(pre&&typeof pre.due==="number")?pre.due:dueWords().length;
  const articleMistakes=Object.values(mistakes).filter(m=>m.kind==="article"||m.kind==="sm-article").length;
  const pluralMistakes=Object.values(mistakes).filter(m=>m.kind==="plural"||m.kind==="sm-plural").length;
  const verbMistakes=Object.values(mistakes).filter(m=>m.kind==="verb"||m.kind==="sm-verb"||m.kind==="conjugation"||m.kind==="sm-conjugation").length;
  const grammarMistakes=Object.values(mistakes).filter(m=>m.kind==="grammar"||m.kind==="sm-grammar"||m.kind==="akkusativ"||m.kind==="wortstellung").length;

  if(dueCount>0)areas.push({id:"review",label:window.t("sc_wa_due")+" ("+dueCount+")",count:dueCount,icon:"🧠",goto:"review"});
  if(hardN>0)areas.push({id:"hard",label:window.t("sc_wa_hard")+" ("+hardN+")",count:hardN,icon:"🔴",goto:"practice"});
  if(articleMistakes>0)areas.push({id:"article",label:window.t("sc_wa_art")+" ("+articleMistakes+" "+window.t("sc_wa_errs")+")",count:articleMistakes,icon:"🎯",goto:"practice"});
  if(pluralMistakes>0)areas.push({id:"plural",label:window.t("sc_wa_pl")+" ("+pluralMistakes+" "+window.t("sc_wa_errs")+")",count:pluralMistakes,icon:"👥",goto:"practice"});
  if(verbMistakes>0)areas.push({id:"verb",label:window.t("sc_wa_v")+" ("+verbMistakes+" "+window.t("sc_wa_errs")+")",count:verbMistakes,icon:"⚡",goto:"practice"});
  if(grammarMistakes>0)areas.push({id:"grammar",label:window.t("sc_wa_g")+" ("+grammarMistakes+" "+window.t("sc_wa_errs")+")",count:grammarMistakes,icon:"📐",goto:"practice"});
  if(newWords>0 && (((pre&&typeof pre.known==="number")?pre.known:words.filter(w=>getStatus(w.id)==="known").length)/words.length<0.3))areas.push({id:"vocab",label:window.t("sc_step_new_l")+" ("+newWords+")",count:newWords,icon:"📚",goto:"vocab"});

  areas.sort((a,b)=>b.count-a.count);
  return areas.slice(0,4);
}

function renderFocusRow(pre){
  const areas=computeWeakAreas(pre);
  const el=$("cmdFocusRow");
  if(!el)return;
  if(!areas.length){
    el.innerHTML='<div class="muted">'+window.t("sc_focus_empty")+'</div>';
    return;
  }
  el.innerHTML=areas.map(a=>'<button class="focus-chip glass" data-goto="'+a.goto+'"><span class="fi">'+a.icon+'</span><span>'+a.label+'</span></button>').join("");
  el.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.getAttribute("data-goto"))));
}

/* ============ REVIEW SYSTEM (date-aware SRS queue) ============ */
/* Scheduling policy (documented, deterministic):
   1) srs.due overdue (most overdue first) — set by srsUpdate/nextReview;
   2) recurring mistakes (higher error count first);
   3) status priority hard > review > later > new > known.
   A word is due when: its SRS date arrived, OR it was never mastered. */
function srsOverdue(id,today){
  try{
    var t=today||todayStr();
    if(S.srs&&S.srs[id]&&S.srs[id].due&&S.srs[id].due<=t)return true;
    const s=S.srs&&S.srs[id];
    return !!(s&&s.due&&s.due<=t);
  }catch(e){return false;}
}
/* Human reason why a word is scheduled — shown in the review session. */
function srsWhy(id){
  try{
    const s=S.srs&&S.srs[id];
    if(s&&s.due&&s.due<todayStr())return window.t("sc_why_over_a")+" "+s.due+" "+window.t("sc_why_over_b");
    if(s&&s.due&&s.due===todayStr())return window.t("sc_why_today");
    const m=S.mistakes&&S.mistakes[id];
    if(m&&!m.done&&m.n>=2)return window.t("sc_why_err")+" "+m.n+" "+window.t("sc_why_err_b");
    const st=getStatus(id);
    if(st==="hard")return window.t("sc_why_hard");
    if(st==="new")return window.t("sc_why_new");
    return window.t("sc_why_daily");
  }catch(e){return "";}
}
/* Perf 104k bank: dashboard-class callers need only the COUNT, not the
   sorted queue. Filter-only single pass, no sort, no output array -
   same inclusion predicate as dueWords (provably same length; the sort in
   dueWords never drops rows). */
function dueCount(){
  const words=dmWords();
  const t=todayStr();
  let c=0;
  for(let k=0;k<words.length;k++){
    const id=words[k].id;
    const rec=S.srs&&S.srs[id];
    if(rec&&rec.due&&rec.due<=t){c++;continue;}
    if(srsOverdue(id,t)){c++;continue;}
    const st=getStatus(id);
    if(st==="known"){const r=(S.review&&S.review[id])||{c:0,w:0};if(r.w===0)continue;if(!(r.w>r.c))continue;}
    c++;
  }
  return c;
}
function dueWords(){
  /* Perf 104k bank: dmWords() cached view (same elements/order as allWords). */
  const words=dmWords();
  /* Perf: todayStr() allocates a Date + strings per call; the old code paid
     it ~2x per word in the filter plus ~2x per sort comparison (millions of
     Dates for a 30k bank inside a long task). Hoisted once per call — the
     predicate itself is byte-identical. */
  /* Perf 104k bank: the old .filter().sort() re-ran srsOverdue/getStatus and
     rebuilt the status-rank map on EVERY sort comparison (~n·log n ≈ 1.8M
     calls for 104k words). Decorate-sort-undecorate computes each word's
     rank tuple ONCE (single O(n) pass) and sorts tuples — byte-identical
     ordering (same keys, same direction, original index as final tiebreak
     to match stable-sort behavior exactly). */
  /* Perf GC: tuple-per-word arrays (~200k small objects per call) caused a
     major GC on nearly every dashboard refresh at 104k. Ranks are packed
     into ONE exact integer per word (50 bits total: over·2^49 + so·2^48 +
     wc·2^27 + (4-status)·2^24 + reversed-index; max < 2^50, well inside the
     exact-integer range, fields cannot overflow into each other) and only
     index + rank arrays are allocated per call. Larger rank sorts first,
     matching the old comparator's descending/ascending directions exactly.
     Ordering is provably identical — see tools/test-duewords.js. */
  const t=todayStr();
  const order={hard:0,review:1,later:2,new:3,known:4};
  const n=words.length;
  const rank=new Array(n);
  const idx=[];
  for(let k=0;k<n;k++){
    const w=words[k], id=w.id;
    const rec=S.srs&&S.srs[id];
    const over=(rec&&rec.due&&rec.due<=t)?1:0;
    let so=0;
    if(!over)so=srsOverdue(id,t)?1:0;
    const st=getStatus(id);
    const r=(S.review&&S.review[id])||{c:0,w:0};
    if(!over&&!so){
      if(st==="known"&&r.w===0)continue;
      if(st==="known"&&!(r.w>r.c))continue;
    }
    /* rank fields: over DESC, so DESC, (w-c) DESC, statusRank ASC, index ASC.
       Packed as one exact integer (< 2^50): over·2^49 + so·2^48 +
       (wc+2^20)·2^27 + (4-status)·2^24 + (2^24-1-index). Larger rank sorts
       first, matching every direction of the old comparator. */
    let wc=r.w-r.c+1048576;
    if(wc<0)wc=0;else if(wc>2097151)wc=2097151;
    const sr=(order[st]||3);
    rank[k]=over*562949953421312+so*281474976710656+wc*134217728+(4-sr)*16777216+(16777215-k);
    idx.push(k);
  }
  idx.sort((a,b)=>rank[b]-rank[a]);
  const m=idx.length;
  const out=new Array(m);
  for(let q=0;q<m;q++)out[q]=words[idx[q]];
  return out;
}
function renderReview(){
  /* Perf 104k bank: cached view (same elements/order). */
  const words=dmWords();
  const counts={new:0,review:0,hard:0,known:0,later:0};
  words.forEach(w=>{counts[getStatus(w.id)]=(counts[getStatus(w.id)]||0)+1;});
  const colors={new:"#4DA3FF",review:"#D8B56A",hard:"#D3616E",known:"#2FA97C",later:"#77849B"};
  $("reviewLevels").innerHTML=Object.keys(counts).map(k=>'<div class="level-card glass"><div class="level-num" style="color:'+colors[k]+'">'+counts[k]+'</div><div>'+statusLang(k)+'</div></div>').join("");
  const due=dueWords();
  $("dueCount").textContent=due.length;
  const _lib=dmLibStatus();
  $("navReviewBadge").textContent=(_lib&&_lib.phase==="loading")?"…":due.length;
  const g=$("dueGrid");g.innerHTML="";
  due.slice(0,9).forEach(w=>g.appendChild(wordCard(w)));
  if(!due.length)g.innerHTML='<div class="muted">'+window.t("sc_rv_day_none")+'</div>';
  try{if(typeof dmStampRev==="function")dmStampRev("review");}catch(e){}
}
let reviewQueue=[],reviewIdx=0,reviewDir="de-ar";
$("startReview").addEventListener("click",()=>{
  reviewQueue=dueWords().slice(0,15);
  if(!reviewQueue.length){toast(window.t("sc_rv_none"),"ok");return;}
  reviewIdx=0;renderReviewQ();markStudyDay();
});
function renderReviewQ(){
  const box=$("reviewSession");box.classList.remove("hidden");
  const w=reviewQueue[reviewIdx];if(!w){box.innerHTML='<h3>'+window.t("sc_rv_done")+'</h3><button class="btn btn-primary" onclick="document.getElementById(\'reviewSession\').classList.add(\'hidden\')">'+window.t("sc_close")+'</button>';renderAll();return;}
  const full=(w.art!=="-"?w.art+" ":"")+w.de;
  const deFirst=reviewDir!=="ar-de";
  const front=deFirst
    ?'<div class="word-de word-de-ltr" style="font-size:32px">'+escapeHtml(full)+' <button class="mini-btn" id="rvSpeak">🔊</button></div>'
    :'<div class="word-ar" style="font-size:32px">'+escapeHtml(wordMeaning(w))+'</div>';
  const back=deFirst
    ?'<div id="rvAns" class="hidden" style="margin:12px 0"><div class="word-ar" style="font-size:26px">'+escapeHtml(wordMeaning(w))+'</div><div class="word-pron">'+escapeHtml(w.pron)+'</div><div class="word-ex"><div class="ex-de">'+escapeHtml(w.ex)+'</div><div>'+wordExMeaning(w)+'</div></div></div>'
    :'<div id="rvAns" class="hidden" style="margin:12px 0"><div class="word-de word-de-ltr" style="font-size:26px">'+escapeHtml(full)+' <button class="mini-btn" id="rvSpeak2">🔊</button></div><div class="word-pron">'+escapeHtml(w.pron)+'</div><div class="word-ex"><div class="ex-de">'+escapeHtml(w.ex)+'</div><div>'+wordExMeaning(w)+'</div></div></div>';
  box.innerHTML='<h3>'+window.t("sc_rv_head")+' '+(reviewIdx+1)+' / '+reviewQueue.length+'</h3>'+
  '<div class="muted">'+window.t("sc_rv_why")+' '+escapeHtml(srsWhy(w.id))+'</div>'+
  front+
  '<div class="muted">'+(deFirst?window.t("sc_rv_try_mean"):window.t("sc_rv_try_de"))+'</div>'+
  back+
  '<div class="row-flex"><button class="btn btn-ghost sm" id="rvShow">'+window.t("sc_rv_show")+'</button>'+
  '<button class="btn btn-ghost sm" id="rvDir">🔄 '+(deFirst?window.t("sc_rv_m2d"):window.t("sc_rv_d2m"))+'</button>'+
  '<button class="btn btn-green sm" id="rvOk">'+window.t("sc_rv_know")+'</button>'+
  '<button class="btn btn-red sm" id="rvNo">'+window.t("sc_rv_miss")+'</button></div>';
  box.scrollIntoView({behavior:"smooth"});
  const rvSpk=()=>speak(full);
  if($("rvSpeak"))$("rvSpeak").addEventListener("click",rvSpk);
  if($("rvSpeak2"))$("rvSpeak2").addEventListener("click",rvSpk);
  $("rvShow").addEventListener("click",()=>$("rvAns").classList.remove("hidden"));
  $("rvDir").addEventListener("click",()=>{reviewDir=deFirst?"ar-de":"de-ar";renderReviewQ();});
  $("rvOk").addEventListener("click",()=>{bumpReview(w.id,true);reviewIdx++;renderReviewQ();});
  $("rvNo").addEventListener("click",()=>{bumpReview(w.id,false);reviewIdx++;renderReviewQ();});
}
function bumpReview(id,ok){
  if(!S.review[id])S.review[id]={c:0,w:0};
  if(ok){
    S.review[id].c++;
    if(getStatus(id)!=="hard")setStatus(id,"known");
  }else{
    S.review[id].w++;
    setStatus(id,"hard");
  }

  /* One scheduler for every review surface: the Anki-like engine writes the
     canonical {st,step,iv,due,dueMin,...} record. bumpReview is kept as the
     2-argument legacy API (review page / study.js) but no longer overwrites
     rich SRS state with a day-only SM-2-lite shape. */
  if(window.DMProgress&&typeof DMProgress.srsGrade==="function"){
    try{DMProgress.srsGrade(S,id,ok?"good":"again",Date.now());}catch(e){}
  }else if(window.DMProgress){
    const st=S.srs&&S.srs[id]||{laps:0,ease:2.5,miss:0};
    st.miss=(S.mistakes&&S.mistakes[id]&&S.mistakes[id].n)||0;
    st.ok=ok;
    const nxt=DMProgress.nextReview(st);
    if(!S.srs)S.srs={};
    S.srs[id]={laps:nxt.laps,ease:nxt.ease,due:DMProgress.todayKey(new Date(Date.now()+nxt.dueIn*86400000)),miss:st.miss};
  }

  S.totalAnswered++;if(ok)S.totalCorrect++;
  markStudyDay();save();renderAll();
}
/* ============ FLASHCARDS ============ */
let flashList=[],flashIdx=0;
/* Deck modes: "" (All), der/die/das, verbs, mixed.
   #flashType remains the persisted state store (page-state.js) so existing
   saved selections and detail-page deep links keep working; the visible
   control is the category chip bar above the card. */
const FLASH_MODES=["","der","die","das","verbs","mixed"];
function flashMode(){
  try{
    const el=$("flashType");const v=el?String(el.value||""):"";
    if(v==="-")return "";
    return FLASH_MODES.indexOf(v)>=0?v:"";
  }catch(e){return "";}
}
function setFlashMode(mode){
  mode=FLASH_MODES.indexOf(mode)>=0?mode:"";
  try{const el=$("flashType");if(el&&el.value!==mode)el.value=mode;}catch(e){}
  return mode;
}
/* Old saved decks used "-" for the retired "no article" filter. Normalize the
   persisted <select> itself (not just the read path) so page-state snapshots
   and detail-page deep links never write a stale value back. */
function normalizeFlashModeField(){try{const el=$("flashType");if(el&&FLASH_MODES.indexOf(String(el.value||""))<0)el.value="";}catch(e){}}
/* Verb detection is EXPLICIT only: the existing type field (Arabic, or the
   raw English value lazy packs may carry). Never guess from an -en suffix. */
function isFlashVerb(w){
  if(!w)return false;
  const t=String(w.type||"").toLowerCase();
  if(t==="فعل"||t==="verb")return true;
  const lt=String(w.libType||"").toLowerCase();
  return lt==="فعل"||lt==="verb";
}
/* Type-aware stored article. An explicit non-noun type never carries a noun
   article, even when a legacy saved row still stores der/die/das; reads are
   normalized here so cards, filters and duplicates agree without rewriting
   the user's stored data. Missing type keeps the explicit-article behavior. */
function wordArticle(w){
  if(!w)return "";
  const type=String(w.type||w.libType||"").trim();
  if(type&&!isNounType(type))return "";
  return String(w.art||"").trim();
}
/* Article detection: explicit w.art first, then a leading der/die/das in the
   German form (some legacy/library rows store the article in de with art "-").
   Verbs are never article-bearing, and a bare word is never guessed. */
function flashArticle(w){
  if(!w||isFlashVerb(w))return "";
  const art=wordArticle(w).toLowerCase();
  if(art==="der"||art==="die"||art==="das")return art;
  const de=String(w.de||"").trim();
  const m=de.match(/^(der|die|das)\s+/i);
  return m?m[1].toLowerCase():"";
}
function flashGerman(w){
  const de=String((w&&w.de)||"").trim();
  if(!de)return "";
  const art=flashArticle(w);
  if(art&&!new RegExp("^"+art+"\\s+","i").test(de))return art+" "+de;
  return de;
}
function flashBaseGerman(w){
  let de=String((w&&w.de)||"").trim();
  if(!isFlashVerb(w))de=de.replace(/^(der|die|das)\s+/i,"");
  return de;
}
function flashModeMatch(w,mode){
  if(!mode)return true;
  if(mode==="mixed")return true;
  if(mode==="verbs")return isFlashVerb(w);
  return flashArticle(w)===mode;
}
function flashTypeMatch(w,ft){
  /* Single predicate for both deck builders. Legacy "-" (the old
     "no article" filter) normalizes to All so saved state keeps working. */
  return flashModeMatch(w,ft==="-"? "":ft);
}
function flashAdvancedMatch(w,c,k,lv){
  return (!c||w.cat===c)&&(!k||(w.kap||"KX")===k)&&(!lv||(w.level||"A1")===lv);
}
/* Default deck: ONLY the explicitly image-sourced bank (RAW_K1..RAW_K10).
   Generated/curriculum/library rows and S.customWords never enter it. The
   Kapitel filter "KX" is an explicit, separate deck for the user's own added
   words, so they stay practiceable without being mixed into the image deck. */
const FLASH_CHAPTERS=["K1","K2","K3","K4","K5","K6","K7","K8","K9","K10"];
const FLASH_CHAPTER_KEY="dm_flash_chapter_v1";
function flashImageBase(){
  const seen={};
  return dmWords().filter(function(w){
    if(!w||w.flashSource!=="image"||!w.id||seen[w.id])return false;
    seen[w.id]=1;return true;
  });
}
function flashCustomBase(){
  const seen={};
  return (Array.isArray(S.customWords)?S.customWords:[]).filter(function(w){
    if(!w||!w.id||seen[w.id])return false;
    seen[w.id]=1;return true;
  });
}
function flashChapterValid(k){
  if(!k)return true;
  if(k==="KX")return flashCustomBase().length>0;
  if(FLASH_CHAPTERS.indexOf(k)<0)return false;
  /* A chapter that no longer has eligible image rows must not keep hiding
     the rest of the deck after a source update. */
  return flashImageBase().some(function(w){return w.kap===k;});
}
function flashReadSavedChapter(){
  try{return String(localStorage.getItem(FLASH_CHAPTER_KEY)||"");}catch(e){return "";}
}
function flashSaveChapter(k){
  try{
    if(k&&flashChapterValid(k))localStorage.setItem(FLASH_CHAPTER_KEY,k);
    else localStorage.removeItem(FLASH_CHAPTER_KEY);
  }catch(e){}
}
function flashChapterValue(){
  const el=$("flashKapitel");
  let k=el?String(el.value||""):"";
  /* A stale K7+/retired/non-image value must never keep hiding the deck. */
  if(!flashChapterValid(k)){
    k="";
    try{if(el)el.value="";}catch(e){}
  }
  return k;
}
function flashAllChaptersLabel(){
  try{
    const lang=(typeof uilang==="function")?uilang():"ar";
    if(lang==="en")return "All chapters";
    if(lang==="de")return "Alle Kapitel";
  }catch(e){}
  return "كل الكيبات";
}
/* Rebuild only the flashcard chapter select from the same pool that feeds the
   deck. Counts follow the active category/level/article mode so every option
   matches the cards it would open; chapter itself is intentionally excluded
   from the per-option count (otherwise only the selected chapter would count). */
function flashChapterCounts(){
  const c=$("flashCategory")?$("flashCategory").value:"";
  const lv=$("flashLevel")?$("flashLevel").value:"";
  const mode=flashMode();
  const pass=function(w){
    return (!c||w.cat===c)&&(!lv||(w.level||"A1")===lv)&&flashModeMatch(w,mode);
  };
  const counts={};
  flashImageBase().forEach(function(w){
    if(!pass(w))return;
    const k=w.kap||"";
    if(FLASH_CHAPTERS.indexOf(k)>=0)counts[k]=(counts[k]||0)+1;
  });
  counts.KX=flashCustomBase().filter(pass).length;
  return counts;
}
function fillFlashKapitels(){
  const el=$("flashKapitel");if(!el)return;
  const first=!el._dmFlashChapterReady;
  let cur=String(el.value||"");
  if(!flashChapterValid(cur))cur="";
  /* Restore an intentional choice after reload; no saved choice => All, even
     if the browser itself tried to restore a stale <select> value. */
  if(first){
    const saved=flashReadSavedChapter();
    cur=flashChapterValid(saved)?saved:"";
  }
  try{el._dmFlashChapterReady=true;}catch(e){}
  const counts=flashChapterCounts();
  let html='<option value="">'+flashAllChaptersLabel()+'</option>';
  FLASH_CHAPTERS.forEach(function(k){
    html+='<option value="'+k+'">'+kapName(k)+" ("+(counts[k]||0)+")</option>";
  });
  if(flashCustomBase().length){
    html+='<option value="KX">'+kapName("KX")+" ("+(counts.KX||0)+")</option>";
  }
  el.innerHTML=html;
  el.value=cur;
  flashSaveChapter(cur);
}
/* Pool after the secondary filters (Category + Kapitel + Level). Mode chips
   count this pool, so their numbers always match what the card can show. */
function flashPool(){
  const c=$("flashCategory")?$("flashCategory").value:"";
  const k=flashChapterValue();
  const lv=$("flashLevel")?$("flashLevel").value:"";
  const base=(k==="KX")?flashCustomBase():flashImageBase();
  return base.filter(function(w){return flashAdvancedMatch(w,c,k,lv);});
}
function getFilteredFlashcards(){
  const mode=flashMode();
  return flashPool().filter(w=>flashModeMatch(w,mode));
}
function flashCounts(pool){
  const base=pool||flashPool();
  const counts={"":base.length,der:0,die:0,das:0,verbs:0,mixed:base.length};
  base.forEach(function(w){
    const a=flashArticle(w);if(a)counts[a]++;
    if(isFlashVerb(w))counts.verbs++;
  });
  return counts;
}
function updateFlashModeUI(counts){
  try{
    const c=counts||flashCounts();
    const mode=flashMode();
    document.querySelectorAll("[data-flash-count]").forEach(function(el){
      const key=el.getAttribute("data-flash-count")||"";
      el.textContent=String(c[key]!==undefined?c[key]:0);
    });
    document.querySelectorAll("[data-flash-mode]").forEach(function(el){
      const on=(el.getAttribute("data-flash-mode")||"")===mode;
      el.classList.toggle("active",on);
      el.setAttribute("aria-selected",on?"true":"false");
    });
    const shown=c[mode]!==undefined?c[mode]:c[""];
    const total=$("flashDeckTotal");if(total)total.textContent=String(shown);
  }catch(e){}
}
function wireFlashModeChips(){
  try{
    const box=$("flashModeChips");
    if(box&&!box._dmFlashWired){
      box._dmFlashWired=true;
      box.addEventListener("click",function(e){
        const btn=e.target&&e.target.closest?e.target.closest("[data-flash-mode]"):null;
        if(!btn)return;
        setFlashMode(btn.getAttribute("data-flash-mode")||"");
        buildFlash();
      });
    }
  }catch(e){}
}
/* If a level dataset (e.g. A2) is not loaded yet, load it on demand and
   rebuild the deck when it arrives. Returns true when a load started. */
function flashEnsureLevel(){
  try{
    /* KX is the separate user-words deck: it never needs the generated
       A2/B1/B2 curriculum packs, so don't load them for it. */
    const k=flashChapterValue();
    if(k==="KX")return false;
    const lv=$("flashLevel")?$("flashLevel").value:"";
    if(lv&&lv!=="A1"&&typeof Curriculum!=="undefined"&&Curriculum&&Curriculum.loaded&&!Curriculum.loaded[lv]&&Curriculum.ensure){
      Curriculum.ensure(lv,function(){try{if(document.querySelector("#page-flashcards.active"))buildFlash();}catch(e){}});
      return true;
    }
  }catch(e){}
  return false;
}
/* ===== Flashcards SRS session (v2) =====
   flashList stays the complete filtered deck (source/filter contracts rely
   on it). The study queue is derived live from S.srs, so:
   - a new card is due until its first rating;
   - a reviewed card leaves the queue until its dueMin/due date;
   - learning/relearning cards reappear automatically after their step.
   S.flashSession only records what was answered in the current session
   (resume + completion summary); it never hides cards that become due. */
const FLASH_RATINGS=["again","hard","good","easy"];
let flashGrading=false;
function flashSrsOn(){return typeof DMProgress!=="undefined"&&DMProgress&&typeof DMProgress.srsGrade==="function"&&typeof DMProgress.srsCard==="function";}
function flashDayKey(d){try{if(window.DMProgress&&DMProgress.todayKey)return DMProgress.todayKey(d||new Date());}catch(e){}const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");}
function flashDeckSig(){try{const c=$("flashCategory")?$("flashCategory").value:"";const k=$("flashKapitel")?$("flashKapitel").value:"";const lv=$("flashLevel")?$("flashLevel").value:"";return [flashMode(),c,k,lv].join("|");}catch(e){return "|||";}}
function flashSessionNorm(reset){
  const sig=flashDeckSig(), today=flashDayKey();
  const stored=(S&&S.flashSession&&typeof S.flashSession==="object"&&!Array.isArray(S.flashSession))?S.flashSession:null;
  let sess=stored;
  if(!sess||reset){sess={v:1,sig:sig,day:today,started:new Date().toISOString(),updated:new Date().toISOString(),done:{},finished:false};}
  if(sess.sig!==sig||sess.day!==today){
    sess={v:1,sig:sig,day:today,started:new Date().toISOString(),updated:new Date().toISOString(),done:{},finished:false};
  }
  if(!sess.done||typeof sess.done!=="object"||Array.isArray(sess.done))sess.done={};
  sess.v=1;sess.sig=sig;sess.day=today;
  /* Building/filtering a deck must stay side-effect-free until the user
     actually grades a card (tests and "Mixed does not mutate data"). */
  if(stored)S.flashSession=sess;
  return sess;
}
function flashNow(){return Date.now();}
function flashCardState(w,now){if(!w||!flashSrsOn())return null;try{return DMProgress.srsCard(S,w.id,now||flashNow());}catch(e){return null;}}
function flashQueueWords(now){
  if(!flashList||!flashList.length)return [];
  now=now||flashNow();
  try{
    if(flashSrsOn()&&typeof DMProgress.srsQueue==="function")return DMProgress.srsQueue(S,flashList,now);
  }catch(e){}
  return flashList.slice();
}
function flashDeckStats(now){
  now=now||flashNow();
  try{if(flashSrsOn()&&typeof DMProgress.srsStats==="function")return DMProgress.srsStats(S,flashList,now);}catch(e){}
  return {total:flashList.length,new:flashList.length,learning:0,review:0,due:flashList.length,overdue:0,learningDue:0,reviewDue:0,future:0,remaining:flashList.length};
}
function flashSessionDoneCount(){try{return Object.keys((S.flashSession&&S.flashSession.done)||{}).length;}catch(e){return 0;}}
/* DM-012: one counter, two honest meanings made explicit via data attribute:
   - due session card: (done+1) / (done+remaining) - advances after each grade;
   - deck preview (not due): card index / deck size.
   The visible numeric pair is always LTR-isolated so RTL cannot reverse it. */
function flashCounterInfo(now){
  try{
    if(!flashList.length)return {text:"0 / 0",mode:"empty"};
    const q=flashQueueWords(now);
    if(q.length&&flashCurrentDue(now)){
      /* Due-session progress applies only to the actively focused due card
         (the head of the queue, set by grading/focus). Manual browsing to
         any other card is preview navigation and shows deck position. */
      const cur=flashList[flashIdx%flashList.length];
      if(cur&&q[0]&&cur.id===q[0].id){
        const done=flashSessionDoneCount();
        return {text:(done+1)+" / "+(done+q.length),mode:"due"};
      }
    }
    return {text:((flashIdx%flashList.length)+1)+" / "+flashList.length,mode:"deck"};
  }catch(e){return {text:"0 / 0",mode:"empty"};}
}
function flashPaintCounter(info){
  try{
    const el=$("flashCounter");if(!el)return;
    info=info||flashCounterInfo();
    el.textContent=info.text;
    el.setAttribute("dir","ltr");
    el.setAttribute("data-flash-counter-mode",info.mode);
  }catch(e){}
}
function flashFocusNext(now){
  const q=flashQueueWords(now);
  if(!q.length){flashSessionNorm().finished=true;return false;}
  const w=q[0];
  let ix=flashList.indexOf(w);
  if(ix<0)ix=0;
  flashIdx=ix;
  return true;
}
function flashRatePreview(w,now){
  if(!w||!flashSrsOn()||typeof DMProgress.srsPreview!=="function")return null;
  try{return DMProgress.srsPreview(S,w.id,now||flashNow());}catch(e){return null;}
}
function flashIntervalText(x){
  if(!x||!x.interval)return "";
  const iv=x.interval;
  const key="srs_"+iv.unit+(iv.n===1?"":"s");
  const word=flashLabel(key,"");
  if(word&&word!==key)return iv.n+" "+word;
  return iv.n+" "+(iv.unit==="day"?(iv.n===1?"يوم":"أيام"):iv.unit==="hour"?(iv.n===1?"ساعة":"ساعات"):(iv.n===1?"دقيقة":"دقائق"));
}
function flashRateLabels(w,now){
  const p=flashRatePreview(w,now);
  document.querySelectorAll("[data-flash-next]").forEach(function(el){
    const r=el.getAttribute("data-flash-next")||"";
    el.textContent=p&&p[r]?flashIntervalText(p[r]):"";
  });
}
/* A card may be reviewed exactly once per due occurrence: navigation can show
   any deck card as a preview, but rating is enabled only when the card is in
   the live session queue (due now). This is the UI half of duplicate-review
   prevention; flashGrade enforces the same rule server-side. */
function flashCurrentDue(now){
  try{
    if(!flashList.length)return false;
    const w=flashList[flashIdx%flashList.length];if(!w)return false;
    if(!flashSrsOn())return true;
    return flashQueueWords(now||flashNow()).some(function(x){return x&&x.id===w.id;});
  }catch(e){return false;}
}
function flashUpdateRateButtons(){
  let isFlipped=false;
  try{isFlipped=$("flashcard").classList.contains("flipped");}catch(e){}
  const due=flashCurrentDue();
  document.querySelectorAll("[data-flash-rate]").forEach(function(b){
    const r=b.getAttribute("data-flash-rate")||"";
    const ok=FLASH_RATINGS.indexOf(r)>=0;
    try{b.disabled=!ok||!isFlipped||flashGrading||!due;}catch(e){}
    try{b.setAttribute("aria-disabled",(!ok||!isFlipped||flashGrading||!due)?"true":"false");}catch(e){}
  });
}
function flashStatusText(){
  try{
    const st=flashDeckStats();
    const sess=flashSessionNorm();
    const done=flashSessionDoneCount();
    const qn=flashQueueWords().length;
    const set=function(id,v){const el=$(id);if(el)el.textContent=String(v);};
    set("flashNewCount",st.new);
    set("flashDueCount",st.reviewDue+st.learningDue);
    set("flashLearningCount",st.learning);
    set("flashOverdueCount",st.overdue);
    set("flashRemainingCount",qn);
    set("flashDoneCount",done);
    const summary=$("flashSessionSummary");
    if(summary){
      summary.textContent=flashLabel("flash_session_line","متبقي {r} • جديد {n} • مستحق {d} • تم {x}")
        .replace("{r}",String(qn)).replace("{n}",String(st.new)).replace("{d}",String(st.reviewDue+st.learningDue)).replace("{x}",String(done));
    }
    const nex=$("flashNextDue");
    if(nex){
      let next="";
      try{
        for(let i=0;i<flashList.length;i++){
          const c=flashCardState(flashList[i]);
          if(!c||!c.dueMin||c.dueMin<=Date.now())continue;
          const mins=Math.max(1,Math.round((c.dueMin-Date.now())/60000));
          if(!next||mins<next)next=mins;
        }
      }catch(e){}
      nex.textContent=next?flashLabel("flash_learning_soon","بطاقات قيد التعلم تعود بعد {m} دقيقة").replace("{m}",String(next)):"";
      nex.style.display=next?"":"none";
    }
    return {st:st,done:done,queue:qn,finished:!!sess.finished};
  }catch(e){return null;}
}
function flashMarkDone(w,rating,now,sess){
  sess=sess||flashSessionNorm();
  const prev=sess.done[w.id];
  if(prev&&prev.r===rating&&now-(prev.t||0)<750)return false; /* double-click/duplicate */
  sess.done[w.id]={r:rating,t:now};
  sess.updated=new Date(now).toISOString();
  sess.finished=false;
  return true;
}
/* Grade the current card. Success is reported only after the canonical SRS
   record, legacy statuses, session log and localStorage save all succeed. */
function flashGrade(rating){
  if(FLASH_RATINGS.indexOf(rating)<0)return false;
  if(!flashList.length||flashGrading)return false;
  const w=flashList[flashIdx%flashList.length];if(!w)return false;
  const now=flashNow();
  if(!flashCurrentDue(now)){
    try{toast(flashLabel("flash_not_due","هذه البطاقة ليست مستحقة الآن — راجع البطاقات المستحقة أولًا."),"err");}catch(e){}
    flashUpdateRateButtons();
    return false;
  }
  let flipped=false;try{flipped=$("flashcard").classList.contains("flipped");}catch(e){}
  if(!flipped){try{toast(flashLabel("flash_flip_first","اقلب البطاقة أولًا ثم قيّمها"),"err");}catch(e){}return false;}
  const sess=flashSessionNorm();
  const prev=sess.done[w.id];
  if(prev&&now-(prev.t||0)<750){flashUpdateRateButtons();return false;}
  flashGrading=true;
  try{
    let out=null;
    if(flashSrsOn()){
      out=DMProgress.srsGrade(S,w.id,rating,now);
    }else{
      /* Minimal fallback for standalone pages/tests without progress.js. */
      if(!S.srs)S.srs={};
      S.srs[w.id]={st:(rating==="good"||rating==="easy")?"review":"learning",step:0,iv:1,laps:0,ease:2.5,e:2.5,due:flashDayKey(new Date(now+86400000)),dueMin:0,last:flashDayKey(),miss:0,reps:1,mod:now};
    }
    if(!S.review[w.id])S.review[w.id]={c:0,w:0};
    if(rating==="again"||rating==="hard"){S.review[w.id].w++;setStatus(w.id,"hard");}
    else{S.review[w.id].c++;setStatus(w.id,"known");}
    flashMarkDone(w,rating,now,sess);
    S.flashSession=sess;
    S.totalAnswered=(S.totalAnswered||0)+1;
    if(rating==="good"||rating==="easy")S.totalCorrect=(S.totalCorrect||0)+1;
    try{markStudyDay();}catch(e){}
    save();
    if(!flashFocusNext(now)){sess.finished=true;save();}
    renderFlash();
    try{renderAll();}catch(e){}
    return true;
  }catch(e){
    try{console.error(e);}catch(x){}
    return false;
  }finally{
    flashGrading=false;
    flashUpdateRateButtons();
  }
}
function flashSessionNew(){
  S.flashSession=flashSessionNorm(true);
  flashIdx=0;
  flashFocusNext();
  save();
  renderFlash();
}
function flashSessionResume(){
  const sess=flashSessionNorm();
  sess.finished=false;
  S.flashSession=sess;
  flashFocusNext();
  save();
  renderFlash();
}
/* Stable accessor for companion modules (Anki bridge / .apkg export) without
   exposing the mutable deck array itself. */
function flashCurrentWord(){
  try{return flashList.length?flashList[flashIdx%flashList.length]:null;}catch(e){return null;}
}
try{window.flashCurrentWord=flashCurrentWord;}catch(e){}
function buildFlash(){
  normalizeFlashModeField();
  try{fillFlashKapitels();}catch(e){}
  try{flashSaveChapter(flashChapterValue());}catch(e){}
  try{if(typeof backfillWordEn==="function")backfillWordEn();}catch(e){}
  if(flashEnsureLevel())return;
  const pool=flashPool();
  const mode=flashMode();
  const filtered=pool.filter(w=>flashModeMatch(w,mode));
  /* All / article / verb decks keep bank order; Mixed is the only deck that
     shuffles on build. No data or SRS progress is touched by either path. */
  flashList=(mode==="mixed")?shuffle(filtered):filtered.slice();
  try{refreshFlashList._seen=null;refreshFlashList._key=null;}catch(e){}
  const prevW=flashList.length?flashList[flashIdx%flashList.length]:null;
  if(prevW){const ix=flashList.findIndex(function(w){return w.id===prevW.id;});flashIdx=ix>=0?ix:0;}else flashIdx=0;
  /* DM-011: always open on the first due card. A saved finished session must
     not pin the deck to a non-due card whose grader is disabled. If nothing is
     due, flashFocusNext marks the session finished and renderFlash shows the
     honest done state. */
  flashFocusNext();
  renderFlash();updateFlashModeUI(flashCounts(pool));
}
/* Keep the flashcard deck in sync when vocabulary grows or shrinks (custom
   words, studio import/delete, lazy A2/B1/B2 merge) WITHOUT disturbing the
   session: matching new words are appended (shuffled), removed words are
   dropped, and the current card position is preserved when possible. */
function refreshFlashList(){
  normalizeFlashModeField();
  try{fillFlashKapitels();}catch(e){}
  try{flashSaveChapter(flashChapterValue());}catch(e){}
  try{if(typeof backfillWordEn==="function")backfillWordEn();}catch(e){}
  try{
    if(!flashList)flashList=[];
    /* Perf 104k bank: filter inputs are hoisted once per call, never read
       inside the per-word predicate. */
    const fc=$("flashCategory")?$("flashCategory").value:"";
    const fk=flashChapterValue();
    const fl=$("flashLevel")?$("flashLevel").value:"";
    const mode=flashMode();
    const bank=flashPool();
    const pass=function(w){return flashModeMatch(w,mode);};
    let customKey="";try{customKey=(S.customWords||[]).map(w=>w.id).join(",");}catch(e){}
    const sig=fc+"|"+fk+"|"+fl+"|"+mode;
    const key=sig+"#"+VOCAB.length+"#"+customKey;
    const cur=flashList.length?flashList[flashIdx%flashList.length]:null;
    const curId=cur&&cur.id;
    /* Incremental fast path: library merges only ever append to VOCAB and
       custom-word edits are fingerprinted in the key, so when the key is
       unchanged nothing changed at all (just re-render). When only VOCAB
       grew, only unseen words are filtered (and shuffled for Mixed) - O(new)
       instead of O(bank). Deck order of existing cards stays stable. */
    if(refreshFlashList._key===key){renderFlash();updateFlashModeUI(flashCounts(bank));return;}
    const sigChanged=refreshFlashList._sig!==undefined&&refreshFlashList._sig!==sig;
    if(sigChanged){
      flashList=bank.filter(pass);
      if(mode==="mixed")flashList=shuffle(flashList);
    }else{
      const seen=refreshFlashList._seen;
      if(seen&&refreshFlashList._ckey===customKey&&VOCAB.length>=(refreshFlashList._vlen||0)){
        let fresh=bank.filter(w=>!seen[w.id]&&pass(w));
        if(mode==="mixed")fresh=shuffle(fresh);
        fresh.forEach(w=>{seen[w.id]=1;});
        if(fresh.length)flashList=flashList.concat(fresh);
        refreshFlashList._key=key;refreshFlashList._vlen=VOCAB.length;
        if(curId){const ix=flashList.findIndex(w=>w.id===curId);flashIdx=ix>=0?ix:0;}
        else if(flashIdx>=flashList.length)flashIdx=0;
        renderFlash();updateFlashModeUI(flashCounts(bank));return;
      }
      const live={};bank.forEach(w=>{live[w.id]=1;});
      const s2={};flashList.forEach(w=>{s2[w.id]=1;});
      let fresh=bank.filter(w=>!s2[w.id]&&pass(w));
      if(mode==="mixed")fresh=shuffle(fresh);
      let list=flashList.filter(w=>live[w.id]&&pass(w));
      if(fresh.length)list=list.concat(fresh);
      flashList=list;
    }
    refreshFlashList._seen={};flashList.forEach(w=>{refreshFlashList._seen[w.id]=1;});
    refreshFlashList._sig=sig;refreshFlashList._vlen=VOCAB.length;refreshFlashList._ckey=customKey;refreshFlashList._key=key;
    if(curId){const ix=flashList.findIndex(w=>w.id===curId);flashIdx=ix>=0?ix:0;}
    else if(flashIdx>=flashList.length)flashIdx=0;
    renderFlash();updateFlashModeUI(flashCounts(bank));
  }catch(e){}
}
/* Flashcard direction: 'de-ar' (German front, default) or 'ar-de' (Arabic front).
   Persisted in S.flashDir (see ensureStudy). Swaps ONLY which fields render
   on front/back — same deck, no copies, no progress loss. */
function flashDir(){try{if(S&&S.flashDir==="ar-de")return "ar-de";}catch(e){}return "de-ar";}
function updateFlashDirBtn(){try{var b=$("flashDir");if(!b)return;var d=flashDir();var k=d==="ar-de"?"flash_dir_ar_de":"flash_dir_de_ar";var label=(typeof t==="function")?t(k):null;b.textContent=label||(d==="ar-de"?"🔄 عربي → ألماني":"🔄 ألماني → عربي");}catch(e){}}
function toggleFlashDir(){try{if(typeof ensureStudy==="function")ensureStudy();S.flashDir=flashDir()==="ar-de"?"de-ar":"ar-de";try{save();}catch(e){}}catch(e){}updateFlashDirBtn();renderFlash();}
function flashLabel(key,fallback){
  try{return (typeof t==="function")?t(key):fallback;}catch(e){return fallback;}
}
/* Learning/relearning cards become due on a minute clock. When the flashcard
   page is open, wake up at the nearest dueMin (capped at 60s so long waits do
   not sleep through a clock change) and re-render; this makes steps like
   Again -> 1 min and relearning -> 10 min actually return inside the session
   instead of requiring a manual page reload. */
let flashDueTimer=null;
function flashScheduleTick(){
  try{if(flashDueTimer){clearTimeout(flashDueTimer);flashDueTimer=null;}}catch(e){}
  try{
    if(!flashList||!flashList.length)return;
    if(typeof document==="undefined"||!document.querySelector||!document.querySelector("#page-flashcards.active"))return;
    const now=flashNow();let wait=0;
    for(let i=0;i<flashList.length;i++){
      const c=flashCardState(flashList[i],now);
      if(!c||(c.st!=="learning"&&c.st!=="relearning"))continue;
      if(c.dueMin&&c.dueMin>now){
        const d=c.dueMin-now;
        if(!wait||d<wait)wait=d;
      }
    }
    if(!wait)return;
    flashDueTimer=setTimeout(function(){
      flashDueTimer=null;
      try{if(typeof document!=="undefined"&&document.querySelector&&document.querySelector("#page-flashcards.active"))renderFlash();}catch(e){}
    },Math.min(wait+250,60000));
  }catch(e){}
}
function renderFlash(){
  /* Zero-results: never show a broken/empty card — show the empty state. */
  if(!flashList.length){
    try{flashPaintCounter({text:"0 / 0",mode:"empty"});}catch(e){}
    try{$("flashBar").style.width="0%";}catch(e){}
    try{$("flashcard").classList.remove("flipped");}catch(e){}
    try{$("flashcard").style.display="none";}catch(e){}
    try{const fc=document.querySelector("#page-flashcards .flash-controls");if(fc)fc.style.display="none";}catch(e){}
    try{const em=$("flashEmpty");if(em)em.classList.remove("hidden");}catch(e){}
    try{const dn=$("flashDone");if(dn)dn.classList.add("hidden");}catch(e){}
    flashStatusText();
    flashScheduleTick();
    return;
  }
  const sess=flashSessionNorm();
  const queueN=flashQueueWords().length;
  const deckStats=flashDeckStats();
  if(!queueN&&(sess.finished||deckStats.due===0)){
    try{const em=$("flashEmpty");if(em)em.classList.add("hidden");}catch(e){}
    try{$("flashcard").style.display="none";}catch(e){}
    try{const fc=document.querySelector("#page-flashcards .flash-controls");if(fc)fc.style.display="none";}catch(e){}
    try{const dn=$("flashDone");if(dn)dn.classList.remove("hidden");}catch(e){}
    const ds=flashDeckStats();
    const set=function(id,v){const el=$(id);if(el)el.textContent=String(v);};
    const doneTotal=flashSessionDoneCount();
    try{flashPaintCounter({text:(doneTotal?doneTotal+" / "+doneTotal:"0 / 0"),mode:"done"});}catch(e){}
    set("flashDoneTotal",doneTotal);
    set("flashDoneNewCount",ds.new);
    set("flashDoneDue",ds.reviewDue+ds.learningDue);
    const doneLine=$("flashDoneLine");
    if(doneLine)doneLine.textContent=flashLabel("flash_done_line","راجعت {x} بطاقة في هذه الجلسة").replace("{x}",String(doneTotal));
    flashStatusText();
    flashScheduleTick();
    return;
  }
  try{const dn=$("flashDone");if(dn)dn.classList.add("hidden");}catch(e){}
  try{const em=$("flashEmpty");if(em)em.classList.add("hidden");}catch(e){}
  try{$("flashcard").style.display="";}catch(e){}
  try{const fc=document.querySelector("#page-flashcards .flash-controls");if(fc)fc.style.display="";}catch(e){}
  const w=flashList[flashIdx%flashList.length];
  if(!w)return;
  $("flashcard").classList.remove("flipped");
  updateFlashDirBtn();
  const frontDe=(flashDir()!=="ar-de");
  const deWord=flashGerman(w);
  const art=flashArticle(w);
  const verb=isFlashVerb(w);
  const level=w.level||"A1";
  const frontTag=$("flashFrontTag"),backTag=$("flashBackTag");
  if(frontTag)frontTag.textContent=frontDe?"DE":"AR";
  if(backTag)backTag.textContent=frontDe?"AR":"DE";
  const frontLabel=$("flashFrontLabel"),backLabel=$("flashBackLabel");
  if(frontLabel)frontLabel.textContent=frontDe?flashLabel("flash_face_de","الألمانية"):flashLabel("flash_face_ar","العربية");
  if(backLabel)backLabel.textContent=frontDe?flashLabel("flash_face_ar","العربية"):flashLabel("flash_face_de","الألمانية");
  /* --- front face: German block or Arabic block --- */
  if(frontDe){
    $("flashArticle").style.display="";
    $("flashArticle").textContent=verb?flashLabel("flash_verb_badge","فعل"):(art?art.toUpperCase():level);
    $("flashArticle").className="flash-article article "+(verb?"verb":(art||"none"));
    /* The article is shown once, as the colored badge. Keep the full phrase in
       #flashWord (textContent contract + audio/duplicate logic) but visually
       hide the redundant leading article span. */
    if(art&&deWord.toLowerCase().indexOf(art+" ")===0){
      $("flashWord").innerHTML='<span class="flash-word-art" aria-hidden="true">'+escapeHtml(deWord.slice(0,art.length))+'</span> '+escapeHtml(deWord.slice(art.length+1));
    }else{
      $("flashWord").textContent=deWord;
    }
    $("flashWord").setAttribute("dir","ltr");
    $("flashPlural").textContent=pluralFull(w);
    $("flashPlural").style.display="";
    $("flashExFront").textContent=w.ex||"";
    $("flashExFront").setAttribute("dir","ltr");
    $("flashExFront").style.display=w.ex?"":"none";
    $("flashSaySFront").style.display=w.ex?"":"none";
  }else{
    $("flashArticle").style.display="none";
    $("flashWord").textContent=wordMeaning(w)||w.ar||"";
    $("flashWord").setAttribute("dir","auto");
    $("flashPlural").textContent="";
    $("flashPlural").style.display="none";
    $("flashExFront").textContent=w.exAr||"";
    $("flashExFront").setAttribute("dir","auto");
    $("flashExFront").style.display=w.exAr?"":"none";
    $("flashSaySFront").style.display=w.exAr?"":"none";
  }
  /* --- back face: always the other language --- */
  if(frontDe){
    $("flashAr").textContent=wordMeaning(w);
    $("flashAr").setAttribute("dir","auto");
    $("flashPron").textContent=flashLabel("sc_pron","النطق: ")+(w.pron||"");
    $("flashEx").innerHTML=escapeHtml(wordExMeaning(w)||"");
    $("flashEx").setAttribute("dir","auto");
    $("flashEx").style.display=w.exAr?"":"none";
    $("flashSaySBack").style.display=w.exAr?"":"none";
  }else{
    $("flashAr").textContent=deWord;
    $("flashAr").setAttribute("dir","ltr");
    $("flashPron").textContent=flashLabel("sc_pron","النطق: ")+(w.pron||"");
    $("flashEx").innerHTML=escapeHtml(w.ex||"");
    $("flashEx").setAttribute("dir","ltr");
    $("flashEx").style.display=w.ex?"":"none";
    $("flashSaySBack").style.display=w.ex?"":"none";
  }
  $("flashcard").dataset.wid=w.id;
  flashPaintCounter();
  const doneN=flashSessionDoneCount();
  const remainN=flashQueueWords().length;
  const pct=doneN+remainN?Math.round(doneN/Math.max(1,doneN+remainN)*100):0;
  $("flashBar").style.width=pct+"%";
  flashRateLabels(w);
  flashUpdateRateButtons();
  flashStatusText();

  // Populate content connections
  const connBox=$("flashConnButtons");
  if(connBox){
    const sentences=(typeof SENTENCES!=="undefined"&&SENTENCES)||[];
    const grammar=(typeof GRAMMAR!=="undefined"&&GRAMMAR)||[];
    const relatedSentences=sentences.filter(s=>s.de&&s.de.includes(w.de)).slice(0,2);
    const relatedGrammar=grammar.filter(g=>g.body&&g.body.includes(w.de) || (g.ex&&g.ex.some(e=>e[0].includes(w.de)))).slice(0,1);
    const isMistake=S.mistakes&&S.mistakes[w.id];
    const isDue=(typeof dueWords==="function")?dueWords().some(dw=>dw.id===w.id):false;

    let connHtml='';
    if(relatedSentences.length)connHtml+='<button class="btn btn-ghost sm" data-goto="sentences" data-search="'+escapeHtml(w.de)+'">💬 '+relatedSentences.length+' '+flashLabel("sc_u_sent","جملة")+'</button>';
    if(relatedGrammar.length)connHtml+='<button class="btn btn-ghost sm" data-goto="grammar" data-search="'+escapeHtml(w.de)+'">📐 '+relatedGrammar.length+' '+flashLabel("sc_u_rule","قاعدة")+'</button>';
    if(isNounType(w.type)||art)connHtml+='<button class="btn btn-ghost sm" data-goto="vocab" data-search="'+escapeHtml(w.de)+'">📚 '+flashLabel("sc_u_word","كلمة")+'</button>';
    if(isMistake)connHtml+='<button class="btn btn-red sm" data-goto="mistakes">❌ '+flashLabel("sc_u_err","خطأ")+' ('+isMistake.n+'x)</button>';
    if(isDue)connHtml+='<button class="btn btn-green sm" data-goto="review">🧠 '+flashLabel("sc_u_due","مستحقة")+'</button>';
    connHtml+='<button class="btn btn-primary sm" data-goto="practice">'+flashLabel("sc_practice","🎯 تدريب")+'</button>';

    connBox.innerHTML=connHtml;
    connBox.querySelectorAll("[data-goto]").forEach(btn=>{
      btn.addEventListener("click",()=>{
        const page=btn.getAttribute("data-goto");
        const search=btn.getAttribute("data-search");
        showPage(page);
        if(search){
          setTimeout(()=>{
            if(page==="sentences"){$("sentenceSearch").value=search;renderSentences();}
            else if(page==="grammar"){renderGrammar();}
            else if(page==="vocab"){$("vocabSearch").value=search;renderVocab();}
          },100);
        }
      });
    });
    const connEl=$("flashConnections");
    if(connEl){
      connEl.style.display=connHtml?"flex":"none";
      connEl.classList.toggle("hidden",!connHtml);
    }
  }
  flashScheduleTick();
}
/* Face language: front shows German unless direction is ar-de (and vice versa). */
function flashFaceLang(face){try{const frontDe=(flashDir()!=="ar-de");return ((face==="front")===frontDe)?"de":"ar";}catch(e){return "de";}}
/* Face-aware audio from ORIGINAL word data (never face text):
   German face -> de-DE voice (word / example), Arabic face -> ar voice. */
function flashSayFace(face,kind){
  try{
    const id=$("flashcard").dataset.wid;const w=id?wordById(id):null;if(!w)return false;
    const lang=flashFaceLang(face);
    let text="";
    if(lang==="de")text=(kind==="word")?flashGerman(w):(w.ex||"");
    else text=(kind==="word")?wordMeaning(w):wordExMeaning(w);
    if(!text)return false;
    if(lang==="de")speak(text);else speakAr(text);
    return true;
  }catch(e){return false;}
}
/* Sound-button-only visual feedback: animates the clicked 🔊 button itself.
   Never touches .flashcard / .flash-inner / .flash-face or any parent, and
   never touches the audio system (speak/speakAr unchanged). Timer is stored
   per-button so repeated clicks restart (no stacking, no duplicate classes). */
function pulseFlashSayButton(btn){
  try{
    if(!btn||!btn.classList)return;
    if(btn._flashSayTimer){try{clearTimeout(btn._flashSayTimer);}catch(e){}btn._flashSayTimer=null;}
    btn.classList.remove("is-speaking");
    try{void btn.offsetWidth;}catch(e){}
    btn.classList.add("is-speaking");
    btn._flashSayTimer=setTimeout(function(){try{btn.classList.remove("is-speaking");}catch(e){}btn._flashSayTimer=null;},450);
  }catch(e){}
}
$("flashcard").addEventListener("click",e=>{
  try{
    const t=e.target&&e.target.closest?e.target:null;
    const sw=t?t.closest("[data-say-word]"):null;
    const ss=!sw&&t?t.closest("[data-say-sent]"):null;
    if(sw||ss){
      e.stopPropagation();
      pulseFlashSayButton(sw||ss);
      flashSayFace(t.closest(".flash-back")?"back":"front",sw?"word":"sent");
      return;
    }
  }catch(err){}
  $("flashcard").classList.toggle("flipped");
  flashUpdateRateButtons();
});
$("flashPlural").addEventListener("click",e=>{e.stopPropagation();pulseFlashSayButton(e.currentTarget||$("flashPlural"));const id=$("flashcard").dataset.wid;const w=id?wordById(id):null;if(w&&w.plural)speak(pluralFull(w));});
$("flashPlural").style.cursor="pointer";$("flashPlural").title=__t("sc_hear_plural","اضغط لسماع الجمع 🔊");
function flashMove(delta){
  if(!flashList.length)return;
  delta=delta<0?-1:1;
  const q=flashQueueWords();
  if(!q.length){flashIdx=(flashIdx+delta+flashList.length)%flashList.length;renderFlash();return;}
  const cur=flashList[flashIdx%flashList.length];
  let qi=q.findIndex(function(w){return cur&&w.id===cur.id;});
  if(qi<0)qi=delta>0?-1:0;
  const nw=q[(qi+delta+q.length)%q.length];
  const ix=flashList.findIndex(function(w){return w.id===nw.id;});
  flashIdx=ix>=0?ix:0;
  renderFlash();
}
$("flashNext").addEventListener("click",()=>{flashMove(1);});
$("flashPrev").addEventListener("click",()=>{flashMove(-1);});
try{const fdn=$("flashDoneNew");if(fdn)fdn.addEventListener("click",flashSessionNew);}catch(e){}
try{const fdr=$("flashDoneResume");if(fdr)fdr.addEventListener("click",flashSessionResume);}catch(e){}
try{const fds=$("flashSrsStats");if(fds)fds.addEventListener("click",function(){renderFlash();});}catch(e){}
/* Shuffle is an explicit, session-only action: it reorders the CURRENT deck
   and resets to the first card. It never touches VOCAB, custom words, SRS
   progress, or the saved mode. Mixed decks also shuffle when rebuilt. */
$("flashShuffle").addEventListener("click",()=>{
  if(!flashList.length){toast(window.t("flash_no_results"),"err");return;}
  flashList=shuffle(flashList);flashIdx=0;renderFlash();
  toast(window.t("sc_shuffled"),"ok");
});
$("flashDir").addEventListener("click",e=>{e.stopPropagation();toggleFlashDir();});
/* Keyboard: Space/Enter flips, arrows move through the deck. Only when the
   card itself is focused — never hijack Space/Enter on the audio buttons. */
$("flashcard").addEventListener("keydown",e=>{
  if(e.target!==e.currentTarget)return;
  if(e.key===" "||e.key==="Spacebar"||e.key==="Enter"){
    e.preventDefault();$("flashcard").classList.toggle("flipped");flashUpdateRateButtons();
  }else if(e.key==="ArrowRight"&&flashList.length){
    e.preventDefault();flashMove(1);
  }else if(e.key==="ArrowLeft"&&flashList.length){
    e.preventDefault();flashMove(-1);
  }else if(/^[1-4]$/.test(e.key||"")){
    const r=FLASH_RATINGS[+e.key-1];
    if(r&&$("flashcard").classList.contains("flipped")){e.preventDefault();flashGrade(r);}
  }
});
["flashCategory","flashKapitel","flashType","flashLevel"].forEach(function(id){const el=$(id);if(el)el.addEventListener("change",buildFlash);});
function resetFlashFilters(){
  ["flashCategory","flashKapitel","flashLevel"].forEach(function(id){const el=$(id);if(el)el.value="";});
  setFlashMode("");flashSaveChapter("");buildFlash();
}
try{const fr=$("flashReset");if(fr)fr.addEventListener("click",resetFlashFilters);}catch(e){}
try{const fre=$("flashResetEmpty");if(fre)fre.addEventListener("click",resetFlashFilters);}catch(e){}
document.querySelectorAll("[data-flash-rate]").forEach(b=>b.addEventListener("click",()=>{
  if(!flashList.length)return;
  const r=b.getAttribute("data-flash-rate");
  if(FLASH_RATINGS.indexOf(r)>=0){flashGrade(r);return;}
  /* Legacy 3-state controls (any cached/older shell) remain functional. */
  const w=flashList[flashIdx%flashList.length];if(!w)return;
  if(r==="known"){bumpReview(w.id,true);}else if(r==="hard"){bumpReview(w.id,false);}else{setStatus(w.id,"review");markStudyDay();save();}
  flashIdx++;renderFlash();renderAll();
}));

/* ============ SENTENCES ============ */
/* Paginated fallback renderer (used only when sent-a1.js unified renderer is
   unavailable; sent-a1.js replaces this function at load with its own
   paginated version). Renders max SENT_PAGE cards so a 45k-sentence bank can
   never flood the DOM and freeze/crash mobile. */
let sentPageLimit=80;const SENT_PAGE=80;
/* Same refresh-vs-query guard as renderVocab (search/scroll-reset fix):
   fallback sentence renderer keeps its page across unrelated refreshes. */
let _sentSig=null;
function renderSentences(more){
  var _ss="";try{_ss=dmNorm($("sentenceSearch").value||"")+"|"+($("sentenceKapitel")?$("sentenceKapitel").value:"");}catch(e){}
  if(!more&&_ss!==_sentSig)sentPageLimit=SENT_PAGE;
  _sentSig=_ss;
  const raw=($("sentenceSearch").value||"");
  const q=typeof dmNorm==="function"?dmNorm(raw):raw.toLowerCase();
  const k=$("sentenceKapitel")?$("sentenceKapitel").value:"";
  const scored=SENTENCES.filter(s=>(!k||s.kap===k)).map(s=>{
    if(!q)return{score:0,s:s};
    const de=typeof dmNorm==="function"?dmNorm(s.de):s.de.toLowerCase();
    const ar=(s.ar||"").toLowerCase();
    const sen=(s.en||"").toLowerCase();
    let score=-1;
    if(de===q)score=0;
    else if(de.indexOf(q)===0)score=10+q.length/100;
    else{const bi=de.indexOf(" "+q);if(bi>=0)score=20+bi;else{const si=de.indexOf(q);if(si>=0)score=30+si;}}
    if(score<0&&ar.indexOf(raw.trim().toLowerCase())>=0)score=40;
    if(score<0&&sen&&sen.indexOf(raw.trim().toLowerCase())>=0)score=41;
    return{score:score,s:s};
  }).filter(x=>!q||x.score>=0).sort((a,b)=>a.score-b.score).map(x=>x.s);
  const list=scored;
  const box=$("sentList");box.innerHTML="";
  if(!list.length){box.innerHTML='<div class="panel glass">'+window.t("sc_empty_sent")+'</div>';try{if(typeof dmStampRev==="function")dmStampRev("sentences");}catch(e){}return;}
  const frag=document.createDocumentFragment();
  list.slice(0,sentPageLimit).forEach((s,i)=>{
    const d=document.createElement("div");d.className="sent-card glass";
    const pron=s.pron?'<div class="sent-pron">🔊 '+escapeHtml(s.pron)+'</div>':'';
    d.innerHTML='<div class="sent-num">'+(i+1)+'</div><div style="flex:1"><div class="sent-de">'+escapeHtml(s.de)+'</div><div class="sent-ar">'+escapeHtml(sentMeaning(s))+'</div>'+pron+'<div><span class="tag kap-tag">'+kapName(s.kap)+'</span></div></div><button class="icon-btn" title="'+window.t("sc_sent_listen")+'">🔊</button>';
    d.querySelector("button").addEventListener("click",()=>{speak(s.de);});
    frag.appendChild(d);
  });
  box.appendChild(frag);
  if(list.length>sentPageLimit){
    const b=document.createElement("button");
    b.className="btn btn-ghost";b.style.display="block";b.style.margin="12px auto";
    b.textContent=window.t("sc_sent_more")+(list.length-sentPageLimit)+" ⬇)";
    b.addEventListener("click",()=>{sentPageLimit+=SENT_PAGE;try{renderSentences(true);}catch(e){console.error(e);}});
    box.appendChild(b);
  }
  try{if(typeof dmStampRev==="function")dmStampRev("sentences");}catch(e){}
}
/* Debounced sentence search: per-keystroke full renders jank mobile.
   When sent-a1.js has taken over (#sentList unified renderer), its own
   debounced listeners drive the page and this path stays quiet to avoid a
   duplicate render; otherwise it debounces the current global renderer. */
let sentT=null;
function renderSentencesSoon(){
  try{clearTimeout(sentT);}catch(e){}
  sentT=setTimeout(()=>{
    try{
      const s=$("sentenceSearch");
      if(s&&s.dataset&&s.dataset.sentA1)return; /* unified renderer owns it */
      (typeof renderSentences==="function"?renderSentences:function(){})();
    }catch(e){console.error(e);}
  },160);
}
try{
  var _ss=$("sentenceSearch"); if(_ss&&!_ss._dmSentWired){_ss._dmSentWired=true;_ss.addEventListener("input",renderSentencesSoon);}
  var _sk=$("sentenceKapitel"); if(_sk&&!_sk._dmSentWired){_sk._dmSentWired=true;_sk.addEventListener("change",renderSentencesSoon);}
}catch(e){}

/* ============ VERBS ============ */
/* Paginated (60/page + show-more): conjugation tables are expensive DOM, and
   the bank (~900 verbs) must never render unbounded per keystroke. */
let verbPageLimit=60;const VERB_PAGE=60;
/* Same refresh-vs-query guard as renderVocab (search/scroll-reset fix). */
let _verbSig=null;
function renderVerbs(more){
  var _vs="";try{_vs=dmNorm($("verbSearch").value||"")+"|"+($("verbKapitel")?$("verbKapitel").value:"");}catch(e){}
  if(!more&&_vs!==_verbSig)verbPageLimit=VERB_PAGE;
  _verbSig=_vs;
  const raw=($("verbSearch").value||"");
  const q=typeof dmNorm==="function"?dmNorm(raw):raw.toLowerCase();
  const k=$("verbKapitel")?$("verbKapitel").value:"";
  const box=$("verbGrid");box.innerHTML="";
  const scored=dmVerbs().filter(v=>(!k||v.kap===k)).map(v=>{
    if(!q)return{score:0,v:v};
    const inf=typeof dmNorm==="function"?dmNorm(v.inf):v.inf.toLowerCase();
    const ar=(v.ar||"").toLowerCase();
    const ven=((v.en||"")+"").toLowerCase();
    let score=-1;
    if(inf===q)score=0;
    else if(inf.indexOf(q)===0)score=10;
    else if(inf.indexOf(q)>0)score=30+inf.indexOf(q);
    else if(ar.indexOf(raw.trim().toLowerCase())>=0)score=40;
    else if(ven&&ven.indexOf(raw.trim().toLowerCase())>=0)score=41;
    return{score:score,v:v};
  }).filter(x=>!q||x.score>=0).sort((a,b)=>a.score-b.score).map(x=>x.v);
  const list=scored;
  if(!list.length){box.innerHTML='<div class="panel glass">'+window.t("sc_empty_verbs")+'</div>';try{if(typeof dmStampRev==="function")dmStampRev("verbs");}catch(e){}return;}
  /* Single batched insert (DocumentFragment): identical DOM, one reflow. */
  const vfrag=document.createDocumentFragment();
  list.slice(0,verbPageLimit).forEach(v=>{
    const d=document.createElement("div");d.className="word-card glass";
    let body="";
    if(v.conj){
      const rows=["ich","du","er","wir","ihr","sie"].map(k2=>'<tr><td>'+k2+'</td><td>'+escapeHtml(v.conj[k2])+'</td></tr>').join("");
      body='<table class="conj-table">'+rows+'</table>';
    }else{
      body='<div class="word-ex"><div class="ex-de">'+window.t("sc_vb_expr")+escapeHtml(v.inf)+'</div><div>'+window.t("sc_vb_fixed")+'</div></div>';
    }
    d.innerHTML='<div class="word-top"><span class="verb-de">'+escapeHtml(v.inf)+'</span><button class="mini-btn">🔊</button></div>'+
    '<div class="word-ar">'+escapeHtml(wordMeaning(v))+'</div><div class="word-pron">'+window.t("sc_pron")+escapeHtml(v.pron)+'</div>'+
    '<div class="word-meta"><span class="tag kap-tag">'+kapName(v.kap)+'</span></div>'+body;
    d.querySelector("button").addEventListener("click",()=>speak(v.inf));
    vfrag.appendChild(d);
  });
  box.appendChild(vfrag);
  if(list.length>verbPageLimit){
    const b=document.createElement("button");
    b.className="btn btn-ghost";b.style.display="block";b.style.margin="12px auto";
    b.textContent=window.t("sc_sent_more")+(list.length-verbPageLimit)+" ⬇)";
    b.addEventListener("click",()=>{verbPageLimit+=VERB_PAGE;try{renderVerbs(true);}catch(e){console.error(e);}});
    box.appendChild(b);
  }
  try{if(typeof dmStampRev==="function")dmStampRev("verbs");}catch(e){}
}
/* Debounced verb search (same 160ms pattern as vocab): full-list renders
   with conjugation tables must not run on every keystroke. */
let verbT=null;
function renderVerbsSoon(){try{clearTimeout(verbT);}catch(e){}verbT=setTimeout(()=>{try{renderVerbs();}catch(e){console.error(e);}},160);}
try{
  var _vs=$("verbSearch"); if(_vs&&!_vs._dmVerbWired){_vs._dmVerbWired=true;_vs.addEventListener("input",renderVerbsSoon);}
  var _vk=$("verbKapitel"); if(_vk&&!_vk._dmVerbWired){_vk._dmVerbWired=true;_vk.addEventListener("change",renderVerbs);}
}catch(e){}

/* ============ GRAMMAR ============ */
/* Paginated (60/page + show-more): the rule bank (~1000 entries, each card
   with examples + quiz + ~5 listeners) rendered unbounded — 22k DOM nodes
   and a ~1.4s main-thread freeze on first visit. Identical cards, one reflow. */
let gramPageLimit=60;const GRAM_PAGE=60;
/* Same refresh-vs-query guard as renderVocab (search/scroll-reset fix). */
let _gramSig=null;
function renderGrammar(more){
  var _gs="";try{_gs=($("grammarKapitel")?$("grammarKapitel").value:"");}catch(e){}
  if(!more&&_gs!==_gramSig)gramPageLimit=GRAM_PAGE;
  _gramSig=_gs;
  const box=$("grammarList");box.innerHTML="";
  const k=$("grammarKapitel")?$("grammarKapitel").value:"";
  const list=GRAMMAR.filter(g=>!k||g.kap===k);
  if(!list.length){box.innerHTML='<div class="panel glass">'+window.t("sc_empty_gram")+'</div>';try{if(typeof dmStampRev==="function")dmStampRev("grammar");}catch(e){}return;}
  const gfrag=document.createDocumentFragment();
  list.slice(0,gramPageLimit).forEach((g,gi)=>{
    const d=document.createElement("div");d.className="grammar-card glass";
    const ex=g.ex.map(e=>'<div class="grammar-ex"><div style="direction:ltr;text-align:left;font-weight:800">'+escapeHtml(e[0])+'</div><div style="color:var(--gold)">'+escapeHtml(e[1])+'</div></div>').join("");
    d.innerHTML='<h3>📐 '+escapeHtml(g.title)+'</h3><div style="margin-bottom:8px"><span class="tag kap-tag">'+kapName(g.kap)+'</span>'+(function(){try{const m=gramMastery(g.id);return m?'<span class="tag">'+m.badge+' إتقان '+m.pct+'% ('+m.ok+'/'+m.n+')</span>':'<span class="tag">⚪ لم تُختبر بعد</span>';}catch(e){return "";}})()+'</div><div class="grammar-body">'+escapeHtml(g.body)+'</div>'+ex+
    '<div class="row-flex" style="margin:10px 0"><button class="btn btn-primary sm" data-explain="'+g.id+'">'+window.t("sc_gr_explain")+'</button></div>'+
    '<div class="grammar-quiz"><b>'+window.t("sc_gr_quiz")+'</b> '+escapeHtml(g.quiz.q)+'<div class="quiz-opts" style="margin:8px 0">'+g.quiz.opts.map((o,i)=>'<button class="quiz-opt" data-i="'+i+'">'+escapeHtml(o)+'</button>').join("")+'</div><div class="quiz-feedback hidden"></div></div>';
    d.querySelector("[data-explain]").addEventListener("click",()=>openExplain(g.id));
    // Shuffle display order per render (Fisher-Yates over indices) so correct position is not fixed
    const gOrder=shuffle(g.quiz.opts.map((_,ix)=>ix));
    const gBtns=Array.from(d.querySelectorAll(".quiz-opt"));
    const gReordered=gOrder.map(ix=>({el:gBtns[ix],origIx:ix}));
    // Re-append in shuffled order without mutating bank
    const gWrap=d.querySelector(".grammar-quiz .quiz-opts");
    gReordered.forEach(r=>gWrap.appendChild(r.el));
    gReordered.forEach(r=>r.el.addEventListener("click",()=>{
      const fb=d.querySelector(".quiz-feedback");fb.classList.remove("hidden");
      d.querySelectorAll(".quiz-opt").forEach(x=>x.disabled=true);
      const isCorrect=r.origIx===g.quiz.correct;
      if(isCorrect){r.el.classList.add("correct");fb.className="quiz-feedback ok";fb.textContent=window.t("sc_fb_ok")+g.quiz.explain;S.totalCorrect++;markStudyDay();gramRecord(g.id,true);}
      else{r.el.classList.add("wrong");d.querySelectorAll(".quiz-opt")[gOrder.indexOf(g.quiz.correct)].classList.add("correct");fb.className="quiz-feedback no";fb.textContent=window.t("sc_fb_no")+g.quiz.explain;gramRecord(g.id,false);}
      S.totalAnswered++;save();renderDashboard();renderStats();
    }));
    gfrag.appendChild(d);
  });
  box.appendChild(gfrag);
  if(list.length>gramPageLimit){
    const b=document.createElement("button");
    b.className="btn btn-ghost";b.style.display="block";b.style.margin="12px auto";
    b.textContent=window.t("sc_sent_more")+(list.length-gramPageLimit)+" ⬇)";
    b.addEventListener("click",()=>{gramPageLimit+=GRAM_PAGE;try{renderGrammar(true);}catch(e){console.error(e);}});
    box.appendChild(b);
  }
  try{if(typeof dmStampRev==="function")dmStampRev("grammar");}catch(e){}
}

/* Single-wiring guard (same HMR/double-eval pattern as vocab/sentences). */
try{var _gk=$("grammarKapitel");if(_gk&&!_gk._dmGramWired){_gk._dmGramWired=true;_gk.addEventListener("change",function(){try{renderGrammar();}catch(e){console.error(e);}});}}catch(e){}

/* ============ EXPLAIN (📚 الشرح - A1 book) ============ */
function explainOrder(){
  try{
    if(typeof EXPLAIN_ORDER!=="undefined"&&EXPLAIN_ORDER.length)return EXPLAIN_ORDER.filter(id=>GRAMMAR.some(g=>g.id===id));
  }catch(e){}
  return GRAMMAR.map(g=>g.id);
}
function renderExplainIndex(){
  const idx=$("explainIndex"),det=$("explainDetail");
  if(!idx)return;
  det.classList.add("hidden");idx.classList.remove("hidden");
  const k=$("explainKapitel")?$("explainKapitel").value:"";
  const order=explainOrder();
  const list=order.map(id=>GRAMMAR.find(g=>g.id===id)).filter(g=>g&&(!k||g.kap===k));
  $("explainCount").textContent="A1 • "+list.length+" "+window.t("sc_ex_count");
  if(!list.length){idx.innerHTML='<div class="panel glass">'+window.t("sc_empty_explain")+'</div>';try{if(typeof dmStampRev==="function")dmStampRev("explain");}catch(e){}return;}
  let h='<div class="panel glass ex-toc"><h3>'+window.t("sc_exh_toc")+'</h3><div class="muted">'+window.t("sc_exh_toc_sub")+'</div><div class="ex-toc-list">';
  list.forEach((g,i)=>{
    h+='<button class="ex-toc-item" data-ex="'+g.id+'"><span class="ex-num">'+(i+1)+'</span><span class="ex-t">'+escapeHtml(g.title)+'</span><span class="tag kap-tag">'+escapeHtml(g.kap||"")+'</span><span>←</span></button>';
  });
  h+='</div></div>';
  idx.innerHTML=h;
  idx.querySelectorAll("[data-ex]").forEach(b=>b.addEventListener("click",()=>openExplain(b.getAttribute("data-ex"))));
  try{if(typeof dmStampRev==="function")dmStampRev("explain");}catch(e){}
}
function exBlock(title,inner){return '<div class="ex-block glass"><h4>'+title+'</h4>'+inner+'</div>';}
function exOne(e){return '<div class="ex-de"><div class="ex-de-l">'+escapeHtml(e[0])+' <button class="mini-btn" data-spk="'+escapeHtml(e[0])+'" title="'+window.t("sc_sent_listen")+'">🔊</button></div><div class="ex-ar">'+escapeHtml(e[1])+'</div>'+(e[2]?'<div class="ex-pron">🗣️ نطق تقريبي: '+escapeHtml(e[2])+' <span class="muted">(تقريبي فقط — اعتمد على الصوت 🔊)</span></div>':"")+'</div>';}
function exTable(t){return '<div class="ex-block glass"><h4>📊 '+escapeHtml(t.cap)+'</h4><div class="tbl-wrap"><table class="ex-table"><tr>'+t.head.map(h=>'<th>'+escapeHtml(h)+'</th>').join("")+'</tr>'+t.rows.map(r=>'<tr>'+r.map(c=>'<td>'+escapeHtml(c)+'</td>').join("")+'</tr>').join("")+'</table></div></div>';}
function openExplain(id){
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return;
  let E=null;try{E=(typeof EXPLAIN!=="undefined"&&EXPLAIN[id])?EXPLAIN[id]:null;}catch(e){E=null;}
  const order=explainOrder();
  const pos=order.indexOf(id);
  const prev=pos>0?order[pos-1]:null, next=(pos>=0&&pos<order.length-1)?order[pos+1]:null;
  const gPrev=prev?GRAMMAR.find(x=>x.id===prev):null, gNext=next?GRAMMAR.find(x=>x.id===next):null;
  const idx=$("explainIndex"),det=$("explainDetail");
  idx.classList.add("hidden");det.classList.remove("hidden");
  showPage("explain");
  const LV=(E&&E.level)||"A1";
  let h='<div class="ex-nav"><button class="btn btn-ghost sm" id="exBack">'+window.t("sc_exh_index")+'</button><span class="tag kap-tag">'+kapName(g.kap)+'</span><span class="tag">'+window.t("sc_level_tag")+' '+LV+'</span></div>';
  h+='<div class="panel glass ex-hero"><h2>📚 '+escapeHtml(g.title)+'</h2><div class="ex-short">'+escapeHtml(g.body)+'</div></div>';
  if(E){
    if(E.goals&&E.goals.length)h+=exBlock(window.t("sc_exh_goals"),'<ul class="ex-ul">'+E.goals.map(w=>'<li>'+escapeHtml(w)+'</li>').join("")+'</ul><div class="row-flex"><button class="btn btn-ghost sm" id="exSimple">❓ مش فاهم — اشرح أبسط</button></div><div id="exSimpleBox"></div>');
    h+='<details class="ex-lvl glass" open><summary>'+window.t("sc_exh_l1")+'</summary>'+
    exBlock(window.t("sc_exh_what"),'<p>'+escapeHtml(E.what)+'</p>')+
    exBlock(window.t("sc_exh_why"),'<p>'+escapeHtml(E.why)+'</p>')+
    exBlock(window.t("sc_exh_ex"),E.examples.map(exOne).join(""))+'</details>';
    h+='<details class="ex-lvl glass"><summary>'+window.t("sc_exh_l2")+'</summary>'+
    exBlock(window.t("sc_exh_when"),'<ul class="ex-ul">'+E.when.map(w=>'<li>'+escapeHtml(w)+'</li>').join("")+'</ul>')+
    exBlock(window.t("sc_exh_how"),'<ol class="ex-ul">'+E.how.map(w=>'<li>'+escapeHtml(w)+'</li>').join("")+'</ol>')+
    (E.tables&&E.tables.length?E.tables.map(exTable).join(""):"")+
    exBlock(window.t("sc_exh_daily"),E.daily.map(exOne).join(""))+
    exBlock(window.t("sc_exh_cmp"),'<p>'+escapeHtml(E.compare)+'</p>')+'</details>';
    h+='<details class="ex-lvl glass"><summary>'+window.t("sc_exh_l3")+'</summary>'+
    exBlock(window.t("sc_exh_notes"),'<ul class="ex-ul">'+E.notes.map(w=>'<li>'+escapeHtml(w)+'</li>').join("")+'</ul>')+
    exBlock(window.t("sc_exh_mist"),E.mistakes.map(m=>'<div class="ex-mist"><div class="ex-wrong">❌ خطأ: '+escapeHtml(m.w)+'</div><div class="ex-right">✅ الصحيح: '+escapeHtml(m.r)+'</div><div class="muted">'+window.t("sc_why_q")+escapeHtml(m.why)+'</div></div>').join(""))+
    exBlock(window.t("sc_exh_sum"),'<div class="ex-sum">'+escapeHtml(E.summary)+'</div>')+'</details>';
    if(E.drill&&E.drill.length){
      h+='<div class="panel glass"><b>'+window.t("sc_exh_drill")+'</b> '+escapeHtml(E.drill[0].t)+'<div class="quiz-opts" id="exDrillOpts" style="margin:8px 0">'+dmQuizOrder(E.drill[0].opts.length).map((o)=>'<button class="quiz-opt" data-i="'+o+'">'+escapeHtml(E.drill[0].opts[o])+'</button>').join("")+'</div><div class="quiz-feedback hidden" id="exDrillFb"></div></div>';
    }
  }else{
    h+=exBlock(window.t("sc_exh_short"),'<p>'+escapeHtml(g.body)+'</p>');
  }
  const q=g.quiz?'<div class="panel glass"><b>'+window.t("sc_exh_quiz")+'</b> '+escapeHtml(g.quiz.q)+'<div class="quiz-opts" id="exQuizOpts" style="margin:8px 0">'+dmQuizOrder(g.quiz.opts.length).map((o)=>'<button class="quiz-opt" data-i="'+o+'">'+escapeHtml(g.quiz.opts[o])+'</button>').join("")+'</div><div class="quiz-feedback hidden" id="exQuizFb"></div></div>':'';
  h+=q;
  if(E&&E.review){
    h+='<div class="panel glass"><b>'+window.t("sc_exh_learned")+'</b><ul class="ex-ul"><li>'+window.t("sc_exh_rule")+escapeHtml(E.review.rule)+'</li><li>'+window.t("sc_exh_words")+escapeHtml(E.review.words)+'</li><li>'+window.t("sc_exh_ex")+escapeHtml(E.review.example)+'</li><li>'+window.t("sc_exh_avoid")+escapeHtml(E.review.mistake)+'</li><li>'+window.t("sc_exh_q")+escapeHtml(E.review.q)+'</li></ul><div class="row-flex"><button class="btn btn-gold sm" id="exReviewLater">'+window.t("sc_exh_later")+'</button></div></div>';
  }
  h+='<div class="ex-nav bottom"><button class="btn btn-ghost sm" id="exPrev" '+(gPrev?'':'disabled')+'>→ '+(gPrev?escapeHtml(gPrev.title):window.t("sc_exh_none"))+'</button><button class="btn btn-gold sm" id="exIdx">'+window.t("sc_exh_index")+'</button><button class="btn btn-ghost sm" id="exNext" '+(gNext?'':'disabled')+'>'+(gNext?escapeHtml(gNext.title):window.t("sc_exh_none"))+' ←</button></div>';
  det.innerHTML=h;
  window.scrollTo({top:0,behavior:"smooth"});
  const goIdx=()=>renderExplainIndex();
  $("exBack").addEventListener("click",goIdx);
  $("exIdx").addEventListener("click",goIdx);
  if(gPrev)$("exPrev").addEventListener("click",()=>openExplain(gPrev.id));
  if(gNext)$("exNext").addEventListener("click",()=>openExplain(gNext.id));
  det.querySelectorAll("[data-spk]").forEach(b=>b.addEventListener("click",ev=>{ev.stopPropagation();try{speakGerman(b.getAttribute("data-spk"));}catch(e){}}));
  if($("exReviewLater"))$("exReviewLater").addEventListener("click",()=>{
    try{
      if(E&&E.relWords)E.relWords.forEach(function(dw){const w=allWords().find(x=>x.de===dw);if(w)setStatus(w.id,"review");});
      save();markStudyDay();
    }catch(e){}
    toast(window.t("sc_exh_added"),"ok");showPage("review");
  });
  if($("exSimple"))$("exSimple").addEventListener("click",()=>{
    const bx=$("exSimpleBox");if(!bx)return;
    const n=parseInt(bx.dataset.n||"0",10)+1;bx.dataset.n=n;
    const ex0=(E.examples&&E.examples[0])||["",""];
    const m0=(E.mistakes&&E.mistakes[0])||{r:"",why:""};
    if(n===1){bx.innerHTML='<div class="ex-sum">'+window.t("sc_exh_simple")+escapeHtml(E.summary)+'<br>مثال: '+escapeHtml(ex0[0])+' = '+escapeHtml(ex0[1])+'</div>';}
    else{bx.innerHTML='<div class="ex-sum" style="font-size:18px">'+window.t("sc_exh_first")+'<br>'+escapeHtml(E.summary)+'<br>'+window.t("sc_exh_keep")+escapeHtml(m0.r||ex0[0])+(m0.why?'<br>'+window.t("sc_exh_whyq")+escapeHtml(m0.why):"")+'</div>';bx.dataset.n=0;}
    bx.scrollIntoView({behavior:"smooth",block:"nearest"});
  });
  if(E&&E.drill&&E.drill.length){
    const dr=E.drill[0];
    det.querySelectorAll("#exDrillOpts .quiz-opt").forEach(btn=>btn.addEventListener("click",()=>{
      const i=parseInt(btn.getAttribute("data-i"),10);
      const fb=$("exDrillFb");fb.classList.remove("hidden");
      det.querySelectorAll("#exDrillOpts .quiz-opt").forEach(x=>x.disabled=true);
      if(i===dr.correct){btn.classList.add("correct");fb.className="quiz-feedback ok";fb.textContent=window.t("sc_fb_ok")+dr.why;gramRecord(g.id,true);}
      else{btn.classList.add("wrong");const cb=Array.from(det.querySelectorAll("#exDrillOpts .quiz-opt")).find(x=>parseInt(x.getAttribute("data-i"),10)===dr.correct);if(cb)cb.classList.add("correct");fb.className="quiz-feedback no";fb.textContent=window.t("sc_fb_no")+" "+window.t("sc_quiz_right")+" "+dr.opts[dr.correct]+" — "+window.t("sc_why_q")+dr.why;gramRecord(g.id,false);}
    }));
  }
  if(g.quiz){
    det.querySelectorAll("#exQuizOpts .quiz-opt").forEach(btn=>btn.addEventListener("click",()=>{
      const i=parseInt(btn.getAttribute("data-i"),10);
      const fb=$("exQuizFb");fb.classList.remove("hidden");
      det.querySelectorAll("#exQuizOpts .quiz-opt").forEach(x=>x.disabled=true);
      if(i===g.quiz.correct){btn.classList.add("correct");fb.className="quiz-feedback ok";fb.textContent=window.t("sc_fb_ok")+g.quiz.explain;try{if(typeof completeLesson==="function")completeLesson(g.id);}catch(e){}gramRecord(g.id,true);}
      else{btn.classList.add("wrong");const cb=Array.from(det.querySelectorAll("#exQuizOpts .quiz-opt")).find(x=>parseInt(x.getAttribute("data-i"),10)===g.quiz.correct);if(cb)cb.classList.add("correct");fb.className="quiz-feedback no";fb.textContent=window.t("sc_fb_no")+g.quiz.explain;try{if(S){S.gweak=S.gweak||{};S.gweak[g.id]=(S.gweak[g.id]||0)+1;save();}}catch(e){}gramRecord(g.id,false);}
    }));
  }
}
if($("explainKapitel"))$("explainKapitel").addEventListener("change",renderExplainIndex);

/* ============ QUIZ ENGINE ============ */
let quizType="mixed",quizQs=[],quizIdx=0,quizScore=0;
let quizCombo=0,quizXpEarned=0,quizResults=[],quizTimerInt=null,qTimeLeft=0,quizSpeakT=null;
const QUICK_SECS=15;
function stopQTimer(){
  if(quizTimerInt){clearInterval(quizTimerInt);quizTimerInt=null;}
  /* Cancel a pending listen-question auto-speak so it never leaks into the
     next question or the next page after quick navigation. */
  try{if(quizSpeakT){clearTimeout(quizSpeakT);quizSpeakT=null;}}catch(e){}
  try{const _w=$("quizTimerWrap");if(_w)_w.classList.add("hidden");}catch(e){}
}
function startQTimer(){
  stopQTimer();
  if(quizType!=="quick")return;
  qTimeLeft=QUICK_SECS;
  try{const _w=$("quizTimerWrap");if(_w)_w.classList.remove("hidden");}catch(e){}
  try{const _f=$("quizTimerFill");if(_f)_f.style.width="100%";}catch(e){}
  quizTimerInt=setInterval(()=>{
    /* Hidden-tab guard: don't burn the countdown (or CPU) while backgrounded. */
    try{if(document.hidden)return;}catch(e){}
    qTimeLeft-=0.1;
    try{const _f=$("quizTimerFill");if(_f)_f.style.width=Math.max(0,qTimeLeft/QUICK_SECS*100)+"%";}catch(e){}
    if(qTimeLeft<=0){stopQTimer();timeoutAnswer();}
  },100);
}
document.querySelectorAll(".quiz-type").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".quiz-type").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");quizType=b.getAttribute("data-type");
}));
document.querySelectorAll("[data-quiz]").forEach(b=>b.addEventListener("click",()=>{
  const t=b.getAttribute("data-quiz");showPage("quiz");
  document.querySelectorAll(".quiz-type").forEach(x=>x.classList.toggle("active",x.getAttribute("data-type")===t));
  quizType=t;$("startQuiz").click();
}));
function randOpts(words,correct,fn){
  const pool=shuffle(words.filter(w=>w.id!==correct.id));
  const opts=[correct].concat(pool.slice(0,3));
  return shuffle(opts).map(fn);
}
/* ============================================================
   QUESTION BANK — بنك الأسئلة القابل للتوسع
   لإضافة نوع جديد: أضف مولّدًا هنا + زر data-type في HTML فقط
   صيغة السؤال: {kind, w, prompt, opts?, correctText?, writeAnswer?, listen?, replay?, parts?, correct?, explain}
   ============================================================ */
const LVL_NAMES=["مبتدئ","متعلم","مجتهد","متقدم","محترف","خبير","أسطورة"];
const LVL_NAMES_EN=["Beginner","Learner","Hard worker","Advanced","Pro","Expert","Legend"];
const LVL_NAMES_DE=["Anfänger","Lerner","Fleißig","Fortgeschritten","Profi","Experte","Legende"];
function lvlNames(){try{if(typeof uilang==="function"){if(uilang()==="en")return LVL_NAMES_EN;if(uilang()==="de")return LVL_NAMES_DE;}}catch(e){}return LVL_NAMES;}
function levelFor(xp){const lvl=Math.floor(Math.sqrt((xp||0)/100))+1;const base=100*(lvl-1)*(lvl-1);const need=100*lvl*lvl-base;return{lvl:lvl,cur:(xp||0)-base,need:need,name:lvlNames()[Math.min(lvl-1,lvlNames().length-1)]};}
function addXP(n){S.xp=(S.xp||0)+n;save();return n;}
function recordMistake(w,picked,kind,extra){
  if(!w||!w.id)return;
  if(!S.mistakes)S.mistakes={};
  const m=S.mistakes[w.id]||{n:0,okn:0,done:false};
  m.n++;m.okn=0;m.done=false;
  m.last=picked||"";m.kind=kind||"";m.date=todayStr();
  m.de=fullDe(w);m.ar=w.ar;
  // Enriched (v2): question text, correct answer, denormalized kapitel — used by My Mistakes page.
  // Backward compatible: old entries simply lack these fields and render with fallbacks.
  try{
    if(extra&&extra.q) m.q=String(extra.q).slice(0,220);
    else if(!m.q&&kind) m.q="";
    if(extra&&extra.ok!==undefined) m.ok=String(extra.ok).slice(0,220);
    if(extra&&extra.chapterId) m.kap=extra.chapterId;
    if(!m.kap){try{const ww=wordById(w.id);if(ww&&ww.kap)m.kap=ww.kap;}catch(e){}}
    if(extra&&extra.rule) m.rule=String(extra.rule).slice(0,120);
  }catch(e){}
  if(extra&&extra.qid)m.qid=extra.qid;
  if(extra&&extra.chapterId)m.chapterId=extra.chapterId;
  if(extra&&extra.lessonId!==undefined)m.lessonId=extra.lessonId;
  /* Attempt history (capped): lets the review page show previous tries and
     proves improvement is measured from real attempts, never from a click. */
  try{
    if(!Array.isArray(m.hist))m.hist=[];
    m.hist.push({ok:false,date:todayStr()});
    while(m.hist.length>5)m.hist.shift();
  }catch(e){}
  S.mistakes[w.id]=m;
  const keys=Object.keys(S.mistakes);
  if(keys.length>200){keys.sort((a,b)=>S.mistakes[a].n-S.mistakes[b].n);for(let i=0;i<keys.length-200;i++)delete S.mistakes[keys[i]];}
  save();
}
/* Mastery lifecycle: called on correct answers. After 3 consecutive corrects the
   mistake graduates to "mastered" (done=true) instead of being deleted silently,
   and feeds the Mistake Hunter achievement via S.fixedTotal. */
function noteMastered(id){
  try{
    const m=S.mistakes&&S.mistakes[id];if(!m)return false;
    m.okn=(m.okn||0)+1;
    try{
      if(!Array.isArray(m.hist))m.hist=[];
      m.hist.push({ok:true,date:todayStr()});
      while(m.hist.length>5)m.hist.shift();
    }catch(e){}
    if(m.okn>=3&&!m.done){m.done=true;S.fixedTotal=(S.fixedTotal||0)+1;save();}
    else save();
    return !!m.done;
  }catch(e){return false;}
}
function removeMistake(id){if(S.mistakes&&S.mistakes[id]){delete S.mistakes[id];save();}}
/* Grammar mastery per topic: recorded ONLY from real assessment answers
   (grammar quick-quiz + explain drills/quizzes). Never unlocked by visits.
   S.grammar[gid]={n,ok} → badge 🟢≥80% (n≥3) / 🟡≥50% / 🔴 below. */
function gramRecord(gid,ok){
  try{
    if(!gid)return;
    if(!S.grammar)S.grammar={};
    const g=S.grammar[gid]||{n:0,ok:0};
    g.n++;if(ok)g.ok++;
    S.grammar[gid]=g;save();
  }catch(e){}
}
function gramMastery(gid){
  try{
    const g=S.grammar&&S.grammar[gid];
    if(!g||!g.n)return null;
    const pct=Math.round(g.ok/g.n*100);
    return {n:g.n,ok:g.ok,pct:pct,badge:pct>=80&&g.n>=3?"🟢":pct>=50?"🟡":"🔴"};
  }catch(e){return null;}
}
/* المراجعة الذكية: وزن الكلمة حسب أخطائها وحالتها وحداثة الخطأ وصعوبتها.
   - تكرار الخطأ (حتى 5) هو العامل الأقوى.
   - خطأ حديث (<3 أيام) أولوية أعلى؛ خطأ قديم (>14 يوم) يعاد تنشيطه بلطف.
   - عنصر مستحق في SRS يأخذ دفعة إضافية.
   - الكلمات الطويلة أصعب قليلًا. */
function wordWeight(w){
  let s=1;
  const m=S.mistakes&&S.mistakes[w.id];
  if(m&&!m.done)s+=3*Math.min(m.n,5);
  if(m&&!m.done&&m.date){
    try{
      const days=Math.max(0,Math.round((Date.now()-new Date(m.date+"T12:00:00").getTime())/86400000));
      if(days<=3)s+=2;else if(days>14)s+=1;
    }catch(e){}
  }
  try{
    const sr=S.srs&&S.srs[w.id];
    if(sr&&sr.due&&sr.due<=todayStr())s+=2;
  }catch(e){}
  try{if(w.de&&w.de.length>10)s+=0.5;}catch(e){}
  const st=getStatus(w.id);
  if(st==="hard")s+=2;else if(st==="review")s+=1;else if(st==="known")s-=0.6;
  return Math.max(0.2,s);
}
function normWrite(s){return String(s||"").trim().toLowerCase().replace(/[.?!]$/,"").split(/\s+/)[0];}
function pickWeighted(words,n){
  const pool=words.slice(),out=[];
  while(out.length<n&&pool.length){
    let tot=0,i;pool.forEach(w=>tot+=wordWeight(w));
    let r=Math.random()*tot;
    for(i=0;i<pool.length;i++){r-=wordWeight(pool[i]);if(r<=0)break;}
    i=Math.min(i,pool.length-1);out.push(pool.splice(i,1)[0]);
  }
  return out;
}
/* مولدات بنك الأسئلة — كل نوع دالة مستقلة.
   ملاحظة fairness: أسئلة article تُخلط خياراتها (Fisher-Yates) عند التوليد
   حتى لا يكون موضع الإجابة الصحيحة ثابتًا (der=0/die=1/das=2). */
function shuffledArticleOpts(correctArt){const base=shuffle(["der","die","das"]);return{opts:base,correct:base.indexOf(correctArt)};}
function genArticle(w,words){const s=shuffledArticleOpts(w.art);return{kind:"article",w:w,prompt:t("sc_q_article")+w.de,opts:s.opts,correct:s.correct,explain:w.art+" "+w.de+" = "+wordMeaning(w)+". "+t("sc_q_article_ex")};}
function genMeaning(w,words){return{kind:"de-ar",w:w,prompt:t("sc_q_meaning")+fullDe(w),opts:randOpts(words,w,x=>wordMeaning(x)),correctText:wordMeaning(w),explain:fullDe(w)+" = "+wordMeaning(w)+" — "+t("sc_pron")+w.pron};}
function genTranslate(w,words){return{kind:"ar-de",w:w,prompt:t("sc_q_translate")+wordMeaning(w),opts:randOpts(words,w,x=>fullDe(x)),correctText:fullDe(w),explain:fullDe(w)+" = "+wordMeaning(w)+" — "+w.ex};}
function genPlural(w,words){const c=pluralFull(w);return{kind:"plural",w:w,prompt:t("sc_q_plural")+fullDe(w),opts:pluralDistractors(w),correctText:c,explain:t("sc_q_plural_ex")+c+" ("+wordMeaning(w)+")"};}
function genWrite(w,words){return{kind:"write",w:w,prompt:t("sc_q_write")+w.de,writeAnswer:w.art,explain:t("sc_q_write_ex")+w.art+" "+w.de+" = "+wordMeaning(w)};}
function genListening(w,words){const f=fullDe(w);return{kind:"listening",w:w,prompt:t("sc_q_listen"),opts:randOpts(words,w,x=>fullDe(x)),correctText:f,listen:f,explain:t("sc_q_listen_ex")+f+" = "+wordMeaning(w)};}
function genSentence(w,words){const blank=w.ex.replace(w.de,"_____").replace(w.de.toLowerCase(),"_____");return{kind:"sentence",w:w,prompt:t("sc_q_sentence")+blank+" ("+wordExMeaning(w)+")",opts:randOpts(words,w,x=>x.de),correctText:w.de,explain:t("sc_q_write_ex")+w.de+" — "+w.ex};}
function genOrder(w,words){const parts=w.ex.replace(/[.?!,]/g,"").split(" ").filter(Boolean);return{kind:"order",w:w,prompt:t("sc_q_order")+wordExMeaning(w)+")",parts:shuffle(parts),correct:w.ex,explain:t("sc_q_order_ex")+w.ex};}
const MIXED_KINDS=["article","de-ar","ar-de","plural","write","listening","sentence","order"];
function kindFits(t,w){
  if(t==="article"||t==="write")return w.art!=="-";
  if(t==="plural")return w.art!=="-"&&!!w.plural;
  if(t==="order")return w.ex.replace(/[.?!,]/g,"").split(" ").filter(Boolean).length>=4;
  return true;
}
function makeQ(t,w,words){
  if(!kindFits(t,w))t=(w.art!=="-"?"article":"de-ar");
  if(t==="article")return genArticle(w,words);
  if(t==="de-ar")return genMeaning(w,words);
  if(t==="ar-de")return genTranslate(w,words);
  if(t==="plural")return genPlural(w,words);
  if(t==="write")return genWrite(w,words);
  if(t==="listening")return genListening(w,words);
  if(t==="sentence")return genSentence(w,words);
  if(t==="order")return genOrder(w,words);
  return genMeaning(w,words);
}
function buildQuestions(type,count,forcedWords){
  try{if(typeof backfillWordEn==="function")backfillWordEn();}catch(e){}
  const words=allWords();
  const qs=[];
  if(type==="listenArticle"){
    const picks=forcedWords&&forcedWords.length?forcedWords:pickWeighted(words,Math.ceil(count/2));
    for(let i=0;i<count&&picks.length;i++){
      const w=picks[i%picks.length];
      const f=fullDe(w);
      qs.push({kind:"listening",w:w,step:"word",prompt:t("sc_q_listen1"),opts:randOpts(words,w,x=>fullDe(x)),correctText:f,listen:f,explain:t("sc_q_listen_ex")+f+" = "+wordMeaning(w)});
      if(qs.length>=count)break;
      if(w.art!=="-"){const sa=shuffledArticleOpts(w.art);qs.push({kind:"article",w:w,step:"article",replay:f,prompt:t("sc_q_listen2"),opts:sa.opts,correct:sa.correct,explain:w.art+" "+w.de+" = "+wordMeaning(w)});}
      else qs.push(makeQ("de-ar",w,words));
    }
    return qs.slice(0,count);
  }
  let kinds;
  if(type==="mixed")kinds=MIXED_KINDS;
  else if(type==="quick")kinds=["article","de-ar","ar-de","plural","listening","order"];
  else if(type==="sentence"&&!(forcedWords&&forcedWords.length)){
    try{return pickFillBank("mix",count).map(fillToQuiz);}catch(e){}
    kinds=[type];
  }
  else kinds=[type];
  const picks=forcedWords&&forcedWords.length?forcedWords:pickWeighted(words,count);
  if(!picks.length)return[];
  // Question-variant rotation: pick a random fitting kind per word (not a fixed
  // deterministic cycle) and avoid 3 identical kinds in a row, so the
  // same word is tested with different question types across sessions.
  let prevKind="",kindRun=0;
  for(let i=0;i<count;i++){
    const w=picks[i%picks.length];
    let t=kinds[0];
    if(type==="mixed"||type==="quick"){
      const fitting=kinds.filter(k=>kindFits(k,w));
      const pool=fitting.length?fitting:[(w.art!=="-"?"article":"de-ar")];
      let cand=pool[Math.floor(Math.random()*pool.length)],guard=0;
      while(cand===prevKind&&kindRun>=2&&pool.length>1&&guard<8){cand=pool[Math.floor(Math.random()*pool.length)];guard++;}
      if(cand===prevKind)kindRun++;else{prevKind=cand;kindRun=1;}
      t=cand;
    }
    qs.push(makeQ(t,w,words));
  }
  return qs;
}
$("startQuiz").addEventListener("click",()=>{
  const n=quizType==="quick"?10:(parseInt($("quizCount").value,10)||10);
  startQuizRun(quizType,buildQuestions(quizType,n));
});
function startQuizRun(type,qs){
  quizType=type;quizQs=qs;quizIdx=0;quizScore=0;quizCombo=0;quizXpEarned=0;quizResults=[];
  stopQTimer();
  if(!qs.length){toast(window.t("sc_no_words_quiz"),"err");return;}
  $("quizSetup").classList.add("hidden");$("quizPlay").classList.remove("hidden");$("quizResult").classList.add("hidden");
  renderQ();markStudyDay();
}
function renderQ(){
  const q=quizQs[quizIdx];if(!q){finishQuiz();return;}
  stopQTimer();
  $("quizQNum").textContent=(quizIdx+1)+" / "+quizQs.length;
  $("quizBar").style.width=(quizIdx/quizQs.length*100)+"%";
  $("quizScoreLive").textContent=quizScore+" ✅";
  $("quizCombo").textContent="🔥"+quizCombo;
  $("quizQuestion").textContent=q.prompt;
  $("quizFeedback").classList.add("hidden");
  $("quizNext").disabled=true;
  const box=$("quizOpts");box.innerHTML="";$("quizOrder").innerHTML="";$("quizListenBtn").innerHTML="";
  $("quizWrite").classList.add("hidden");$("quizWriteInput").value="";
  if(q.listen||q.replay){
    const txt=q.listen||q.replay;
    const b=document.createElement("button");b.className="btn btn-gold sm";b.textContent=window.t("sc_listen_now");
    b.addEventListener("click",()=>speak(txt));
    $("quizListenBtn").appendChild(b);
    try{if(quizSpeakT){clearTimeout(quizSpeakT);quizSpeakT=null;}}catch(e){}
    quizSpeakT=setTimeout(()=>{quizSpeakT=null;try{speak(txt);}catch(e){}},400);
  }
  if(q.kind==="order"){
    const ans=document.createElement("div");ans.className="order-answer";ans.id="orderAns";ans.setAttribute("dir","ltr");
    const pool=document.createElement("div");pool.className="quiz-order";pool.setAttribute("dir","ltr");
    let picked=[];
    q.parts.forEach(p=>{
      const c=document.createElement("button");c.className="order-chip";c.textContent=p;
      c.addEventListener("click",()=>{if(c.classList.contains("used"))return;c.classList.add("used");picked.push(p);renderAns();});
      pool.appendChild(c);
    });
    function renderAns(){
      ans.innerHTML=picked.map((p,i)=>'<span class="order-chip">'+escapeHtml(p)+' <b data-i="'+i+'" style="cursor:pointer">✖</b></span>').join("");
      ans.querySelectorAll("b").forEach(x=>x.addEventListener("click",()=>{
        const i=parseInt(x.getAttribute("data-i"),10);
        const removed=picked.splice(i,1)[0];
        Array.from(pool.children).find(c=>c.textContent===removed&&c.classList.contains("used")).classList.remove("used");
        renderAns();
      }));
    }
    const check=document.createElement("button");check.className="btn btn-primary sm";check.textContent=window.t("sc_check");
    check.addEventListener("click",()=>answerOrder(picked.join(" ")));
    $("quizOrder").appendChild(pool);$("quizOrder").appendChild(ans);$("quizOrder").appendChild(check);
    startQTimer();
    return;
  }
  if(q.kind==="write"){
    $("quizWrite").classList.remove("hidden");
    setTimeout(()=>$("quizWriteInput").focus(),300);
    startQTimer();
    return;
  }
  startQTimer();
  const opts=q.opts||[];
  opts.forEach(o=>{
    const txt=(typeof o==="string")?o:o;
    const btn=document.createElement("button");btn.className="quiz-opt";btn.textContent=txt;btn.dir="auto";
    btn.addEventListener("click",()=>answerQuiz(txt,btn));
    box.appendChild(btn);
  });
}
function answerWrite(){
  const q=quizQs[quizIdx];
  const raw=$("quizWriteInput").value;
  if(!normWrite(raw)){toast(window.t("sc_write_first"),"err");return;}
  const ok=normWrite(raw)===q.writeAnswer;
  $("quizWriteInput").disabled=true;$("quizWriteCheck").disabled=true;
  $("quizWriteInput").style.borderColor=ok?"var(--green)":"var(--red)";
  showFeedback(ok,q,raw);
}
function timeoutAnswer(){
  const q=quizQs[quizIdx];
  if(!q||!$("quizNext").disabled)return;
  if(q.kind==="write"){$("quizWriteInput").disabled=true;$("quizWriteCheck").disabled=true;}
  Array.from($("quizOpts").children).forEach(b=>{b.disabled=true;});
  Array.from($("quizOrder").querySelectorAll("button")).forEach(b=>{b.disabled=true;});
  toast(window.t("sc_time_up"),"err");
  showFeedback(false,q,window.t("sc_time_up_q"));
}
$("quizWriteCheck").addEventListener("click",answerWrite);
$("quizWriteInput").addEventListener("keydown",e=>{if(e.key==="Enter")answerWrite();});
function correctOf(q){
  if(q.kind==="article")return q.opts[q.correct];
  return q.correctText;
}
function answerQuiz(picked,btn){
  const q=quizQs[quizIdx];
  const ok=picked===correctOf(q);
  Array.from($("quizOpts").children).forEach(b=>{b.disabled=true;if(b.textContent===correctOf(q))b.classList.add("correct");});
  if(!ok)btn.classList.add("wrong");
  showFeedback(ok,q);
}
function answerOrder(joined){
  const q=quizQs[quizIdx];
  if(!q||!$("quizNext").disabled)return;
  const norm=s=>s.replace(/[.?!,]/g,"").trim().replace(/\s+/g," ").toLowerCase();
  const ok=norm(joined)===norm(q.correct.replace(/[.?!,]/g,""));
  showFeedback(ok,q);
  if(ok){toast(window.t("sc_order_ok"),"ok");}
}
function showFeedback(ok,q,pickedText){
  stopQTimer();
  const fb=$("quizFeedback");fb.classList.remove("hidden","ok","no");
  fb.classList.add(ok?"ok":"no");
  let gained=0;
  if(ok){
    quizScore++;quizCombo++;
    if(quizCombo>(S.maxCombo||0))S.maxCombo=quizCombo;
    if(quizCombo>(S.bestCombo||0))S.bestCombo=quizCombo;
    S.totalCorrect++;
    if(quizType==="quick"){gained=10+Math.max(0,Math.ceil(qTimeLeft))+(quizCombo-1)*5;}
    else gained=10;
    addXP(gained);quizXpEarned+=gained;
    if(q.w)bumpSilent(q.w.id,true);
    // Mastery lifecycle: 3 consecutive corrects graduate the mistake to "done"
    // instead of deleting it silently after one lucky answer.
    if(q.w&&S.mistakes&&S.mistakes[q.w.id]){
      const m=S.mistakes[q.w.id];
      noteMastered(q.w.id);
      m.n=Math.max(0,(m.n||1)-1);
      if(m.n<=0&&m.done)delete S.mistakes[q.w.id];
      else if(m.n<=0&&!m.done){m.n=1;}
      save();
    }
    try{if(typeof advPlanTick==="function")advPlanTick(q);}catch(e){}
  }else{
    quizCombo=0;
    if(q.w){
      bumpSilent(q.w.id,false);
      const right=q.kind==="article"?q.opts[q.correct]:(q.correctText||q.writeAnswer||"");
      const kapId=(q.fillItem&&q.fillItem.chapterId)||(q.w.kap)||"";
      if(q.fillItem)recordMistake(q.w,pickedText||"",q.kind,{qid:q.fillItem.id,chapterId:q.fillItem.chapterId,lessonId:q.fillItem.lessonId,q:q.prompt,ok:right,kap:kapId});
      else recordMistake(q.w,pickedText||"",q.kind,{q:q.prompt,ok:right,kap:kapId});
    }
  }
  fb.textContent=(ok?t("sc_fb_ok")+"+"+gained+" XP ⭐"+(quizCombo>=2?"  🔥x"+quizCombo:""):t("sc_fb_no"))+q.explain;
  $("quizNext").disabled=false;
  S.totalAnswered++;save();
  $("quizScoreLive").textContent=quizScore+" ✅";
  $("quizCombo").textContent="🔥"+quizCombo;
  quizResults.push({ok:ok,xp:gained,picked:pickedText||"",q:q});
}
function bumpSilent(id,ok){
  if(!S.review[id])S.review[id]={c:0,w:0};
  if(ok){S.review[id].c++;}else{S.review[id].w++;setStatus(id,"hard");}
}
$("quizNext").addEventListener("click",()=>{stopQTimer();quizIdx++;if(quizIdx>=quizQs.length)finishQuiz();else renderQ();});
/* Quitting is abandonment, not a completed test: confirm, never write a
   0/10 history entry, and show how many questions were actually answered. */
function quizAbandonMsg(which){
  let L="ar";
  try{L=(typeof uilang==="function")?uilang():((S&&S.uiLang)||"ar");}catch(e){}
  const M={
    ar:{q:"هل تريد إنهاء الاختبار الآن؟ لن تُسجَّل نتيجة مكتملة.",done:"تم إنهاء الاختبار — أجبت على {a} من {t}. لم تُسجَّل نتيجة.",none:"لا توجد إجابات مسجَّلة بعد.",skip:"غير مجاب",incomplete:"جولة غير مكتملة — لم تُسجَّل نتيجة"},
    en:{q:"End this quiz now? No completed result will be recorded.",done:"Quiz ended — you answered {a} of {t}. No result was recorded.",none:"No answers recorded yet.",skip:"skipped",incomplete:"Incomplete round — no result recorded"},
    de:{q:"Diesen Test jetzt beenden? Es wird kein abgeschlossenes Ergebnis gespeichert.",done:"Test beendet — beantwortet: {a} von {t}. Kein Ergebnis gespeichert.",none:"Noch keine Antworten erfasst.",skip:"übersprungen",incomplete:"Unvollständige Runde — kein Ergebnis gespeichert"}
  };
  const key="sc_abandon_"+which;
  try{const v=window.t(key);if(v&&v!==key)return v;}catch(e){}
  return (M[L]||M.ar)[which]||(M.ar)[which];
}
function abandonQuiz(){
  if(!quizQs.length){
    $("quizPlay").classList.add("hidden");$("quizResult").classList.add("hidden");$("quizSetup").classList.remove("hidden");
    return;
  }
  let ok=false;
  try{ok=confirm(quizAbandonMsg("q"));}catch(e){ok=true;}
  if(!ok)return;
  stopQTimer();
  const total=quizQs.length,answered=quizResults.length;
  try{if(quizSpeakT){clearTimeout(quizSpeakT);quizSpeakT=null;}}catch(e){}
  quizQs=[];quizIdx=0;quizScore=0;quizCombo=0;quizXpEarned=0;quizResults=[];
  $("quizPlay").classList.add("hidden");$("quizResult").classList.add("hidden");$("quizSetup").classList.remove("hidden");
  toast(quizAbandonMsg("done").replace("{a}",answered).replace("{t}",total),"ok");
  /* Abandoning a session does not change the learner summary. Avoid a full-app repaint here:
     renderAll() walks every dashboard/statistics view and can block the main thread. */
  /* The mistakes view is independent and usually hidden during a quiz. */
  try{if(document.querySelector("#page-mistakes.active"))renderMistakes();}catch(e){}
}
$("quizQuit").addEventListener("click",()=>{abandonQuiz();});
function quizTypeName(x){try{var m={mixed:"qt_mixed",article:"qt_article","de-ar":"qt_dear","ar-de":"qt_arde",plural:"qt_plural",write:"qt_write",listening:"qt_listen",listenArticle:"qt_listenart",sentence:"qt_sentence",order:"qt_order",quick:"qt_quick",mistakes:"sc_qt_mist"};if(m[x]&&typeof window.t==="function"){var v=window.t(m[x]);if(v&&v!==m[x])return v;}}catch(e){}var f={mixed:"🎲 شامل",article:"🎯 الأدوات","de-ar":"📖 الكلمة → المعنى","ar-de":"🔄 عربي → ألماني",plural:"👥 الجمع",write:"✍️ كتابة الأداة",listening:"🎧 استماع",listenArticle:"🎧+🎯 استماع وأداة",sentence:"🧩 إكمال الجملة",order:"🔀 ترتيب الجملة",quick:"⚡ اختبار سريع",mistakes:"❌ أخطائي"};return f[x]||x;}
function finishQuiz(){
  stopQTimer();
  $("quizPlay").classList.add("hidden");$("quizSetup").classList.remove("hidden");
  const total=quizQs.length,answered=quizResults.length,score=quizScore;
  const skipped=Math.max(0,total-answered);
  /* Score is measured over answered items; unanswered slots are reported as
     skipped instead of being counted as wrong. A run with zero answers is
     not a completed test and must not enter the history. */
  const pct=answered?Math.round(score/answered*100):0;
  const wrong=quizResults.filter(x=>!x.ok).length;
  if(answered>0){
    S.testsTaken=(S.testsTaken||0)+1;
    if(pct>(S.bestPct||0))S.bestPct=pct;
    S.lastQuiz={type:quizTypeName(quizType),score:score,total:total,pct:pct,xp:quizXpEarned,answered:answered,skipped:skipped,date:todayStr()};
    S.quizHistory.unshift({type:quizTypeName(quizType),score:score,total:total,pct:pct,xp:quizXpEarned,answered:answered,skipped:skipped,date:todayStr()+" "+new Date().toLocaleTimeString(typeof uiLocale==="function"?uiLocale():"ar")});
    S.quizHistory=S.quizHistory.slice(0,20);
  }
  save();
  const r=$("quizResult");r.classList.remove("hidden");
  const mist=quizResults.filter(x=>!x.ok&&x.q.w);
  const mistRows=mist.length?mist.map(x=>{
    const right=x.q.kind==="article"?x.q.opts[x.q.correct]:(x.q.correctText||x.q.writeAnswer||"");
    return '<div class="mist-err">❌ <b>'+escapeHtml(fullDe(x.q.w))+'</b> — '+escapeHtml(wordMeaning(x.q.w))+'<br>'+t("sc_quiz_your")+' <b>'+escapeHtml(x.picked||"—")+'</b> | '+t("sc_quiz_right")+' <b style="color:var(--green)">'+escapeHtml(right)+'</b></div>';
  }).join(""):(answered>0&&wrong===0?'<div class="muted">'+t("sc_quiz_noerr")+'</div>':'<div class="muted">'+escapeHtml(quizAbandonMsg("none"))+'</div>');
  r.innerHTML='<h3>'+(answered>0?t("sc_quiz_done"):escapeHtml(quizAbandonMsg("incomplete")))+escapeHtml(quizTypeName(quizType))+'</h3>'+
    '<div class="stat-num" style="font-size:44px">'+pct+'%</div>'+
    '<div class="progress" style="margin:10px 0"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
    '<div class="row-flex" style="justify-content:center">'+window.t("sc_q_correct_n")+' <b>'+score+'</b> &nbsp; '+window.t("sc_q_wrong_n")+' <b>'+wrong+'</b>'+(skipped?' &nbsp; ⏭ '+escapeHtml(quizAbandonMsg("skip"))+' <b>'+skipped+'</b>':'')+' &nbsp; '+window.t("sc_xp")+' <b>+'+quizXpEarned+'</b> &nbsp; '+window.t("sc_best_combo")+' <b>'+(S.maxCombo||0)+'</b></div>'+
    (answered>0?'<p>'+(pct>=80?window.t("sc_res_excellent"):pct>=50?window.t("sc_res_good"):window.t("sc_res_review"))+'</p>':'')+
    '<h3>'+window.t("sc_res_mistwords")+' ('+mist.length+')</h3>'+mistRows+
    '<div class="row-flex"><button class="btn btn-primary sm" id="retryQuiz">'+window.t("sc_retry")+'</button><button class="btn btn-red sm" id="goMistakes">'+window.t("sc_go_mistakes")+'</button><button class="btn btn-ghost sm" id="goHome">'+window.t("sx_home")+'</button></div>';
  $("retryQuiz").addEventListener("click",()=>{r.classList.add("hidden");if(quizType==="mistakes")startMistakesQuiz();else $("startQuiz").click();});
  $("goMistakes").addEventListener("click",()=>{r.classList.add("hidden");showPage("mistakes");});
  $("goHome").addEventListener("click",()=>{r.classList.add("hidden");showPage("dashboard");});
  markStudyDay();
  /* Refresh only views touched by the quiz. Dashboard and statistics refresh on page visit. */
  try{renderStreak();}catch(e){}
  try{renderMistakes();}catch(e){}
  try{renderQuizHistory();}catch(e){}
  r.scrollIntoView({behavior:"smooth"});
}
function quickArticleQuiz(w){
  /* Build the question before navigation. The old flow called showPage("quiz")
     both before and after buildQuestions(), triggering duplicate page-state,
     scroll and reveal work for a single click. */
  document.querySelectorAll(".quiz-type").forEach(x=>x.classList.toggle("active",x.getAttribute("data-type")==="article"));
  quizType="article";
  if(w.art==="-"){toast(window.t("sc_no_art_mixed"),"ok");quizType="mixed";}
  const qs=buildQuestions(quizType,10);
  if(w.art!=="-"&&qs.length){const sa=shuffledArticleOpts(w.art);qs[0]={kind:"article",w:w,prompt:window.t("sc_q_article")+w.de,opts:sa.opts,correct:sa.correct,explain:w.art+" "+w.de+" = "+wordMeaning(w)};}
  showPage("quiz");
  startQuizRun(quizType,qs);
}
function renderQuizHistory(){
  const box=$("quizHistory");box.innerHTML="";
  if(!S.quizHistory.length){box.innerHTML='<div class="muted">'+window.t("sc_empty_quizhist")+'</div>';return;}
  S.quizHistory.forEach(h=>{
    const d=document.createElement("div");d.className="history-item";
    d.innerHTML='<span>📝 '+escapeHtml(h.type)+' • '+escapeHtml(h.date)+'</span><b>'+h.score+'/'+h.total+' ('+h.pct+'%)'+(h.skipped?" ⏭ "+h.skipped:"")+(h.xp?" ⭐+"+h.xp:"")+'</b>';
    box.appendChild(d);
  });
}

/* ============ STATS ============ */
/* ============ مراجعة أخطائي ============ */
function renderMistakes(){
  if(!S.mistakes)S.mistakes={};
  const kf=$("mistKapitel")?$("mistKapitel").value:"";
  const vf=$("mistView")?$("mistView").value:"all";

  if($("mistKapitel")&&!$("mistKapitel").options.length||$("mistKapitel")&&$("mistKapitel").options.length<=1){
    try{$("mistKapitel").innerHTML='<option value="">كل الكبيتلات</option>'+KAPITEL.filter(k=>k.id!=="KX").map(k=>'<option value="'+k.id+'">'+k.icon+" "+k.id+" • "+k.name+"</option>").join("");$("mistKapitel").value=kf;}catch(e){}
  }

  // Build mistake categories
  const categories={
    all:window.t("sc_mc_all"),
    article:window.t("sc_mc_article"),
    plural:window.t("sc_mc_plural"),
    verb:window.t("sc_mc_verb"),
    grammar:window.t("sc_mc_grammar"),
    akkusativ:window.t("sc_mc_akk"),
    wortstellung:window.t("sc_mc_wordorder"),
    listening:window.t("title_listen"),
    translation:window.t("sc_mc_tr")
  };

  if($("mistCategory")&&!$("mistCategory").options.length){
    try{$("mistCategory").innerHTML=Object.entries(categories).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join("");}catch(e){}
  }
  const cf=$("mistCategory")?$("mistCategory").value:"all";

  let ids=Object.keys(S.mistakes).sort((a,b)=>S.mistakes[b].n-S.mistakes[a].n);
  if(kf)ids=ids.filter(id=>{const w=wordById(id);return w&&w.kap===kf;});
  if(cf!=="all")ids=ids.filter(id=>{const m=S.mistakes[id];const w=wordById(id);return DMProgress&&DMProgress.skillOfMistake(m,w)===cf;});

  // View filters
  if(vf==="weak")ids=ids.filter(id=>S.mistakes[id].n>=3);
  else if(vf==="recent")ids=ids.filter(id=>{const m=S.mistakes[id];return m.date && (Date.now()-new Date(m.date).getTime())<7*86400000;});
  else if(vf==="fixed")ids=ids.filter(id=>S.mistakes[id].done===true);
  else if(vf==="mastered")ids=ids.filter(id=>{const m=S.mistakes[id];return m.okn>=3;});

  /* DMProgress skill filter (progress.js): groups recurring mistakes by skill
     using stable kind/question ids, never raw display text alone. */
  try{
    const sk=$("mistSkill")?$("mistSkill").value:"";
    if(sk&&window.DMProgress)ids=ids.filter(id=>DMProgress.skillOfMistake(S.mistakes[id],wordById(id))===sk);
  }catch(e){}
  try{
    const perKap={};
    Object.keys(S.mistakes).forEach(id=>{const w=wordById(id);const k=w?w.kap||"?":"?";perKap[k]=(perKap[k]||0)+S.mistakes[id].n;});
    const line=Object.keys(perKap).sort().map(k=>k+": "+perKap[k]+" "+window.t("sc_wa_errs")).join(" • ");
    if(line)$("mistCount").textContent=ids.length+" ("+line+")";
  }catch(e){}
  $("mistCount").textContent=ids.length;
  $("navMistBadge").textContent=ids.length;

  const g=$("mistGrid");g.innerHTML="";
  if(!ids.length){
    const emptyMsg=vf==="all"?window.t("sc_empty_mist_all")+"<br><span class=\"muted\">"+window.t("sc_empty_mist_all2")+"</span>":
      vf==="weak"?window.t("sc_empty_mist_weak"):
      vf==="recent"?window.t("sc_empty_mist_recent"):
      vf==="fixed"?window.t("sc_empty_mist_fixed"):
      window.t("sc_empty_mist_mastered");
    g.innerHTML='<div class="panel glass">'+emptyMsg+'</div>';
    return;
  }

  // Stats cards for mistake dashboard
  const totalMistakes=Object.keys(S.mistakes).length;
  const weakMistakes=Object.values(S.mistakes).filter(m=>m.n>=3).length;
  const fixedMistakes=Object.values(S.mistakes).filter(m=>m.done===true).length;
  const masteredMistakes=Object.values(S.mistakes).filter(m=>m.okn>=3).length;

  let statsHtml='<div class="mist-stats-row">';
  statsHtml+='<div class="stat-card glass"><div class="stat-ico">❌</div><div class="stat-num">'+totalMistakes+'</div><div class="stat-label">إجمالي الأخطاء</div></div>';
  statsHtml+='<div class="stat-card glass"><div class="stat-ico">🔴</div><div class="stat-num">'+weakMistakes+'</div><div class="stat-label">متكررة (3+)</div></div>';
  statsHtml+='<div class="stat-card glass"><div class="stat-ico">✅</div><div class="stat-num">'+fixedMistakes+'</div><div class="stat-label">مُصلحة</div></div>';
  statsHtml+='<div class="stat-card glass"><div class="stat-ico">🏆</div><div class="stat-num">'+masteredMistakes+'</div><div class="stat-label">مُتقنة</div></div>';
  statsHtml+='</div>';
  g.innerHTML=statsHtml;

  ids.slice(0,60).forEach(id=>{
    const m=S.mistakes[id];const w=wordById(id);
    let skillHtml="";
    try{
      if(window.DMProgress){
        const sk=DMProgress.skillOfMistake(m,w);
        const info=DMProgress.SKILLS[sk];
        const sti=(typeof DMProgress.skillText==="function")?DMProgress.skillText(sk):{name:info.ar,why:info.why,ex:info.ex};
        skillHtml='<div class="muted">🏷️ '+escapeHtml(sti.name)+'</div>'+
          '<div class="mist-why">💡 '+escapeHtml(sti.why)+
          (sti.ex&&sti.ex[0]?'<br>🇩🇪 '+escapeHtml(sti.ex[0])+(sti.ex[1]?" — "+escapeHtml(sti.ex[1]):""):"")+'</div>';
      }
    }catch(e){}
    let histHtml="";
    try{
      if(Array.isArray(m.hist)&&m.hist.length){
        histHtml='<div class="muted">'+window.t("sc_mist_attempts")+' '+m.hist.map(h=>(h.ok?"✅":"❌")).join(" ")+'</div>';
      }
    }catch(e){}
    const masteryBadge=m.done?'<span class="badge" style="background:var(--green)">'+window.t("sc_mist_mastered_b")+'</span>':
      m.okn>=2?'<span class="badge" style="background:var(--gold)">⭐ '+m.okn+'/3</span>':
      m.n>=3?'<span class="badge" style="background:var(--red)">🔴 '+m.n+'x</span>':
      '<span class="badge" style="background:var(--orange)">⚠️ '+m.n+'x</span>';

    const d=document.createElement("div");d.className="mist-card glass";
    d.innerHTML='<div class="de-line" dir="ltr"><b>'+escapeHtml(m.de||(w?fullDe(w):id))+'</b> '+masteryBadge+'</div>'+
      (w&&w.kap?'<div class="muted">📚 '+escapeHtml(w.kap)+'</div>':"")+skillHtml+
      '<div class="word-ar">'+escapeHtml((w&&typeof wordMeaning==="function")?wordMeaning(w):(m.ar||""))+'</div>'+
      '<div class="mist-err">'+window.t("sc_mist_your")+' <b>'+escapeHtml(m.last||"—")+'</b> • <b>'+m.n+'</b>x '+window.t("sc_mist_rep")+'</div>'+histHtml+
      '<div class="card-actions"><button class="mini-btn" data-a="speak">🔊</button><button class="mini-btn" data-a="test">'+window.t("sc_test_me")+'</button><button class="mini-btn" data-a="review">'+window.t("sc_card_review")+'</button><button class="mini-btn" data-a="del">🗑️</button></div>';
    d.querySelector('[data-a="speak"]').addEventListener("click",()=>{if(w)speak(fullDe(w));});
    d.querySelector('[data-a="test"]').addEventListener("click",()=>{if(w)quickArticleQuiz(w);else if(/^m-(ausb|pfl)-/.test(id)){showPage("career");toast(window.t("sc_career_retry"),"ok");}else toast(window.t("sc_word_missing"),"err");});
    d.querySelector('[data-a="review"]').addEventListener("click",()=>{if(w){setStatus(w.id,"review");markStudyDay();save();renderMistakes();toast(window.t("sc_added_review"),"ok");}});
    d.querySelector('[data-a="del"]').addEventListener("click",()=>{removeMistake(id);renderMistakes();});
    g.appendChild(d);
  });
}
function startMistakesQuiz(){
  const ids=Object.keys(S.mistakes||{});
  const kf=$("mistKapitel")?$("mistKapitel").value:"";
  const words=ids.map(wordById).filter(w=>w&&(!kf||w.kap===kf));
  if(!words.length){toast(window.t("sc_no_mist_quiz"),"ok");return;}
  showPage("quiz");
  startQuizRun("mistakes",buildQuestions("mixed",Math.min(15,words.length),words));
}
const dmStartMistakesButton=$("startMistakes");
if(dmStartMistakesButton)dmStartMistakesButton.addEventListener("click",startMistakesQuiz);
const dmClearMistakesButton=$("clearMistakes");
if(dmClearMistakesButton)dmClearMistakesButton.addEventListener("click",()=>{
  const tr=typeof window.t==="function"?window.t:(typeof t==="function"?t:null);
  const promptText=tr?tr("sc_clear_mist_q"):"هل تريد مسح الأخطاء؟";
  if(!confirm(promptText))return;
  S.mistakes={};save();
  try{if(document.querySelector("#page-mistakes.active"))renderMistakes();}catch(e){console.error("mistakes-render",e);}
  toast(tr?tr("sc_cleared"):"تم مسح الأخطاء","ok");
});
function renderStats(){
  /* Perf 104k bank: cached view (same elements/order). */
  const words=dmWords();
  const counts={new:0,review:0,hard:0,known:0,later:0};
  words.forEach(w=>counts[getStatus(w.id)]++);
  const acc=S.totalAnswered?Math.round(S.totalCorrect/S.totalAnswered*100):0;
  const cards=[
    ["📚",words.length,window.t("sc_st_tot_words")],["✅",counts.known,window.t("sc_st_known")],["🔴",counts.hard,window.t("sc_st_hard")],
    ["📝",S.testsTaken||0,window.t("sc_st_tests")],["🎯",acc+"%",window.t("sc_st_acc")],["📅",Object.keys(S.studyDays).length,window.t("sc_st_days")],["🔥",(S.streak.longest||0),window.t("sc_st_best")]
  ];
  $("statsGrid").innerHTML=cards.map(c=>'<div class="stat-card glass"><div class="stat-ico">'+c[0]+'</div><div class="stat-num">'+c[1]+'</div><div class="stat-label">'+c[2]+'</div></div>').join("");
  const colors={new:"#4DA3FF",review:"#D8B56A",hard:"#D3616E",known:"#2FA97C",later:"#77849B"};
  $("statusBars").innerHTML=Object.keys(counts).map(k=>'<div class="stat-bar-row"><span class="lbl">'+statusLang(k)+'</span><div class="bar"><div class="fill" style="width:'+(words.length?counts[k]/words.length*100:0)+'%;background:'+colors[k]+'"></div></div><b>'+counts[k]+'</b></div>').join("");
  const wrong=Math.max(0,(S.totalAnswered||0)-(S.totalCorrect||0));
  $("donut").style.background="conic-gradient(var(--green) "+acc+"%, rgba(255,255,255,.1) "+acc+"%)";
  $("donutTxt").textContent=acc+"%";
  $("legCorrect").textContent=S.totalCorrect||0;$("legWrong").textContent=wrong;
  const wc=$("weekChart");wc.innerHTML="";
  const daysAr=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"];
  for(let i=6;i>=0;i--){
    const d=new Date();d.setDate(d.getDate()-i);
    const key=todayStr(d);const on=!!S.studyDays[key];
    const div=document.createElement("div");div.className="week-day";
    div.innerHTML='<div class="week-bar" style="height:'+(on?100:12)+'px;opacity:'+(on?1:.3)+'"></div><span>'+daysLang()[d.getDay()]+'</span>';
    wc.appendChild(div);
  }
  /* Weekly learning report (from the real event log; honest empty state). */
  try{
    if($("weekPanel"))$("weekPanel").remove();
    if(window.DMProgress){
      const wsum=DMProgress.weeklySummary(S);
      const wp=document.createElement("div");wp.className="panel glass";wp.id="weekPanel";wp.style.marginTop="12px";
      wp.innerHTML='<h3>'+window.t("sc_week_title")+'</h3>'+(wsum.hasData?
        '<div class="muted">'+window.t("sc_week_last")+wsum.cur.ans+" "+window.t("sc_week_tries")+" ("+wsum.cur.pct+"٪) — "+window.t("sc_week_prev")+wsum.prev.ans+" ("+wsum.prev.pct+"٪) — "+window.t("sc_week_diff")+(wsum.deltaAns>=0?"+":"")+wsum.deltaAns+" "+window.t("sc_week_try2")+(wsum.deltaPct>=0?"+":"")+wsum.deltaPct+"٪</div>"
        :'<div class="muted">لا بيانات كافية بعد — أجب على بعض الأسئلة وسيظهر تقريرك هنا. (قلة البيانات تُعرض كغياب بيانات وليست صفر نشاط.)</div>')
        +'<div class="row-flex"><button class="btn btn-ghost sm" id="weekExport">'+window.t("sc_week_export")+'</button></div>';
      const wrap=$("weekChart").closest(".panel");
      if(wrap&&wrap.parentNode)wrap.parentNode.insertBefore(wp,wrap.nextSibling);
      const xb=$("weekExport");
      if(xb)xb.addEventListener("click",()=>{
        try{
          const lines=[window.t("sc_exp_title")+todayStr(),"",
            window.t("sc_week_last")+wsum.cur.ans+" "+window.t("sc_week_tries")+", "+wsum.cur.ok+" "+window.t("sc_week_ok")+" ("+wsum.cur.pct+"٪)",
            window.t("sc_week_prev")+wsum.prev.ans+" "+window.t("sc_week_tries")+" ("+wsum.prev.pct+"٪)",
            window.t("sc_exp_streak")+(S.streak.count||0)+" "+window.t("sc_exp_day_u")+(S.streak.longest||0)+")",
            window.t("sc_exp_studydays")+Object.keys(S.studyDays||{}).length,
            window.t("sc_exp_known")+dmWords().filter(w=>getStatus(w.id)==="known").length+"/"+dmWords().length];
          const blob=new Blob(["\uFEFF"+lines.join("\n")],{type:"text/plain;charset=utf-8"});
          const a=document.createElement("a");
          a.href=URL.createObjectURL(blob);a.download="dm-weekly-"+todayStr()+".txt";
          document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
          toast(window.t("sc_exported"),"ok");
        }catch(e){toast(window.t("sc_export_fail"),"err");}
      });
    }
  }catch(e){}
  try{if(typeof dmStampRev==="function")dmStampRev("stats");}catch(e){}
}
$("resetStats").addEventListener("click",()=>{
  if(!confirm(window.t("sc_stats_reset_q")))return;
  S.totalCorrect=0;S.totalAnswered=0;S.testsTaken=0;S.quizHistory=[];S.review={};save();renderAll();toast(window.t("sc_reset_done"),"ok");
});

/* ============ PLANNER ============ */
function renderPlanner(){
  $("planWords").value=S.planner.words;$("planSentences").value=S.planner.sentences;$("planMinutes").value=S.planner.minutes;
  const t=todayStr();
  const dw=S.planner.day===t?S.planner.dw:0,ds=S.planner.day===t?S.planner.ds:0,dm=S.planner.day===t?S.planner.dm:0;
  function bar(v,g){const p=Math.min(100,Math.round(v/g*100));return '<div class="progress"><div class="progress-fill" style="width:'+p+'%"></div></div><div class="muted">'+v+' / '+g+' ('+p+'%)</div>';}
  $("planProgress").innerHTML='<b>'+window.t("sc_dash_words")+'</b>'+bar(dw,S.planner.words)+'<br><b>'+window.t("sc_dash_sents")+'</b>'+bar(ds,S.planner.sentences)+'<br><b>'+window.t("sc_dash_mins")+'</b>'+bar(dm,S.planner.minutes);
}
$("savePlan").addEventListener("click",()=>{
  S.planner.words=Math.max(1,parseInt($("planWords").value,10)||20);
  S.planner.sentences=Math.max(1,parseInt($("planSentences").value,10)||10);
  S.planner.minutes=Math.max(5,parseInt($("planMinutes").value,10)||30);
  save();renderAll();toast(window.t("sc_plan_saved"),"ok");
});
function planTouch(kind){
  const t=todayStr();
  if(S.planner.day!==t){S.planner.day=t;S.planner.dw=0;S.planner.ds=0;S.planner.dm=0;}
  if(kind==="w")S.planner.dw++;if(kind==="s")S.planner.ds++;if(kind==="m")S.planner.dm+=5;
  save();renderAll();markStudyDay();
}
$("planWordDone").addEventListener("click",()=>planTouch("w"));
$("planSentDone").addEventListener("click",()=>planTouch("s"));
$("planMinDone").addEventListener("click",()=>planTouch("m"));
$("planResetDay").addEventListener("click",()=>{S.planner.day=todayStr();S.planner.dw=0;S.planner.ds=0;S.planner.dm=0;save();renderAll();});

/* ============ FAVORITES ============ */
function renderFavs(){
  /* Perf 104k bank: cached view (same elements/order). */
  const list=dmWords().filter(w=>S.favs.includes(w.id));
  $("favCount").textContent=list.length;$("navFavBadge").textContent=list.length;
  const g=$("favGrid");g.innerHTML="";
  if(!list.length){g.innerHTML='<div class="panel glass">'+window.t("sc_empty_fav")+'</div>';return;}
  list.forEach(w=>g.appendChild(wordCard(w)));
}

/* ============ SEARCH ============ */
(function(){
  const inp=$("globalSearch");if(!inp)return;
  const wrap=inp.closest(".search-wrap");
  const hasText=()=>inp.value.trim()!=="";
  const sync=()=>{if(wrap)wrap.classList.toggle("has-text",hasText());};
  inp.addEventListener("input",sync);sync();
  try{inp.dataset.iconSync="1";}catch(e){}
})();
/* Robust search engine: single dynamic source (allWords/SENTENCES/GRAMMAR),
   umlaut-tolerant, case/space-insensitive, level-aware, ranked. No static lists. */
function dmNorm(s){
  /* Memoized: pure function of the input string (keyed by input, never by
     object identity, so it can never serve stale data). Hot path: called
     per bank item per keystroke across vocab/sentences/verbs/global search.
     Bounded Map (FIFO reset) so long sessions cannot grow memory. */
  const key=String(s==null?"":s);
  let m=null;
  try{ m=dmNorm._c||(dmNorm._c=new Map()); }catch(e){}
  if(m){
    try{ if(m.has(key))return m.get(key); }catch(e){}
    if(m.size>2000){ try{m.clear();}catch(e){} }
  }
  const out=key.trim().replace(/\s+/g," ").toLowerCase()
    .replace(/ß/g,"ss").replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u")
    .replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u");
  if(m){ try{m.set(key,out);}catch(e){} }
  return out;
}
if(typeof window!=="undefined")window.dmNorm=dmNorm;
if(typeof window!=="undefined"&&!window.gsLevel)window.gsLevel="mixed";
/* Levenshtein (tiny, for fallback suggestions only) */
function dmLev(a,b){
  a=String(a||"");b=String(b||"");
  if(a===b)return 0;
  if(!a.length)return b.length;if(!b.length)return a.length;
  if(Math.abs(a.length-b.length)>2)return 3;
  let p=[],c=[];
  for(let j=0;j<=b.length;j++)p[j]=j;
  for(let i=1;i<=a.length;i++){
    c[0]=i;
    for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
    const t=p;p=c;c=t;
  }
  return p[b.length];
}
if(typeof window!=="undefined")window.dmLev=dmLev;
/* إحماء فهرس البحث أثناء الخمول: أول ضغطة بحث تصبح فورية مع البنك الكبير */
try{
  var _dmWarmWordIdx=function(){try{if(typeof dmWordHits==="function")dmWordHits("der","mixed");}catch(e){}};
  if(typeof requestIdleCallback==="function"){try{requestIdleCallback(_dmWarmWordIdx,{timeout:6000});}catch(e){setTimeout(_dmWarmWordIdx,2500);}}
  else{setTimeout(_dmWarmWordIdx,2500);}
}catch(e){}
/* Instant prefix search with strict deterministic ranking:
   0 exact > 10 prefix (shorter first) > 20 word-boundary > 30 substring >
   40 translation > 50 fuzzy-fallback (only when tiers 0-30 are empty).
   Auto-cached normalized index, invalidated when vocabulary grows. */
function dmWordHits(qn,level){
  const out=[];
  let words=[];
  try{words=dmWords();}catch(e){return out;}
  if(!qn)qn="";
  /* ---- cached index (incremental append on growth; full rebuild only on shrink) ---- */
  let idx=dmWordHits._idx;
  function mkrow(w){
    const full=(w.art&&w.art!=="-"?w.art+" ":"")+w.de;
    const nde=dmNorm(w.de),nfull=dmNorm(full),npl=dmNorm(w.plural||"");
    return {w:w,wl:w.level||"A1",nde:nde,nfull:nfull,npl:npl,
      toks:(nde+" "+nfull+" "+npl).split(/[\s\-/]+/).filter(Boolean),
      nar:dmNorm(w.ar||""),nen:dmNorm(w.en||""),npr:dmNorm(w.pron||""),nex:dmNorm(w.ex||"")};
  }
  if(!idx){idx={n:0,rows:[]};}
  if(idx.n<words.length){for(let k=idx.n;k<words.length;k++){try{idx.rows.push(mkrow(words[k]));}catch(e){}}idx.n=words.length;}
  else if(idx.n>words.length){idx={n:words.length,rows:words.map(mkrow)};}
  dmWordHits._idx=idx;
  let hasDirect=false;
  for(let i=0;i<idx.rows.length;i++){
    const r=idx.rows[i];
    if(level&&level!=="mixed"&&r.wl!==level)continue;
    let score=-1,via="";
    /* tier 0: exact German */
    if(r.nde===qn||r.nfull===qn){score=0;via=(r.nfull===qn?"full":"de");}
    /* tier 1: prefix on de/full/plural (shorter word wins ties) */
    if(score<0){
      let bl=-1,bt="";
      if(r.nde.indexOf(qn)===0){bl=r.nde.length;bt="de";}
      if(r.nfull.indexOf(qn)===0&&(bl<0||r.nfull.length<bl)){bl=r.nfull.length;bt="full";}
      if(r.npl&&r.npl.indexOf(qn)===0&&(bl<0||r.npl.length<bl)){bl=r.npl.length;bt="plural";}
      if(bl>=0){score=10+bl/100;via=bt;}
    }
    /* tier 2: word-boundary (token start, not first token) */
    if(score<0){
      for(let t=1;t<r.toks.length;t++){
        if(r.toks[t].indexOf(qn)===0){score=20+r.toks[t].length/100;via="de";break;}
      }
    }
    /* tier 3: substring in German fields (earlier position wins) */
    if(score<0){
      let bp=-1;
      [r.nde,r.nfull,r.npl].forEach(n=>{
        if(!n)return;const p=n.indexOf(qn);
        if(p>0&&(bp<0||p<bp))bp=p;
      });
      if(bp>=0){score=30+bp;via="de";}
    }
    if(score>=0){hasDirect=true;out.push({w:r.w,score:score,via:via});continue;}
    /* tier 4: translation / pronunciation / example (after ALL German) */
    if(r.nar===qn||r.nen===qn){out.push({w:r.w,score:40,via:(r.nar===qn?"ar":"en")});}
    else if(r.nar.indexOf(qn)>=0){out.push({w:r.w,score:41,via:"ar"});}
    else if(r.nen.indexOf(qn)>=0){out.push({w:r.w,score:42,via:"en"});}
    else if(r.npr.indexOf(qn)>=0){out.push({w:r.w,score:43,via:"pron"});}
    else if(r.nex.indexOf(qn)>=0){out.push({w:r.w,score:44,via:"ex"});}
  }
  /* tier 5: fuzzy fallback ONLY when no German direct hit exists */
  if(!hasDirect&&qn.length>=2){
    const fz=[];
    for(let i=0;i<idx.rows.length;i++){
      const r=idx.rows[i];
      if(level&&level!=="mixed"&&r.wl!==level)continue;
      if(!r.nde||Math.abs(r.nde.length-qn.length)>2)continue;
      const d=dmLev(r.nde,qn);
      if(d>0&&d<=2)fz.push({w:r.w,score:50+d,via:"fuzzy"});
    }
    fz.sort((a,b)=>a.score-b.score);
    for(let k=0;k<Math.min(3,fz.length);k++)out.push(fz[k]);
  }
  out.sort((a,b)=>a.score-b.score);
  return out;
}
if(typeof window!=="undefined")window.dmWordHits=dmWordHits;
const VIA_AR={de:"بداية الكلمة",full:"الكلمة مع الأداة",plural:"الجمع",ar:"المعنى العربي",en:"المعنى الإنجليزي",pron:"النطق",ex:"المثال",fuzzy:"اقتراح قريب"};
let gsTimer=null;
function gsClose(box){
  box.classList.remove("show");
  try{$("globalSearch").value="";}catch(e){}
  try{const w=$("globalSearch").closest(".search-wrap");if(w){w.classList.remove("has-text");w.classList.remove("focus");}}catch(e){}
}
function runGlobalSearch(){
  const inp=$("globalSearch"),box=$("searchResults");
  if(!inp||!box)return;
  const raw=inp.value,level=window.gsLevel||"mixed";
  const qn=dmNorm(raw);
  if(!qn.length){box.classList.remove("show");box.innerHTML="";return;}
  /* pull lazy levels in background so later keystrokes include them, then refresh.
     Quiet + once per level per session: the loud Curriculum.ensure (toast +
     renderAll) fired on EVERY keystroke while a level was still loading —
     toast spam plus a full re-render mid-typing. The single in-flight guard
     also prevents the 300ms poll-interval pile-up in ensureDs. The completion
     flag resets when the level is still missing so a later keystroke retries. */
  try{
    if(window.Curriculum&&window.Curriculum.ensure){
      window._dmGsBgPull=window._dmGsBgPull||{};
      ["A2","B1","B2"].forEach(function(L){
        try{
          if(window.Curriculum.loaded&&window.Curriculum.loaded[L])return;
          if(window._dmGsBgPull[L])return;
          window._dmGsBgPull[L]=1;
          window.Curriculum.ensure(L,function(){
            try{ if(window.Curriculum.loaded&&!window.Curriculum.loaded[L])window._dmGsBgPull[L]=0; }catch(e){}
            try{if(dmNorm($("globalSearch").value)===qn)runGlobalSearch();}catch(e){}
          });
        }catch(e){}
      });
    }
  }catch(e){}
  const hits=dmWordHits(qn,level).slice(0,8);
  /* DMSearch integration: detach the external-results node before the local
     wipe so progressive results + audio state survive local re-renders
     (keystrokes, level change, lazy refresh). Re-attached below only when it
     belongs to this same query; otherwise dropped (enhance recreates it). */
  let _dmExtKeep=null;
  try{
    const _dmExtCur=document.getElementById("dmExt");
    if(_dmExtCur&&_dmExtCur.parentNode===box){
      let _dmExtQ=""; try{ _dmExtQ=_dmExtCur.getAttribute("data-dm-q")||""; }catch(_){}
      let _dmWantQ=""; try{ _dmWantQ=String(raw).replace(/\s+/g," ").trim().slice(0,200); }catch(_){}
      if(_dmExtQ&&_dmExtQ===_dmWantQ){ box.removeChild(_dmExtCur); _dmExtKeep=_dmExtCur; }
    }
  }catch(e){ _dmExtKeep=null; }
  box.innerHTML="";
  const bar=document.createElement("div");
  bar.className="search-hit";
  bar.innerHTML='<span class="muted">'+window.t("quiz_level")+'</span> ';
  const sel=document.createElement("select");
  sel.id="gsLevel";
  [["mixed","🎲 "+window.t("g_mixed")],["A1","A1"],["A2","A2"],["B1","B1"],["B2","B2"]].forEach(o=>{
    const op=document.createElement("option");op.value=o[0];op.textContent=o[1];
    if(level===o[0])op.selected=true;sel.appendChild(op);
  });
  sel.addEventListener("change",()=>{window.gsLevel=sel.value;runGlobalSearch();});
  sel.addEventListener("click",ev=>ev.stopPropagation());
  bar.appendChild(sel);
  const cnt=document.createElement("span");
  cnt.className="muted";cnt.textContent=" • "+hits.length+" "+window.t("sc_search_res");
  bar.appendChild(cnt);
  box.appendChild(bar);
  hits.forEach(h=>{
    const w=h.w;
    const full=(w.art&&w.art!=="-"?w.art+" ":"")+w.de;
    const d=document.createElement("div");d.className="search-hit";
    d.innerHTML='<div><b>📚 '+escapeHtml(full)+'</b> <span class="tag">'+escapeHtml(w.level||"A1")+'</span> <span class="tag kap-tag">'+escapeHtml(w.kap||"")+'</span></div>'
      +'<div class="word-ar">'+escapeHtml((typeof wordMeaning==="function"?wordMeaning(w):w.ar)||"")+((((typeof uilang==="function"&&uilang()!=="ar"))&&(w.ar&&w.en&&w.ar!==w.en))?' <span class="muted">• '+escapeHtml(w.ar)+'</span>':((w.en&&w.en!==(w.ar||""))?' <span class="muted">• '+escapeHtml(w.en)+'</span>':""))+'</div>'
      +((w.plural||w.pron)?'<div class="muted">👥 '+escapeHtml(w.plural||"—")+' • 🔊 '+escapeHtml(w.pron||"")+'</div>':"")
      +(w.ex?'<div class="muted">💬 '+escapeHtml(w.ex)+'</div>':"")
      +'<div class="muted">'+window.t("sc_search_match")+escapeHtml(viaLang(h.via))+'</div>'
      +'<div class="row-flex"><button class="mini-btn" data-gs="speak">'+window.t("sc_gs_say")+'</button><button class="mini-btn" data-gs="detail">'+window.t("sc_gs_detail")+'</button></div>';
    d.querySelector('[data-gs="speak"]').addEventListener("click",ev=>{ev.stopPropagation();try{speak(full);}catch(e){}});
    const open=ev=>{ev.stopPropagation();try{if(typeof openWordDetail==="function")openWordDetail(w.id);else{showPage("vocab");$("vocabSearch").value=w.de;renderVocab();}}catch(e){}gsClose(box);};
    d.querySelector('[data-gs="detail"]').addEventListener("click",open);
    d.addEventListener("click",open);
    box.appendChild(d);
  });
  try{
    const ql=qn;
    /* Bounded secondary scans: stop after 2 hits so a 45k-sentence bank can
       never block the main thread per keystroke. Verbs/grammar reuse the
       cached normalized rows (dmVerbRows/dmGramRows, append-on-growth like
       dmWordHits._idx) — indexOf-only per item, zero dmNorm/concat cost;
       sentences reuse the cached sent-a1 index when present. Input value is
       never touched here. */
    try{
      var vHits=[];
      var _vr=[]; try{ _vr=dmVerbRows(); }catch(e){ _vr=[]; }
      for(var _vi=0;_vi<_vr.length&&vHits.length<2;_vi++){
        try{ if(_vr[_vi].n.indexOf(ql)>=0)vHits.push(_vr[_vi].v); }catch(e){}
      }
      vHits.forEach(function(w){
        const d=document.createElement("div");d.className="search-hit";
        d.textContent="⚡ "+w.de+" — "+wordMeaning(w)+" ["+w.kap+"]";
        d.addEventListener("click",()=>{showPage("verbs");$("verbSearch").value=w.de;renderVerbs();gsClose(box);});
        box.appendChild(d);
      });
    }catch(e){}
    try{
      var sHits=[];
      var _rows=null;
      /* Punctuation-tolerant local sentence matching: "Kaffee, bitte." must
         still match an indexed "Kaffee bitte" (same rule as DMSearch local). */
      var _qls=""; try{ _qls=ql.replace(/[¡¿.?…،؛:,.()"«»„“”'']/g,"").replace(/\s+/g," ").trim(); }catch(e){ _qls=""; }
      try{ if(typeof sentA1SearchRows==="function")_rows=sentA1SearchRows(); }catch(e){ _rows=null; }
      if(_rows&&_rows.length){
        for(var _si=0;_si<_rows.length&&sHits.length<2;_si++){
          try{
            var _rn=_rows[_si].nde||"";
            if(_rn.indexOf(ql)>=0||_rows[_si].nar.indexOf(raw.trim().toLowerCase())>=0)sHits.push(_rows[_si].s);
            else if(_qls&&_qls!==ql&&_rn.replace(/[¡¿.?…،؛:,.()"«»„“”'']/g,"").replace(/\s+/g," ").trim().indexOf(_qls)>=0)sHits.push(_rows[_si].s);
          }catch(e){}
        }
      }else{
        for(var _sj=0;_sj<SENTENCES.length&&sHits.length<2;_sj++){
          var _s=SENTENCES[_sj];
          try{
            var _hay=dmNorm((_s.de||"")+" "+(_s.ar||""));
            if(_hay.indexOf(ql)>=0)sHits.push(_s);
            else if(_qls&&_qls!==ql&&_hay.replace(/[¡¿.?…،؛:,.()"«»„“”'']/g,"").replace(/\s+/g," ").trim().indexOf(_qls)>=0)sHits.push(_s);
          }catch(e){}
        }
      }
      sHits.forEach(function(s){
        const d=document.createElement("div");d.className="search-hit";
        d.textContent="💬 "+s.de+" ["+s.kap+"]";
        d.addEventListener("click",()=>{showPage("sentences");$("sentenceSearch").value=s.de;if(typeof currApplySentFilter==="function")currApplySentFilter(false);else renderSentences();gsClose(box);});
        box.appendChild(d);
      });
    }catch(e){}
    var gs=[];
    try{
      var _gr=[]; try{ _gr=dmGramRows(); }catch(e){ _gr=[]; }
      for(var _gi=0;_gi<_gr.length&&gs.length<3;_gi++){
        try{ if(_gr[_gi].n.indexOf(ql)>=0)gs.push(_gr[_gi].g); }catch(e){}
      }
    }catch(e){ gs=[]; }
    gs.slice(0,2).forEach(g=>{
      const d=document.createElement("div");d.className="search-hit";
      d.textContent="📐 "+g.title+" ["+g.kap+"]";
      d.addEventListener("click",()=>{showPage("grammar");gsClose(box);});
      box.appendChild(d);
    });
    gs.slice(0,1).forEach(g=>{
      const d=document.createElement("div");d.className="search-hit";
      d.textContent=window.t("sc_gs_explain")+g.title+" ["+g.kap+"]";
      d.addEventListener("click",()=>{openExplain(g.id);gsClose(box);});
      box.appendChild(d);
    });
  }catch(e){}
  if(box.children.length<=1){
    /* Stable identity for the LOCAL empty state so DMSearch can supersede it
       (hide while external lookup is pending / has results) without it ever
       reading as the final overall verdict. Same visible text as before. */
    const _nm=document.createElement("div");_nm.className="search-hit";_nm.id="dmLocalEmpty";
    _nm.textContent=window.t("sc_gs_none")+'"'+raw.trim()+'"';
    box.appendChild(_nm);box.appendChild(bar);
  }
  try{ if(_dmExtKeep)box.appendChild(_dmExtKeep); }catch(e){}
  box.classList.add("show");
}
/* Single-wiring guard: this classic script may be re-evaluated in tests/HMR;
   a second input listener would fire runGlobalSearch twice per keystroke. */
try{
  var _gsInp=$("globalSearch");
  if(_gsInp&&!_gsInp._dmGsWired){ _gsInp._dmGsWired=true; _gsInp.addEventListener("input",()=>{try{clearTimeout(gsTimer);}catch(e){}gsTimer=setTimeout(runGlobalSearch,120);}); }
  if(!window._dmGsDocWired){ window._dmGsDocWired=true; document.addEventListener("click",e=>{try{if(!e.target.closest(".search-wrap"))$("searchResults").classList.remove("show");}catch(_){}}); }
}catch(e){ try{ $("globalSearch").addEventListener("input",()=>{try{clearTimeout(gsTimer);}catch(e2){}gsTimer=setTimeout(runGlobalSearch,120);}); }catch(_){} }

/* ============ ADD WORD ============ */
let _addWordBusy=false;
function setAddWordStatus(kind,msg){
  const el=$("addWordStatus");if(!el)return;
  const text=msg||"";
  el.textContent=text;
  el.className="add-word-status"+(text?" "+(kind||"info"):" hidden");
}
/* Duplicate identity uses the normalized base form + article/verb kind.
   Missing articles (legacy rows with art "-" and a bare word) still match a
   classified entry, while genuine homographs with different articles stay
   distinct. A word is never classified from spelling alone. */
function findAddWordDuplicate(w){
  try{
    const base=dmNorm(flashBaseGerman(w));
    if(!base)return null;
    const verb=isFlashVerb(w);
    const art=flashArticle(w);
    return allWords().find(function(x){
      if(dmNorm(flashBaseGerman(x))!==base)return false;
      if(isFlashVerb(x)!==verb)return false;
      const xa=flashArticle(x);
      return !art||!xa||art===xa;
    })||null;
  }catch(e){return null;}
}
$("openAddWord").addEventListener("click",()=>{
  setAddWordStatus("","");
  $("wordModal").classList.remove("hidden");
  try{const de=$("nwDe");if(de)de.focus();}catch(e){}
});
$("closeModal").addEventListener("click",()=>$("wordModal").classList.add("hidden"));
$("wordModal").addEventListener("click",e=>{if(e.target===$("wordModal"))$("wordModal").classList.add("hidden");});
$("addWordBtn").addEventListener("click",()=>{
  if(_addWordBusy)return;
  const btn=$("addWordBtn");
  let de=($("nwDe").value||"").trim();
  const ar=($("nwAr").value||"").trim();
  if(!de||!ar){
    setAddWordStatus("err",window.t("sc_add_need"));
    toast(window.t("sc_add_need"),"err");
    return;
  }
  const type=$("nwType").value||"اسم";
  let art=$("nwArt").value||"-";
  /* A typed article is explicit input: trust it, strip it from the stored
     word, and sync the selector so the next word keeps a useful choice. */
  const typed=de.match(/^(der|die|das)\s+/i);
  if(typed){
    art=typed[1].toLowerCase();
    de=de.replace(/^(der|die|das)\s+/i,"").trim();
    try{$("nwArt").value=art;}catch(e){}
  }
  /* Only nouns carry an article. Non-noun types must never inherit the
     preserved selector (bank adjectives/pronouns/particles all use "-"),
     otherwise they leak into der/die/das decks. */
  if(!isNounType(type))art="-";
  const candidate={de:de,art:art,type:type};
  const dup=findAddWordDuplicate(candidate);
  if(dup){
    const msg=window.t("sc_add_dup")+flashGerman(dup)+" ⚠️";
    setAddWordStatus("err",msg);toast(msg,"err");return;
  }
  const w={id:"c"+Date.now()+(S.customWords?S.customWords.length:0),de:de,art:art,ar:ar,pron:$("nwPron").value||de,ex:$("nwEx").value||de+".",exAr:$("nwExAr").value||ar,cat:$("nwCat").value||"Food",type:type,level:$("nwLevel").value||"A1"};
  w.kap="KX";
  if(!Array.isArray(S.customWords))S.customWords=[];
  const prevLen=S.customWords.length;
  _addWordBusy=true;
  if(btn){btn.disabled=true;btn.setAttribute("aria-busy","true");}
  setAddWordStatus("pending",window.t("add_word_saving"));
  let ok=false;
  try{
    S.customWords.push(w);
    ok=saveFlushed();
  }catch(e){ok=false;}
  if(!ok){
    /* Confirmed failure: roll the in-memory list back and keep every input. */
    try{S.customWords.length=prevLen;}catch(e){}
    _addWordBusy=false;
    if(btn){btn.disabled=false;btn.removeAttribute("aria-busy");}
    const msg=window.t("add_word_fail");
    setAddWordStatus("err",msg);toast(msg,"err");
    return;
  }
  /* Save is confirmed: only now clear word-specific fields. Category, level,
     type, and the article selector stay selected for the next word. */
  _addWordBusy=false;
  if(btn){btn.disabled=false;btn.removeAttribute("aria-busy");}
  try{if(window.DMDataRev){window.DMDataRev.vocab++;window.DMDataRev.sentences++;}}catch(e){}
  ["nwDe","nwAr","nwPron","nwEx","nwExAr"].forEach(id=>{const el=$(id);if(el)el.value="";});
  setAddWordStatus("ok",window.t("add_word_saved_next"));
  try{markStudyDay();}catch(e){}
  try{renderAll();}catch(e){}
  try{refreshFlashList();}catch(e){try{buildFlash();}catch(e2){}}
  try{fillKapitels();}catch(e){}
  toast(window.t("sc_added"),"ok");
  try{const d=$("nwDe");if(d)d.focus();}catch(e){}
});
["nwDe","nwAr"].forEach(function(id){
  const el=$(id);
  if(el&&!el._dmAddWordWired){
    el._dmAddWordWired=true;
    el.addEventListener("input",function(){if(!_addWordBusy)setAddWordStatus("","");});
  }
});

/* ============ SETTINGS DATA ============ */
$("exportData").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="deutsch-master-backup.json";a.click();
  toast(window.t("sc_exported2"),"ok");
});
$("importDataBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",e=>{
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{
    const d=JSON.parse(r.result);
    if(!d||typeof d!=="object"||Array.isArray(d))throw new Error("bad");
    const base=defaultState();
    const clean={};
    Object.keys(base).forEach(k=>{clean[k]=(d[k]!==undefined)?d[k]:base[k];});
    // Preserve array/object shapes to avoid corrupting nested state
    ["customWords","favs","quizHistory"].forEach(k=>{if(!Array.isArray(clean[k]))clean[k]=base[k];});
    ["review","mistakes","daily","srs","gstats"].forEach(k=>{if(!clean[k]||typeof clean[k]!=="object"||Array.isArray(clean[k]))clean[k]=base[k];});
    S=Object.assign(base,clean);save();applyAll();toast(window.t("sc_imported"),"ok");
  }catch(err){toast(window.t("sc_bad_file"),"err");}};
  r.readAsText(f);
});
$("wipeData").addEventListener("click",()=>{
  if(!confirm(window.t("sc_wipe_all_q")))return;
  S=defaultState();save();applyAll();toast(window.t("sc_wiped"),"ok");
});

/* ============ RENDER ALL ============ */
/* ============ مودال تفاصيل الكلمة ============ */
function openWordDetail(id){
  const w=wordById(id);if(!w)return;
  const st=getStatus(w.id);const fav=S.favs.includes(w.id);
  const art=wordArticle(w).toLowerCase();
  const artCls=art==="der"?"der":art==="die"?"die":art==="das"?"das":"none";
  const head=(art&&art!=="-")?'<span class="article '+artCls+'">'+escapeHtml(art)+'</span><span>'+escapeHtml(w.de)+'</span>':'<span>'+escapeHtml(w.de)+'</span>';
  const pl=(isNounType(w.type)&&w.plural)?'<div class="detail-pl"><span class="article '+artCls+' sm">'+escapeHtml(art)+'</span> '+escapeHtml(w.plural)+' <button class="icon-btn" id="dtSpeakPl" title="'+t("sc_say_pl")+'">🔊</button></div>':'';

  // Find related content
  const relatedSentences=SENTENCES.filter(s=>s.de.includes(w.de)).slice(0,3);
  const relatedGrammar=GRAMMAR.filter(g=>g.body.includes(w.de) || (g.ex&&g.ex.some(e=>e[0].includes(w.de)))).slice(0,2);
  const isMistake=S.mistakes&&S.mistakes[w.id];
  const isDue=dueWords().some(dw=>dw.id===w.id);
  /* Deck deep link follows the same classification as the cards: explicit
     verb type first, then a reliable article. Uncertain words stay in All. */
  const flashFilter=isFlashVerb(w)?"verbs":(flashArticle(w)||"");
  const showFlashLink=isFlashVerb(w)||!!flashArticle(w)||isNounType(w.type);

  const connectionsHtml=`
    <div class="detail-connections glass" style="margin-top:12px;padding:12px;border-radius:12px">
      <h4 style="margin-bottom:8px">🔗 ${window.t("flash_conn_title")}</h4>
      <div class="row-flex" style="flex-wrap:wrap;gap:8px;margin-bottom:8px">
        ${relatedSentences.length?'<button class="btn btn-ghost sm" data-goto="sentences" data-search="'+escapeHtml(w.de)+'">💬 '+relatedSentences.length+' '+window.t("sc_u_sent")+'</button>':''}
        ${relatedGrammar.length?'<button class="btn btn-ghost sm" data-goto="grammar" data-search="'+escapeHtml(w.de)+'">📐 '+relatedGrammar.length+' '+window.t("sc_u_rule")+'</button>':''}
        ${showFlashLink?'<button class="btn btn-ghost sm" data-goto="flashcards" data-filter-type="'+flashFilter+'">'+window.t("sc_conn_flash")+'</button>':''}
        ${isMistake?'<button class="btn btn-red sm" data-goto="mistakes">'+window.t("sc_conn_mist")+' ('+isMistake.n+'x)</button>':''}
        ${isDue?'<button class="btn btn-green sm" data-goto="review">'+window.t("sc_conn_due")+'</button>':''}
        <button class="btn btn-ghost sm" data-goto="practice">🎯 ${window.t("practice")}</button>
      </div>
    </div>
  `;

  $("detailBody").innerHTML=
    '<div class="detail-de">'+head+' <button class="icon-btn" id="dtSpeak">🔊</button></div>'+pl+
    (w.img?'<img class="word-img" src="'+escapeHtml(w.img)+'" alt="'+escapeHtml(w.de)+'" loading="lazy">':'')+
    '<div class="detail-ar">'+escapeHtml(wordMeaning(w))+'</div>'+
    '<div class="word-pron">'+t("sc_pron")+escapeHtml(w.pron)+'</div>'+
    '<div class="word-ex"><div class="ex-de">'+escapeHtml(w.ex)+'</div><div>'+escapeHtml(wordExMeaning(w))+'</div></div>'+
    '<div class="word-meta"><span class="tag kap-tag">'+kapName(w.kap||"KX")+'</span><span class="tag">'+escapeHtml((typeof uilang==="function"&&uilang()!=="ar")?catLang(w.cat):w.cat)+'</span><span class="tag">'+escapeHtml(wordTypeLang(w.type))+'</span><span class="tag">'+window.t("sc_level_tag")+' '+(w.level||"A1")+'</span><span class="status-tag '+st+'">'+statusLang(st)+'</span></div>'+
    connectionsHtml+
    '<div class="row-flex"><button class="btn btn-green sm" id="dtKnown">'+window.t("sc_card_known")+'</button><button class="btn btn-gold sm" id="dtReview">'+window.t("sc_dt_review")+'</button><button class="btn btn-ghost sm" id="dtFav">'+(fav?window.t("sc_dt_unfav"):"❤️ "+window.t("sc_fav"))+'</button><button class="btn btn-primary sm" id="dtQuiz">'+window.t("sc_card_quiz")+'</button></div>';
  $("detailModal").classList.remove("hidden");
  $("dtSpeak").addEventListener("click",()=>speak(fullDe(w)));
  if($("dtSpeakPl"))$("dtSpeakPl").addEventListener("click",()=>speak(pluralFull(w)));
  $("dtKnown").addEventListener("click",()=>{setStatus(w.id,"known");markStudyDay();renderAll();openWordDetail(id);toast(window.t("sc_dt_great"),"ok");});
  $("dtReview").addEventListener("click",()=>{setStatus(w.id,"review");markStudyDay();renderAll();openWordDetail(id);toast(window.t("sc_dt_later"),"ok");});
  $("dtFav").addEventListener("click",()=>{toggleFav(w.id);openWordDetail(id);});
  $("dtQuiz").addEventListener("click",()=>{$("detailModal").classList.add("hidden");quickArticleQuiz(w);});

  // Add click handlers for connection buttons
  setTimeout(()=>{
    $("detailBody").querySelectorAll("[data-goto]").forEach(btn=>{
      btn.addEventListener("click",()=>{
        const page=btn.getAttribute("data-goto");
        const search=btn.getAttribute("data-search");
        const filterType=btn.getAttribute("data-filter-type");
        showPage(page);
        if(search){
          setTimeout(()=>{
            if(page==="sentences"){$("sentenceSearch").value=search;renderSentences();}
            else if(page==="grammar"){$("grammarKapitel").value="";renderGrammar();}
          },100);
        }
        if(page==="flashcards"){
          setTimeout(()=>{
            setFlashMode(filterType||"");
            buildFlash();
          },100);
        }
        $("detailModal").classList.add("hidden");
      });
    });
  },0);
}
$("closeDetail").addEventListener("click",()=>$("detailModal").classList.add("hidden"));
$("detailModal").addEventListener("click",e=>{if(e.target===$("detailModal"))$("detailModal").classList.add("hidden");});
function safeRender(fn){try{fn();}catch(e){console.error(e);}}
function renderAll(){
  try{if(window.__dmRenderStat)window.__dmRenderStat.full++;}catch(e){}
  safeRender(renderStreak);safeRender(renderDashboard);safeRender(renderReview);safeRender(renderMistakes);safeRender(renderQuizHistory);safeRender(renderStats);safeRender(renderPlanner);safeRender(renderFavs);
  /* Heavy grids re-render only after their first lazy visit (see ensureSection). */
  Object.keys(DM_LAZY).forEach(n=>{if(dmRendered[n])safeRender(DM_LAZY[n]);});
  safeRender(observeReveals);
}
function applyAll(){
  applyTheme();syncSpeed(S.settings.speed||1);
  renderAll();buildFlash();
}

/* Multi-tab reconciliation: another tab wrote the SAME identity snapshot.
   Merge SRS per card by newest mod instead of blindly replacing newer local
   schedules with a stale snapshot, then re-render the flashcard session. */
try{
  window.addEventListener("storage",function(e){
    try{
      if(!e||e.key!==activeStateKey()||!e.newValue)return;
      const incoming=normalizeState(JSON.parse(e.newValue));
      if(incoming.srs&&typeof DMProgress!=="undefined"&&DMProgress&&typeof DMProgress.srsMerge==="function"){
        incoming.srs=DMProgress.srsMerge(S.srs,incoming.srs);
      }
      if(incoming.flashSession&&S.flashSession){
        const lt=Date.parse(S.flashSession.updated||"")||0;
        const it=Date.parse(incoming.flashSession.updated||"")||0;
        if(lt>it)incoming.flashSession=S.flashSession;
      }
      Object.assign(S,incoming);
      try{if(document.querySelector("#page-flashcards.active"))renderFlash();}catch(e2){}
    }catch(err){}
  });
}catch(e){}

/* ============ INIT ============ */
fillCategories();fillKapitels();
applyTheme();
try{renderThemes();}catch(e){}
$("speedSelect").value=String(S.settings.speed||1);
$("speedSelect2").value=String(S.settings.speed||1);
try{populateGermanVoiceSelect();}catch(e){}
/* Deferred to DOMContentLoaded (not setTimeout: timers can fire mid-parse,
   before later scripts like study.js define t/uilang/wordMeaning). Same
   idempotent renders in the same order, zero behavior change. */
function dmBootRenders(){
  try{wireFlashModeChips();}catch(e){console.error(e);}
  try{renderAll();}catch(e){console.error(e);}
  try{buildFlash();}catch(e){console.error(e);}
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){dmBootRenders();},{once:true});}
else{dmBootRenders();}
typingLoop();
observeReveals();
console.log("Deutsch Master ready ✅");
