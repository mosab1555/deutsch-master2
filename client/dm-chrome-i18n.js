/* Deutsch Master - DM-004 centralized chrome localization.
   Extends the existing I18N system (same dictionaries, same t()/applyLang()
   architecture) with an Arabic-source -> key map for chrome that is rendered
   dynamically by page modules. Educational content (vocabulary meanings,
   sentence translations, grammar explanations, story/listening transcripts,
   Arabic answer choices) is explicitly skipped and stays in the content
   language. No second translation store: every entry is registered in
   I18N.ar / I18N.de / I18N.en below. */
"use strict";
(function(){
  /* [key, arabic, german, english] */
  var T=[
    /* shared actions / states */
    ["x_listen","🔊 استمع","🔊 Anhören","🔊 Listen"],
    ["x_not_tested","⚪ لم تُختبر بعد","⚪ Noch nicht getestet","⚪ Not tested yet"],
    ["x_rule_practice","📐 تدريب القاعدة","📐 Regel-Training","📐 Rule practice"],
    ["x_text","📄 النص","📄 Text","📄 Text"],
    ["x_show_model","👁 عرض النموذج","👁 Muster anzeigen","👁 Show model"],
    ["x_hear_model","🔊 اسمع النموذج","🔊 Muster anhören","🔊 Hear model"],
    ["x_translation","🌐 الترجمة","🌐 Übersetzung","🌐 Translation"],
    ["x_start_rocket","ابدأ 🚀","Starten 🚀","Start 🚀"],
    ["x_open_left","فتح ←","Öffnen ←","Open ←"],
    ["x_enter_left","ادخل ←","Eintreten ←","Enter ←"],
    ["x_lesson","📚 الدرس","📚 Lektion","📚 Lesson"],
    ["x_game","🎮 اللعبة","🎮 Spiel","🎮 Game"],
    ["x_boss","👹 الزعيم","👹 Boss","👹 Boss"],
    ["x_start_play","ابدأ ▶️","Starten ▶️","Start ▶️"],
    ["x_read","اقرأ 📖","Lesen 📖","Read 📖"],
    ["x_open","فتح","Öffnen","Open"],
    ["x_little_data","— بيانات قليلة","— Wenig Daten","— Little data"],
    ["x_start_eyes","ابدأ 👀","Starten 👀","Start 👀"],
    ["x_level_colon","المستوى:","Niveau:","Level:"],
    ["x_all","الكل","Alle","All"],
    ["x_check","تحقق ✅","Prüfen ✅","Check ✅"],
    ["x_locked_soon","🔒 A2/B1 قريبًا","🔒 A2/B1 bald","🔒 A2/B1 soon"],
    ["x_next","التالي ⏭","Weiter ⏭","Next ⏭"],
    ["x_will_unlock","سيُفتح بعد إتمام المستوى السابق.","Wird nach Abschluss der vorherigen Stufe freigeschaltet.","Unlocks after completing the previous level."],
    ["x_mixed","🎲 مختلط","🎲 Gemischt","🎲 Mixed"],
    ["x_my_stats","📊 إحصائياتي","📊 Meine Statistik","📊 My stats"],
    ["x_expert_locked","🔒 Expert يُفتح عند Level 10","🔒 Expert ab Level 10","🔒 Expert unlocks at level 10"],
    ["x_locked_btn","مغلق 🔒","Gesperrt 🔒","Locked 🔒"],
    ["x_choose_avatar","اختر صورتك:","Wähle deinen Avatar:","Choose your avatar:"],
    ["x_start_interview","ابدأ المقابلة 🎤","Interview starten 🎤","Start interview 🎤"],
    ["x_begin_left","ابدأ ←","Starten ←","Start ←"],
    ["x_retry","🔁 إعادة","🔁 Wiederholen","🔁 Retry"],
    ["x_prev","السابق","Zurück","Previous"],
    ["x_hint_first_word","💡 تلميح: أول كلمة","💡 Hinweis: erstes Wort","💡 Hint: first word"],
    ["x_write_check","تحقق ✅","Prüfen ✅","Check ✅"],
    ["x_stage_vocab","📚 المفردات","📚 Wortschatz","📚 Vocabulary"],
    ["x_stage_grammar","📐 القواعد","📐 Grammatik","📐 Grammar"],
    ["x_stage_practice","📝 التدريب","📝 Übung","📝 Practice"],
    ["x_final_a1","🏁 الاختبار النهائي A1","🏁 Abschlusstest A1","🏁 A1 final test"],
    ["x_not_completed","لم يكتمل","Nicht abgeschlossen","Not completed"],
    ["x_locked_pill","مقفل 🔒","Gesperrt 🔒","Locked 🔒"],
    ["x_current_pill","الحالية","Aktuell","Current"],
    ["x_level_word","مستوى","Stufe","Level"],
    ["x_gram_search","🔎 بحث عن قاعدة","🔎 Regel suchen","🔎 Search grammar"],
    ["x_gram_lab","🧪 مختبر القواعد","🧪 Grammatik-Labor","🧪 Grammar lab"],
    ["x_quick_tests_open","فتح الاختبارات السريعة ↓","Schnelltests öffnen ↓","Open quick tests ↓"],
    ["x_reading","📖 القراءة","📖 Lesen","📖 Reading"],
    ["x_no_quiz_yet","لم تحل أي اختبار بعد. ابدأ الآن! 🚀","Du hast noch keinen Test gelöst. Starte jetzt! 🚀","You haven't taken a test yet. Start now! 🚀"],
    ["x_start_test","ابدأ الاختبار 🚀","Test starten 🚀","Start test 🚀"],
    ["x_start_arrow","ابدأ ▶","Starten ▶","Start ▶"],
    ["x_sentex_choose","اختر نوع التدريب أو Kapitel من الأعلى — سيفتح هنا مباشرة.","Wähle oben einen Übungstyp oder ein Kapitel — es öffnet sich direkt hier.","Choose an exercise type or chapter above — it opens right here."],
    ["x_findsent_hint","اكتب الجملة مصححة — الأخطاء متنوعة ومناسبة لمستواك.","Schreibe den Satz korrigiert — die Fehler sind vielfältig und passend zu deiner Stufe.","Write the corrected sentence — errors vary and match your level."],
    ["x_world_all","🌍 الكل","🌍 Alle","🌍 All"],
    ["x_exp_life","عِش حياة افتراضية: بيت، شغل، بنك، قرارات ومهنة.","Erlebe ein virtuelles Leben: Zuhause, Arbeit, Bank, Entscheidungen und Karriere.","Live a virtual life: home, work, bank, decisions and career."],
    ["x_exp_situation","تدرّب على موقف لغوي مكثف: استمع، رد، واحصل على تقييم.","Übe eine intensive Sprachsituation: hören, antworten und Feedback erhalten.","Practise an intensive language situation: listen, reply and get feedback."],
    ["x_mygermany_goal","اختر هدفك. لا نطلب بيانات شخصية حقيقية.","Wähle dein Ziel. Wir verlangen keine echten persönlichen Daten.","Choose your goal. We don't ask for real personal data."],
    ["x_sim_intro","Lerne Deutsch nicht nur. Lebe Deutsch. — شاهِد الحوار أولًا، افهمه، تدرّب، ثم اختبر نفسك.","Lerne Deutsch nicht nur. Lebe Deutsch. — Sieh dir zuerst den Dialog an, verstehe ihn, übe und teste dich dann.","Don't just learn German. Live German. — Watch the dialogue first, understand it, practise, then test yourself."],
    ["x_sim_badges","🏆 الأوسمة","🏆 Auszeichnungen","🏆 Badges"],
    ["x_sim_bakery_t","في المخبز • المخبز • A1","In der Bäckerei • Bäckerei • A1","At the bakery • Bakery • A1"],
    ["x_sim_bakery_d","تدخل مخبزًا ألمانيًا صباحًا لتشتري خبزًا.","Du betrittst morgens eine deutsche Bäckerei, um Brot zu kaufen.","You enter a German bakery in the morning to buy bread."],
    ["x_sim_super_t","في السوبرماركت • السوبرماركت • A1","Im Supermarkt • Supermarkt • A1","At the supermarket • Supermarket • A1"],
    ["x_sim_super_d","تبحث عن الحليب وتسأل عن السعر عند الكاشير.","Du suchst Milch und fragst an der Kasse nach dem Preis.","You look for milk and ask the cashier for the price."],
    ["x_sim_station_t","في محطة القطار • محطة القطار • A1 🔒","Am Bahnhof • Bahnhof • A1 🔒","At the train station • Train station • A1 🔒"],
    ["x_sim_station_d","تشتري تذكرة إلى برلين وتسأل عن الرصيف.","Du kaufst eine Fahrkarte nach Berlin und fragst nach dem Gleis.","You buy a ticket to Berlin and ask for the platform."],
    ["x_sim_cafe_t","في المقهى • المقهى • A1 🔒","Im Café • Café • A1 🔒","At the café • Café • A1 🔒"],
    ["x_sim_cafe_d","تطلب قهوة وكعكًا في المقهى.","Du bestellst Kaffee und Kuchen im Café.","You order coffee and cake at the café."],
    ["x_sim_flat_t","الشقة الجديدة • الشقة • A1 🔒","Die neue Wohnung • Wohnung • A1 🔒","The new apartment • Apartment • A1 🔒"],
    ["x_sim_flat_d","تتحدث مع مالك الشقة عن مشكلة: الماء يتساقط.","Du sprichst mit dem Vermieter über ein Problem: Wasser tropft.","You talk to the landlord about a problem: water is dripping."],
    ["x_sim_office_t","في مكتب المواطنين • مكتب المواطنين • A1 🔒","Im Bürgeramt • Bürgeramt • A1 🔒","At the citizens' office • Citizens' office • A1 🔒"],
    ["x_sim_office_d","لديك موعد وتسجل حضورك عند الاستقبال.","Du hast einen Termin und meldest dich am Empfang an.","You have an appointment and check in at reception."],
    ["x_sim_note","🎯 الأخطاء تعود في سيناريوهات لاحقة: النظام يرشّح لك المواقف التي تحتوي نقاط ضعفك.","🎯 Fehler kehren in späteren Szenarien zurück: Das System wählt Situationen mit deinen Schwachstellen für dich aus.","🎯 Mistakes return in later scenarios: the system selects situations containing your weak points."],
    ["x_survive_note","لو سافرت ألمانيا: تصرف في كل موقف. المواقف الجديدة مدمجة أيضًا في صفحة المواقف 🌍.","Wenn du nach Deutschland reist: Handle in jeder Situation. Neue Situationen sind auch auf der Situationsseite 🌍 integriert.","If you travel to Germany: act in every situation. New situations are also integrated on the situations page 🌍."],
    ["x_ausbildung_sim","🧑‍💼 محاكي مقابلة Ausbildung","🧑‍💼 Ausbildungs-Interview-Simulator","🧑‍💼 Ausbildung interview simulator"],
    ["x_ausbildung_sim_sub","5 أسئلة مقابلة حقيقية — اختر أفضل رد.","5 echte Interviewfragen — wähle die beste Antwort.","5 real interview questions — choose the best answer."],
    ["x_what_name","ما اسمك؟","Wie heißt du?","What is your name?"],
    ["x_story_restaurant","🍔 في المطعم","🍔 Im Restaurant","🍔 At the restaurant"],
    ["x_ach_count","🏆 الإنجازات","🏆 Erfolge","🏆 Achievements"],
    ["x_t_wochenmarkt","Wochenmarkt – سوق الأسبوع","Wochenmarkt","Weekly market"],
    ["x_t_weather","Small Talk Wetter – حديث الطقس","Small Talk Wetter","Small talk: weather"],
    ["x_t_bahnhof","Bahnhof – محطة القطار","Bahnhof","Train station"],
    ["x_t_arzt","Arzt – عند الطبيب","Arzt","Doctor"],
    ["x_t_supermarkt","Supermarkt – السوبرماركت","Supermarkt","Supermarket"],
    ["x_t_arzttermin","Arzttermin – موعد طبيب","Arzttermin","Doctor's appointment"],
    ["x_t_handwerker","Handwerker – الحرفي","Handwerker","Craftsman"],
    ["x_t_bank","Bank – في البنك","Bank","Bank"],
    ["x_t_behoerde","Behörde – المصلحة الحكومية","Behörde","Public authority"],
    ["x_t_hotel","Hotel – في الفندق","Hotel","Hotel"],
    ["x_t_vorstellung","Vorstellungsgespräch – مقابلة","Vorstellungsgespräch","Job interview"],
    ["x_t_bibliothek","Bibliothek – المكتبة","Bibliothek","Library"],
    ["x_t_bewerbung","Bewerbung – التقديم المتقدم","Bewerbung","Application"],
    ["x_t_notfall","Notfall – الطوارئ","Notfall","Emergency"],
    ["x_t_universitaet","Universität – الجامعة","Universität","University"],
    ["x_t_verhandlung","Verhandlung – مفاوضة","Verhandlung","Negotiation"],
    ["x_t_gedenkstaette","Gedenkstätte – النصب","Gedenkstätte","Memorial"],
    ["x_t_gehalt","Gehaltsgespräch – مفاوضة الراتب","Gehaltsgespräch","Salary negotiation"],
    ["x_t_umwelt","Umweltinitiative – مبادرة بيئية","Umweltinitiative","Environmental initiative"],
    ["x_t_pruefung","Prüfung – يوم الامتحان","Prüfung","Exam day"],
    ["x_t_sitzung","Sitzung – الاجتماع","Sitzung","Meeting"],
    ["x_t_debatte","Debatte – المناظرة","Debatte","Debate"],
    ["x_t_faktencheck","Faktencheck – تدقيق الحقائق","Faktencheck","Fact check"],
    ["x_t_dtb","DTB-Prüfung – امتحان DTB","DTB-Prüfung","DTB exam"],
    ["x_t_forschung","Forschung – البحث العلمي","Forschung","Research"],
    ["x_t_gesundheit","Gesundheit – الصحّة","Gesundheit","Health"],
    ["x_t_stadt","Stadt – المدينة","Stadt","City"],
    ["x_t_welt","Welt – العالم","Welt","World"],
    ["x_rest_chip","🍽️ المطعم","🍽️ Restaurant","🍽️ Restaurant"],
    ["x_super_chip","🛒 السوبرماركت","🛒 Supermarkt","🛒 Supermarket"],
    ["x_station_chip","🚆 محطة القطار","🚆 Bahnhof","🚆 Train station"],
    ["x_sim_page_title","محاكاة الحياة في ألمانيا","Leben in Deutschland simulieren","Simulate life in Germany"],

    /* dashboard */
    ["x_lib_loading","⏳ جاري تحميل مكتبة المفردات… الأرقام المعروضة مؤقتة","⏳ Wortschatz-Bibliothek wird geladen… Zahlen sind vorläufig","⏳ Loading the vocabulary library… counts are provisional"],
    ["x_lib_ready","✅ اكتمل تحميل المكتبة","✅ Bibliothek vollständig geladen","✅ Library fully loaded"],
    ["x_lib_partial","⚠️ المكتبة غير مكتملة — تعذّر تحميل بعض الحزم، والأرقام لا تشملها.","⚠️ Bibliothek unvollständig — einige Pakete konnten nicht geladen werden; die Zahlen enthalten sie nicht.","⚠️ Library incomplete — some packs failed to load and are not included in the counts."],
    ["x_lib_unavailable","⛔ تعذّر تحميل المكتبة — الأرقام غير متاحة.","⛔ Bibliothek konnte nicht geladen werden — Zahlen nicht verfügbar.","⛔ Library unavailable — counts are not available."],
    ["x_continue_where","▶️ تابع من حيث توقفت","▶️ Weiter, wo du aufgehört hast","▶️ Continue where you left off"],
    ["x_week_empty","📊 ابدأ أول اختبار وستظهر هنا مقارنتك الأسبوعية.","📊 Starte deinen ersten Test – hier erscheint dann dein Wochenvergleich.","📊 Take your first test — your weekly comparison will appear here."],
    ["x_level_path","🗺️ مسار المستويات A1 → B2","🗺️ Stufenpfad A1 → B2","🗺️ Level path A1 → B2"],
    ["x_learn_in_order","تعلّم بالترتيب: أتقن مستوى ثم انتقل للتالي.","Lerne der Reihe nach: Meistere eine Stufe und gehe dann weiter.","Learn in order: master one level, then move on."],
    ["x_you_are_here","⭐ تابع هنا","⭐ Hier weiter","⭐ Continue here"],
    ["x_my_journey","🗺️ رحلتي","🗺️ Meine Reise","🗺️ My journey"],
    ["x_complete_journey","أكمل الرحلة ←","Reise fortsetzen ←","Continue journey ←"],
    ["x_set_level","حدد مستواك 🎯","Stufe bestimmen 🎯","Set your level 🎯"],
    ["x_german_experiences","🇩🇪 تجارب ألمانية","🇩🇪 Deutsche Erfahrungen","🇩🇪 German experiences"],
    ["x_my_life","🌍 حياتي","🌍 Mein Leben","🌍 My life"],
    ["x_situation","🎭 موقف","🎭 Situation","🎭 Situation"],
    ["x_experiences","🌍 التجارب","🌍 Erfahrungen","🌍 Experiences"],
    ["x_adv_note","تُحسب من نتائجك الفعلية (جلسات + تمارين + دروس).","Berechnet aus deinen echten Ergebnissen (Sitzungen + Übungen + Lektionen).","Calculated from your actual results (sessions + exercises + lessons)."],
    ["x_sim_title","🇩🇪 محاكاة الحياة في ألمانيا","🇩🇪 Leben in Deutschland simulieren","🇩🇪 Simulate life in Germany"],
    ["x_enter_sim","🇩🇪 ادخل المحاكاة","🇩🇪 Simulation starten","🇩🇪 Enter simulation"],
    ["x_today_goal","🎯 هدف اليوم","🎯 Tagesziel","🎯 Today's goal"],
    ["x_save_goal","حفظ 🎯","Speichern 🎯","Save 🎯"],
    ["x_weak_points","⚠️ نقاط الضعف","⚠️ Schwachstellen","⚠️ Weak points"],
    ["x_no_mistakes","لا أخطاء مسجلة — ممتاز! 🟢","Keine Fehler erfasst — super! 🟢","No mistakes recorded — great! 🟢"],
    ["x_mastery_a1","🎓 إتقان A1 (من نتائجك الحقيقية)","🎓 A1-Beherrschung (aus deinen echten Ergebnissen)","🎓 A1 mastery (from your real results)"],
    ["x_grammar_avg_empty","📐 متوسط إتقان القواعد: لا نتائج بعد — أجب على اختبارات القواعد","📐 Durchschnittliche Grammatik-Beherrschung: noch keine Ergebnisse — beantworte Grammatiktests","📐 Average grammar mastery: no results yet — answer grammar tests"],
    ["x_grammar_review","📐 قواعد تحتاج مراجعة","📐 Grammatik zum Wiederholen","📐 Grammar to review"],
    ["x_no_weak_grammar","لا قواعد ضعيفة — استمر! 🟢","Keine schwachen Regeln — weiter so! 🟢","No weak grammar — keep going! 🟢"],
    ["x_recent_activity","🕘 النشاط الأخير","🕘 Letzte Aktivität","🕘 Recent activity"],
    ["x_no_activity","لا نشاط مسجل بعد — ابدأ أول اختبار! 🚀","Noch keine Aktivität — starte deinen ersten Test! 🚀","No activity yet — take your first test! 🚀"],
    ["x_next_step","➡️ خطوتك التالية","➡️ Dein nächster Schritt","➡️ Your next step"],
    ["x_enter_world","ادخل العالم 🗺️","Welt betreten 🗺️","Enter world 🗺️"],
    ["x_next_morning_home","التالي: صباح في البيت","Als Nächstes: Morgen zu Hause","Next: Morning at home"],
    ["x_mastery_pct0","🎓 إتقان A1: 0%","🎓 A1-Beherrschung: 0%","🎓 A1 mastery: 0%"],
    ["x_weak_skills_none","لا مهارات ضعيفة — ممتاز! 🟢","Keine schwachen Fähigkeiten — super! 🟢","No weak skills — great! 🟢"],
    ["x_activity_none","لا نشاط بعد","Noch keine Aktivität","No activity yet"],
    ["x_review_due_now","🧠 راجع الكلمات المستحقة ←","🧠 Fällige Wörter wiederholen ←","🧠 Review due words ←"],

    /* Deutsch Life */
    ["x_life_title","🇩🇪 Deutsch Life — عش الألمانية","🇩🇪 Deutsch Life — Erlebe Deutsch","🇩🇪 Deutsch Life — Live German"],
    ["x_my_passport","🪪 جوازي","🪪 Mein Pass","🪪 My passport"],
    ["x_profession","💼 المهنة","💼 Beruf","💼 Profession"],
    ["x_coach","🤖 الكوتش","🤖 Coach","🤖 Coach"],
    ["x_today_mission","🔥 مهمة اليوم","🔥 Tagesmission","🔥 Today's mission"],
    ["x_map","🗺️ الخريطة","🗺️ Karte","🗺️ Map"],
    ["x_life_access","A1 مفتوح • A2 بعد 4 مهام A1 • B1 بعد 4 مهام A2 (الدخول مسموح دائمًا للمراجعة)","A1 offen • A2 nach 4 A1-Missionen • B1 nach 4 A2-Missionen (Zugang zur Wiederholung jederzeit erlaubt)","A1 open • A2 after 4 A1 missions • B1 after 4 A2 missions (access for review always allowed)"],
    ["x_home","البيت","Zuhause","Home"],
    ["x_supermarket","السوبرماركت","Supermarkt","Supermarket"],
    ["x_restaurant","المطعم","Restaurant","Restaurant"],
    ["x_station","محطة القطار","Bahnhof","Train station"],
    ["x_bank","البنك","Bank","Bank"],
    ["x_hotel","الفندق","Hotel","Hotel"],
    ["x_hospital","المستشفى","Krankenhaus","Hospital"],
    ["x_school","المدرسة","Schule","School"],
    ["x_work","الشغل","Arbeit","Work"],
    ["x_job_interview","مقابلة العمل","Vorstellungsgespräch","Job interview"],
    ["x_job_office","مكتب العمل","Arbeitsamt","Job center"],
    ["x_city_center","وسط المدينة","Stadtzentrum","City center"],
    ["x_missions_word","مهام","Missionen","missions"],
    ["x_steps_word","خطوات","Schritte","steps"],

    /* Real Life / Talk */
    ["x_talk_title","💬 المحادثة — تدريب تفاعلي","💬 Konversation — interaktives Training","💬 Conversation — interactive practice"],
    ["x_talk_sub","اختر موقفًا ورد على الأسئلة (تدريب بقواعد ثابتة تناسب A1).","Wähle eine Situation und antworte auf die Fragen (Training mit festen Regeln für A1).","Choose a situation and answer the questions (fixed-rule practice for A1)."],
    ["x_meet","👋 التعارف","👋 Kennenlernen","👋 Meeting people"],
    ["x_at_restaurant","🍽️ في المطعم","🍽️ Im Restaurant","🍽️ At the restaurant"],
    ["x_shopping","🛒 التسوق","🛒 Einkaufen","🛒 Shopping"],
    ["x_university","🏫 الجامعة","🏫 Universität","🏫 University"],
    ["x_work_chip","💼 العمل","💼 Arbeit","💼 Work"],
    ["x_hotel_chip","🏨 الفندق","🏨 Hotel","🏨 Hotel"],
    ["x_friends","🎉 الأصدقاء","🎉 Freunde","🎉 Friends"],
    ["x_more_situations","💬 مواقف إضافية (A2–B2)","💬 Weitere Situationen (A2–B2)","💬 More situations (A2–B2)"],
    ["x_situations_sub","عبارات + حوار لكل موقف — تزداد صعوبة مع المستوى.","Sätze + Dialoge zu jeder Situation — mit steigendem Niveau schwieriger.","Phrases + dialogue for each situation — difficulty rises with the level."],
    ["x_real_title","🌍 Real Life German — مواقف عملية","🌍 Real Life German — praktische Situationen","🌍 Real Life German — practical situations"],
    ["x_real_sub","مفردات + عبارات + حوار لكل موقف.","Wortschatz + Sätze + Dialoge zu jeder Situation.","Vocabulary + phrases + dialogue for each situation."],
    ["x_airport","✈️ المطار","✈️ Flughafen","✈️ Airport"],
    ["x_apartment","🏠 الشقة","🏠 Wohnung","🏠 Apartment"],
    ["x_doctor","🏥 الطبيب","🏥 Arzt","🏥 Doctor"],
    ["x_call","📞 مكالمة","📞 Anruf","📞 Call"],
    ["x_interview","🧑‍💼 مقابلة عمل","🧑‍💼 Vorstellungsgespräch","🧑‍💼 Job interview"],
    ["x_daily_life","☀️ الحياة اليومية","☀️ Alltag","☀️ Daily life"],
    ["x_pharmacy","💊 الصيدلية","💊 Apotheke","💊 Pharmacy"],
    ["x_bus","🚌 الأتوبيس","🚌 Bus","🚌 Bus"],
    ["x_application","📄 التقديم","📄 Bewerbung","📄 Application"],
    ["x_real_more","🌍 مواقف حقيقية (A2–B2)","🌍 Echte Situationen (A2–B2)","🌍 Real situations (A2–B2)"],
    ["x_ausbildung_work","🇩🇪 Ausbildung & العمل","🇩🇪 Ausbildung & Arbeit","🇩🇪 Ausbildung & work"],
    ["x_job_sub","لغة الشغل الحقيقية: كلمات + مقابلات + رسميات.","Echte Arbeitswelt: Wörter + Interviews + Formalien.","Real workplace language: words + interviews + formal phrases."],
    ["x_work_words","📚 كلمات الشغل","📚 Arbeitswörter","📚 Work words"],
    ["x_interview_questions","🎤 أسئلة المقابلات","🎤 Interviewfragen","🎤 Interview questions"],
    ["x_formal_sentences","🤝 جمل رسمية","🤝 Formelle Sätze","🤝 Formal sentences"],

    /* Deutsch Life situations */
    ["x_dlife_title","🎭 DEUTSCH LIFE — تدريب المواقف","🎭 DEUTSCH LIFE — Situationstraining","🎭 DEUTSCH LIFE — Situation practice"],
    ["x_dlife_sub","كل موقف جلسة مستقلة: استمع، رد كتابة أو صوتًا، واحصل على تقييم Grammar وVocabulary. المستوى: A1 •","Jede Situation ist eine eigene Sitzung: hören, schriftlich oder mündlich antworten und Grammatik- sowie Wortschatzbewertung erhalten. Niveau: A1 •","Each situation is a separate session: listen, reply in writing or by voice, and get grammar and vocabulary feedback. Level: A1 •"],
    ["x_transport","المواصلات","Verkehr","Transport"],
    ["x_meeting","التعارف","Kennenlernen","Meeting people"],
    ["x_vocational","التدريب المهني","Berufsausbildung","Vocational training"],
    ["x_housing","السكن والتسجيل","Wohnen und Anmeldung","Housing and registration"],
    ["x_asking_direction","السؤال عن الطريق","Nach dem Weg fragen","Asking for directions"],

    /* Journey */
    ["x_journey_title","🗺️ German Journey — رحلة A1","🗺️ German Journey — A1-Reise","🗺️ German Journey — A1 journey"],
    ["x_stages","📍 المراحل","📍 Etappen","📍 Stages"],
    ["x_placement_title","🎯 Placement Test — اختبار تحديد المستوى","🎯 Placement Test — Einstufungstest","🎯 Placement Test — level check"],
    ["x_placement_sub","12 سؤالًا في المفردات والقواعد والقراءة.","12 Fragen zu Wortschatz, Grammatik und Lesen.","12 questions on vocabulary, grammar and reading."],
    ["x_final_title","10 أسئلة متنوعة (اختيارات + صح/خطأ + أداة). النجاح من 70%.","10 gemischte Fragen (Multiple Choice + richtig/falsch + Artikel). Bestehen ab 70%.","10 mixed questions (multiple choice + true/false + article). Pass mark 70%."],
    ["x_start_final","ابدأ الاختبار النهائي 🏁","Abschlusstest starten 🏁","Start final test 🏁"],
    ["x_grammar_map_a1","📐 خريطة قواعد A1","📐 A1-Grammatikkarte","📐 A1 grammar map"],
    ["x_level_rail","🗺️ رحلة المستويات A1 → B2","🗺️ Stufenreise A1 → B2","🗺️ Level journey A1 → B2"],
    ["x_level_map_a2b2","🗺️ خارطة A2–B2","🗺️ Karte A2–B2","🗺️ A2–B2 map"],
    ["x_level_map_sub","كل مستوى: كلمات + قواعد + استماع + تحدّث + اختبار.","Jede Stufe: Wörter + Grammatik + Hören + Sprechen + Test.","Each level: words + grammar + listening + speaking + test."],

    /* World */
    ["x_world_title","🗺️ خريطة ألمانيا التفاعلية","🗺️ Interaktive Deutschlandkarte","🗺️ Interactive map of Germany"],
    ["x_world_sub","أكمل منطقة لتفتح التالية. كل منطقة: درس + كلمات + لعبة + زعيم.","Schließe eine Region ab, um die nächste freizuschalten. Jede Region: Lektion + Wörter + Spiel + Boss.","Complete a region to unlock the next. Each region: lesson + words + game + boss."],

    /* Games */
    ["x_games_pick_level","🎮 اختر المستوى أولًا","🎮 Wähle zuerst die Stufe","🎮 Choose a level first"],
    ["x_games_mood","مزاج اليوم: 🙂 • 🪙 0 • العب وتعلّم واكسب XP وCoins حقيقية.","Tagesstimmung: 🙂 • 🪙 0 • Spiele, lerne und verdiene echte XP und Coins.","Today's mood: 🙂 • 🪙 0 • Play, learn and earn real XP and coins."],
    ["x_games_mood_btn","😴🙂🔥 مزاجي","😴🙂🔥 Meine Stimmung","😴🙂🔥 My mood"],
    ["x_daily_challenge","⚡ التحدي اليومي","⚡ Tägliche Herausforderung","⚡ Daily challenge"],
    ["x_stats_btn","📊 إحصائياتي","📊 Meine Statistik","📊 My stats"],
    ["x_game_article","der/die/das بسرعة مع Combo","der/die/das schnell mit Combo","der/die/das fast with combo"],
    ["x_game_word_time","كلمة ضد الوقت","Wort gegen Zeit","Word against time"],
    ["x_game_order","رتّب الجملة","Satz ordnen","Order the sentence"],
    ["x_game_match","طابق الأزواج","Paare zuordnen","Match the pairs"],
    ["x_game_fill","أكمل الفراغ","Lücke füllen","Fill the gap"],
    ["x_game_truefalse","صح أم خطأ مع السبب","Richtig oder falsch mit Begründung","True or false with reason"],
    ["x_game_60s","60 ثانية","60 Sekunden","60 seconds"],
    ["x_game_heard","ماذا سمعت؟","Was hast du gehört?","What did you hear?"],
    ["x_game_find_error","اكتشف الخطأ","Finde den Fehler","Find the error"],
    ["x_game_monster","اهزم الوحش","Besiege das Monster","Defeat the monster"],
    ["x_game_what","ما هذه؟","Was ist das?","What is this?"],
    ["x_game_song","أكمل الأغنية","Ergänze das Lied","Complete the song"],
    ["x_game_battle","معركة ضد خصم + Boss","Kampf gegen Gegner + Boss","Battle against an opponent + boss"],
    ["x_game_bomb","فك القنبلة قبل الوقت","Entschärfe die Bombe rechtzeitig","Defuse the bomb in time"],
    ["x_game_case","قضية تفاعلية بالقصص","Interaktiver Fall mit Geschichten","Interactive story case"],
    ["x_game_seller","بائع في متجر ألماني","Verkäufer in einem deutschen Laden","Shop assistant in a German store"],
    ["x_game_run","اجري بالكلمات الصحيحة","Laufe mit den richtigen Wörtern","Run with the right words"],
    ["x_game_mixed_label","🗝️ مختلط","🗝️ Gemischt","🗝️ Mixed"],
    ["x_daily_title_date","⚡ التحدي اليومي — 2026-12-03","⚡ Tägliche Herausforderung — 2026-12-03","⚡ Daily challenge — 2026-12-03"],
    ["x_daily_sub","10 أسئلة مختارة لك اليوم من نقاط ضعفك والمراجعة.","10 Fragen, heute aus deinen Schwächen und Wiederholungen ausgewählt.","10 questions selected today from your weak points and reviews."],
    ["x_start_challenge","ابدأ التحدي 🚀","Herausforderung starten 🚀","Start challenge 🚀"],
    ["x_challenge_mix","كل مرة ترتيب وأنواع مختلفة • حسب مستواك","Jedes Mal andere Reihenfolge und Typen • passend zu deiner Stufe","Different order and types each time • based on your level"],

    /* Achievements */
    ["x_ach_title","🏆 الإنجازات","🏆 Erfolge","🏆 Achievements"],
    ["x_ach_first_word","احفظ أول كلمة","Speichere das erste Wort","Save your first word"],
    ["x_ach_100_words","احفظ 100 كلمة","Speichere 100 Wörter","Save 100 words"],
    ["x_ach_500_words","احفظ 500 كلمة","Speichere 500 Wörter","Save 500 words"],
    ["x_ach_streak7","Streak لمدة 7 أيام","7 Tage Streak","7-day streak"],
    ["x_ach_streak30","Streak لمدة 30 يوم","30 Tage Streak","30-day streak"],
    ["x_ach_10_tests","أكمل 10 اختبارات","Schließe 10 Tests ab","Complete 10 tests"],
    ["x_ach_acc90","نسبة نجاح 90%+","Erfolgsquote 90 %+","90%+ success rate"],
    ["x_ach_10_grammar","أتمم 10 دروس قواعد","Schließe 10 Grammatiklektionen ab","Complete 10 grammar lessons"],
    ["x_ach_10_listen","أكمل 10 تمارين استماع","Schließe 10 Hörübungen ab","Complete 10 listening exercises"],
    ["x_ach_5_speak","أكمل 5 تمارين تحدث","Schließe 5 Sprechübungen ab","Complete 5 speaking exercises"],
    ["x_ach_final","اجتز الاختبار النهائي","Bestehe den Abschlusstest","Pass the final test"],
    ["x_ach_not_done","لم يتم","Nicht erreicht","Not achieved"],
    ["x_ach_50_articles","50 إجابة أدوات صحيحة","50 richtige Artikel-Antworten","50 correct article answers"],
    ["x_ach_20_listen","20 تمرين استماع","20 Hörübungen","20 listening exercises"],
    ["x_ach_10_speak","10 جلسات تحدث","10 Sprechsitzungen","10 speaking sessions"],
    ["x_ach_streak14","14 يوم Streak","14 Tage Streak","14-day streak"],
    ["x_ach_fix50","صحح 50 خطأ","Korrigiere 50 Fehler","Fix 50 mistakes"],
    ["x_ach_combo10","كومبو 10","Combo 10","Combo 10"],
    ["x_ach_xp10000","اجمع 10000 XP","Sammle 10.000 XP","Collect 10,000 XP"],
    ["x_ach_play100","العب 100 لعبة","Spiele 100 Spiele","Play 100 games"],
    ["x_ach_100_tests","100 اختبار ودرس","100 Tests und Lektionen","100 tests and lessons"],
    ["x_ach_survive","أكمل مسار البقاء","Schließe den Survival-Pfad ab","Complete the survival path"],
    ["x_ach_talks","محادثات","Gespräche","Conversations"],
    ["x_ach_first_mission","أكمل أول مهمة","Schließe die erste Mission ab","Complete the first mission"],
    ["x_ach_supermarket","أكمل مهام السوبرماركت","Schließe die Supermarkt-Missionen ab","Complete the supermarket missions"],
    ["x_ach_restaurant","أكمل مهام المطعم","Schließe die Restaurant-Missionen ab","Complete the restaurant missions"],
    ["x_ach_station","أكمل مهام المحطة","Schließe die Bahnhofs-Missionen ab","Complete the station missions"],
    ["x_ach_hotel","أكمل مهام الفندق","Schließe die Hotel-Missionen ab","Complete the hotel missions"],
    ["x_ach_bank","أكمل مهام البنك","Schließe die Bank-Missionen ab","Complete the bank missions"],
    ["x_ach_interview","أكمل مهام المقابلة","Schließe die Interview-Missionen ab","Complete the interview missions"],
    ["x_ach_job","أكمل مهام المهنة","Schließe die Berufs-Missionen ab","Complete the job missions"],
    ["x_ach_6_stamps","6 أختام","6 Stempel","6 stamps"],
    ["x_ach_12_stamps","12 ختمًا","12 Stempel","12 stamps"],

    /* Profile / Me / Analytics */
    ["x_beginner","مبتدئ","Anfänger","Beginner"],
    ["x_me_xp","⭐ 0 XP • 🪙 0 • 🔥 0 يوم","⭐ 0 XP • 🪙 0 • 🔥 0 Tage","⭐ 0 XP • 🪙 0 • 🔥 0 days"],
    ["x_words_saved_n","كلمات محفوظة: 0 / 3307","Gespeicherte Wörter: 0 / 3307","Saved words: 0 / 3307"],
    ["x_titles_n","الألقاب (1/5):","Titel (1/5):","Titles (1/5):"],
    ["x_titles_line","✅ مبتدئ (0 XP) • 🔒 متعلم نشيط (200 XP) • 🔒 نجم صاعد (500 XP) • 🔒 بطل ألماني (1000 XP) • 🔒 أسطورة الدويتش (2500 XP)","✅ Anfänger (0 XP) • 🔒 Aktiver Lerner (200 XP) • 🔒 Aufsteigender Stern (500 XP) • 🔒 Deutsch-Champion (1000 XP) • 🔒 Deutsch-Legende (2500 XP)","✅ Beginner (0 XP) • 🔒 Active learner (200 XP) • 🔒 Rising star (500 XP) • 🔒 German champion (1000 XP) • 🔒 German legend (2500 XP)"],
    ["x_rewards","مكافآتي:","Meine Belohnungen:","My rewards:"],
    ["x_rewards_line","ثيمات: — • إطارات: — • ألقاب: —","Themes: — • Rahmen: — • Titel: —","Themes: — • Frames: — • Titles: —"],
    ["x_analytics_empty","لا بيانات كافية بعد — أجب على بعض الأسئلة وسيظهر تقريرك هنا. (قلة البيانات تُعرض كغياب بيانات وليست صفر نشاط.)","Noch nicht genug Daten — beantworte einige Fragen, dann erscheint dein Bericht hier. (Wenig Daten werden als fehlende Daten angezeigt, nicht als Nullaktivität.)","Not enough data yet — answer some questions and your report will appear here. (Little data is shown as missing data, not zero activity.)"],
    ["x_my_progress","📈 تقدمي","📈 Mein Fortschritt","📈 My progress"],
    ["x_need_improve","🎯 تحتاج تحسين","🎯 Verbesserungsbedarf","🎯 Needs improvement"],
    ["x_all_strong","🟢 كل المجالات قوية!","🟢 Alle Bereiche sind stark!","🟢 All areas are strong!"],
    ["x_german_student","طالب ألماني","Deutschlerner","German student"],
    ["x_level1_beginner","المستوى 1 • Anfänger","Stufe 1 • Anfänger","Level 1 • Beginner"],
    ["x_profile_words","📚 كلمات: 0/3307","📚 Wörter: 0/3307","📚 Words: 0/3307"],
    ["x_profile_ach","🏆 إنجازات: 0/31","🏆 Erfolge: 0/31","🏆 Achievements: 0/31"],
    ["x_profile_tests","📝 اختبارات: 0","📝 Tests: 0","📝 Tests: 0"],
    ["x_latest_ach","🏆 أحدث الإنجازات","🏆 Neueste Erfolge","🏆 Latest achievements"],

    /* Settings / offline */
    ["x_sunday","الأحد","Sonntag","Sunday"],
    ["x_monday","الاثنين","Montag","Monday"],
    ["x_tuesday","الثلاثاء","Dienstag","Tuesday"],
    ["x_wednesday","الأربعاء","Mittwoch","Wednesday"],
    ["x_thursday","الخميس","Donnerstag","Thursday"],
    ["x_friday","الجمعة","Freitag","Friday"],
    ["x_saturday","السبت","Samstag","Saturday"],
    ["x_offline_content","📴 المحتوى دون اتصال","📴 Offline-Inhalt","📴 Offline content"],
    ["x_offline_online","🟢 متصل. الملفات الأساسية محفوظة: 4/4","🟢 Online. Kerndateien gespeichert: 4/4","🟢 Online. Core files cached: 4/4"],
    ["x_offline_note","الدروس والكلمات والقواعد والبطاقات والاختبارات المحلية تعمل دون إنترنت. الميزات الشبكية (مزامنة السيرفر إن وُجدت، أصوات) تحتاج اتصالًا.","Lektionen, Wörter, Grammatik, Karten und lokale Tests funktionieren offline. Netzwerkfunktionen (Server-Synchronisierung, falls vorhanden, Stimmen) benötigen eine Verbindung.","Lessons, words, grammar, cards and local tests work offline. Network features (server sync if available, voices) need a connection."],
    ["x_refresh_status","🔄 تحديث الحالة","🔄 Status aktualisieren","🔄 Refresh status"],

    /* Labs */
    ["x_shadow_title","🎙️ Shadowing Lab — تقليد النطق","🎙️ Shadowing Lab — Aussprache nachsprechen","🎙️ Shadowing Lab — imitate pronunciation"],
    ["x_shadow_sub","اسمع 🔄 قلّد 🎤 قارن النتيجة — 0 محاولة • أفضل 0% • متقن 0","Hören 🔄 Nachsprechen 🎤 Ergebnis vergleichen — 0 Versuche • Bestwert 0 % • gemeistert 0","Listen 🔄 Imitate 🎤 Compare result — 0 attempts • best 0% • mastered 0"],
    ["x_item_n","عنصر 1 / 6","Element 1 / 6","Item 1 / 6"],
    ["x_hear_sentence","🔊 اسمع الجملة","🔊 Satz anhören","🔊 Hear the sentence"],
    ["x_start_shadow","🎤 ابدأ التقليد","🎤 Nachsprechen starten","🎤 Start imitating"],
    ["x_shadow_hint","اضغط \"ابدأ التقليد\" ثم انطق الجملة بصوت واضح.","Klicke auf \"Nachsprechen starten\" und sprich den Satz deutlich aus.","Click \"Start imitating\" and say the sentence clearly."],
    ["x_writing_title","✍️ Writing Lab — مختبر الكتابة","✍️ Writing Lab — Schreibwerkstatt","✍️ Writing Lab"],
    ["x_writing_sub","اكتب بالألمانية 📝 صحّح 🧠 حسّن — مكتمل 0 • أفضل 0%","Schreibe auf Deutsch 📝 korrigiere 🧠 verbessere — abgeschlossen 0 • Bestwert 0 %","Write in German 📝 correct 🧠 improve — completed 0 • best 0%"],
    ["x_wr_situation","📝 موقف","📝 Situation","📝 Situation"],
    ["x_wr_letter","💌 رسالة","💌 Brief","💌 Letter"],
    ["x_wr_desc","🖼️ وصف","🖼️ Beschreibung","🖼️ Description"],
    ["x_wr_build","🧩 بناء","🧩 Aufbau","🧩 Build"],
    ["x_wr_from_situation","📝 كتابة من موقف","📝 Schreiben aus einer Situation","📝 Writing from a situation"],
    ["x_wr_prompt","تريد حجز موعد عند الطبيب. اكتب جملتين بالألمانية.","Du möchtest einen Arzttermin vereinbaren. Schreibe zwei Sätze auf Deutsch.","You want to book a doctor's appointment. Write two sentences in German."],
    ["x_wr_save","💾 حفظ مسودة","💾 Entwurf speichern","💾 Save draft"],
    ["x_wr_retry","🔁 حاول مجددًا","🔁 Erneut versuchen","🔁 Try again"],
    ["x_wr_next","المهمة التالية ⏭","Nächste Aufgabe ⏭","Next task ⏭"],
    ["x_dict_title","👂 Dictation — الإملاء السمعي","👂 Dictation — Hördiktat","👂 Dictation — listening spelling"],
    ["x_dict_sub","اسمع 🔊 اكتب ما سمعت ✍️ — 0 محاولة • أفضل 0% • متقن 0","Hören 🔊 schreibe, was du hörst ✍️ — 0 Versuche • Bestwert 0 % • gemeistert 0","Listen 🔊 write what you hear ✍️ — 0 attempts • best 0% • mastered 0"],
    ["x_dict_sentence_n","جملة 1 / 16 • المستوى A1","Satz 1 / 16 • Niveau A1","Sentence 1 / 16 • Level A1"],
    ["x_dict_hint","🔊 استمع جيدًا — الجملة مخفية حتى تجيب.","🔊 Hör gut zu — der Satz bleibt verborgen, bis du antwortest.","🔊 Listen carefully — the sentence is hidden until you answer."],
    ["x_play","🔊 تشغيل","🔊 Abspielen","🔊 Play"],
    ["x_slower","🐢 أبطأ","🐢 Langsamer","🐢 Slower"],
    ["x_replay","🔁 إعادة التشغيل","🔁 Erneut abspielen","🔁 Replay"],
    ["x_dict_retry","🔁 محاولة جديدة","🔁 Neuer Versuch","🔁 New attempt"],
    ["x_lislab_sub","5 أنواع • 10 أسئلة • سرعات متعددة","5 Typen • 10 Fragen • mehrere Geschwindigkeiten","5 types • 10 questions • multiple speeds"],
    ["x_speed","السرعة:","Geschwindigkeit:","Speed:"],
    ["x_labs_title","🧪 المختبر","🧪 Labor","🧪 Lab"],
    ["x_labs_listen","🎧 استماع","🎧 Hören","🎧 Listening"],
    ["x_labs_speak","🗣️ تحدث","🗣️ Sprechen","🗣️ Speaking"],
    ["x_exercise_n","تمرين 1/5","Übung 1/5","Exercise 1/5"],
    ["x_choose_meaning","اختر المعنى:","Wähle die Bedeutung:","Choose the meaning:"],
    ["x_choose_level_start","اختر مستواك ثم ابدأ تدريبًا فوريًا بمحتواه.","Wähle deine Stufe und starte sofort ein Training mit passendem Inhalt.","Choose your level and start instant practice with its content."],
    ["x_level_practice","🤖 تدريب حسب المستوى","🤖 Training nach Stufe","🤖 Practice by level"],

    /* Tutor / practice / roadmap / review */
    ["x_tutor_title","🤖 AI German Tutor (محلي)","🤖 KI-Deutsch-Tutor (lokal)","🤖 AI German Tutor (local)"],
    ["x_tutor_sub","مساعد يعمل داخل جهازك. للأوضاع المتقدمة يمكن ربط API لاحقًا بدون مفاتيح في الواجهة.","Ein Assistent, der auf deinem Gerät läuft. Für fortgeschrittene Modi kann später eine API ohne Schlüssel in der Oberfläche angebunden werden.","An assistant that runs on your device. Advanced modes can later connect an API without keys in the interface."],
    ["x_tutor_correct","تصحيح","Korrigieren","Correct"],
    ["x_tutor_translate","ترجمة","Übersetzen","Translate"],
    ["x_tutor_word","كلمة","Wort","Word"],
    ["x_tutor_chat","محادثة","Gespräch","Conversation"],
    ["x_tutor_explain","اشرح","Erklären","Explain"],
    ["x_tutor_examples","أمثلة","Beispiele","Examples"],
    ["x_send","إرسال ➤","Senden ➤","Send ➤"],
    ["x_last_chats","📜 آخر المحادثات","📜 Letzte Gespräche","📜 Recent conversations"],
    ["x_nothing_yet","لا شيء بعد.","Noch nichts.","Nothing yet."],
    ["x_smart_title","🎯 تدريب ذكي — محرك متنوع","🎯 Smart-Training — vielseitige Engine","🎯 Smart practice — varied engine"],
    ["x_smart_sub","20 نوع سؤال • صعوبة تدريجية • يتكيف مع أخطائك • الجلسة 10 أسئلة","20 Fragetypen • steigende Schwierigkeit • passt sich deinen Fehlern an • Sitzung mit 10 Fragen","20 question types • gradual difficulty • adapts to your mistakes • 10-question session"],
    ["x_chapters_colon","الكبيتلات:","Kapitel:","Chapters:"],
    ["x_start_session","ابدأ الجلسة 🚀","Sitzung starten 🚀","Start session 🚀"],
    ["x_roadmap_a2b2","🗺️ خارطة A2–B2","🗺️ Karte A2–B2","🗺️ A2–B2 map"],
    ["x_review_today_n","🧠 مراجعة اليوم (0)","🧠 Heutige Wiederholung (0)","🧠 Today's review (0)"],
    ["x_review_sorted","مرتبة ذكيًا: الأكثر خطأ أولًا.","Clever sortiert: die fehlerhaftesten zuerst.","Smartly sorted: most-missed first."],
    ["x_start_review","ابدأ المراجعة 🚀","Wiederholung starten 🚀","Start review 🚀"],
    ["x_mistakes_empty","الكلمات التي تخطئ فيها أثناء الاختبارات ستظهر هنا.","Wörter, bei denen du in Tests Fehler machst, erscheinen hier.","Words you get wrong in tests will appear here."],

    /* Challenges, error replay, find-error */
    ["x_finderr_hint","أمامك جملة ألمانية فيها خطأ واحد فقط — اكتشفه بنفسك 🔍","Du siehst einen deutschen Satz mit genau einem Fehler — finde ihn selbst 🔍","You see a German sentence with exactly one error — find it yourself 🔍"],
    ["x_finderr_tap","اضغط على الكلمة التي تعتقد أنها خطأ.","Klicke auf das Wort, das du für falsch hältst.","Tap the word you think is wrong."],
    ["x_step_find_error","جملة 1/8 • 🟡 A2 • الخطوة 1 من 2: جد الخطأ 🕵️","Satz 1/8 • 🟡 A2 • Schritt 1 von 2: Finde den Fehler 🕵️","Sentence 1/8 • 🟡 A2 • Step 1 of 2: Find the error 🕵️"],
    ["x_skip","تخطي ⏭","Überspringen ⏭","Skip ⏭"],
    ["x_erreplay_title","🧠 Error Replay — أخطائي","🧠 Error Replay — meine Fehler","🧠 Error Replay — my mistakes"],
    ["x_erreplay_sub","نحوّل أخطاءك لتدريب جديد (سؤال مختلف بنفس المهارة) — مكتمل 0 • أفضل 0%","Wir verwandeln deine Fehler in neues Training (andere Frage, gleiche Fähigkeit) — abgeschlossen 0 • Bestwert 0 %","We turn your mistakes into new practice (different question, same skill) — completed 0 • best 0%"],
    ["x_no_weak_saved","🟢 لا نقاط ضعف مسجلة — واصل التدريب!","🟢 Keine Schwächen erfasst — trainiere weiter!","🟢 No weak points recorded — keep practising!"],
    ["x_train_weakest","🎯 درّبني على أضعف نقطة","🎯 Trainiere meine schwächste Stelle","🎯 Train my weakest point"],
    ["x_choose_skill","اختر مهارة:","Wähle eine Fähigkeit:","Choose a skill:"],
    ["x_confusion_title","⚠️ Confusion Trainer — التباسات شائعة","⚠️ Confusion Trainer — häufige Verwechslungen","⚠️ Confusion Trainer — common confusions"],
    ["x_confusion_sub","تدريب مركّز على زوج واحد فقط — بدون أسئلة دخيلة.","Gezieltes Training für genau ein Paar — ohne fremde Fragen.","Focused practice on one pair only — no unrelated questions."],

    /* Career */
    ["x_career_title","🧭 المسار المهني","🧭 Berufsweg","🧭 Career path"],
    ["x_career_sub","A1 أساس عام ← A2 ← لغة يومية ← الأوسبيلدونغ ← تمريض تمهيدي. المراحل المتقدمة موسومة «لاحقًا».","A1 Allgemeine Grundlage ← A2 ← Alltagssprache ← Ausbildung ← Pflege (Einstieg). Fortgeschrittene Phasen sind als „später“ markiert.","A1 general foundation ← A2 ← everyday language ← Ausbildung ← introductory nursing. Advanced stages are marked \"later\"."],
    ["x_ausbildung_path","🎓 طريق الأوسبيلدونغ","🎓 Weg zur Ausbildung","🎓 Path to Ausbildung"],
    ["x_ausbildung_desc","تحضير عملي للأوسبيلدونغ باللغة البسيطة: ما هو، كيف تعرّف بنفسك، أسئلة تدريبية للمقابلة، وفهم يوم العمل. إتمام هذا المسار","Praktische Vorbereitung auf die Ausbildung in einfacher Sprache: Was ist das, wie stellst du dich vor, Übungsfragen fürs Interview und den Arbeitsalltag verstehen. Abschluss dieses Wegs","Practical preparation for Ausbildung in simple language: what it is, how to introduce yourself, practice interview questions and understanding the workday. Completing this path"],
    ["x_ausbildung_req","📌 المتطلبات: أساس A1 (الكلمات والأدوات der/die/das وتصريف ich/du/er). كل وحدة تذكّرك بالقاعدة المرتبطة.","📌 Voraussetzungen: A1-Grundlage (Wörter, Artikel der/die/das und Konjugation ich/du/er). Jede Einheit erinnert an die passende Regel.","📌 Requirements: A1 foundation (words, der/die/das articles and ich/du/er conjugation). Each unit reminds you of the related rule."],
    ["x_ausbildung_what","📘 ما هو الأوسبيلدونغ؟","📘 Was ist die Ausbildung?","📘 What is Ausbildung?"],
    ["x_ausbildung_intro","📘 عرّف بنفسك باحتراف","📘 Professionell vorstellen","📘 Introduce yourself professionally"],
    ["x_ausbildung_interview","📘 أسئلة المقابلة — تدريب","📘 Interviewfragen — Training","📘 Interview questions — practice"],
    ["x_ausbildung_day","📘 يوم العمل: المواعيد والتعليمات","📘 Arbeitstag: Termine und Anweisungen","📘 Workday: appointments and instructions"],
    ["x_nursing_title","🏥 ألماني التمريض (تمهيدي)","🏥 Pflege-Deutsch (Einstieg)","🏥 Nursing German (introductory)"],
    ["x_nursing_tag","A2 (تمهيدي)","A2 (Einstieg)","A2 (introductory)"],
    ["x_nursing_desc","لغة التمريض الأساسية للمبتدئين: الجسم والأعراض، المواعيد، النظافة، والحديث المهذب مع المرضى. هذا المحتوى لغوي فقط وليس ت","Grundlegende Pflegesprache für Anfänger: Körper und Symptome, Termine, Hygiene und höfliche Kommunikation mit Patienten. Dieser Inhalt ist rein sprachlich und nicht t","Basic nursing language for beginners: body and symptoms, appointments, hygiene and polite communication with patients. This content is language-only and not t"],
    ["x_nursing_req","📌 المتطلبات: أساس A1 كامل + يُفضّل إتمام مسار الأوسبيلدونغ أولًا. المصطلحات المتقدمة موسومة بوضوح كمرحلة لاحقة.","📌 Voraussetzungen: vollständige A1-Grundlage + idealerweise zuerst den Ausbildung-Weg abschließen. Fortgeschrittene Begriffe sind klar als spätere Phase markiert.","📌 Requirements: complete A1 foundation + preferably finish the Ausbildung path first. Advanced terms are clearly marked as a later stage."],
    ["x_nursing_body","📘 الجسم والأعراض الشائعة","📘 Körper und häufige Symptome","📘 Body and common symptoms"],
    ["x_nursing_time","📘 المواعيد والوقت","📘 Termine und Zeit","📘 Appointments and time"],
    ["x_nursing_hygiene","📘 النظافة والعناية اليومية","📘 Hygiene und tägliche Pflege","📘 Hygiene and daily care"],
    ["x_nursing_patients","📘 التحدث مع المرضى بلطف","📘 Freundlich mit Patienten sprechen","📘 Speaking kindly with patients"],

    /* Situations / stories headings */
    ["x_situations_title","🎬 German Situations — مواقف ألمانية","🎬 German Situations — deutsche Situationen","🎬 German Situations — German scenarios"],
    ["x_situations_enter","ادخل موقفًا حقيقيًا 🗣️ اختياراتك تغيّر الأحداث — مكتمل 0/8","Betritt eine echte Situation 🗣️ deine Entscheidungen verändern den Verlauf — abgeschlossen 0/8","Enter a real situation 🗣️ your choices change the story — completed 0/8"],
    ["x_at_station","🚆 في المحطة","🚆 Am Bahnhof","🚆 At the station"],
    ["x_stories_title","📖 قصص A1 (Easy → Normal → Challenge)","📖 A1-Geschichten (Easy → Normal → Challenge)","📖 A1 stories (Easy → Normal → Challenge)"],
    ["x_stories_sub","اقرأ واستمع وأجب — كل قصة 8 أجزاء + اختبار نهائي.","Lies, höre und antworte — jede Geschichte hat 8 Teile + Abschlusstest.","Read, listen and answer — each story has 8 parts + final test."],
    ["x_detective_title","🎧 محقق الاستماع","🎧 Hör-Detektiv","🎧 Listening detective"],
    ["x_detective_sub","استمع للحوار وأجب: من؟ أين؟ ماذا؟ متى؟","Höre den Dialog und antworte: Wer? Wo? Was? Wann?","Listen to the dialogue and answer: who? where? what? when?"],
    ["x_start_detective","ابدأ التحقيق 🕵️","Ermittlung starten 🕵️","Start the investigation 🕵️"],
    ["x_interactive_title","🎭 قصص تفاعلية — قراراتك تغيّر الأحداث","🎭 Interaktive Geschichten — deine Entscheidungen verändern den Verlauf","🎭 Interactive stories — your choices change the story"],
    ["x_graded_reading","📖 نصوص القراءة المتدرجة","📖 Graded reading texts","📖 Graded reading texts"],
    ["x_graded_sub","اقرأ النص ثم أجب — الترجمة مخفية حتى تحاول.","Lies den Text und antworte — die Übersetzung bleibt verborgen, bis du es versuchst.","Read the text and answer — the translation is hidden until you try."],
    ["x_listen_title","🎧 الاستماع","🎧 Hören","🎧 Listening"],
    ["x_listen_sub","استمع ثم أجب. النطق بصوت ألماني.","Höre zu und antworte. Aussprache mit deutscher Stimme.","Listen, then answer. Pronunciation with a German voice."],
    ["x_slow","🐢 ببطء","🐢 Langsam","🐢 Slowly"],
    ["x_what_heard","ما معنى ما سمعت؟","Was bedeutet das Gehörte?","What did you hear?"],
    ["x_listen_level","🎧 استماع حسب المستوى (A2–B2)","🎧 Hören nach Stufe (A2–B2)","🎧 Listening by level (A2–B2)"],
    ["x_listen_level_sub","استمع 🔊 ثم أجب — النص يظهر بعد المحاولة.","Höre 🔊 und antworte — der Text erscheint nach dem Versuch.","Listen 🔊 then answer — the text appears after your attempt."],
    ["x_speak_title","🎤 التحدث","🎤 Sprechen","🎤 Speaking"],
    ["x_speak_sub","تحدث في المايك بالألمانية وسأعرض ما سمعته.","Sprich auf Deutsch ins Mikrofon — ich zeige dir, was ich gehört habe.","Speak German into the microphone and I'll show what I heard."],
    ["x_hear_question","🔊 اسمع السؤال","🔊 Frage anhören","🔊 Hear the question"],
    ["x_tap_speak","🎙️ اضغط للتحدث","🎙️ Zum Sprechen tippen","🎙️ Tap to speak"],
    ["x_example_answer","مثال إجابة: Ich heiße Ahmed.","Beispielantwort: Ich heiße Ahmed.","Example answer: Ich heiße Ahmed."],
    ["x_speak_level","🎤 تحدّث حسب المستوى (A2–B2)","🎤 Sprechen nach Stufe (A2–B2)","🎤 Speaking by level (A2–B2)"],
    ["x_speak_try_first","حاول بنفسك أولًا — النموذج مخفي حتى تطلب عرضه.","Versuche es zuerst selbst — das Muster bleibt verborgen, bis du es anzeigst.","Try it yourself first — the model stays hidden until you ask for it."],
    ["x_show_more_n","عرض المزيد","Mehr anzeigen","Show more"],

    /* Dashboard / roadmap / achievements / stats chrome (labels only) */
    ["x_ui_lvl_a1","A1 الأساسيات","A1 Grundlagen","A1 Basics"],
    ["x_ui_lvl_a2","A2 الحياة اليومية","A2 Alltag","A2 Daily life"],
    ["x_ui_lvl_b1","B1 الاستقلال","B1 Selbständigkeit","B1 Independence"],
    ["x_ui_lvl_b2","B2 الاحتراف","B2 Fortgeschritten","B2 Advanced"],
    ["x_ui_ach_w1","أول كلمة","Erstes Wort","First word"],
    ["x_ui_ach_w100","100 كلمة","100 Wörter","100 words"],
    ["x_ui_ach_w500","500 كلمة","500 Wörter","500 words"],
    ["x_ui_ach_st7","7 أيام","7 Tage","7 days"],
    ["x_ui_ach_st30","30 يوم","30 Tage","30 days"],
    ["x_ui_ach_q10","المثابر","Ausdauernd","Persistent"],
    ["x_ui_ach_acc90","الدقيق","Präzise","Accurate"],
    ["x_ui_ach_g10","النحوي","Grammatikprofi","Grammar pro"],
    ["x_ui_ach_li10","المستمع","Zuhörer","Listener"],
    ["x_ui_ach_sp5","المتحدث","Sprecher","Speaker"],
    ["x_ui_ach_a1","بطل A1","A1-Held","A1 hero"],
    ["x_ui_stat_vocab","📚 مفردات","📚 Wortschatz","📚 Vocabulary"],
    ["x_ui_stat_grammar","📐 قواعد","📐 Grammatik","📐 Grammar"],
    ["x_ui_stat_reading","📖 قراءة","📖 Lesen","📖 Reading"],
    ["x_ui_stat_review","🔄 مراجعة","🔄 Wiederholung","🔄 Review"],
    ["x_ui_plan_words","📚 كلمات","📚 Wörter","📚 Words"],
    ["x_ui_plan_sents","💬 جمل","💬 Sätze","💬 Sentences"],
    ["x_ui_plan_mins","⏱️ دقائق","⏱️ Minuten","⏱️ Minutes"],
    ["x_ui_fav_empty","لا توجد مفضلة بعد. اضغط ❤️ على أي كلمة!","Noch keine Favoriten. Tippe auf ❤️ bei einem Wort!","No favorites yet. Tap ❤️ on any word!"],
    ["x_ui_difficulty","الصعوبة:","Schwierigkeit:","Difficulty:"],
    ["x_ui_sx_fill","إكمال الفراغ","Lücke füllen","Fill the blank"],
    ["x_ui_sx_order","ترتيب الجملة","Satz ordnen","Order the sentence"],
    ["x_ui_sx_qa","سؤال وجواب","Frage und Antwort","Question and answer"],
    ["x_ui_sx_correct","اختر الصحيحة","Richtige wählen","Choose the correct one"],
    ["x_ui_sx_transform","تحويل الجملة","Satz umformen","Transform the sentence"],
    ["x_ui_sx_sit","المواقف","Situationen","Situations"],
    ["x_ui_off_nocache","⚠️ لا توجد نسخة محفوظة بعد — افتح التطبيق مرة واحدة وأنت متصل.","⚠️ Noch keine gespeicherte Version — öffne die App einmal mit Internetverbindung.","⚠️ No cached version yet — open the app once while online."],
    ["x_ui_off_nostorage","⚠️ التخزين المحلي غير مدعوم في هذا المتصفح.","⚠️ Lokaler Speicher wird in diesem Browser nicht unterstützt.","⚠️ Local storage is not supported in this browser."],
    ["x_ui_off_checkfail","تعذّر فحص التخزين.","Speicherprüfung fehlgeschlagen.","Could not check storage."],

    /* Grammar topic titles (chrome; explanations stay Arabic) */
    ["x_gr_plural","📐 الجمع في الألمانية","📐 Plural im Deutschen","📐 Plural in German"],
    ["x_gr_capital","📐 الحرف الكبير","📐 Großschreibung","📐 Capitalisation"],
    ["x_gr_pronouns","📐 ضمائر الفاعل","📐 Personalpronomen","📐 Subject pronouns"],
    ["x_gr_regular","📐 الأفعال المنتظمة","📐 Regelmäßige Verben","📐 Regular verbs"],
    ["x_gr_irregular","📐 الأفعال الشاذة","📐 Unregelmäßige Verben","📐 Irregular verbs"],
    ["x_gr_greetings","📐 التحيات رسمي/غير رسمي","📐 Begrüßungen formell/informell","📐 Greetings formal/informal"],
    ["x_gr_intro","📐 السؤال عن الاسم والموطن واللغة","📐 Nach Name, Herkunft und Sprache fragen","📐 Asking name, origin and language"],
    ["x_gr_das","📐 das بمعنيين","📐 das mit zwei Bedeutungen","📐 das with two meanings"],
    ["x_gr_country","📐 أدوات البلاد","📐 Artikel bei Ländern","📐 Articles with countries"],
    ["x_gr_weekdays","📐 أيام الأسبوع","📐 Wochentage","📐 Days of the week"],
    ["x_gr_known","📐 المعرفة والنكرة","📐 Bestimmt und unbestimmt","📐 Definite and indefinite"],
    ["x_gr_kein","📐 النفي kein / keine","📐 Negation kein / keine","📐 Negation kein / keine"],
    ["x_gr_imperative","📐 الأمر الرسمي","📐 Formelle Imperative","📐 Formal imperatives"],
    ["x_gr_verb2","📐 الفعل في المرتبة الثانية","📐 Verb an zweiter Position","📐 Verb in second position"],
    ["x_gr_timeprep","📐 حروف الزمن im / am","📐 Zeitpräpositionen im / am","📐 Time prepositions im / am"],
    ["x_gr_nichtkein","📐 nicht أم kein","📐 nicht oder kein","📐 nicht or kein"],
    ["x_gr_age","📐 السؤال عن العمر","📐 Nach dem Alter fragen","📐 Asking about age"],
    ["x_gr_nominativ","📐 أفعال Nominativ","📐 Verben im Nominativ","📐 Nominative verbs"],
    ["x_gr_akkusativ","📐 ضمائر Akkusativ","📐 Akkusativpronomen","📐 Accusative pronouns"],
    ["x_gr_prices","📐 محادثة الأسعار","📐 Über Preise sprechen","📐 Talking about prices"],
    ["x_gr_possessiv","📐 Possessiv في Nom و Akk","📐 Possessiv im Nom und Akk","📐 Possessive in nominative and accusative"],
    ["x_gr_clock","📐 الساعة رسمي/غير رسمي","📐 Uhrzeit formell/informell","📐 Telling time formal/informal"],
    ["x_gr_apology","📐 الاعتذار والرد","📐 Entschuldigung und Antwort","📐 Apologising and responding"],
    ["x_gr_dativ","📐 Dativ مع mit/bei/aus","📐 Dativ mit mit/bei/aus","📐 Dative with mit/bei/aus"],
    ["x_gr_wennals","📐 wenn und als – الماضي والحاضر","📐 wenn und als – Vergangenheit und Gegenwart","📐 wenn and als – past and present"],

    /* Round 2: chrome rendered into hidden/inactive page DOM (dropdown
       options, status bars, review cards, stats, offline badge). These are
       still user-visible when the page/select/panel is opened, so they must
       localize exactly like visible chrome. Learning content is not here. */
    ["x_offline_badge","📴 دون اتصال — الدروس المحفوظة تعمل","📴 Offline — gespeicherte Lektionen funktionieren","📴 Offline — saved lessons work"],
    ["x_goal_words","كلمات","Wörter","Words"],
    ["x_goal_minutes","دقائق","Minuten","Minutes"],
    ["x_goal_activities","أنشطة","Aktivitäten","Activities"],
    ["x_all_categories","كل التصنيفات","Alle Kategorien","All categories"],
    ["x_all_chapters","كل الكبيتلات","Alle Kapitel","All chapters"],
    ["x_all_chapters_alt","كل الكيبات","Alle Kapitel","All chapters"],
    ["x_cat_common_verbs","Common Verbs • أفعال شائعة","Häufige Verben","Common Verbs"],
    ["x_verb","فعل","Verb","Verb"],
    ["x_due_short","🧠 مستحقة","🧠 Fällig","🧠 Due"],
    ["x_practice_short","🎯 تدريب","🎯 Üben","🎯 Practice"],
    ["x_status_new","🆕 جديدة","🆕 Neu","🆕 New"],
    ["x_status_review","🔁 مراجعة","🔁 Wiederholung","🔁 Review"],
    ["x_status_hard","🔴 صعبة","🔴 Schwer","🔴 Hard"],
    ["x_status_known","✅ محفوظة","✅ Gespeichert","✅ Saved"],
    ["x_status_later","⏳ لاحقًا","⏳ Später","⏳ Later"],
    ["x_know_it","✅ أعرفها","✅ Ich kenne es","✅ I know it"],
    ["x_example","🔊 المثال","🔊 Beispiel","🔊 Example"],
    ["x_test_me","❓ اختبرني","❓ Teste mich","❓ Test me"],
    ["x_all_skills","كل المهارات","Alle Fähigkeiten","All skills"],
    ["x_skill_articles","أدوات التعريف (der/die/das)","Bestimmte Artikel (der/die/das)","Definite articles (der/die/das)"],
    ["x_skill_plural","الجمع (Plural)","Plural","Plural"],
    ["x_skill_negation","التنكير والنفي (ein/kein)","Unbestimmt und Negation (ein/kein)","Indefinite and negation (ein/kein)"],
    ["x_skill_nichtkein","الفرق بين nicht و kein","Unterschied zwischen nicht und kein","Difference between nicht and kein"],
    ["x_skill_personal","الضمائر الشخصية","Personalpronomen","Personal pronouns"],
    ["x_skill_possessive","ضمائر الملكية (mein/dein/...)","Possessivpronomen (mein/dein/...)","Possessive pronouns (mein/dein/...)"],
    ["x_skill_conjugation","تصريف الأفعال","Verbkonjugation","Verb conjugation"],
    ["x_skill_akkusativ","حالة المفعول (Akkusativ)","Akkusativ","Accusative (Akkusativ)"],
    ["x_skill_questions","تكوين الأسئلة","Fragen bilden","Forming questions"],
    ["x_skill_prepositions","حروف الجر","Präpositionen","Prepositions"],
    ["x_skill_vocab","مفردات ومعاني","Wortschatz und Bedeutung","Vocabulary and meaning"],
    ["x_mist_recent","الأخيرة","Neueste","Recent"],
    ["x_mist_frequent","الأكثر تكرارًا","Häufigste","Most frequent"],
    ["x_mist_empty","لا توجد أخطاء — استمر! 🎉","Keine Fehler — weiter so! 🎉","No mistakes — keep going! 🎉"],
    ["x_stat_total_words","إجمالي الكلمات","Wörter insgesamt","Total words"],
    ["x_stat_known","محفوظة","Gespeichert","Saved"],
    ["x_stat_hard","صعبة","Schwer","Hard"],
    ["x_stat_tests","اختبارات","Tests","Tests"],
    ["x_stat_accuracy","نسبة النجاح","Erfolgsquote","Success rate"],
    ["x_stat_study_days","أيام المذاكرة","Lerntage","Study days"],
    ["x_stat_best_streak","أطول Streak","Längster Streak","Longest streak"],
    ["x_day_sat_short","سبت","Samstag","Saturday"],
    ["x_day_sun_short","أحد","Sonntag","Sunday"],
    ["x_day_mon_short","اثنين","Montag","Monday"],
    ["x_day_tue_short","ثلاثاء","Dienstag","Tuesday"],
    ["x_day_wed_short","أربعاء","Mittwoch","Wednesday"],
    ["x_day_thu_short","خميس","Donnerstag","Thursday"],
    ["x_day_fri_short","جمعة","Freitag","Friday"],
    ["x_week_report","📊 التقرير الأسبوعي","📊 Wochenbericht","📊 Weekly report"],
    ["x_week_export","⬇️ تنزيل التقرير (.txt)","⬇️ Bericht herunterladen (.txt)","⬇️ Download report (.txt)"],
    ["x_welcome_words","📚 800+ كلمة","📚 800+ Wörter","📚 800+ words"],
    ["x_welcome_tests","📝 اختبارات","📝 Tests","📝 Tests"],
    ["x_launch_welcome","مرحبًا! 🇩🇪","Willkommen! 🇩🇪","Welcome! 🇩🇪"],
    ["x_launch_journey","رحلتك الألمانية تبدأ هنا.","Deine deutsche Reise beginnt hier.","Your German journey starts here."],
    ["x_launch_start","ابدأ التعلم →","Lernen starten →","Start learning →"],
    ["x_launch_splash_tag","تعلّم الألمانية. اصنع مستقبلك.","Deutsch lernen. Zukunft gestalten.","Learn German. Master your future."]
  ];

  /* exact Arabic -> key index (whitespace normalised) */
  var IDX={};
  for(var i=0;i<T.length;i++){
    IDX[String(T[i][1]).replace(/\s+/g," ").trim()]=T[i][0];
    /* register in the existing dictionaries (same architecture) */
    try{
      I18N.ar[T[i][0]]=T[i][1];
      I18N.de[T[i][0]]=T[i][2];
      I18N.en[T[i][0]]=T[i][3];
    }catch(e){}
  }
  /* Dynamic counters and generated labels: [regex, de, en]. $1..$n keep values. */
  var RULES=[
    [/^(\d+) \/ (\d+) كلمة محفوظة$/, "$1 / $2 Wörter gespeichert", "$1 / $2 words saved"],
    [/^(\d+) \/ (\d+) درسًا$/, "$1 / $2 Lektionen", "$1 / $2 lessons"],
    [/^(\d+) \/ (\d+) تمرينًا$/, "$1 / $2 Übungen", "$1 / $2 exercises"],
    [/^(\d+) اختبارًا$/, "$1 Tests", "$1 tests"],
    [/^(\d+) \/ (\d+) كلمات$/, "$1 / $2 Wörter", "$1 / $2 words"],
    [/^(\d+) \/ (\d+) كلمة$/, "$1 / $2 Wörter", "$1 / $2 words"],
    [/^(\d+) \/ (\d+) كلمة \(([\d.]+)%\)$/, "$1 / $2 Wörter ($3 %)", "$1 / $2 words ($3%)"],
    [/^(\d+) \/ (\d+) كلمة(?: محفوظة)?$/, "$1 / $2 Wörter", "$1 / $2 words"],
    [/^📚 كلمات ([A-B][12])$/, "📚 Wörter $1", "📚 $1 words"],
    [/^📝 اختبار ([A-B][12])$/, "📝 Test $1", "📝 $1 test"],
    [/^(\d+)\s*\/\s*(\d+) كلمة(?: • (\d+) قاعدة)?(?: • (\d+) جملة • استماع وتحدّث ومواقف)?$/, function(m){return m[3]?m[1]+"/"+m[2]+" Wörter • "+m[3]+" Regeln"+(m[4]?" • "+m[4]+" Sätze • Hören, Sprechen und Situationen":""):m[1]+"/"+m[2]+" Wörter";}, function(m){return m[3]?m[1]+"/"+m[2]+" words • "+m[3]+" rules"+(m[4]?" • "+m[4]+" sentences • listening, speaking and situations":""):m[1]+"/"+m[2]+" words";}],
    [/^📚 درس • 📖 (\d+)\/(\d+) • 🎮 —$/, "📚 Lektion • 📖 $1/$2 • 🎮 —", "📚 Lesson • 📖 $1/$2 • 🎮 —"],
    [/^محاولات (\d+) • أفضل ([\d.]+)% • متقن (\d+)$/, "Versuche $1 • Bestwert $2 % • gemeistert $3", "Attempts $1 • best $2% • mastered $3"],
    [/^مكتمل (\d+) • أفضل ([\d.]+)%$/, "Abgeschlossen $1 • Bestwert $2 %", "Completed $1 • best $2%"],
    [/^مكتمل ([\d]+)\/([\d]+)$/, "Abgeschlossen $1/$2", "Completed $1/$2"],
    [/^تدريبات (\d+) • أفضل ([\d.]+)%$/, "Übungen $1 • Bestwert $2 %", "Drills $1 • best $2%"],
    [/^التقدم الإجمالي: (\d+)%$/, "Gesamtfortschritt: $1 %", "Overall progress: $1%"],
    [/^(\d+) \/ (\d+) تمرينًا • 🔒 Locked$/, "$1 / $2 Übungen • 🔒 Gesperrt", "$1 / $2 exercises • 🔒 Locked"],
    [/^(\d+) \/ (\d+) كلمة محفوظة • 🔒 Locked$/, "$1 / $2 Wörter gespeichert • 🔒 Gesperrt", "$1 / $2 words saved • 🔒 Locked"],
    [/^(\d+) \/ (\d+) درسًا • 🔒 Locked$/, "$1 / $2 Lektionen • 🔒 Gesperrt", "$1 / $2 lessons • 🔒 Locked"],
    [/^(\d+) اختبارًا • 🔒 Locked$/, "$1 Tests • 🔒 Gesperrt", "$1 tests • 🔒 Locked"],
    [/^(\d+) \/ (\d+) كلمة • (\d+) قاعدة$/, "$1/$2 Wörter • $3 Regeln", "$1/$2 words • $3 rules"],
    [/^🔔 تنبيهات \((\d+)\)$/, "🔔 Hinweise ($1)", "🔔 Notifications ($1)"],
    [/^📚 كلمات محفوظة: (\d+)\/(\d+)$/, "📚 Gespeicherte Wörter: $1/$2", "📚 Saved words: $1/$2"],
    [/^🧠 راجع (\d+) كلمة مستحقة ←$/, "🧠 $1 fällige Wörter wiederholen ←", "🧠 Review $1 due words ←"],
    [/^📚 مفردات A1: (\d+)\/(\d+) \((\d+)%\)$/, "📚 Wortschatz A1: $1/$2 ($3 %)", "📚 A1 vocabulary: $1/$2 ($3%)"],
    [/^🇩🇪 عالمك: (\d+)% مستكشف$/, "🇩🇪 Deine Welt: $1 % erkundet", "🇩🇪 Your world: $1% explored"],
    [/^مهام: (\d+)\/(\d+) • €([\d.]+) • مهمة اليوم: (⏳|✅)$/, "Missionen: $1/$2 • €$3 • Tagesmission: $4", "Missions: $1/$2 • €$3 • Today's mission: $4"],
    [/^مهام: (\d+)\/(\d+) \(([\d.]+)%\) • €([\d.]+) • ⭐ (\d+)$/, "Missionen: $1/$2 ($3 %) • €$4 • ⭐ $5", "Missions: $1/$2 ($3%) • €$4 • ⭐ $5"],
    [/^🌍 حياتي: يوم (\d+) • €([\d.]+) • مهارات ([\d.]+)%$/, "🌍 Mein Leben: Tag $1 • €$2 • Fähigkeiten $3 %", "🌍 My life: day $1 • €$2 • skills $3%"],
    [/^🎭 مواقف: (\d+)\/(\d+) \(([\d.]+)%\)$/, "🎭 Situationen: $1/$2 ($3 %)", "🎭 Situations: $1/$2 ($3%)"],
    [/^📚 خطتك اليومية مكتملة بنسبة (\d+)%\. نشاط واحد آخر ويكتمل هدفك!$/, "📚 Dein Tagesplan ist zu $1 % erfüllt. Eine Aktivität fehlt noch zu deinem Ziel!", "📚 Your daily plan is $1% complete. One more activity to reach your goal!"],
    [/^([^•]+) • (\d+)\/(\d+) مهام$/, function(m){return trName(m[1])+" • "+m[2]+"/"+m[3]+" Missionen";}, function(m){return trNameEn(m[1])+" • "+m[2]+"/"+m[3]+" missions";}],
    [/^([^•]+) • (\d+) خطوات$/, function(m){return trName(m[1])+" • "+m[2]+" Schritte";}, function(m){return trNameEn(m[1])+" • "+m[2]+" steps";}],
    [/^([^•]+) • 4 خطوات$/, function(m){return trName(m[1])+" • 4 Schritte";}, function(m){return trNameEn(m[1])+" • 4 steps";}],
    [/^([^•]+) • ([^•]+) • A1( 🔒)?$/, function(m){return trName(m[1])+" • "+trName(m[2])+" • A1"+(m[3]||"");}, function(m){return trNameEn(m[1])+" • "+trNameEn(m[2])+" • A1"+(m[3]||"");}],
    [/^([^•]+) • A1$/, function(m){return trName(m[1])+" • A1";}, function(m){return trNameEn(m[1])+" • A1";}],
    [/^([^•]+) • A1 🔒$/, function(m){return trName(m[1])+" • A1 🔒";}, function(m){return trNameEn(m[1])+" • A1 🔒";}],
    [/^A1 Easy • 8 أجزاء$/, "A1 Easy • 8 Teile", "A1 Easy • 8 parts"],
    [/^A1 Normal • 8 أجزاء$/, "A1 Normal • 8 Teile", "A1 Normal • 8 parts"],
    [/^A1 Challenge • 8 أجزاء$/, "A1 Challenge • 8 Teile", "A1 Challenge • 8 parts"],
    [/^تمرين (\d+)\/(\d+)$/, "Übung $1/$2", "Exercise $1/$2"],
    [/^جملة (\d+) \/ (\d+) • المستوى A1$/, "Satz $1 / $2 • Niveau A1", "Sentence $1 / $2 • Level A1"],
    [/^جملة (\d+)\/(\d+) • النوع: (.+)$/, function(m){return "Satz "+m[1]+"/"+m[2]+" • Typ: "+m[3];}, function(m){return "Sentence "+m[1]+"/"+m[2]+" • Type: "+m[3];}],
    [/^جملة (\d+)\/(\d+) • 🟡 A2 • الخطوة 1 من 2: جد الخطأ 🕵️$/, "Satz $1/$2 • 🟡 A2 • Schritt 1 von 2: Finde den Fehler 🕵️", "Sentence $1/$2 • 🟡 A2 • Step 1 of 2: Find the error 🕵️"],
    [/^([A-Za-zÄÖÜäöüß]+) • .+$/, function(m){return catDe(m[1]);}, function(m){return catEn(m[1]);}],
    [/^🚀 (.+) — \d{4}-\d{2}-\d{2}$/, "⚡ Tägliche Herausforderung — $1", "⚡ Daily challenge — $1"],
    [/^ابدأ بـ: (.+)$/, "Beginne mit: $1", "Start with: $1"],
    [/^عرض المزيد \((\d+) ⬇\)$/, "Mehr anzeigen ($1 ⬇)", "Show more ($1 ⬇)"],
    [/^المستوى (\d+) • Anfänger$/, "Stufe $1 • Anfänger", "Level $1 • Beginner"],
    [/^🔥 (\d+) يوم متتالية$/, "🔥 $1 Tage in Folge", "🔥 $1-day streak"],
    [/^(\d+)\. مراجعة اليوم: (\d+) كلمات مستحقة$/, "$1. Heutige Wiederholung: $2 fällige Wörter", "$1. Today's review: $2 due words"],
    [/^(\d+)\. باقي لك (\d+) كلمات لإكمال هدف اليوم$/, "$1. Noch $2 Wörter bis zum Tagesziel", "$1. $2 more words to reach today's goal"],
    [/^(\d+)\. تحدي جديد متنوع 🎯$/, "$1. Neue abwechslungsreiche Herausforderung 🎯", "$1. New varied challenge 🎯"],
    [/^ماذا تعني «(.+)»؟$/, "Was bedeutet „$1“?", "What does “$1” mean?"],
    [/^المهام: (\d+)\/(\d+) \(([\d.]+)%\) • €([\d.]+) • ⭐ (\d+)$/, "Missionen: $1/$2 ($3 %) • €$4 • ⭐ $5", "Missions: $1/$2 ($3%) • €$4 • ⭐ $5"],
    [/^لم يكتمل • 🔒 Locked$/, "Nicht abgeschlossen • 🔒 Gesperrt", "Not completed • 🔒 Locked"],
    [/^✏️ تمارين الجمل: (\d+) • 📚 تدريبات المكتبة: (\d+)$/, "✏️ Satzübungen: $1 • 📚 Bibliotheksübungen: $2", "✏️ Sentence exercises: $1 • 📚 Library drills: $2"],
    [/^الكل: ✏️ (\d+) • 📚 (\d+)$/, "Alle: ✏️ $1 • 📚 $2", "All: ✏️ $1 • 📚 $2"],
    [/^الكل — ✏️ (?:Sentence Exercises|Satzübungen)$/, "Alle — ✏️ Satzübungen", "All — ✏️ sentence exercises"],
    [/^مستواك الحالي: (.+) • لغتك: (.+)$/, function(m){return "Deine Stufe: "+m[1]+" • Deine Sprache: "+langDe(m[2]);}, function(m){return "Your level: "+m[1]+" • Your language: "+langEn(m[2]);}],
    [/^🏆 الإنجازات (\d+)\/(\d+)$/, "🏆 Erfolge $1/$2", "🏆 Achievements $1/$2"],
    [/^جملة (\d+)\/(\d+) • (🟢|🟡) A([12]) • الخطوة 1 من 2: جد الخطأ 🕵️$/, "Satz $1/$2 • $3 A$4 • Schritt 1 von 2: Finde den Fehler 🕵️", "Sentence $1/$2 • $3 A$4 • Step 1 of 2: Find the error 🕵️"],
    [/^(⚡ سرعة|📚 مفردات|🧩 جمل|🧠 ذاكرة|📝 مفردات|🎧 استماع|📐 قواعد|👹 مختلط|🗝️ مختلط|🎲 مختلط|📖 قراءة|💬 محادثة|🔤 كتابة|🚦 مواقف|🗺️ مغامرة) • Stufe: Normal • XP ~(\d+)$/, function(m){return gameCatDe(m[1])+" • Stufe: Normal • XP ~"+m[2];}, function(m){return gameCatEn(m[1])+" • Stufe: Normal • XP ~"+m[2];}],
    [/^تحضير عملي للأوسبيلدونغ.*$/, "Praktische Vorbereitung auf die Ausbildung in einfacher Sprache: Was ist das, wie stellst du dich vor, Übungsfragen fürs Interview und den Arbeitsalltag verstehen. Abschluss dieses Wegs", "Practical preparation for Ausbildung in simple language: what it is, how to introduce yourself, practice interview questions and understanding the workday. Completing this path"],
    [/^لغة التمريض الأساسية للمبتدئين.*$/, "Grundlegende Pflegesprache für Anfänger: Körper und Symptome, Termine, Hygiene und höfliche Kommunikation mit Patienten. Dieser Inhalt ist rein sprachlich und keine medizinische Ausbildung.", "Basic nursing language for beginners: body and symptoms, appointments, hygiene and polite communication with patients. This content is language-only, not medical training."],
    [/^الدروس والكلمات والقواعد والبطاقات والاختبارات المحلية تعمل دون إنترنت.*$/, "Lektionen, Wörter, Grammatik, Karten und lokale Tests funktionieren offline. Netzwerkfunktionen (Server-Synchronisierung, falls vorhanden, Stimmen) benötigen eine Verbindung.", "Lessons, words, grammar, cards and local tests work offline. Network features (server sync if available, voices) need a connection."],
    [/^اربط حسابك الحالي بـ Google.*$/, "Verbinde dein aktuelles Konto mit Google oder gib den Link-Code ein, den dir die Akademie-Verwaltung gegeben hat. Diese Seite erstellt kein neues Konto und löscht deinen Fortschritt nicht.", "Connect your current account with Google or enter the link code given to you by the academy administrator. This page does not create a new account or delete your progress."],
    [/^سجّل الدخول أولًا بحسابك الحالي.*$/, "Melde dich zuerst mit deinem aktuellen Konto an. Danach kannst du Google verbinden oder den Akademie-Code eingeben.", "Sign in first with your current account. After signing in you can connect Google or enter the academy code."],
    [/^(.+) — (\d+) أجزاء$/, function(m){return m[1]+" — "+m[2]+" Teile";}, function(m){return m[1]+" — "+m[2]+" parts";}],
    [/^(\d+) جملة$/, "$1 Sätze", "$1 sentences"],
    [/^(🔒 )?المفردات الأساسية$/, "$1Grundwortschatz", "$1Core vocabulary"],
    [/^(🔒 )?القواعد الأساسية$/, "$1Grundgrammatik", "$1Core grammar"],
    [/^(🔒 )?الاستماع$/, "$1Hören", "$1Listening"],
    [/^(🔒 )?التحدث$/, "$1Sprechen", "$1Speaking"],
    [/^(🔒 )?الاختبار النهائي A1$/, "$1Abschlusstest A1", "$1A1 final test"],
    [/^🔒 مستوى (A[12]|B[12])$/, "🔒 Stufe $1", "🔒 Level $1"],
    [/^🟢 متصل\. الملفات الأساسية محفوظة: (\d+)\/(\d+)$/, "🟢 Online. Kerndateien gespeichert: $1/$2", "🟢 Online. Core files cached: $1/$2"],
    [/^📴 أنت دون اتصال الآن\. الملفات الأساسية محفوظة: (\d+)\/(\d+)$/, "📴 Du bist offline. Kerndateien gespeichert: $1/$2", "📴 You are offline. Core files cached: $1/$2"],
    [/^• التخزين: ([\d.]+) \/ ([\d.]+) MB$/, "• Speicher: $1 / $2 MB", "• Storage: $1 / $2 MB"],
    [/^(\d+) • نشطة: (\d+) • متقنة: (\d+)$/, "$1 • aktiv: $2 • gemeistert: $3", "$1 • active: $2 • mastered: $3"],
    [/^⚡ التحدي اليومي — (\d{4}-\d{2}-\d{2})$/, "⚡ Tägliche Herausforderung — $1", "⚡ Daily challenge — $1"],
    [/^جملة (\d+)\/(\d+) • (🔴|🟢|🟡) (A[12]|B[12]) • الخطوة (\d+) من (\d+): جد الخطأ 🕵️$/, "Satz $1/$2 • $3 $4 • Schritt $5 von $6: Finde den Fehler 🕵️", "Sentence $1/$2 • $3 $4 • Step $5 of $6: Find the error 🕵️"],
    [/^(⚡ سرعة|📚 مفردات|🧩 جمل|🧠 ذاكرة|📝 مفردات|🎧 استماع|📐 قواعد|👹 مختلط|🗝️ مختلط|🎲 مختلط|📖 قراءة|💬 محادثة|🔤 كتابة|🚦 مواقف|🗺️ مغامرة) • (?:Level|Stufe): (Normal|Easy|Hard|Expert) • XP ~(\d+)$/, function(m){return gameCatDe(m[1])+" • Stufe: "+m[2]+" • XP ~"+m[3];}, function(m){return gameCatEn(m[1])+" • Level: "+m[2]+" • XP ~"+m[3];}],
    [/^المستوى (\d+) • (?:Beginner|Anfänger)$/, "Stufe $1 • Anfänger", "Level $1 • Beginner"],

    /* Round 2: dynamic chrome found in hidden/inactive page DOM. */
    [/^(.+?) • (.+?) – مقدمة \((\d+)\)$/, function(m){return m[1]+" • "+m[2]+" ("+m[3]+")";}, function(m){return m[1]+" • "+m[2]+" ("+m[3]+")";}],
    [/^(.+?) • (.+?) – مقدمة$/, function(m){return m[1]+" • "+m[2];}, function(m){return m[1]+" • "+m[2];}],
    [/^⭐ KX • ➕ كلماتي المضافة \((\d+)\)$/, "⭐ KX • ➕ Meine Wörter ($1)", "⭐ KX • ➕ My words ($1)"],
    [/^⭐ KX • ➕ كلماتي المضافة$/, "⭐ KX • ➕ Meine Wörter", "⭐ KX • ➕ My words"],
    [/^متبقي (\d+) • جديد (\d+) • مستحق (\d+) • تم (\d+)$/, "Übrig $1 • Neu $2 • Fällig $3 • Erledigt $4", "$1 left • $2 new • $3 due • $4 done"],
    [/^(\d+) دقيقة$/, "$1 Minute", "$1 minute"],
    [/^(\d+) دقائق$/, "$1 Minuten", "$1 minutes"],
    [/^(\d+) يوم$/, "$1 Tag", "$1 day"],
    [/^(\d+) أيام$/, "$1 Tage", "$1 days"],
    [/^الكل \((\d+)\)$/, "Alle ($1)", "All ($1)"],
    [/^تم إتقانها \((\d+)\)$/, "Gemeistert ($1)", "Mastered ($1)"]
  ];

  var NAME_DE={"البيت":"Zuhause","السوبرماركت":"Supermarkt","المطعم":"Restaurant","محطة القطار":"Bahnhof","البنك":"Bank","الفندق":"Hotel","المستشفى":"Krankenhaus","المدرسة":"Schule","الشغل":"Arbeit","مقابلة العمل":"Vorstellungsgespräch","مكتب العمل":"Arbeitsamt","وسط المدينة":"Stadtzentrum","التسوق":"Einkaufen","المواصلات":"Verkehr","الطبيب":"Arzt","مكالمة":"Anruf","التعارف":"Kennenlernen","الجامعة":"Universität","التدريب المهني":"Berufsausbildung","السكن والتسجيل":"Wohnen und Anmeldung","السؤال عن الطريق":"Nach dem Weg fragen","في المطعم":"Im Restaurant","في محطة القطار":"Am Bahnhof","عند الطبيب":"Beim Arzt","في السوبرماركت":"Im Supermarkt","في البنك":"In der Bank","مقابلة عمل":"Vorstellungsgespräch","البحث عن شقة":"Wohnungssuche","مكالمة هاتفية":"Telefonat","المخبز":"Bäckerei","المقهى":"Café","الشقة":"Wohnung","مكتب المواطنين":"Bürgeramt"};
  var NAME_EN={"البيت":"Home","السوبرماركت":"Supermarket","المطعم":"Restaurant","محطة القطار":"Train station","البنك":"Bank","الفندق":"Hotel","المستشفى":"Hospital","المدرسة":"School","الشغل":"Work","مقابلة العمل":"Job interview","مكتب العمل":"Job center","وسط المدينة":"City center","التسوق":"Shopping","المواصلات":"Transport","الطبيب":"Doctor","مكالمة":"Call","التعارف":"Meeting people","الجامعة":"University","التدريب المهني":"Vocational training","السكن والتسجيل":"Housing and registration","السؤال عن الطريق":"Asking for directions","في المطعم":"At the restaurant","في محطة القطار":"At the train station","عند الطبيب":"At the doctor","في السوبرماركت":"At the supermarket","في البنك":"At the bank","مقابلة عمل":"Job interview","البحث عن شقة":"Apartment search","مكالمة هاتفية":"Phone call","المخبز":"Bakery","المقهى":"Café","الشقة":"Apartment","مكتب المواطنين":"Citizens' office"};
  var CAT_DE={"General":"General","Time":"Zeit","Languages":"Sprachen","Family":"Familie","Travel":"Reisen","Food":"Essen","Shopping":"Einkaufen","School":"Schule","Work":"Arbeit","Body":"Körper","Home":"Zuhause","Nature":"Natur","Numbers":"Zahlen","Verbs":"Verben","Adjectives":"Adjektive"};
  var CAT_EN={"General":"General","Time":"Time","Languages":"Languages","Family":"Family","Travel":"Travel","Food":"Food","Shopping":"Shopping","School":"School","Work":"Work","Body":"Body","Home":"Home","Nature":"Nature","Numbers":"Numbers","Verbs":"Verbs","Adjectives":"Adjectives"};
  function trName(s){s=String(s||"").trim();return NAME_DE[s]||s;}
  function trNameEn(s){s=String(s||"").trim();return NAME_EN[s]||s;}
  function catDe(s){return CAT_DE[s]||s;}
  function catEn(s){return CAT_EN[s]||s;}
  function gameCatDe(s){var m={"⚡ سرعة":"⚡ Tempo","📚 مفردات":"📚 Wortschatz","🧩 جمل":"🧩 Sätze","🧠 ذاكرة":"🧠 Gedächtnis","📝 مفردات":"📝 Wortschatz","🎧 استماع":"🎧 Hören","📐 قواعد":"📐 Grammatik","👹 مختلط":"👹 Gemischt","🗝️ مختلط":"🗝️ Gemischt","🎲 مختلط":"🎲 Gemischt","📖 قراءة":"📖 Lesen","💬 محادثة":"💬 Gespräch","🔤 كتابة":"🔤 Schreiben","🚦 مواقف":"🚦 Situationen","🗺️ مغامرة":"🗺️ Abenteuer"};return m[s]||s;}
  function gameCatEn(s){var m={"⚡ سرعة":"⚡ Speed","📚 مفردات":"📚 Vocabulary","🧩 جمل":"🧩 Sentences","🧠 ذاكرة":"🧠 Memory","📝 مفردات":"📝 Vocabulary","🎧 استماع":"🎧 Listening","📐 قواعد":"📐 Grammar","👹 مختلط":"👹 Mixed","🗝️ مختلط":"🗝️ Mixed","🎲 مختلط":"🎲 Mixed","📖 قراءة":"📖 Reading","💬 محادثة":"💬 Conversation","🔤 كتابة":"🔤 Writing","🚦 مواقف":"🚦 Situations","🗺️ مغامرة":"🗺️ Adventure"};return m[s]||s;}
  function langDe(s){var m={"العربية":"Arabisch","الألمانية":"Deutsch","الإنجليزية":"Englisch"};return m[s]||s;}
  function langEn(s){var m={"العربية":"Arabic","الألمانية":"German","الإنجليزية":"English"};return m[s]||s;}

  var SKIP=[
    ".word-ar",".word-pron",".word-ex",".sent-ar",".sent-pron",".ex-ar",
    ".grammar-body",".grammar-ex",".grammar-quiz",".quiz-opt",
    ".flash-ar",".flash-pron",".flash-ex",".cmd-mini-opt",
    ".story-body",".story-text",".reading-body",".transcript",
    ".dialog-ar",".phrase-ar",".meaning-ar","[data-dm-content]",
    "textarea","pre","code","script","style"
  ].join(",");

  var trackedText=typeof Set!=="undefined"?new Set():null;
  var trackedAttr=typeof Set!=="undefined"?new Set():null;
  var busy=false,obs=null,timer=null;

  function ar(s){return /[\u0600-\u06FF]/.test(s||"");}
  function norm(s){return String(s||"").replace(/\s+/g," ").trim();}
  function inSkip(el){try{return !!(el&&el.closest&&el.closest(SKIP));}catch(e){return false;}}
  function restore(){
    try{
      if(trackedText)trackedText.forEach(function(n){
        if(n&&n.__dmAr!==undefined){
          try{
            if(n.isConnected!==false){
              /* If the app replaced the text in place, treat the new value as
                 the fresh Arabic source instead of resurrecting stale text. */
              if(n.__dmLast===undefined||n.nodeValue===n.__dmLast)n.nodeValue=n.__dmAr;
              else n.__dmAr=n.nodeValue;
            }
          }catch(e){}
        }
      });
      if(trackedAttr)trackedAttr.forEach(function(el){
        if(el&&el.__dmArAttrs){
          Object.keys(el.__dmArAttrs).forEach(function(a){
            try{
              var last=el.__dmLastAttrs&&el.__dmLastAttrs[a];
              if(last===undefined||el.getAttribute(a)===last)el.setAttribute(a,el.__dmArAttrs[a]);
              else el.__dmArAttrs[a]=el.getAttribute(a);
            }catch(e){}
          });
          el.__dmArAttrs=null;el.__dmLastAttrs=null;
        }
      });
    }catch(e){}
    try{if(trackedText)trackedText.clear();if(trackedAttr)trackedAttr.clear();}catch(e){}
  }
  function lookup(raw){
    var n=norm(raw);
    if(IDX[n])return {k:IDX[n]};
    for(var i=0;i<RULES.length;i++){
      var m=n.match(RULES[i][0]);
      if(m)return {re:RULES[i],m:m};
    }
    return null;
  }
  function translate(raw,L){
    var hit=lookup(raw);if(!hit)return null;
    if(hit.k){var v=I18N[L]&&I18N[L][hit.k];return v==null?null:v;}
    var r=hit.re, m=hit.m;
    if(typeof r[L==="de"?1:2]==="function")return r[L==="de"?1:2](m);
    return norm(raw).replace(r[0],r[L==="de"?1:2]);
  }
  function applyTextNode(n,L){
    if(!n||!n.nodeValue)return;
    var raw=n.nodeValue;
    if(!ar(raw))return;
    /* Word-glossary chips ("🔗 German = Arabic") are vocabulary content. */
    if(norm(raw).indexOf("🔗 ")===0)return;
    var p=n.parentElement;
    if(!p||inSkip(p))return;
    var out=translate(raw,L);
    if(out==null)return;
    var lead=raw.match(/^\s*/)[0]||"",trail=raw.match(/\s*$/)[0]||"";
    if(n.__dmAr===undefined||raw!==n.__dmLast)n.__dmAr=raw;
    n.nodeValue=lead+out+trail;
    n.__dmLast=n.nodeValue;
    if(trackedText)try{trackedText.add(n);}catch(e){}
  }
  function applyAttrs(L){
    try{
      var els=document.querySelectorAll("[placeholder],[title],[aria-label]");
      for(var i=0;i<els.length;i++){
        var el=els[i];
        if(inSkip(el))continue;
        ["placeholder","title","aria-label"].forEach(function(a){
          var v=el.getAttribute(a);if(!v||!ar(v))return;
          var out=translate(v,L);if(out==null)return;
          if(!el.__dmArAttrs)el.__dmArAttrs={};
          if(!el.__dmLastAttrs)el.__dmLastAttrs={};
          if(el.__dmArAttrs[a]===undefined||v!==el.__dmLastAttrs[a])el.__dmArAttrs[a]=v;
          el.setAttribute(a,out);
          el.__dmLastAttrs[a]=out;
          if(trackedAttr)try{trackedAttr.add(el);}catch(e){}
        });
      }
    }catch(e){}
  }
  function applyNow(){
    if(busy)return;busy=true;
    try{if(obs)obs.disconnect();}catch(e0){}
    var L="ar";try{L=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";}catch(e){}
    try{restore();}catch(e){}
    if(L!=="ar"){
      try{
        var root=document.body||document.documentElement;
        var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
        var n;
        while((n=w.nextNode()))applyTextNode(n,L);
      }catch(e){}
      applyAttrs(L);
    }
    busy=false;
    try{if(obs)obs.observe(document.body||document.documentElement,{childList:true,subtree:true,characterData:true});}catch(e1){}
  }
  function schedule(){
    if(timer)return;
    timer=setTimeout(function(){timer=null;applyNow();},80);
  }
  function startObserver(){
    if(obs||typeof MutationObserver==="undefined")return;
    try{
      obs=new MutationObserver(function(recs){
        if(!recs||!recs.length)return;
        var L="ar";try{L=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";}catch(e){}
        if(L!=="ar")schedule();
      });
      obs.observe(document.body||document.documentElement,{childList:true,subtree:true,characterData:true});
    }catch(e){obs=null;}
  }
  window.dmApplyChromeI18n=applyNow;
  window.dmChromeI18nStats=function(){return {entries:T.length,rules:RULES.length};};
  try{applyNow();}catch(e){}
  try{if(document.body)startObserver();else document.addEventListener("DOMContentLoaded",startObserver);}catch(e){}
})();
