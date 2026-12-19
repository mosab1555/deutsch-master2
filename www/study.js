/* Deutsch Master - Study systems: storage adapter, i18n (AR/EN chrome),
   notifications, SRS review, dashboard upgrade, tutor, plan, roadmap,
   labs, interactive stories, grammar lab, profile, analytics.
   TutorAPI defaults to local mode. The learner portal attaches the authenticated AI Core provider after this file loads; the separately authenticated Academy portal intentionally keeps the local tutor until its own gateway is deployed. */
"use strict";
function ensureStudy(){
  if(!S.tutor)S.tutor={hist:[]};
  if(!S.plan2)S.plan2={goalType:"words",goalN:15};
  if(!S.uiLang)S.uiLang="ar";
  if(!S.flashDir)S.flashDir="de-ar";
  if(!S.srs)S.srs={};
  if(!S.notifRead)S.notifRead=0;
}
/* ---------- storage adapter (local backend, swappable) ---------- */
const Store={
  backend:"local",
  remote:null, /* set Store.remote={push(),pull()} later for real backend */
  save(){try{save();if(this.remote&&this.remote.push)this.remote.push(S).catch(()=>{});}catch(e){}},
  load(){return S;}
};
/* ---------- i18n: interface chrome AR/EN/DE (learning content stays German/Arabic) ---------- */
const I18N={
ar:{flash_kicker:"مدرّب المفردات",flash_hero_sub:"راجع مفرداتك بسرعة — اختر مجموعة البطاقات، ثم اقلب البطاقة لتثبيت الكلمة.",flash_deck_total:"بطاقة في المجموعة",flash_mode_label:"اختر مجموعة البطاقات",flash_mode_note:"الأعداد تتحدّث فورًا مع الفلاتر",flash_mode_all:"الكل / All",flash_mode_verbs:"الأفعال / Verbs",flash_mode_mixed:"مختلط / Mixed",flash_face_de:"الألمانية",flash_face_ar:"العربية",flash_progress_label:"التقدّم",flash_empty_title:"لا توجد بطاقات هنا بعد",flash_card_aria:"بطاقة مفردات — اضغط للقلب",flash_verb_badge:"فعل",add_word_sub:"أضف كلماتك الخاصة — تبقى الشاشة مفتوحة لإضافة المزيد.",add_word_badge:"كلماتي",add_word_tip:"💡 اختر الأداة أو النوع «فعل» — وسيتم تصنيف البطاقة تلقائيًا.",add_word_saving:"جارٍ حفظ الكلمة…",add_word_saved_next:"تم حفظ الكلمة ✅ — أضف الكلمة التالية.",add_word_fail:"تعذّر حفظ الكلمة. بياناتك باقية — حاول مرة أخرى.",sc_add_need:"أدخل الكلمة والترجمة أولًا.",sc_add_dup:"الكلمة موجودة مسبقًا: ",sc_added:"تمت إضافة الكلمة ✅",sc_shuffled:"تم خلط البطاقات 🔀","ai-center":"مركز الذكاء الاصطناعي",nav_ai_center:"مركز الذكاء الاصطناعي",ai_center_title:"🧠 مركز الذكاء الاصطناعي",dashboard:"الرئيسية",vocab:"الكلمات",flashcards:"فلاش كارد",sentences:"الجمل",sentex:"تدريبات الجمل",verbs:"الأفعال",grammar:"القواعد",explain:"الشرح",quiz:"مركز الاختبارات",journey:"الرحلة",listen:"استماع",speak:"تحدث",talk:"محادثة",real:"مواقف",job:"الشغل",ach:"إنجازاتي",games:"الألعاب",world:"العالم",life:"Deutsch Life",exp:"تجارب ألمانية",mygermany:"My Germany",dlife:"مواقف تدريبية",stories:"قصص",survive:"البقاء",challenge:"التحدي",me:"شخصيتي",practice:"تدريب ذكي",tutor:"المدرّب",roadmap:"الخريطة",labs:"المختبر",profile:"حسابي",analytics:"تقدمي",login:"تسجيل الدخول",logout:"تسجيل الخروج",review:"المراجعة",mistakes:"أخطائي",stats:"الإحصائيات",planner:"خطة المذاكرة",favorites:"المفضلة",settings:"الإعدادات",skip_to_main:"تخطَّ إلى المحتوى الرئيسي",foot_terms:"الشروط والأحكام",side_level:"المستوى الحالي:",acad_badge:"بوابة الأكاديمية",acad_title:"بوابة الأكاديمية",acad_lead:"أقسام الأكاديمية والمعلم تعمل ببيانات حقيقية عبر Supabase عند تهيئة قاعدة البيانات. بدون الترحيل تُعرض حالة الإعداد فقط — لا تُخترع نتائج. الدفع والشهادات والنطاقات المخصصة خارج النطاق.",acad_scope_t:"نطاق التجربة المصاحبة",acad_scope_d:"التجربة المصاحبة تقتصر على شرائح A1 (K1–K5) بعد مراجعة معلم مؤهل. محتوى B2 تمهيدي فقط، والمحتوى غير معتمد بعد، والامتحانات داخلية وليست شهادات رسمية.",acad_open_learner:"فتح تطبيق المتعلم ←",acad_eyebrow:"بوابة الأكاديمية • المحتوى غير معتمد بعد",acad_priv_terms:"الخصوصية والشروط",hero_tag:"🇩🇪 مستوى A1 • German Learning + Technology",hero_welcome:"مرحبًا بك في",hero_words:"ابدأ الكلمات 📚",hero_quiz:"اختبر نفسك 📝",hero_review:"مراجعة اليوم 🧠",hero_progress:"نسبة التقدم",dash_words:"📚 الكلمات",dash_quiz:"📝 ابدأ اختبار",dash_review:"🧠 ابدأ المذاكرة",plan_today:"🎯 خطة اليوم",plan_open:"فتح الخطة",quick_head:"⚡ إجراءات سريعة",quick_flash:"🃏 فلاش كارد",quick_sent:"💬 جمل A1",quick_verbs:"⚡ تصريف الأفعال",quick_listen:"🎧 اختبار استماع",quick_rule:"📐 قاعدة اليوم",quick_mist:"❌ أخطائي",stat_saved:"كلمات محفوظة",stat_due:"تحتاج مراجعة",stat_days:"أيام المذاكرة",stat_tests:"اختبارات محلولة",stat_correct:"إجابات صحيحة",stat_streak:"Streak أيام متتالية",title_vocab:"📚 الكلمات الألمانية",add_word:"+ إضافة كلمة",f_allcats:"كل التصنيفات",f_alltypes:"كل الأنواع",t_noun:"اسم",t_verb:"فعل",t_adj:"صفة",t_pron:"ضمير",t_part:"أداة",t_vocabw:"مفردات",f_allstatus:"كل الحالات",s_new:"🆕 جديدة",s_review:"🔁 مراجعة",s_hard:"🔴 صعبة",s_known:"✅ محفوظة",s_later:"⏳ لاحقًا",f_allart:"der/die/das الكل",f_noart:"بدون أداة",f_allkap:"كل الكبيتلات",f_alllevels:"كل المستويات",flash_conn_title:"🔗 محتوى متصل",mist_cat_all:"📂 كل التصنيفات",mist_view_all:"👁️ الكل",mist_view_weak:"🔴 ضعيفة (3+)",mist_view_recent:"🕒 حديثة",mist_view_fixed:"✅ مصلحة",mist_view_mastered:"🏆 متقنة",account_settings:"إعدادات الحساب",display_name:"الاسم المعروض",enter_name:"أدخل اسمك",save:"حفظ",saved:"تم الحفظ ✅",sync_status:"حالة المزامنة",loading:"جاري التحميل...",sync_unavailable:"غير متاح",last_sync:"آخر مزامنة",never_synced:"لم تتم المزامنة أبداً",data_version:"إصدار البيانات",connected_devices:"الأجهزة المتصلة",sync_now:"مزامنة الآن",syncing:"جاري المزامنة...",devices:"الأجهزة المتصلة",no_devices:"لا توجد أجهزة مسجلة",this_device:"هذا الجهاز",danger_zone:"منطقة الخطر",sign_out:"تسجيل الخروج",confirm_signout:"تسجيل الخروج؟",delete_account:"حذف الحساب",confirm_delete:"هذا سيحذف حسابك وجميع بياناتك نهائياً. هل أنت متأكد؟",sign_in:"تسجيل الدخول",create_account:"إنشاء حساب",forgot_password:"نسيت كلمة المرور؟",email:"البريد الإلكتروني",password:"كلمة المرور",phone_number:"رقم الهاتف",send_otp:"إرسال رمز التحقق",verify_otp:"التحقق من الرمز",resend_otp:"إعادة إرسال الرمز",guest_mode:"وضع الضيف",signed_in_as:"مسجل الدخول باسم",signed_out:"غير مسجل الدخول",guest_profile_hint:"سجل الدخول لحفظ تقدمك في السحابة ومزامنته على أجهزتك.",show_password:"إظهار كلمة المرور",hide_password:"إخفاء كلمة المرور",email_ph:"you@example.com",auth_pw_hint:"٦ أحرف على الأقل.",auth_welcome_title:"مرحبًا بعودتك 👋",auth_continue_hint:"سجّل الدخول لمواصلة رحلة الألمانية من حيث توقفت.",auth_signup_title:"أنشئ حسابك 🚀",auth_signup_sub:"انضم إلى Deutsch Master واحفظ تقدمك في السحابة.",auth_recovery_title:"استعادة كلمة المرور 🔑",auth_recovery_sub:"أدخل بريدك الإلكتروني وسنرسل إليك رابطًا آمنًا لإعادة التعيين.",auth_recovery_send:"إرسال رابط الاستعادة",auth_back_signin:"→ العودة لتسجيل الدخول",auth_phone_option:"📱 المتابعة برقم الهاتف",auth_brand_sub:"طريقك من A1 إلى B2 — مفردات، قواعد، واستماع في مكان واحد.",auth_trust_sync:"مزامنة سحابية لتقدّمك على كل أجهزتك",auth_trust_offline:"تعلّم دون إنترنت — يتزامن لاحقًا تلقائيًا",auth_trust_private:"بياناتك محمية ولا تُشارك أبدًا",auth_email_invalid:"تنسيق البريد الإلكتروني غير صحيح.",verification_code:"رمز التحقق",continue_with_google:"المتابعة مع Google",continue_with_facebook:"المتابعة مع Facebook",auth_legacy_toggle:"لديك حساب قديم؟ طرق الدخول السابقة",account_link_title:"🔗 ربط حساب الأكاديمية",account_link_nav:"ربط حساب الأكاديمية",al_intro:"اربط حسابك الحالي بـ Google أو أدخل رمز الربط الذي سلّمك إياه مدير الأكاديمية. لا تُنشئ هذه الصفحة حسابًا جديدًا ولا تحذف تقدمك.",al_signin_first:"سجّل الدخول أولًا بحسابك الحالي. بعد تسجيل الدخول يمكنك ربط Google أو إدخال رمز الأكاديمية.",al_account_label:"حساب المتعلم: ",al_google_title:"حساب Google",al_google_linked_desc:"Google مرتبط بهذا الحساب بالفعل. UUID وتقدمك محفوظان.",al_google_not_linked_desc:"إن كان هذا الحساب قديمًا (بريد/هاتف/Facebook)، اربط Google به الآن للحفاظ على نفس UUID وتقدمك. لا تُنشئ حسابًا جديدًا.",al_google_linked_btn:"Google مرتبط ✓",al_google_link_btn:"ربط Google بهذا الحساب",al_google_start_err:"تعذر بدء ربط Google. تحقق من اتصالك ثم أعد المحاولة.",al_google_opening:"جارٍ فتح Google…",al_google_exists:"هذا الحساب مرتبط بـ Google أو الهوية موجودة مسبقًا. أعد تحميل الصفحة للتحقق.",al_google_disabled:"ربط الهويات غير مفعّل في مشروع Supabase. هذا إعداد لوحة تحكم يفعّله مالك المشروع بعد المراجعة.",al_google_fail:"تعذر ربط Google. لم يُحذف حسابك ولم يتغير تقدمك. حاول لاحقًا أو تواصل مع الدعم.",al_google_started:"تم بدء ربط Google. أكمل الموافقة ثم ارجع إلى التطبيق.",al_google_retry:"تعذر ربط Google. حاول مرة أخرى.",al_code_title:"رمز ربط الأكاديمية",al_code_desc:"رمز خاص لمرة واحدة يصدره مدير الأكاديمية لربط عضويتك الدراسية بهذا الحساب. الرمز ليس كلمة مرور ولا يمنح أي دور أو تسجيلًا.",al_claim_btn:"ربط الحساب",al_code_invalid:"رمز الربط غير صالح. تحقق من الصيغة XXXXXX-XXXXXX.",al_code_unavailable:"خدمة الربط غير مهيأة في هذا البناء. اطلب من مالك المنصة تفعيلها.",al_code_checking:"جارٍ التحقق من الرمز…",al_session_expired:"انتهت الجلسة. سجّل الدخول من جديد ثم أعد المحاولة.",al_linked:"تم ربط حسابك بعضوية الأكاديمية. لا يمكن استخدام الرمز مرة أخرى.",al_already:"هذا الحساب مرتبط بالأكاديمية بالفعل.",al_code_expired:"انتهت صلاحية الرمز. اطلب من مدير الأكاديمية إصدار رمز جديد.",al_code_used:"هذا الرمز مستخدم بالفعل. اطلب رمزًا جديدًا من مدير الأكاديمية.",al_code_conflict:"هذه العضوية مرتبطة بحساب آخر. لم يُستهلك الرمز ولم تتغير عضويتك — تواصل مع مدير الأكاديمية.",al_session_signin:"انتهت الجلسة. سجّل الدخول من جديد.",al_rate_limited:"محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.",al_bridge_down:"خدمة الربط غير متاحة حاليًا. لم يتغير أي شيء.",al_code_rejected:"رمز الربط غير صالح أو غير قابل للاستخدام. لم يتغير أي شيء.",al_network:"تعذر الاتصال بخدمة الربط. لم يتغير أي شيء. حاول لاحقًا.",or:"أو",auth_title:"Deutsch Master",auth_subtitle:"أتقن الألمانية",sync_migrating:"جارٍ مزامنة تقدمك الحالي...",sync_migrated:"تم حفظ تقدمك على الحساب بنجاح ✓",auth_error:"حدث خطأ في تسجيل الدخول. حاول مرة أخرى.",invalid_credentials:"البريد الإلكتروني أو كلمة المرور غير صحيحة.",email_exists:"هذا البريد الإلكتروني مستخدم بالفعل.",invalid_otp:"رمز التحقق غير صحيح أو منتهي الصلاحية.",otp_expired:"انتهت صلاحية رمز التحقق. اطلب رمزاً جديداً.",too_many_requests:"كثير من المحاولات. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.",network_error:"تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.",weak_password:"كلمة المرور ضعيفة جداً. استخدم 6 أحرف على الأقل.",invalid_email:"تنسيق البريد الإلكتروني غير صحيح.",oauth_error:"حدث خطأ في تسجيل الدخول عبر الحساب الخارجي. حاول مرة أخرى.",back:"العودة",enter_email_password:"أدخل البريد الإلكتروني وكلمة المرور",enter_email_first:"أدخل بريدك الإلكتروني أولاً",enter_phone:"أدخل رقم الهاتف",enter_otp:"أدخل رمز التحقق المكون من 6 أرقام",otp_sent:"تم إرسال رمز التحقق إلى هاتفك",verified_success:"تم التحقق بنجاح ✓",sign_in_success:"تم تسجيل الدخول بنجاح ✓",account_created:"تم إنشاء الحساب بنجاح ✓",reset_email_sent:"تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني",sync_ready:"☁ جاهز",sync_syncing:"⟳ جاري المزامنة...",sync_online:"☁ متصل",sync_offline:"⚠ دون اتصال",sync_error:"⚠ خطأ في المزامنة",sync_status_title:"حالة المزامنة",title_flash:"🃏 Flashcards",flash_shuffle:"🔀 خلط",flash_say_word:"🔊 الكلمة",flash_say_sent:"🔊 الجملة",flash_dir_ar_de:"🔄 عربي → ألماني",flash_dir_de_ar:"🔄 ألماني → عربي",push_head:"🔔 إشعارات المذاكرة",push_sub:"تذكير يومي ومراجعة — يعمل حتى عندما يكون التطبيق مغلقًا (بعد منح الإذن).",push_enable:"🔔 تفعيل تذكيرات المذاكرة",push_enabled:"🔔 مفعلة",push_on:"مفعلة ✅",push_off:"غير مفعلة",push_blocked:"محظورة من المتصفح ⚠️",push_needperm:"تحتاج إذن المتصفح",push_unsupported:"غير مدعومة هنا",push_time:"وقت التذكير اليومي",push_idle:"تذكير عدم النشاط",push_review:"تذكير المراجعة",push_days:"أيام التذكير",flash_cat:"التصنيف",flash_kap:"الفصل",flash_type:"النوع",flash_level:"المستوى",flash_type_all:"الكل",flash_no_results:"لا توجد بطاقات مطابقة للفلاتر المحددة.",flash_reset:"↺ إعادة تعيين الفلاتر",flash_hint:"اضغط للقلب 🔄",flash_prev:"⏮ السابق",rate_easy:"😊 سهل",rate_mid:"😐 متوسط",rate_forgot:"😵 نسيت",rate_good:"🙂 جيد",rate_hard:"😟 صعب",srs_min:"دقيقة",srs_mins:"دقائق",srs_hour:"ساعة",srs_hours:"ساعات",srs_day:"يوم",srs_days:"أيام",flash_new:"جديدة",flash_due:"مستحقة",flash_learning:"قيد التعلم",flash_overdue:"متأخرة",flash_remaining:"متبقية",flash_done:"تمت",flash_session_line:"متبقي {r} • جديد {n} • مستحق {d} • تم {x}",flash_learning_soon:"تعود بطاقة تعلم بعد {m} دقيقة",flash_flip_first:"اقلب البطاقة أولًا ثم قيّمها",flash_not_due:"هذه البطاقة ليست مستحقة الآن — راجع البطاقات المستحقة أولًا.",flash_session_done:"أتممت جلسة المراجعة",flash_done_line:"راجعت {x} بطاقة في هذه الجلسة",flash_new_session:"جلسة جديدة",flash_resume_session:"متابعة الجلسة",flash_all_done:"لا توجد بطاقات مستحقة الآن",flash_next_due:"موعد البطاقة القادمة",anki_native_title:"إرسال إلى AnkiDroid",anki_native_unavailable:"الإرسال المباشر يعمل داخل تطبيق أندرويد فقط.",anki_native_check:"فحص AnkiDroid",anki_native_missing:"AnkiDroid غير مثبت أو غير مدعوم.",anki_native_ready:"AnkiDroid جاهز",anki_native_permission:"يلزم منح إذن قاعدة بيانات AnkiDroid.",anki_native_grant:"منح الإذن",anki_native_deck:"المجموعة في AnkiDroid",anki_native_default_deck:"Deutsch Master::Bildwortschatz",anki_native_send:"إرسال البطاقة الحالية",anki_native_sending:"جارٍ الإرسال…",anki_native_sent:"تمت إضافة البطاقة وتأكيدها في AnkiDroid ✅",anki_native_duplicate:"البطاقة موجودة مسبقًا في AnkiDroid.",anki_native_error:"تعذر الإرسال إلى AnkiDroid.",apkg_title:"تصدير / استيراد Anki",apkg_export:"تصدير مجموعة .apkg",apkg_exporting:"جارٍ إنشاء الحزمة…",apkg_exported:"تم تصدير {n} بطاقة و{m} صورة ✅",apkg_export_error:"تعذر إنشاء حزمة .apkg.",apkg_import:"استيراد .apkg",apkg_importing:"جارٍ قراءة الحزمة…",apkg_imported:"تم استيراد {n} كلمة إلى «كلماتي» (بدون تغيير البنك).",apkg_import_skip:"تم تجاهل {n} كلمة مكررة.",apkg_import_error:"ملف .apkg غير صالح أو غير مدعوم.",apkg_note:"التصدير يشمل بنك الصور المتحقق فقط. الاستيراد يضيف إلى «كلماتي» ولا يلمس بنك المفردات.",title_sent:"💬 الجمل الألمانية",title_sentex:"✏️ تدريبات الجمل",title_verbs:"⚡ الأفعال الألمانية",title_grammar:"📐 القواعد (مقسمة لكل Kapitel)",title_explain:"📚 الشرح",title_listen:"🎧 الاستماع",title_speak:"🎤 التحدث",title_talk:"💬 المحادثة",title_real:"🌍 مواقف حقيقية",title_job:"💼 ألماني الشغل",title_ach:"🏆 إنجازاتي",title_games:"🎮 الألعاب",title_world:"🗺️ العالم",title_exp:"🇩🇪 German Experiences",title_mygermany:"🌍 My Germany",title_dlife:"🎭 Deutsch Life — تدريب المواقف",title_career:"🧭 المسار المهني",title_stories:"📖 قصص",title_survive:"🇩🇪 البقاء في ألمانيا",title_challenge:"⚡ التحدي",title_me:"🙂 شخصيتي وتقريري",title_practice:"💡 تدريب ذكي",title_tutor:"🤖 المدرّب",title_roadmap:"🗺️ الخريطة",title_labs:"🧪 المختبر",title_profile:"👤 حسابي",title_analytics:"📈 تقدمي",title_quiz:"📝 الاختبارات",quiz_choose:"اختر نوع الاختبار",qt_mixed:"🎲 شامل (Recommended)",qt_article:"🎯 الأدوات",qt_dear:"📖 الكلمة → المعنى",qt_arde:"🔄 عربي → ألماني",qt_plural:"👥 الجمع",qt_write:"✍️ كتابة الأداة",qt_listen:"🎧 استماع",qt_listenart:"🎧+🎯 استماع وأداة",qt_sentence:"🧩 إكمال الجملة",qt_order:"🔀 ترتيب الجملة",qt_quick:"⚡ اختبار سريع ⏱️",g_kap:"محتوى اللعبة:",g_mixed:"مختلط",g_dlevel:"المستوى",g_best:"أفضل نتيجة",g_played:"لعب",g_start:"ابدأ",g_acc:"الدقة",gt_tower:"🗼 Artikel Tower",gt_tower_d:"تسلق البرج: أداة ثم Akkusativ",gt_escape:"🗝️ German Escape",gt_escape_d:"اهرب بحل 5 أقفال",gt_random:"🎲 Random Challenge",gt_random_d:"تحدٍ مختلف كل جولة",gt_conv:"💬 Conversation Quest",gt_conv_d:"حوارات بمهام متنوعة",gt_spell:"🔤 Spelling Challenge",gt_spell_d:"اكتب الكلمة صح",gt_traffic:"🚦 Deutsch Traffic",gt_traffic_d:"قرارات سريعة بالمواقف",gt_adventure:"🗺️ German Adventure",gt_adventure_d:"مغامرة بين الأماكن",g_lock1:"القفل",g_solve_next:"التالي ←",g_you:"أنت",g_cpu:"الخصم",quiz_count:"عدد الأسئلة:",quiz_start:"ابدأ الاختبار 🚀",quiz_check:"تحقق ✅",quiz_next:"التالي ⏭",quiz_quit:"إنهاء ✖",quiz_history:"📜 سجل الاختبارات",rev_head:"🧠 المراجعة الذكية",rev_start:"ابدأ جلسة مراجعة 🚀",rev_due:"📌 كلمات تحتاج مراجعة اليوم",mist_head:"❌ مراجعة أخطائي",mist_test:"🎯 اختبر أخطائي فقط",mist_clear:"🗑️ مسح الأخطاء",stats_head:"📊 الإحصائيات",stats_reset:"تصفير الإحصائيات",stats_dist:"توزيع حالات الكلمات",stats_acc:"نسبة النجاح",stats_correct:"✅ صحيحة:",stats_wrong:"❌ خاطئة:",stats_week:"آخر 7 أيام مذاكرة",plan_head:"🗓️ خطة المذاكرة",plan_goal:"حدد هدفك اليومي",plan_words:"عدد الكلمات اليومية",plan_sents:"عدد الجمل",plan_mins:"عدد دقائق المذاكرة",plan_save:"حفظ الخطة 💾",plan_prog:"تقدم اليوم",plan_dw:"+ كلمة ذاكرتها",plan_ds:"+ جملة ذاكرتها",plan_dm:"+ 5 دقائق",plan_reset:"تصفير تقدم اليوم",set_head:"⚙️ الإعدادات",set_appear:"المظهر والصوت",set_mode:"الوضع:",set_toggle:"تبديل Dark / Light",set_speed:"سرعة النطق الافتراضية",set_voice:"🔊 تجربة الصوت الألماني",set_colors:"🎨 ألوان الموقع",set_colorsub:"اختر Theme — يُطبق فورًا ويُحفظ.",set_lang:"🌐 اللغة",set_langsub:"اختر لغة الواجهة — تُطبق فورًا وتُحفظ.",gram_search_btn:"🔎 بحث عن قاعدة",gram_search_ph:"ابحث: Akkusativ / Artikel / sein...",gram_noresults:"لم يتم العثور على قاعدة مطابقة للبحث.",gram_lab_btn:"🧪 مختبر القواعد",gram_lab_close:"✖ إغلاق والعودة للشرح",gram_open:"فتح ←",gl_examples:"📚 أمثلة القاعدة",gl_qof:"سؤال {i} من {n}",gl_check:"تحقق ✅",gl_clear:"مسح",gl_next:"التالي ⏭",gl_result:"🏁 نتيجة التدريب",gl_errs:"الأخطاء للمراجعة",gl_recap:"📌 تذكير سريع بالقاعدة",gl_again:"🔁 إعادة التدريب",gl_back:"← كل القواعد",set_data:"البيانات",set_export:"📤 تصدير نسخة",set_import:"📥 استيراد",set_wipe:"🗑️ مسح كل البيانات",set_note:"كل البيانات محفوظة في LocalStorage ولا تضيع عند Refresh.",modal_add:"➕ إضافة كلمة جديدة",f_de:"الكلمة بالألمانية",f_art:"الأداة",f_noart2:"بدون أداة (فعل/صفة)",f_ar:"الترجمة بالعربية",f_pron:"النطق بالعربي",f_ex:"مثال بالألمانية",f_exar:"ترجمة المثال",f_cat:"التصنيف",f_type:"النوع",f_level:"المستوى",modal_addbtn:"Add Word ✅",modal_cancel:"إلغاء",modal_close:"إغلاق ✖",search_ph:"ابحث: Haus / البيت / فعل / قاعدة...",aria_menu:"القائمة",app_title:"Deutsch Master | أتقن الألمانية",speed_title:"سرعة النطق",lang_title:"اللغة",soon_title:"قريبًا",vocab_search_ph:"ابحث بكلمة ألمانية أو عربية...",sent_search_ph:"ابحث في الجمل...",verb_search_ph:"ابحث عن فعل: lernen / يتعلم...",write_ph:"اكتب الأداة: der / die / das",lang_ar:"🇪🇬 عربي",lang_en:"🇬🇧 EN",lang_de:"🇩🇪 Deutsch",toast_ar:"العربية 🇪🇬",toast_en:"English 🇬🇧",toast_de:"Deutsch 🇩🇪",lang_btn_aria:"تغيير اللغة",sx_sub:"تدرّب على تكوين وفهم الجمل الألمانية — اختر Kapitel للتدريب.",sx_questions:"سؤال",sx_start:"ابدأ التدريب 🚀",sx_notyet:"لم تتدرب بعد",sx_yourprog:"تقدمك",sx_multi_h:"☑️ اختيار أكثر من Kapitel",sx_multi_sub:"علّم على الفصول ثم ابدأ — الأسئلة من المختار فقط.",sx_multi_btn:"ابدأ التدريب المحدد 🚀",sx_mixed_h:"🔀 جميع Kapitel — مختلط",sx_mixed_sub:"تدريب مختلط من كل الفصول بخلط حقيقي.",sx_mixed_btn:"ابدأ المختلط 🌍",sx_nochoice:"اختر Kapitel واحدًا على الأقل ☑️",sx_noqs:"لا توجد أسئلة لهذا الاختيار ⚠️",sx_result:"🎯 النتيجة — ",sx_empty:"لا توجد أسئلة بعد.",sx_errors:"أخطاؤك (",sx_noerr:"ممتاز — بلا أخطاء! 🎉",sx_order_hint:"رتّب الكلمات بالضغط عليها بالترتيب الصحيح.",sx_again:"🔄 تدريب جديد",sx_gomist:"❌ مراجعة أخطائي",sx_home:"🏠 الرئيسية",sx_correct:"صحيح ✅ ",sx_wrong:"خطأ ❌ ",sx_yourans:"إجابتك: ",sx_correctans:"الصحيحة: ",sent_all:"الكل",quiz_level:"المستوى:",qlv_mixed:"🎲 كل المستويات",home_eyebrow:"🇩🇪 من A1 إلى B2 • طريقك للألمانية",home_headline:"أتقن الألمانية. خطوة بخطوة.",home_sub:"تدرّب على المفردات والقواعد والجمل والنطق والمحادثة في مسار تدريبي من A1 إلى B2؛ ويختلف عمق التغطية بين المستويات.",home_start:"ابدأ التعلم 🚀",home_continue:"واصل التعلم ▶️",home_placement:"اختبار تحديد المستوى 🎯",home_review:"مراجعة اليوم 🧠",home_trust_words:"كلمة في مسارك",home_trust_path:"مسار تدريبي A1 ← B2",home_trust_offline:"يعمل دون إنترنت",home_cont_title:"واصل رحلتك الألمانية",home_cont_empty:"ابدأ أول درس وستظهر خطوتك التالية هنا.",home_cont_btn:"تابع الآن",home_today:"🎯 تعلّم اليوم",home_today_sub:"خطوات صغيرة كل يوم تصنع الفرق.",home_t_goal:"هدف اليوم",home_t_review:"مراجعة مستحقة",home_t_mistakes:"أخطاء بانتظار المراجعة",home_t_challenge:"تحدي اليوم",home_quick:"⚡ أدوات التعلم",home_quick_sub:"كل أدواتك في مكان واحد.",home_road:"🗺️ رحلة المستويات",home_road_sub:"من A1 إلى B2 — تقدّمك الحقيقي.",home_mot_new:"كل خبير كان مبتدئًا. ابدأ اليوم بكلمة واحدة. 🌱",home_mot_mid:"أنت تبني الألمانية كلمة بكلمة. واصل! 💪",home_mot_streak:"حافظ على سلسلتك — الممارسة اليومية تقرّبك من المستوى التالي. 🔥",home_done:"مكتمل ✓",home_current:"⭐ مستواك الحالي",home_open:"فتح",home_due:"مستحق",hq_vocab_d:"راجع مفردات A1 المصوّرة K1–K10 بالبطاقات",hq_sent_d:"تدرّب على الجمل المتاحة مع النطق",hq_gram_d:"قواعد مشروحة بالعربية",hq_verbs_d:"تصريف الأفعال الشائعة",hq_flash_d:"راجع بسرعة بالبطاقات",hq_smart_d:"تدريب مخصص لنقاط ضعفك",hq_tutor_d:"اسأل وصحح أخطاءك",hq_listen_d:"درّب أذنك على الألمانية",hq_speak_d:"تحدث بثقة من اليوم الأول",hq_ref_d:"مرجع شامل للقواعد",hq_art_d:"اختبار سريع: der/die/das",hq_lis_d:"اختبار استماع سريع",cmd_brand_tag:"نظام تعلم الألمانية",cmd_h1a:"أتقن الألمانية بـ",cmd_h1b:"نظامٍ متكامل، لا دروس عشوائية.",cmd_sub:"المفردات والقواعد والجمل والنطق والاستماع والتحدث والمراجعة الذكية — كلها تعمل معًا في نظام واحد مبني حول مستواك.",cmd_start:"ابدأ التعلم الآن",nav_help:"المساعدة",ref_chal_open:"لم تبدأه بعد",ref_today:"تقدم اليوم",ref_details:"التفاصيل",ref_from_words:"من كلماتك",ref_learned:"كلمات متعلَّمة",ref_due:"مراجعات مستحقة",ref_goal_today:"هدف اليوم",ref_shortcuts_t:"اختصارات التعلم",ref_speak_t:"المحادثة",ref_flash_t:"الفلاش كارد",ref_vocab_t:"المفردات المصوّرة",ref_sc_listen_d:"درّب أذنك على الألمانية الحقيقية",ref_sc_speak_d:"تحدث بثقة من اليوم الأول",ref_sc_quiz_d:"اختبر نفسك في كل المستويات",ref_sc_gram_d:"شرح مبسط بالعربية مع تدريبات",ref_sc_flash_d:"راجع بسرعة بنظام التكرار الذكي",ref_sc_vocab_d:"كلمات A1–B2 بالصور والأدوات والجمع",ref_ai_t:"مساعدك الذكي للغة الألمانية",ref_ai_d:"اسأل، صحّح جملك، وتدرّب على المحادثة والقواعد مع مركز الذكاء الاصطناعي في Deutsch Master.",ref_ai_btn:"ابدأ الآن",ref_plan_t:"خطة اليوم",ref_plan_btn:"عرض الخطة",ref_plan_goal:"هدف الكلمات اليومي",ref_stats_t:"إحصائياتي",ref_stats_all:"كل الإحصائيات",ref_stat_streak:"سلسلة الأيام",ref_stat_days:"أيام نشطة",ref_academy_t:"الأكاديمية",ref_academy_d:"دورات منظمة بإشراف مدرّبين ومتابعة تقدّمك خطوة بخطوة",ref_academy_btn:"اكتشف الأكاديمية",ref_hero_credit:"بوابة براندنبورغ في برلين • Thomas Wolf / Wikimedia Commons (CC BY-SA 3.0)",cmd_continue:"واصل التعلم ▶️",cmd_welcome_back:"مرحبًا بعودتك 👋",cmd_new_h:"ابدأ رحلتك الألمانية",cmd_step1t:"حدد مستواك",cmd_step1d:"اختبار ١٢ سؤالًا",cmd_step2t:"ابدأ أول درس",cmd_step2d:"المستوى A1",cmd_step3t:"ابنِ عادتك اليومية",cmd_step3d:"مهمة كل يوم",cmd_place:"اختبار تحديد المستوى 🎯",cmd_start_a1:"ابدأ A1 🟢",cmd_how:"طريقة المذاكرة 📖",cmd_core:"تقدمك العام",skd_vocab:"كلمات بالأدوات والجمع",skd_grammar:"قواعد مشروحة ومدربة",skd_sent:"تدرّب على الجمل المتاحة مع النطق",skd_speak:"تحدث بالتعرف الصوتي",skd_listen:"درّب أذنك على الألمانية",skd_review:"تكرار ذكي بنظام SRS",cmd_words:"كلمات",cmd_sents:"جمل",cmd_sessions:"جلسات",cmd_next:"خطوتك التالية الأفضل",cmd_next_new_t:"حدد مستواك أولًا",cmd_next_new_d:"اختبار ١٢ سؤالًا يحدد نقطة بدايتك في المسار.",cmd_next_due:"مراجعات مفردات بانتظارك",cmd_next_mist:"أخطاء مفتوحة",cmd_next_mist_t:"صحح أخطاءك",cmd_next_chal_t:"تحدي اليوم جاهز",cmd_next_chal_d:"١٠ أسئلة متنوعة — نفس التحدي للجميع اليوم.",cmd_next_weak_t:"قوِّ نقطة ضعفك",cmd_next_go_t:"أكمل من حيث توقفت",cmd_next_start_t:"ابدأ أول درس",cmd_go:"ابدأ الآن",cmd_why_step:"لماذا هذا؟",cmd_mission:"مهمة اليوم",cmd_mission_sub:"خطوات صغيرة كل يوم تصنع الفرق.",cmd_m_goal:"هدف الكلمات",cmd_m_chal:"التحدي اليومي",cmd_m_rev:"مراجعات مستحقة",cmd_m_done:"اكتملت المهمة 🎉",cmd_m_cta:"أكمل مهمة اليوم",cmd_journey:"رحلتك الألمانية",cmd_journey_sub:"من A1 إلى B1 — كل خطوة تُحتسب.",cmd_locked:"مقفل 🔒",cmd_now:"الحالية",cmd_smart:"التدريب الذكي",cmd_smart_sub:"تدرب على ما تتعثر فيه فعلًا — يختار النظام كلماتك الأضعف تلقائيًا.",cmd_smart_cta:"ابدأ التدريب الذكي",cmd_smart_empty:"تدرب على أي شيء — ستظهر نقاط ضعفك الحقيقية هنا كلما تعلمت.",cmd_focus:"تركيز اليوم",cmd_mini:"جرّب درسًا مصغرًا",cmd_mini_sub:"جملة حقيقية واحدة. ثلاثون ثانية.",cmd_mini_listen:"استمع 🔊",cmd_mini_q:"ماذا تعني «lernen»؟",cmd_mini_ok:"صحيح! lernen = يتعلّم. ✅",cmd_mini_no:"ليس تمامًا — الإجابة الصحيحة مظللة.",cmd_mini_ex:"«lernen» فعل بمعنى يتعلّم. الجملة الكاملة: أنا أتعلم الألمانية.",cmd_mini_more:"أكمل داخل Deutsch Master",cmd_explore:"اكتشف Deutsch Master",cmd_explore_sub:"أربعة عوالم، نظام واحد.",cmd_g_learn:"تعلّم",cmd_g_practice:"تدرب",cmd_g_real:"ألماني حقيقي",cmd_g_master:"أتقن",cmd_loop:"حلقة Deutsch Master",cmd_loop_sub:"تعلمه. استخدمه. احتفظ به.",cmd_remember:"تذكر",cmd_progress:"مركز قيادة التقدم",cmd_week:"هذا الأسبوع",cmd_vs:"مقارنة بالأسبوع الماضي",cmd_active:"أيام نشطة",cmd_pipe:"من الأخطاء إلى الإتقان",cmd_pipe_sub:"كل خطأ يُتتبع ويُشرح ويُعاد التدرب عليه حتى يُصحح.",cmd_pipe_open:"مفتوحة",cmd_pipe_fixed:"صُححت",cmd_pipe_cta:"راجع الأخطاء",cmd_pipe_clean:"أنت مواكب تمامًا. واصل التدرب.",cmd_why:"لماذا Deutsch Master؟",cmd_why1t:"مسار A1 منظم",cmd_why1d:"فصول ودروس بالترتيب، واختبار نهائي يثبت إتقانك.",cmd_why2t:"الأداة والجمع مع كل اسم",cmd_why2d:"der/die/das والجمع يُحفظان مع الكلمة — لا تخمين.",cmd_why3t:"جمل حقيقية بالصوت",cmd_why3d:"مئات الجمل بالنطق الألماني والترجمة.",cmd_why4t:"مرجع قواعد + تدريبات",cmd_why4d:"شرح مبسط لكل قاعدة مع اختبار فوري.",cmd_why5t:"مراجعة ذكية لأخطائك",cmd_why5d:"نظام SRS يعيد أخطاءك حتى تثبت.",cmd_why6t:"استماع وتحدث وتتبع",cmd_why6d:"مختبرات صوتية وإحصائيات تقدم دقيقة.",cmd_method_t:"طريقة مذاكرة الألماني",cmd_method_sub:"احفظ ← افهم ← كوّن جملة ← تدرب ← راجع ← استخدم.",cmd_m1:"احفظ",cmd_m2:"افهم",cmd_m3:"كوّن جملة",cmd_m4:"تدرب",cmd_m5:"راجع",cmd_m6:"استخدم",cmd_method_cta:"تعلم طريقة المذاكرة",cmd_final_t:"مستقبلك الألماني يبدأ اليوم.",hq_chal_d:"تحدي اليوم: ١٠ أسئلة",hq_mist_d:"راجع أخطاءك المسجلة",hq_rev_d:"مراجعة SRS ذكية",hq_talk_d:"محادثات تفاعلية",hq_quiz_d:"اختبارات بكل الأنواع",title_simulator:"🇩🇪 Deutschland Life — محاكاة الحياة في ألمانيا",title_ankidroid:"🧠 AnkiDroid",anki_study:"📖 دراسة",anki_add:"➕ إضافة",anki_browse:"🔍 تصفح البطاقات",anki_stats:"📊 إحصائيات",anki_show_answer:"👁️ إظهار الإجابة",anki_inmin:"بعد {n} د",anki_indays:"بعد {n} يوم",anki_deck:"المجموعة",anki_overview:"نظرة عامة على المجموعة",anki_settings:"⚙️ إعدادات Anki",anki_new:"جديدة",anki_learning:"قيد التعلم",anki_review:"مراجعة",anki_due:"مستحقة اليوم",anki_search_ph:"ابحث: deck: oder tag: ...",anki_front:"الوجه الأمامي",anki_back:"الوجه الخلفي",anki_tags:"الوسوم",anki_save:"حفظ ✅",anki_cancel:"إلغاء",anki_delete:"🗑️ حذف",anki_rename:"✏️ إعادة تسمية",anki_export:"📤 تصدير CSV",anki_import:"📥 استيراد CSV",anki_suspend:"⏸️ تعليق",anki_bury:"📥 دفن",anki_unsuspend:"▶️ إلغاء التعليق",anki_unbury:"📤 إخراج من الدفن",anki_hero_sub:"أنشئ بطاقاتك وذاكرها بطريقة التكرار المتباعد.",anki_hero_note:"راجع في الوقت المناسب وتذكّر أكثر بجهد أقل.",anki_create_card:"+ إنشاء بطاقة",anki_create_deck:"+ إنشاء مجموعة",anki_stat_decks:"المجموعات",anki_stat_cards:"البطاقات",anki_stat_due:"للمراجعة",anki_stat_done:"تمت مراجعتها",anki_what_next:"ماذا تريد أن تفعل؟",anki_act_study_d:"ابدأ مراجعة البطاقات المستحقة",anki_act_card_d:"أضف بطاقة جديدة",anki_act_deck_d:"نظّم بطاقاتك في مجموعة",anki_act_import_d:"أضف بطاقات موجودة",anki_my_decks:"مجموعاتي",anki_start_study:"ابدأ المذاكرة",anki_empty_title:"لا توجد مجموعات بعد",anki_import_deck:"استيراد مجموعة",anki_unit_cards:"بطاقة",anki_unit_due:"للمراجعة",anki_manage_cards:"إدارة البطاقات",anki_front_side:"الوجه",anki_back_side:"الظهر",anki_media_sec:"الوسائط",anki_preview_sec:"المعاينة",anki_reset:"↺ تصفير التقدم",anki_reschedule:"📅 إعادة جدولة",anki_undo:"↩️ تراجع",anki_custom_study:"🎯 دراسة مخصصة",anki_deck_options:"⚙️ خيارات المجموعة",anki_note_type:"نوع البطاقة",anki_templates:"🧪 قوالب البطاقات",anki_browser:"🔍 متصفح البطاقات",anki_collection:"🗄️ إدارة المجموعة",anki_empty_state:"لا توجد مجموعات بعد. أنشئ أول مجموعة أو ولّدها من محتوى Deutsch Master.",anki_generate:"⚡ توليد من محتوى التطبيق",anki_confirm_delete:"حذف هذه المجموعة؟ لا يمكن التراجع.",anki_session_done:"🎉 انتهت الجلسة!",anki_back_decks:"← العودة للمجموعات",anki_pick_deck:"اختر مجموعة أولاً",anki_record:"🎤 تسجيل",anki_replay:"🔊 إعادة التشغيل",anki_check_pron:"تحقق من النطق",anki_add_image:"🖼️ إضافة صورة",anki_from_device:"📁 من الجهاز",anki_from_internet:"🌐 من الإنترنت",anki_fetch_attach:"⬇ جلب وإرفاق",anki_replace:"🔄 استبدال",anki_remove:"🗑️ إزالة",anki_media:"🖼️ الوسائط",anki_unused_media:"وسائط غير مستخدمة",anki_cleanup:"🧹 تنظيف",anki_no_unused:"لا توجد وسائط غير مستخدمة",anki_img_too_large:"الصورة كبيرة جدًا (الحد 500KB بعد الضغط)",anki_img_bad_file:"ملف غير صالح أو تالف",anki_img_bad_type:"نوع غير مدعوم (JPG/PNG/WEBP/GIF فقط)",anki_img_svg:"ملفات SVG مرفوضة لأسباب أمنية",anki_img_bad_url:"رابط صورة غير صالح",anki_img_load_fail:"تعذّر تحميل الصورة (غير متاحة أو محظورة أو ليست صورة)",anki_img_budget:"مساحة الوسائط ممتلئة (3MB)",anki_img_saved:"تم إرفاق الصورة ✅",anki_gif_static:"تُحفظ الصور المتحركة كإطار ثابت",anki_csv_media_note:"يحتفظ CSV بمراجع الصور فقط — النسخة الاحتياطية JSON تحفظ ملفات الصور",anki_basic:"أساسية",anki_advanced:"متقدمة",anki_filter_all:"الكل",anki_filter_new:"جديدة",anki_filter_due:"مستحقة",anki_filter_media:"فيها صور",anki_next:"التالي",anki_actions:"إجراءات سريعة",anki_study_now:"ابدأ المذاكرة",anki_progress:"التقدم",anki_last_studied:"آخر مذاكرة",anki_never:"لم تذاكر بعد",anki_today:"اليوم",anki_empty_decks_t:"لسه معندكش مجموعات",anki_empty_decks_s:"أنشئ أول مجموعة وابدأ إضافة بطاقاتك.",anki_empty_deck_t:"المجموعة دي فاضية",anki_empty_deck_s:"ضيف أول بطاقة وابدأ المذاكرة.",anki_add_first_card:"إضافة أول بطاقة",anki_step_deck:"اختر المجموعة",anki_step_type:"نوع البطاقة",anki_step_front:"وجه البطاقة",anki_step_back:"ظهر البطاقة",anki_front_ph:"مثال: der Tisch",anki_back_ph:"مثال: الطاولة",anki_live_preview:"معاينة حية",anki_listen:"استمع",anki_cards:"البطاقات",anki_filter_deck:"كل المجموعات",anki_filter_type:"كل الأنواع",anki_edit:"تعديل",anki_duplicate:"تكرار",anki_preview:"عرض",anki_import_title:"استيراد مجموعة",anki_import_sub:"أضف مجموعة بطاقات موجودة إلى Deutsch Master.",anki_export_title:"تصدير مجموعة",anki_export_sub:"احفظ بطاقاتك لاستخدامها أو نقلها لاحقًا.",anki_formats:"الصيغ المدعومة: CSV للقوائم، JSON للنسخ الاحتياطي الكامل (يشمل الصور). ملفات apkg. غير مدعومة.",anki_new_deck:"+ مجموعة جديدة",anki_total:"بطاقة",anki_due_now:"للمراجعة الآن",anki_study_mode:"المذاكرة",set_voice_title:"الصوت الألماني الأساسي",set_voice_desc:"اختر الصوت المستخدم لنطق الألمانية في جميع أجزاء التطبيق",set_voice_test:"تجربة الصوت",set_voice_default:"الصوت الافتراضي",set_voice_none:"لا توجد أصوات ألمانية متاحة على هذا الجهاز حاليًا",set_voice_loading:"جارٍ تحميل الأصوات…",set_voice_refresh:"إعادة تحميل الأصوات",set_voice_refreshed:"تم تحديث قائمة الأصوات",set_voice_local:"(محلي)",set_voice_ok:"✓ صوت ألماني متاح",set_voice_unavailable:"النطق الصوتي للنظام غير متاح في هذا المتصفح",set_voice_hint:"يمكنك تثبيت صوت ألماني من إعدادات الجهاز أو استخدام النطق الاحتياطي داخل Deutsch Master.",nav_grp_home:"الرئيسية",nav_grp_learn:"تعلّم",nav_grp_master:"إتقان",nav_grp_live:"الحياة والممارسة",nav_grp_test:"اختبار وتدريب",nav_grp_tools:"الأدوات",toolkit:"كل الأدوات",career:"المسار المهني",simulator:"محاكاة الحياة في ألمانيا",bnav_anki:"أنكي درويد",bnav_quiz:"الاختبارات",toolkit_title:"🧭 كل أدوات Deutsch Master",toolkit_ai_help:"افتح AI Teacher لشرح قاعدة أو تصحيح جملة أو التدريب حسب الصفحة الحالية.",toolkit_academy_ai_help:"المدرّب المحلي متاح هنا. ربط AI ببوابة الأكاديمية يحتاج خدمة مستقلة واختبارات خاصة بها.",nav_grp_skills:"مهارات اللغة",tool_reference:"المرجع الشامل",tool_shadowing:"تقليد النطق",tool_writing:"الكتابة",tool_dictation:"الإملاء",tool_situations:"المواقف الواقعية",tool_erreplay:"إعادة مراجعة الأخطاء",tool_howto:"طريقة المذاكرة",tool_account_link:"ربط حساب الأكاديمية"},
en:{flash_kicker:"VOCAB TRAINER",flash_hero_sub:"Review your vocabulary fast — pick a deck, then flip the card to lock it in.",flash_deck_total:"cards in deck",flash_mode_label:"Choose a card deck",flash_mode_note:"Counts update instantly with the filters",flash_mode_all:"All",flash_mode_verbs:"Verbs",flash_mode_mixed:"Mixed",flash_face_de:"German",flash_face_ar:"Arabic",flash_progress_label:"Progress",flash_empty_title:"No cards here yet",flash_card_aria:"Vocabulary card — tap to flip",flash_verb_badge:"VERB",add_word_sub:"Add your own words — the screen stays open so you can add more.",add_word_badge:"My words",add_word_tip:"💡 Pick an article or mark the type as “verb” — the card is classified automatically.",add_word_saving:"Saving…",add_word_saved_next:"Word saved ✅ — add the next one.",add_word_fail:"Could not save the word. Your input is still here — try again.",sc_add_need:"Enter the word and translation first.",sc_add_dup:"Word already exists: ",sc_added:"Word added ✅",sc_shuffled:"Cards shuffled 🔀","ai-center":"AI Learning Center",nav_ai_center:"AI Learning Center",ai_center_title:"🧠 AI Learning Center",dashboard:"Home",vocab:"Words",flashcards:"Flashcards",sentences:"Sentences",sentex:"Sentence Exercises",verbs:"Verbs",grammar:"Grammar",explain:"Lessons",quiz:"Assessment Center",journey:"Journey",listen:"Listening",speak:"Speaking",talk:"Chat",real:"Situations",job:"Work",ach:"My awards",games:"Games",world:"World",life:"Deutsch Life",exp:"German Experiences",mygermany:"My Germany",dlife:"Training Situations",stories:"Stories",survive:"Survival",challenge:"Challenge",me:"Profile",practice:"Smart training",tutor:"Tutor",roadmap:"Roadmap",labs:"Labs",profile:"Account",analytics:"Progress",login:"Login",logout:"Logout",review:"Review",mistakes:"Mistakes",stats:"Stats",planner:"Planner",favorites:"Favorites",settings:"Settings",skip_to_main:"Skip to main content",foot_terms:"Terms & Conditions",side_level:"Current level:",acad_badge:"Academy portal",acad_title:"Academy portal",acad_lead:"Academy and teacher sections run on real Supabase data when the database is configured. Without the migration only setup status is shown — no results are invented. Payments, certificates, and custom domains are out of scope.",acad_scope_t:"Supervised pilot scope",acad_scope_d:"The supervised pilot is limited to reviewed A1 slices (K1–K5) after qualified teacher review. B2 content is introductory only, banks are unreviewed, and exams are internal — not official certificates.",acad_open_learner:"Open the learner app ←",acad_eyebrow:"Academy portal • content not yet approved",acad_priv_terms:"Privacy & Terms",hero_tag:"🇩🇪 Level A1 • German Learning + Technology",hero_welcome:"Welcome to",hero_words:"Start words 📚",hero_quiz:"Test yourself 📝",hero_review:"Today's review 🧠",hero_progress:"Progress",dash_words:"📚 Words",dash_quiz:"📝 Start a quiz",dash_review:"🧠 Start studying",plan_today:"🎯 Today's plan",plan_open:"Open plan",quick_head:"⚡ Quick actions",quick_flash:"🃏 Flashcard",quick_sent:"💬 A1 sentences",quick_verbs:"⚡ Verb conjugation",quick_listen:"🎧 Listening quiz",quick_rule:"📐 Rule of the day",quick_mist:"❌ My mistakes",stat_saved:"Saved words",stat_due:"Need review",stat_days:"Study days",stat_tests:"Quizzes taken",stat_correct:"Correct answers",stat_streak:"Streak days in a row",title_vocab:"📚 German words",add_word:"+ Add word",f_allcats:"All categories",f_alltypes:"All types",t_noun:"Noun",t_verb:"Verb",t_adj:"Adjective",t_pron:"Pronoun",t_part:"Particle",t_vocabw:"Vocabulary",f_allstatus:"All states",s_new:"🆕 New",s_review:"🔁 Review",s_hard:"🔴 Hard",s_known:"✅ Known",s_later:"⏳ Later",f_allart:"der/die/das all",f_noart:"No article",f_allkap:"All chapters",f_alllevels:"All levels",flash_conn_title:"🔗 Connected content",mist_cat_all:"📂 All categories",mist_view_all:"👁️ All",mist_view_weak:"🔴 Weak (3+)",mist_view_recent:"🕒 Recent",mist_view_fixed:"✅ Fixed",mist_view_mastered:"🏆 Mastered",account_settings:"Account Settings",display_name:"Display Name",enter_name:"Enter your name",save:"Save",saved:"Saved ✅",sync_status:"Sync Status",loading:"Loading...",sync_unavailable:"Unavailable",last_sync:"Last Sync",never_synced:"Never synced",data_version:"Data Version",connected_devices:"Connected Devices",sync_now:"Sync Now",syncing:"Syncing...",devices:"Devices",no_devices:"No devices registered",this_device:"This Device",danger_zone:"Danger Zone",sign_out:"Sign Out",confirm_signout:"Sign out?",delete_account:"Delete Account",confirm_delete:"This will permanently delete your account and all data. Are you sure?",sign_in:"Sign In",create_account:"Create Account",forgot_password:"Forgot Password?",email:"Email",password:"Password",phone_number:"Phone Number",send_otp:"Send OTP",verify_otp:"Verify OTP",resend_otp:"Resend code",guest_mode:"Guest mode",signed_in_as:"Signed in as",signed_out:"Signed out",guest_profile_hint:"Sign in to save your progress to the cloud and sync it across devices.",show_password:"Show password",hide_password:"Hide password",email_ph:"you@example.com",auth_pw_hint:"At least 6 characters.",auth_welcome_title:"Welcome back 👋",auth_continue_hint:"Sign in to continue your German journey where you left off.",auth_signup_title:"Create your account 🚀",auth_signup_sub:"Join Deutsch Master and keep your progress in the cloud.",auth_recovery_title:"Reset your password 🔑",auth_recovery_sub:"Enter your email and we will send you a secure reset link.",auth_recovery_send:"Send reset link",auth_back_signin:"→ Back to sign in",auth_phone_option:"📱 Continue with phone number",auth_brand_sub:"Your path from A1 to B2 — vocabulary, grammar, and listening in one place.",auth_trust_sync:"Cloud sync for your progress on all devices",auth_trust_offline:"Learn offline — syncs automatically later",auth_trust_private:"Your data is protected and never shared",auth_email_invalid:"Invalid email format.",verification_code:"Verification Code",continue_with_google:"Continue with Google",continue_with_facebook:"Continue with Facebook",auth_legacy_toggle:"Have an older account? Previous sign-in methods",account_link_title:"🔗 Link Academy account",account_link_nav:"Link Academy account",al_intro:"Link your current account to Google or enter the claim code provided by your academy manager. This page never creates a new account or deletes your progress.",al_signin_first:"Sign in with your current account first. Then you can link Google or enter your academy code.",al_account_label:"Learner account: ",al_google_title:"Google account",al_google_linked_desc:"Google is already linked to this account. Your UUID and progress are unchanged.",al_google_not_linked_desc:"If this is an older account (email/phone/Facebook), link Google now to keep the same UUID and progress. Do not create a new account.",al_google_linked_btn:"Google linked ✓",al_google_link_btn:"Link Google to this account",al_google_start_err:"Could not start Google linking. Check your connection and try again.",al_google_opening:"Opening Google…",al_google_exists:"This account is already linked to Google or the identity already exists. Reload the page to verify.",al_google_disabled:"Identity linking is not enabled in the Supabase project. The project owner must enable it in the dashboard after review.",al_google_fail:"Could not link Google. Your account was not deleted and your progress is unchanged. Try later or contact support.",al_google_started:"Google linking started. Complete the approval, then return to the app.",al_google_retry:"Could not link Google. Try again.",al_code_title:"Academy claim code",al_code_desc:"A one-time code issued by your academy manager to connect your student membership to this account. It is not a password and does not grant a role or enrollment.",al_claim_btn:"Link account",al_code_invalid:"Invalid claim code. Check the XXXXXX-XXXXXX format.",al_code_unavailable:"The claim service is not configured in this build. Ask the platform owner to enable it.",al_code_checking:"Checking the code…",al_session_expired:"Your session expired. Sign in again and retry.",al_linked:"Your account is now linked to the academy membership. The code cannot be used again.",al_already:"This account is already linked to the academy.",al_code_expired:"The code expired. Ask your academy manager for a new code.",al_code_used:"This code has already been used. Ask your academy manager for a new one.",al_code_conflict:"This membership is linked to another account. The code was not consumed and your membership is unchanged. Contact your academy manager.",al_session_signin:"Session expired. Sign in again.",al_rate_limited:"Too many attempts. Wait a minute and try again.",al_bridge_down:"The claim service is temporarily unavailable. Nothing changed.",al_code_rejected:"The claim code is invalid or unusable. Nothing changed.",al_network:"Could not reach the claim service. Nothing changed. Try later.",or:"Or",auth_title:"Deutsch Master",auth_subtitle:"Master German",sync_migrating:"Syncing your current progress...",sync_migrated:"Progress saved to account successfully ✓",auth_error:"Sign in failed. Please try again.",invalid_credentials:"Invalid email or password.",email_exists:"This email is already registered.",invalid_otp:"Invalid or expired verification code.",otp_expired:"Verification code expired. Request a new one.",too_many_requests:"Too many attempts. Please wait and try again.",network_error:"Could not connect to server. Check your internet connection.",weak_password:"Password too weak. Use at least 6 characters.",invalid_email:"Invalid email format.",oauth_error:"External sign-in failed. Please try again.",back:"Back",enter_email_password:"Enter email and password",enter_email_first:"Enter your email first",enter_phone:"Enter phone number",enter_otp:"Enter 6-digit verification code",otp_sent:"Verification code sent to your phone",verified_success:"Verified successfully ✓",sign_in_success:"Signed in successfully ✓",account_created:"Account created successfully ✓",reset_email_sent:"Password reset link sent to your email",sync_ready:"☁ Ready",sync_syncing:"⟳ Syncing...",sync_online:"☁ Online",sync_offline:"⚠ Offline",sync_error:"⚠ Sync Error",sync_status_title:"Sync Status",title_flash:"🃏 Flashcards",flash_shuffle:"🔀 Shuffle",flash_say_word:"🔊 Word",flash_say_sent:"🔊 Sentence",flash_dir_ar_de:"🔄 Arabic → German",flash_dir_de_ar:"🔄 German → Arabic",push_head:"🔔 Study reminders",push_sub:"Daily + review reminders — works even when the app is closed (after granting permission).",push_enable:"🔔 Enable study reminders",push_enabled:"🔔 Enabled",push_on:"On ✅",push_off:"Off",push_blocked:"Blocked by browser ⚠️",push_needperm:"Needs browser permission",push_unsupported:"Not supported here",push_time:"Daily reminder time",push_idle:"Inactivity reminder",push_review:"Review reminder",push_days:"Reminder days",flash_cat:"Category",flash_kap:"Chapter",flash_type:"Type",flash_level:"Level",flash_type_all:"All",flash_no_results:"No flashcards match the selected filters.",flash_reset:"↺ Reset filters",flash_hint:"Tap to flip 🔄",flash_prev:"⏮ Previous",rate_easy:"😊 Easy",rate_mid:"😐 Medium",rate_forgot:"😵 Forgot",rate_good:"🙂 Good",rate_hard:"😟 Hard",srs_min:"minute",srs_mins:"minutes",srs_hour:"hour",srs_hours:"hours",srs_day:"day",srs_days:"days",flash_new:"New",flash_due:"Due",flash_learning:"Learning",flash_overdue:"Overdue",flash_remaining:"Remaining",flash_done:"Done",flash_session_line:"Remaining {r} • New {n} • Due {d} • Done {x}",flash_learning_soon:"A learning card returns in {m} min",flash_flip_first:"Flip the card first, then rate it.",flash_not_due:"This card is not due right now — review the due cards first.",flash_session_done:"Review session complete",flash_done_line:"You reviewed {x} cards this session",flash_new_session:"New session",flash_resume_session:"Resume session",flash_all_done:"Nothing is due right now",flash_next_due:"Next card due",anki_native_title:"Send to AnkiDroid",anki_native_unavailable:"Direct sending works only in the Android app.",anki_native_check:"Check AnkiDroid",anki_native_missing:"AnkiDroid is not installed or not supported.",anki_native_ready:"AnkiDroid is ready",anki_native_permission:"AnkiDroid database permission is required.",anki_native_grant:"Grant permission",anki_native_deck:"AnkiDroid deck",anki_native_default_deck:"Deutsch Master::Bildwortschatz",anki_native_send:"Send current card",anki_native_sending:"Sending…",anki_native_sent:"Card added and confirmed in AnkiDroid ✅",anki_native_duplicate:"This card already exists in AnkiDroid.",anki_native_error:"Could not send to AnkiDroid.",apkg_title:"Anki export / import",apkg_export:"Export .apkg deck",apkg_exporting:"Building package…",apkg_exported:"Exported {n} cards and {m} images ✅",apkg_export_error:"Could not build the .apkg package.",apkg_import:"Import .apkg",apkg_importing:"Reading package…",apkg_imported:"Imported {n} words into My Words (bank untouched).",apkg_import_skip:"Skipped {n} duplicate words.",apkg_import_error:"Invalid or unsupported .apkg file.",apkg_note:"Export includes only the verified image bank. Import adds to My Words and never touches the vocabulary bank.",title_sent:"💬 German sentences",title_sentex:"✏️ Sentence Exercises",title_verbs:"⚡ German verbs",title_grammar:"📐 Grammar (by chapter)",title_explain:"📚 Lessons",title_listen:"🎧 Listening",title_speak:"🎤 Speaking",title_talk:"💬 Chat",title_real:"🌍 Real situations",title_job:"💼 German at work",title_ach:"🏆 My awards",title_games:"🎮 Games",title_world:"🗺️ World",title_exp:"🇩🇪 German Experiences",title_mygermany:"🌍 My Germany",title_dlife:"🎭 Deutsch Life — situation training",title_career:"🧭 Career Path",title_stories:"📖 Stories",title_survive:"🇩🇪 Surviving in Germany",title_challenge:"⚡ Challenge",title_me:"🙂 My profile and report",title_practice:"💡 Smart training",title_tutor:"🤖 Tutor",title_roadmap:"🗺️ Roadmap",title_labs:"🧪 Labs",title_profile:"👤 My account",title_analytics:"📈 My progress",title_quiz:"📝 Quizzes",quiz_choose:"Choose the quiz type",qt_mixed:"🎲 Mixed (Recommended)",qt_article:"🎯 Articles",qt_dear:"📖 Word → meaning",qt_arde:"🔄 Arabic → German",qt_plural:"👥 Plural",qt_write:"✍️ Write the article",qt_listen:"🎧 Listening",qt_listenart:"🎧+🎯 Listening + article",qt_sentence:"🧩 Complete the sentence",qt_order:"🔀 Order the sentence",qt_quick:"⚡ Quick quiz ⏱️",g_kap:"Game content:",g_mixed:"Mixed",g_dlevel:"Level",g_best:"Best",g_played:"Played",g_start:"Start",g_acc:"Accuracy",gt_tower:"🗼 Artikel Tower",gt_tower_d:"Climb the tower: article then Akkusativ",gt_escape:"🗝️ German Escape",gt_escape_d:"Escape by solving 5 locks",gt_random:"🎲 Random Challenge",gt_random_d:"A different challenge each round",gt_conv:"💬 Conversation Quest",gt_conv_d:"Dialogues with varied tasks",gt_spell:"🔤 Spelling Challenge",gt_spell_d:"Spell the word right",gt_traffic:"🚦 Deutsch Traffic",gt_traffic_d:"Quick situation decisions",gt_adventure:"🗺️ German Adventure",gt_adventure_d:"Adventure across places",g_lock1:"Lock",g_solve_next:"Next ←",g_you:"You",g_cpu:"Rival",quiz_count:"Number of questions:",quiz_start:"Start the quiz 🚀",quiz_check:"Check ✅",quiz_next:"Next ⏭",quiz_quit:"Finish ✖",quiz_history:"📜 Quiz history",rev_head:"🧠 Smart review",rev_start:"Start a review session 🚀",rev_due:"📌 Words due for review today",mist_head:"❌ Review my mistakes",mist_test:"🎯 Test only my mistakes",mist_clear:"🗑️ Clear mistakes",stats_head:"📊 Statistics",stats_reset:"Reset statistics",stats_dist:"Word states distribution",stats_acc:"Success rate",stats_correct:"✅ Correct:",stats_wrong:"❌ Wrong:",stats_week:"Last 7 study days",plan_head:"🗓️ Study plan",plan_goal:"Set your daily goal",plan_words:"Daily words",plan_sents:"Number of sentences",plan_mins:"Study minutes",plan_save:"Save plan 💾",plan_prog:"Today's progress",plan_dw:"+ word studied",plan_ds:"+ sentence studied",plan_dm:"+ 5 minutes",plan_reset:"Reset today's progress",set_head:"⚙️ Settings",set_appear:"Appearance and sound",set_mode:"Mode:",set_toggle:"Toggle Dark / Light",set_speed:"Default speech rate",set_voice:"🔊 Try the German voice",set_colors:"🎨 Site colors",set_colorsub:"Choose a theme — applied instantly and saved.",set_lang:"🌐 Language",set_langsub:"Choose the interface language — applied instantly and saved.",gram_search_btn:"🔎 Search a rule",gram_search_ph:"Search: Akkusativ / Artikel / sein...",gram_noresults:"No matching rule found.",gram_lab_btn:"🧪 Grammar Lab",gram_lab_close:"✖ Close and back to explanation",gram_open:"Open ←",gl_examples:"📚 Rule examples",gl_qof:"Question {i} of {n}",gl_check:"Check ✅",gl_clear:"Clear",gl_next:"Next ⏭",gl_result:"🏁 Training result",gl_errs:"Mistakes to review",gl_recap:"📌 Quick rule recap",gl_again:"🔁 Train again",gl_back:"← All rules",set_data:"Data",set_export:"📤 Export a copy",set_import:"📥 Import",set_wipe:"🗑️ Erase all data",set_note:"All data is stored in LocalStorage and is kept on refresh.",modal_add:"➕ Add a new word",f_de:"German word",f_art:"Article",f_noart2:"No article (verb/adjective)",f_ar:"Arabic translation",f_pron:"Arabic pronunciation",f_ex:"German example",f_exar:"Example translation",f_cat:"Category",f_type:"Type",f_level:"Level",modal_addbtn:"Add Word ✅",modal_cancel:"Cancel",modal_close:"Close ✖",search_ph:"Search: Haus / house / verb / rule...",aria_menu:"Menu",app_title:"Deutsch Master | Master German",speed_title:"Speech rate",lang_title:"Language",soon_title:"Soon",vocab_search_ph:"Search with a German or Arabic word...",sent_search_ph:"Search sentences...",verb_search_ph:"Search a verb: lernen / to learn...",write_ph:"Write the article: der / die / das",lang_ar:"🇪🇬 Arabic",lang_en:"🇬🇧 EN",lang_de:"🇩🇪 Deutsch",toast_ar:"Arabic 🇪🇬",toast_en:"English 🇬🇧",toast_de:"German 🇩🇪",lang_btn_aria:"Change language",sx_sub:"Practise building and understanding German sentences — choose a chapter.",sx_questions:"questions",sx_start:"Start training 🚀",sx_notyet:"Not trained yet",sx_yourprog:"Your progress",sx_multi_h:"☑️ Choose several chapters",sx_multi_sub:"Tick chapters then start — questions come only from the selection.",sx_multi_btn:"Start the selected training 🚀",sx_mixed_h:"🔀 All chapters — mixed",sx_mixed_sub:"Mixed training from all chapters, truly shuffled.",sx_mixed_btn:"Start mixed 🌍",sx_nochoice:"Choose at least one chapter ☑️",sx_noqs:"No questions for this choice ⚠️",sx_result:"🎯 Result — ",sx_empty:"No questions yet.",sx_errors:"Your mistakes (",sx_noerr:"Excellent — no mistakes! 🎉",sx_order_hint:"Arrange the words by tapping them in the correct order.",sx_again:"🔄 New training",sx_gomist:"❌ Review my mistakes",sx_home:"🏠 Home",sx_correct:"Correct ✅ ",sx_wrong:"Wrong ❌ ",sx_yourans:"Your answer: ",sx_correctans:"Correct: ",sent_all:"All",quiz_level:"Level:",qlv_mixed:"🎲 All levels",home_eyebrow:"🇩🇪 A1 to B2 • Your German path",home_headline:"Master German. One Step at a Time.",home_sub:"Practice vocabulary, grammar, sentences, pronunciation and speaking across A1–B2 topics; coverage depth varies by level.",home_start:"Start Learning 🚀",home_continue:"Continue Learning ▶️",home_placement:"Take Placement Test 🎯",home_review:"Today's Review 🧠",home_trust_words:"words on your path",home_trust_path:"A1 → B2 learning path",home_trust_offline:"Works offline",home_cont_title:"Continue your German journey",home_cont_empty:"Start your first lesson and your next step will appear here.",home_cont_btn:"Continue now",home_today:"🎯 Today's learning",home_today_sub:"Small steps every day make the difference.",home_t_goal:"Daily goal",home_t_review:"Due for review",home_t_mistakes:"Mistakes awaiting review",home_t_challenge:"Daily challenge",home_quick:"⚡ Learning tools",home_quick_sub:"All your tools in one place.",home_road:"🗺️ Learning journey",home_road_sub:"From A1 to B2 — your real progress.",home_mot_new:"Every expert was once a beginner. Start today with one word. 🌱",home_mot_mid:"You're building German one word at a time. Keep going! 💪",home_mot_streak:"Keep your streak alive — daily practice moves you closer to the next level. 🔥",home_done:"Completed ✓",home_current:"⭐ Your current level",home_open:"Open",home_due:"due",hq_vocab_d:"Review A1 image-sourced words (K1–K10) with flashcards",hq_sent_d:"Practice available curriculum sentences with audio",hq_gram_d:"Grammar explained simply",hq_verbs_d:"Conjugate common verbs",hq_flash_d:"Quick flashcard review",hq_smart_d:"Training tuned to your gaps",hq_tutor_d:"Ask and fix your mistakes",hq_listen_d:"Train your ear for German",hq_speak_d:"Speak confidently from day one",hq_ref_d:"Complete grammar reference",hq_art_d:"Quick quiz: der/die/das",hq_lis_d:"Quick listening quiz",cmd_brand_tag:"German Learning System",cmd_h1a:"Master German with a",cmd_h1b:"system, not random lessons.",cmd_sub:"Vocabulary, grammar, sentences, pronunciation, listening, speaking and smart review — all working together in one system built around your level.",cmd_start:"Start Learning 🚀",nav_help:"Help",ref_chal_open:"Not started yet",ref_today:"Today's progress",ref_details:"Details",ref_from_words:"of your words",ref_learned:"Words learned",ref_due:"Reviews due",ref_goal_today:"Today's goal",ref_shortcuts_t:"Learning shortcuts",ref_speak_t:"Conversation",ref_flash_t:"Flashcards",ref_vocab_t:"Illustrated vocabulary",ref_sc_listen_d:"Train your ear with real German",ref_sc_speak_d:"Speak confidently from day one",ref_sc_quiz_d:"Test yourself at every level",ref_sc_gram_d:"Simple Arabic explanations with exercises",ref_sc_flash_d:"Review fast with smart repetition",ref_sc_vocab_d:"A1-B2 words with pictures, articles and plurals",ref_ai_t:"Your smart German assistant",ref_ai_d:"Ask questions, correct your sentences, and practice conversation and grammar with the AI Center in Deutsch Master.",ref_ai_btn:"Start now",ref_plan_t:"Today's plan",ref_plan_btn:"View plan",ref_plan_goal:"Daily word goal",ref_stats_t:"My statistics",ref_stats_all:"All statistics",ref_stat_streak:"Day streak",ref_stat_days:"Active days",ref_academy_t:"Academy",ref_academy_d:"Structured courses with trainer guidance and step-by-step progress tracking",ref_academy_btn:"Discover the Academy",ref_hero_credit:"Brandenburg Gate, Berlin • Thomas Wolf / Wikimedia Commons (CC BY-SA 3.0)",cmd_continue:"Continue Learning ▶️",cmd_welcome_back:"Welcome back 👋",cmd_new_h:"Start your German journey",cmd_step1t:"Find your level",cmd_step1d:"12-question test",cmd_step2t:"Start lesson one",cmd_step2d:"Level A1",cmd_step3t:"Build your routine",cmd_step3d:"A mission daily",cmd_place:"Take Placement Test 🎯",cmd_start_a1:"Start A1 🟢",cmd_how:"Study Method 📖",cmd_core:"Your overall progress",skd_vocab:"Words with articles + plurals",skd_grammar:"Rules explained + drilled",skd_sent:"Practice available curriculum sentences with audio",skd_speak:"Speak with voice input",skd_listen:"Train your ear for German",skd_review:"Smart SRS repetition",cmd_words:"words",cmd_sents:"sentences",cmd_sessions:"sessions",cmd_next:"Your next best step",cmd_next_new_t:"Find your level first",cmd_next_new_d:"A 12-question test finds your starting point on the path.",cmd_next_due:"vocabulary reviews waiting",cmd_next_mist:"open mistakes",cmd_next_mist_t:"Fix your mistakes",cmd_next_chal_t:"Today's challenge is ready",cmd_next_chal_d:"10 mixed questions — the same challenge for everyone today.",cmd_next_weak_t:"Strengthen your weak point",cmd_next_go_t:"Pick up where you left off",cmd_next_start_t:"Start your first lesson",cmd_go:"Start now",cmd_why_step:"Why this?",cmd_mission:"Today's mission",cmd_mission_sub:"Small steps every day make the difference.",cmd_m_goal:"Word goal",cmd_m_chal:"Daily challenge",cmd_m_rev:"Reviews due",cmd_m_done:"Mission complete 🎉",cmd_m_cta:"Complete today's mission",cmd_journey:"Your German journey",cmd_journey_sub:"From A1 to B1 — every step counts.",cmd_locked:"Locked 🔒",cmd_now:"Current",cmd_smart:"Smart Training",cmd_smart_sub:"Train what you actually struggle with — the system picks your weakest words automatically.",cmd_smart_cta:"Start Smart Training",cmd_smart_empty:"Train anything — your real weak points will appear here as you learn.",cmd_focus:"Today's focus",cmd_mini:"Try a mini lesson",cmd_mini_sub:"One real sentence. Thirty seconds.",cmd_mini_listen:"Listen 🔊",cmd_mini_q:"What does “lernen” mean?",cmd_mini_ok:"Correct! lernen = to learn. ✅",cmd_mini_no:"Not quite — the correct answer is highlighted.",cmd_mini_ex:"“lernen” is the verb “to learn”. The full sentence: I am learning German.",cmd_mini_more:"Continue inside Deutsch Master",cmd_explore:"Explore Deutsch Master",cmd_explore_sub:"Four worlds, one system.",cmd_g_learn:"Learn",cmd_g_practice:"Practice",cmd_g_real:"Real German",cmd_g_master:"Master",cmd_loop:"The Deutsch Master loop",cmd_loop_sub:"Learn it. Use it. Keep it.",cmd_remember:"Remember",cmd_progress:"Progress command center",cmd_week:"This week",cmd_vs:"vs last week",cmd_active:"active days",cmd_pipe:"From mistakes to mastery",cmd_pipe_sub:"Every mistake is tracked, explained and re-trained until fixed.",cmd_pipe_open:"open",cmd_pipe_fixed:"fixed",cmd_pipe_cta:"Review mistakes",cmd_pipe_clean:"You're all caught up. Keep practicing.",cmd_why:"Why Deutsch Master?",cmd_why1t:"Structured A1 path",cmd_why1d:"Chapters and lessons in order, with a final test proving mastery.",cmd_why2t:"Article + plural with every noun",cmd_why2d:"der/die/das and plurals are stored with the word — no guessing.",cmd_why3t:"Real sentences with audio",cmd_why3d:"Hundreds of sentences with German audio and translation.",cmd_why4t:"Grammar reference + drills",cmd_why4d:"Simple explanation for every rule with instant drills.",cmd_why5t:"Smart review of your errors",cmd_why5d:"An SRS system repeats your mistakes until they stick.",cmd_why6t:"Listening, speaking, tracking",cmd_why6d:"Audio labs plus precise progress stats.",cmd_method_t:"The German study method",cmd_method_sub:"Memorize → understand → build → train → review → use.",cmd_m1:"Memorize",cmd_m2:"Understand",cmd_m3:"Build sentences",cmd_m4:"Train",cmd_m5:"Review",cmd_m6:"Use",cmd_method_cta:"Learn the study method",cmd_final_t:"Your German future starts today.",hq_chal_d:"Daily challenge: 10 questions",hq_mist_d:"Review your recorded mistakes",hq_rev_d:"Smart SRS review",hq_talk_d:"Interactive conversations",hq_quiz_d:"Quizzes of every type",title_simulator:"🇩🇪 Deutschland Life — Life in Germany Simulator",title_ankidroid:"🧠 AnkiDroid",anki_study:"📖 Study",anki_add:"➕ Add",anki_browse:"🔍 Browse cards",anki_stats:"📊 Statistics",anki_show_answer:"👁️ Show answer",anki_inmin:"in {n}m",anki_indays:"in {n}d",anki_deck:"Deck",anki_overview:"Deck overview",anki_settings:"⚙️ Anki settings",anki_new:"New",anki_learning:"Learning",anki_review:"Review",anki_due:"Due today",anki_search_ph:"Search: deck: or tag: ...",anki_front:"Front",anki_back:"Back",anki_tags:"Tags",anki_save:"Save ✅",anki_cancel:"Cancel",anki_delete:"🗑️ Delete",anki_rename:"✏️ Rename",anki_export:"📤 Export CSV",anki_import:"📥 Import CSV",anki_suspend:"⏸️ Suspend",anki_bury:"📥 Bury",anki_unsuspend:"▶️ Unsuspend",anki_unbury:"📤 Unbury",anki_hero_sub:"Create cards and review them with spaced repetition.",anki_hero_note:"Review at the right time and remember more with less effort.",anki_create_card:"+ New card",anki_create_deck:"+ New deck",anki_stat_decks:"Decks",anki_stat_cards:"Cards",anki_stat_due:"Due",anki_stat_done:"Reviewed",anki_what_next:"What would you like to do?",anki_act_study_d:"Review your due cards",anki_act_card_d:"Add a new card",anki_act_deck_d:"Organize cards in a deck",anki_act_import_d:"Add existing cards",anki_my_decks:"My decks",anki_start_study:"Start studying",anki_empty_title:"No decks yet",anki_import_deck:"Import deck",anki_unit_cards:"cards",anki_unit_due:"due",anki_manage_cards:"Manage cards",anki_front_side:"Front",anki_back_side:"Back",anki_media_sec:"Media",anki_preview_sec:"Preview",anki_reset:"↺ Reset progress",anki_reschedule:"📅 Reschedule",anki_undo:"↩️ Undo",anki_custom_study:"🎯 Custom study",anki_deck_options:"⚙️ Deck options",anki_note_type:"Note type",anki_templates:"🧪 Card templates",anki_browser:"🔍 Card browser",anki_collection:"🗄️ Collection",anki_empty_state:"No decks yet. Create your first deck or generate from Deutsch Master content.",anki_generate:"⚡ Generate from app content",anki_confirm_delete:"Delete this deck? This cannot be undone.",anki_session_done:"🎉 Session complete!",anki_back_decks:"← Back to decks",anki_pick_deck:"Pick a deck first",anki_record:"🎤 Record",anki_replay:"🔊 Replay",anki_check_pron:"Check pronunciation",anki_add_image:"🖼️ Add image",anki_from_device:"📁 From device",anki_from_internet:"🌐 From internet",anki_fetch_attach:"⬇ Fetch & attach",anki_replace:"🔄 Replace",anki_remove:"🗑️ Remove",anki_media:"🖼️ Media",anki_unused_media:"Unused media",anki_cleanup:"🧹 Clean up",anki_no_unused:"No unused media",anki_img_too_large:"Image too large (500KB limit after compression)",anki_img_bad_file:"Invalid or corrupted image file",anki_img_bad_type:"Unsupported type (JPG/PNG/WEBP/GIF only)",anki_img_svg:"SVG files rejected for security",anki_img_bad_url:"Invalid image URL",anki_img_load_fail:"Could not load image (unreachable, blocked, or not an image)",anki_img_budget:"Media storage full (3MB)",anki_img_saved:"Image attached ✅",anki_gif_static:"Animated GIFs are stored as a still frame",anki_csv_media_note:"CSV keeps image references only — the JSON backup preserves image files",anki_basic:"Basic",anki_advanced:"Advanced",anki_filter_all:"All",anki_filter_new:"New",anki_filter_due:"Due",anki_filter_media:"Media",anki_next:"Next",anki_actions:"Quick actions",anki_study_now:"Study now",anki_progress:"Progress",anki_last_studied:"Last studied",anki_never:"Not studied yet",anki_today:"today",anki_empty_decks_t:"No decks yet",anki_empty_decks_s:"Create your first deck and start adding cards.",anki_empty_deck_t:"This deck is empty",anki_empty_deck_s:"Add the first card and start studying.",anki_add_first_card:"Add first card",anki_step_deck:"Choose deck",anki_step_type:"Card type",anki_step_front:"Card front",anki_step_back:"Card back",anki_front_ph:"e.g. der Tisch",anki_back_ph:"e.g. the table",anki_live_preview:"Live preview",anki_listen:"Listen",anki_cards:"Cards",anki_filter_deck:"All decks",anki_filter_type:"All types",anki_edit:"Edit",anki_duplicate:"Duplicate",anki_preview:"Preview",anki_import_title:"Import a deck",anki_import_sub:"Add an existing card deck to Deutsch Master.",anki_export_title:"Export a deck",anki_export_sub:"Save your cards for later use or transfer.",anki_formats:"Supported formats: CSV for lists, JSON for full backup (includes images). .apkg files are not supported.",anki_new_deck:"+ New deck",anki_total:"cards",anki_due_now:"due now",anki_study_mode:"Study",set_voice_title:"German pronunciation voice",set_voice_desc:"Choose the voice used for German pronunciation throughout the app",set_voice_test:"Test voice",set_voice_default:"Default voice",set_voice_none:"No German voices are currently available",set_voice_loading:"Loading voices…",set_voice_refresh:"Refresh voices",set_voice_refreshed:"Voice list refreshed",set_voice_local:"(local)",set_voice_ok:"✓ German voice available",set_voice_unavailable:"System speech is unavailable in this browser",set_voice_hint:"You can install a German voice from your device settings or use the built-in fallback pronunciation in Deutsch Master.",nav_grp_home:"Home",nav_grp_learn:"Learn",nav_grp_master:"Master",nav_grp_live:"Life & Practice",nav_grp_test:"Test & Train",nav_grp_tools:"Tools",toolkit:"All tools",career:"Career",simulator:"Germany Life Simulator",bnav_anki:"AnkiDroid",bnav_quiz:"Tests",toolkit_title:"🧭 All Deutsch Master tools",toolkit_ai_help:"Open AI Teacher for grammar explanations, sentence corrections, and practice tailored to the current page.",toolkit_academy_ai_help:"The local tutor is available here. AI for the Academy portal requires a separate gateway and dedicated tests.",nav_grp_skills:"Language skills",tool_reference:"Complete reference",tool_shadowing:"Shadowing",tool_writing:"Writing",tool_dictation:"Dictation",tool_situations:"Real-life situations",tool_erreplay:"Review mistakes",tool_howto:"Study guide",tool_account_link:"Link academy account"},
de:{flash_kicker:"VOKABELTRAINER",flash_hero_sub:"Wiederhole deinen Wortschatz schnell — wähle ein Deck und drehe die Karte.",flash_deck_total:"Karten im Deck",flash_mode_label:"Kartendeck wählen",flash_mode_note:"Zahlen aktualisieren sich sofort mit den Filtern",flash_mode_all:"Alle",flash_mode_verbs:"Verben",flash_mode_mixed:"Gemischt",flash_face_de:"Deutsch",flash_face_ar:"Arabisch",flash_progress_label:"Fortschritt",flash_empty_title:"Noch keine Karten",flash_card_aria:"Vokabelkarte — zum Umdrehen tippen",flash_verb_badge:"VERB",add_word_sub:"Füge eigene Wörter hinzu — der Dialog bleibt offen für weitere Wörter.",add_word_badge:"Meine Wörter",add_word_tip:"💡 Wähle einen Artikel oder markiere den Typ als „Verb“ — die Karte wird automatisch einsortiert.",add_word_saving:"Wird gespeichert…",add_word_saved_next:"Wort gespeichert ✅ — füge das nächste hinzu.",add_word_fail:"Wort konnte nicht gespeichert werden. Deine Eingabe bleibt erhalten — bitte erneut versuchen.",sc_add_need:"Gib zuerst Wort und Übersetzung ein.",sc_add_dup:"Wort existiert bereits: ",sc_added:"Wort hinzugefügt ✅",sc_shuffled:"Karten gemischt 🔀","ai-center":"KI-Lernzentrum",nav_ai_center:"KI-Lernzentrum",ai_center_title:"🧠 KI-Lernzentrum",dashboard:"Startseite",vocab:"Wörter",flashcards:"Flashcards",sentences:"Sätze",sentex:"Satzübungen",verbs:"Verben",grammar:"Grammatik",explain:"Erklärungen",quiz:"Testcenter",journey:"Reise",listen:"Hören",speak:"Sprechen",talk:"Chat",real:"Situationen",job:"Arbeit",ach:"Meine Erfolge",games:"Spiele",world:"Welt",life:"Deutsch Life",exp:"Deutsche Erfahrungen",mygermany:"My Germany",dlife:"Trainingssituationen",stories:"Geschichten",survive:"Überleben",challenge:"Challenge",me:"Profil",practice:"Intelligentes Training",tutor:"Tutor",roadmap:"Roadmap",labs:"Labor",profile:"Konto",analytics:"Fortschritt",login:"Anmelden",logout:"Abmelden",review:"Wiederholung",mistakes:"Meine Fehler",stats:"Statistiken",planner:"Lernplan",favorites:"Favoriten",settings:"Einstellungen",skip_to_main:"Zum Hauptinhalt springen",foot_terms:"Nutzungsbedingungen",side_level:"Aktuelles Niveau:",acad_badge:"Akademie-Portal",acad_title:"Akademie-Portal",acad_lead:"Akademie- und Lehrerbereiche nutzen echte Supabase-Daten, sobald die Datenbank konfiguriert ist. Ohne Migration wird nur der Setup-Status gezeigt — keine erfundenen Ergebnisse. Zahlungen, Zertifikate und Custom-Domains sind explizit ausgenommen.",acad_scope_t:"Umfang des betreuten Piloten",acad_scope_d:"Der betreute Pilot beschränkt sich auf geprüfte A1-Abschnitte (K1–K5) nach qualifizierter Lehrerprüfung. B2-Inhalte sind nur einführend, Datenbanken ungeprüft, Prüfungen intern — keine offiziellen Zertifikate.",acad_open_learner:"Lern-App öffnen ←",acad_eyebrow:"Akademie-Portal • Inhalte noch nicht freigegeben",acad_priv_terms:"Datenschutz & Bedingungen",hero_tag:"🇩🇪 Niveau A1 • Deutsch lernen + Technologie",hero_welcome:"Willkommen bei",hero_words:"Wörter starten 📚",hero_quiz:"Teste dich 📝",hero_review:"Heutige Wiederholung 🧠",hero_progress:"Fortschritt",dash_words:"📚 Wörter",dash_quiz:"📝 Test starten",dash_review:"🧠 Lernen starten",plan_today:"🎯 Heutiger Plan",plan_open:"Plan öffnen",quick_head:"⚡ Schnellzugriff",quick_flash:"🃏 Karteikarte",quick_sent:"💬 A1-Sätze",quick_verbs:"⚡ Verbkonjugation",quick_listen:"🎧 Hörtest",quick_rule:"📐 Regel des Tages",quick_mist:"❌ Meine Fehler",stat_saved:"Gelernte Wörter",stat_due:"Offen zur Wiederholung",stat_days:"Lerntage",stat_tests:"Gemachte Tests",stat_correct:"Richtige Antworten",stat_streak:"Streak-Tage in Folge",title_vocab:"📚 Deutsche Wörter",add_word:"+ Wort hinzufügen",f_allcats:"Alle Kategorien",f_alltypes:"Alle Typen",t_noun:"Substantiv",t_verb:"Verb",t_adj:"Adjektiv",t_pron:"Pronomen",t_part:"Partikel",t_vocabw:"Wortschatz",f_allstatus:"Alle Stände",s_new:"🆕 Neu",s_review:"🔁 Wiederholung",s_hard:"🔴 Schwer",s_known:"✅ Gewusst",s_later:"⏳ Später",f_allart:"der/die/das alle",f_noart:"Ohne Artikel",f_allkap:"Alle Kapitel",f_alllevels:"Alle Niveaus",flash_conn_title:"🔗 Verbundener Inhalt",mist_cat_all:"📂 Alle Kategorien",mist_view_all:"👁️ Alle",mist_view_weak:"🔴 Schwach (3+)",mist_view_recent:"🕒 Neu",mist_view_fixed:"✅ Behoben",mist_view_mastered:"🏆 Beherrscht",account_settings:"Kontoeinstellungen",display_name:"Anzeigename",enter_name:"Namen eingeben",save:"Speichern",saved:"Gespeichert ✅",sync_status:"Sync-Status",loading:"Lade...",sync_unavailable:"Nicht verfügbar",last_sync:"Letzte Sync",never_synced:"Noch nie synchronisiert",data_version:"Datenversion",connected_devices:"Verbundene Geräte",sync_now:"Jetzt synchronisieren",syncing:"Synchronisiere...",devices:"Geräte",no_devices:"Keine Geräte registriert",this_device:"Dieses Gerät",danger_zone:"Gefahrenzone",sign_out:"Abmelden",confirm_signout:"Abmelden?",delete_account:"Konto löschen",confirm_delete:"Dies löscht Ihr Konto und alle Daten dauerhaft. Sind Sie sicher?",sign_in:"Anmelden",create_account:"Konto erstellen",forgot_password:"Passwort vergessen?",email:"E-Mail",password:"Passwort",phone_number:"Telefonnummer",send_otp:"OTP senden",verify_otp:"OTP verifizieren",resend_otp:"Code erneut senden",guest_mode:"Gastmodus",signed_in_as:"Angemeldet als",signed_out:"Abgemeldet",guest_profile_hint:"Melde dich an, um deinen Fortschritt in der Cloud zu speichern und auf allen Geräten zu synchronisieren.",show_password:"Passwort anzeigen",hide_password:"Passwort verbergen",email_ph:"you@example.com",auth_pw_hint:"Mindestens 6 Zeichen.",auth_welcome_title:"Willkommen zurück 👋",auth_continue_hint:"Melde dich an, um deine Deutschreise fortzusetzen.",auth_signup_title:"Erstelle dein Konto 🚀",auth_signup_sub:"Werde Teil von Deutsch Master und speichere deinen Fortschritt in der Cloud.",auth_recovery_title:"Passwort zurücksetzen 🔑",auth_recovery_sub:"Gib deine E-Mail ein — wir senden dir einen sicheren Reset-Link.",auth_recovery_send:"Reset-Link senden",auth_back_signin:"→ Zurück zur Anmeldung",auth_phone_option:"📱 Mit Telefonnummer fortfahren",auth_brand_sub:"Dein Weg von A1 bis B2 — Wortschatz, Grammatik und Hören an einem Ort.",auth_trust_sync:"Cloud-Sync für deinen Fortschritt auf allen Geräten",auth_trust_offline:"Offline lernen — später automatisch synchronisieren",auth_trust_private:"Deine Daten sind geschützt und werden nie geteilt",auth_email_invalid:"Ungültiges E-Mail-Format.",verification_code:"Verifizierungscode",continue_with_google:"Mit Google fortfahren",continue_with_facebook:"Mit Facebook fortfahren",auth_legacy_toggle:"Älteres Konto? Bisherige Anmeldewege",account_link_title:"🔗 Akademie-Konto verknüpfen",account_link_nav:"Akademie-Konto verknüpfen",al_intro:"Verknüpfe dein bestehendes Konto mit Google oder gib den Code deiner Akademie-Leitung ein. Diese Seite erstellt kein neues Konto und löscht keinen Fortschritt.",al_signin_first:"Melde dich zuerst mit deinem bestehenden Konto an. Danach kannst du Google verknüpfen oder deinen Akademie-Code eingeben.",al_account_label:"Lernkonto: ",al_google_title:"Google-Konto",al_google_linked_desc:"Google ist bereits mit diesem Konto verknüpft. UUID und Fortschritt bleiben unverändert.",al_google_not_linked_desc:"Wenn dies ein älteres Konto ist (E-Mail/Telefon/Facebook), verknüpfe jetzt Google, um dieselbe UUID und denselben Fortschritt zu behalten. Erstelle kein neues Konto.",al_google_linked_btn:"Google verknüpft ✓",al_google_link_btn:"Google mit diesem Konto verknüpfen",al_google_start_err:"Google-Verknüpfung konnte nicht gestartet werden. Prüfe deine Verbindung und versuche es erneut.",al_google_opening:"Google wird geöffnet…",al_google_exists:"Dieses Konto ist bereits mit Google verknüpft oder die Identität existiert schon. Lade die Seite neu zur Prüfung.",al_google_disabled:"Identitätsverknüpfung ist im Supabase-Projekt nicht aktiviert. Der Projektinhaber muss sie nach der Prüfung im Dashboard aktivieren.",al_google_fail:"Google konnte nicht verknüpft werden. Dein Konto wurde nicht gelöscht und dein Fortschritt ist unverändert. Versuche es später oder kontaktiere den Support.",al_google_started:"Google-Verknüpfung gestartet. Schließe die Bestätigung ab und kehre dann zur App zurück.",al_google_retry:"Google konnte nicht verknüpft werden. Versuche es erneut.",al_code_title:"Akademie-Zuordnungscode",al_code_desc:"Ein Einmalcode deiner Akademie-Leitung, der deine Schülermitgliedschaft mit diesem Konto verbindet. Er ist kein Passwort und gewährt keine Rolle oder Einschreibung.",al_claim_btn:"Konto verknüpfen",al_code_invalid:"Ungültiger Code. Prüfe das Format XXXXXX-XXXXXX.",al_code_unavailable:"Der Zuordnungsdienst ist in diesem Build nicht konfiguriert. Bitte den Plattforminhaber, ihn zu aktivieren.",al_code_checking:"Code wird geprüft…",al_session_expired:"Deine Sitzung ist abgelaufen. Melde dich erneut an und versuche es noch einmal.",al_linked:"Dein Konto ist jetzt mit der Akademiemitgliedschaft verknüpft. Der Code kann nicht erneut verwendet werden.",al_already:"Dieses Konto ist bereits mit der Akademie verknüpft.",al_code_expired:"Der Code ist abgelaufen. Bitte deine Akademie-Leitung um einen neuen Code.",al_code_used:"Dieser Code wurde bereits verwendet. Bitte deine Akademie-Leitung um einen neuen.",al_code_conflict:"Diese Mitgliedschaft ist mit einem anderen Konto verknüpft. Der Code wurde nicht verbraucht und deine Mitgliedschaft ist unverändert. Kontaktiere deine Akademie-Leitung.",al_session_signin:"Sitzung abgelaufen. Melde dich erneut an.",al_rate_limited:"Zu viele Versuche. Warte eine Minute und versuche es erneut.",al_bridge_down:"Der Zuordnungsdienst ist vorübergehend nicht verfügbar. Es wurde nichts geändert.",al_code_rejected:"Der Code ist ungültig oder nicht verwendbar. Es wurde nichts geändert.",al_network:"Der Zuordnungsdienst ist nicht erreichbar. Es wurde nichts geändert. Versuche es später.",or:"Oder",auth_title:"Deutsch Master",auth_subtitle:"Deutsch meistern",sync_migrating:"Aktuellen Fortschritt synchronisieren...",sync_migrated:"Fortschritt erfolgreich im Konto gespeichert ✓",auth_error:"Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.",invalid_credentials:"Ungültige E-Mail oder Passwort.",email_exists:"Diese E-Mail ist bereits registriert.",invalid_otp:"Ungültiger oder abgelaufener Verifizierungscode.",otp_expired:"Verifizierungscode abgelaufen. Neuen anfordern.",too_many_requests:"Zu viele Versuche. Bitte warten und erneut versuchen.",network_error:"Keine Verbindung zum Server. Internetverbindung prüfen.",weak_password:"Passwort zu schwach. Mindestens 6 Zeichen verwenden.",invalid_email:"Ungültiges E-Mail-Format.",oauth_error:"Externe Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.",back:"Zurück",enter_email_password:"E-Mail und Passwort eingeben",enter_email_first:"Zuerst E-Mail eingeben",enter_phone:"Telefonnummer eingeben",enter_otp:"6-stelligen Verifizierungscode eingeben",otp_sent:"Verifizierungscode an Telefon gesendet",verified_success:"Erfolgreich verifiziert ✓",sign_in_success:"Erfolgreich angemeldet ✓",account_created:"Konto erfolgreich erstellt ✓",reset_email_sent:"Passwort-Reset-Link an E-Mail gesendet",sync_ready:"☁ Bereit",sync_syncing:"⟳ Synchronisiere...",sync_online:"☁ Online",sync_offline:"⚠ Offline",sync_error:"⚠ Sync-Fehler",sync_status_title:"Sync-Status",title_flash:"🃏 Flashcards",flash_shuffle:"🔀 Mischen",flash_say_word:"🔊 Wort",flash_say_sent:"🔊 Satz",flash_dir_ar_de:"🔄 Arabisch → Deutsch",flash_dir_de_ar:"🔄 Deutsch → Arabisch",push_head:"🔔 Lern-Erinnerungen",push_sub:"Tägliche + Wiederholungs-Erinnerungen — funktioniert auch bei geschlossener App (nach Erlaubnis).",push_enable:"🔔 Lern-Erinnerungen aktivieren",push_enabled:"🔔 Aktiv",push_on:"An ✅",push_off:"Aus",push_blocked:"Vom Browser blockiert ⚠️",push_needperm:"Braucht Browser-Erlaubnis",push_unsupported:"Hier nicht unterstützt",push_time:"Tägliche Erinnerungszeit",push_idle:"Inaktivitäts-Erinnerung",push_review:"Wiederholungs-Erinnerung",push_days:"Erinnerungstage",flash_cat:"Kategorie",flash_kap:"Kapitel",flash_type:"Typ",flash_level:"Niveau",flash_type_all:"Alle",flash_no_results:"Keine Karteikarten für die gewählten Filter.",flash_reset:"↺ Filter zurücksetzen",flash_hint:"Tippen zum Umdrehen 🔄",flash_prev:"⏮ Zurück",rate_easy:"😊 Leicht",rate_mid:"😐 Mittel",rate_forgot:"😵 Vergessen",rate_good:"🙂 Gut",rate_hard:"😟 Schwer",srs_min:"Minute",srs_mins:"Minuten",srs_hour:"Stunde",srs_hours:"Stunden",srs_day:"Tag",srs_days:"Tage",flash_new:"Neu",flash_due:"Fällig",flash_learning:"Lernen",flash_overdue:"Überfällig",flash_remaining:"Übrig",flash_done:"Erledigt",flash_session_line:"Übrig {r} • Neu {n} • Fällig {d} • Erledigt {x}",flash_learning_soon:"Eine Lernkarte kommt in {m} Min. zurück",flash_flip_first:"Karte zuerst umdrehen, dann bewerten.",flash_not_due:"Diese Karte ist gerade nicht fällig — wiederhole zuerst die fälligen Karten.",flash_session_done:"Lernsitzung abgeschlossen",flash_done_line:"Du hast {x} Karten in dieser Sitzung wiederholt",flash_new_session:"Neue Sitzung",flash_resume_session:"Sitzung fortsetzen",flash_all_done:"Momentan ist nichts fällig",flash_next_due:"Nächste Karte fällig",anki_native_title:"An AnkiDroid senden",anki_native_unavailable:"Direktes Senden funktioniert nur in der Android-App.",anki_native_check:"AnkiDroid prüfen",anki_native_missing:"AnkiDroid ist nicht installiert oder wird nicht unterstützt.",anki_native_ready:"AnkiDroid ist bereit",anki_native_permission:"Die AnkiDroid-Datenbankberechtigung ist erforderlich.",anki_native_grant:"Berechtigung erteilen",anki_native_deck:"AnkiDroid-Deck",anki_native_default_deck:"Deutsch Master::Bildwortschatz",anki_native_send:"Aktuelle Karte senden",anki_native_sending:"Wird gesendet…",anki_native_sent:"Karte hinzugefügt und in AnkiDroid bestätigt ✅",anki_native_duplicate:"Diese Karte existiert bereits in AnkiDroid.",anki_native_error:"Senden an AnkiDroid fehlgeschlagen.",apkg_title:"Anki Export / Import",apkg_export:".apkg-Deck exportieren",apkg_exporting:"Paket wird erstellt…",apkg_exported:"{n} Karten und {m} Bilder exportiert ✅",apkg_export_error:".apkg-Paket konnte nicht erstellt werden.",apkg_import:".apkg importieren",apkg_importing:"Paket wird gelesen…",apkg_imported:"{n} Wörter zu „Meine Wörter“ hinzugefügt (Bank unverändert).",apkg_import_skip:"{n} doppelte Wörter übersprungen.",apkg_import_error:"Ungültige oder nicht unterstützte .apkg-Datei.",apkg_note:"Der Export enthält nur die verifizierte Bildwortbank. Der Import ergänzt „Meine Wörter“ und verändert die Wortbank nicht.",title_sent:"💬 Deutsche Sätze",title_sentex:"✏️ Satzübungen",title_verbs:"⚡ Deutsche Verben",title_grammar:"📐 Grammatik (nach Kapiteln)",title_explain:"📚 Erklärungen",title_listen:"🎧 Hören",title_speak:"🎤 Sprechen",title_talk:"💬 Chat",title_real:"🌍 Echte Situationen",title_job:"💼 Deutsch bei der Arbeit",title_ach:"🏆 Meine Erfolge",title_games:"🎮 Spiele",title_world:"🗺️ Welt",title_exp:"🇩🇪 Deutsche Erfahrungen",title_mygermany:"🌍 My Germany",title_dlife:"🎭 Deutsch Life — Situationstraining",title_career:"🧭 Berufsweg",title_stories:"📖 Geschichten",title_survive:"🇩🇪 Überleben in Deutschland",title_challenge:"⚡ Challenge",title_me:"🙂 Mein Profil und Bericht",title_practice:"💡 Intelligentes Training",title_tutor:"🤖 Tutor",title_roadmap:"🗺️ Roadmap",title_labs:"🧪 Labor",title_profile:"👤 Mein Konto",title_analytics:"📈 Mein Fortschritt",title_quiz:"📝 Tests",quiz_choose:"Wähle die Testart",qt_mixed:"🎲 Gemischt (empfohlen)",qt_article:"🎯 Artikel",qt_dear:"📖 Wort → Bedeutung",qt_arde:"🔄 Arabisch → Deutsch",qt_plural:"👥 Plural",qt_write:"✍️ Artikel schreiben",qt_listen:"🎧 Hören",qt_listenart:"🎧+🎯 Hören + Artikel",qt_sentence:"🧩 Satz vervollständigen",qt_order:"🔀 Satz ordnen",qt_quick:"⚡ Schnelltest ⏱️",g_kap:"Spielinhalt:",g_mixed:"Gemischt",g_dlevel:"Stufe",g_best:"Beste",g_played:"Gespielt",g_start:"Start",g_acc:"Genauigkeit",gt_tower:"🗼 Artikel Tower",gt_tower_d:"Turm erklimmen: Artikel, dann Akkusativ",gt_escape:"🗝️ German Escape",gt_escape_d:"Entkomme mit 5 Schlössern",gt_random:"🎲 Random Challenge",gt_random_d:"Jede Runde anders",gt_conv:"💬 Conversation Quest",gt_conv_d:"Dialoge mit Aufgaben",gt_spell:"🔤 Spelling Challenge",gt_spell_d:"Schreib das Wort richtig",gt_traffic:"🚦 Deutsch Traffic",gt_traffic_d:"Schnelle Entscheidungen",gt_adventure:"🗺️ German Adventure",gt_adventure_d:"Abenteuer an Orten",g_lock1:"Schloss",g_solve_next:"Weiter ←",g_you:"Du",g_cpu:"Gegner",quiz_count:"Anzahl der Fragen:",quiz_start:"Test starten 🚀",quiz_check:"Prüfen ✅",quiz_next:"Weiter ⏭",quiz_quit:"Beenden ✖",quiz_history:"📜 Testverlauf",rev_head:"🧠 Intelligente Wiederholung",rev_start:"Wiederholung starten 🚀",rev_due:"📌 Heute zu wiederholende Wörter",mist_head:"❌ Meine Fehler ansehen",mist_test:"🎯 Nur meine Fehler testen",mist_clear:"🗑️ Fehler löschen",stats_head:"📊 Statistiken",stats_reset:"Statistiken zurücksetzen",stats_dist:"Verteilung der Wortstände",stats_acc:"Erfolgsquote",stats_correct:"✅ Richtig:",stats_wrong:"❌ Falsch:",stats_week:"Letzte 7 Lerntage",plan_head:"🗓️ Lernplan",plan_goal:"Setze dein Tagesziel",plan_words:"Tägliche Wörter",plan_sents:"Anzahl der Sätze",plan_mins:"Lernminuten",plan_save:"Plan speichern 💾",plan_prog:"Heutiger Fortschritt",plan_dw:"+ gelerntes Wort",plan_ds:"+ gelernter Satz",plan_dm:"+ 5 Minuten",plan_reset:"Heutigen Fortschritt zurücksetzen",set_head:"⚙️ Einstellungen",set_appear:"Darstellung und Ton",set_mode:"Modus:",set_toggle:"Dark / Light wechseln",set_speed:"Standard-Sprechtempo",set_voice:"🔊 Deutsche Stimme testen",set_colors:"🎨 Farben der Seite",set_colorsub:"Wähle ein Theme — wird sofort angewendet und gespeichert.",set_lang:"🌐 Sprache",set_langsub:"Wähle die Sprache — wird sofort übernommen und gespeichert.",gram_search_btn:"🔎 Regel suchen",gram_search_ph:"Suche: Akkusativ / Artikel / sein...",gram_noresults:"Keine passende Regel gefunden.",gram_lab_btn:"🧪 Grammatik-Labor",gram_lab_close:"✖ Schließen und zurück zur Erklärung",gram_open:"Öffnen ←",gl_examples:"📚 Regelbeispiele",gl_qof:"Frage {i} von {n}",gl_check:"Prüfen ✅",gl_clear:"Löschen",gl_next:"Weiter ⏭",gl_result:"🏁 Trainingsergebnis",gl_errs:"Fehler zur Wiederholung",gl_recap:"📌 Kurze Regelwiederholung",gl_again:"🔁 Nochmal üben",gl_back:"← Alle Regeln",set_data:"Daten",set_export:"📤 Kopie exportieren",set_import:"📥 Importieren",set_wipe:"🗑️ Alle Daten löschen",set_note:"Alle Daten sind in LocalStorage gespeichert und bleiben beim Neuladen erhalten.",modal_add:"➕ Neues Wort hinzufügen",f_de:"Deutsches Wort",f_art:"Artikel",f_noart2:"Ohne Artikel (Verb/Adjektiv)",f_ar:"Arabische Übersetzung",f_pron:"Arabische Aussprache",f_ex:"Deutsches Beispiel",f_exar:"Beispielübersetzung",f_cat:"Kategorie",f_type:"Typ",f_level:"Niveau",modal_addbtn:"Wort hinzufügen ✅",modal_cancel:"Abbrechen",modal_close:"Schließen ✖",search_ph:"Suchen: Haus / Haus / Verb / Regel...",aria_menu:"Menü",app_title:"Deutsch Master | Deutsch meistern",speed_title:"Sprechtempo",lang_title:"Sprache",soon_title:"Bald",vocab_search_ph:"Mit deutschem oder arabischem Wort suchen...",sent_search_ph:"Sätze suchen...",verb_search_ph:"Verb suchen: lernen / lernen...",write_ph:"Artikel schreiben: der / die / das",lang_ar:"🇪🇬 Arabisch",lang_en:"🇬🇧 EN",lang_de:"🇩🇪 Deutsch",toast_ar:"Arabisch 🇪🇬",toast_en:"Englisch 🇬🇧",toast_de:"Deutsch 🇩🇪",lang_btn_aria:"Sprache ändern",sx_sub:"Übe deutsche Sätze zu bilden und zu verstehen — wähle ein Kapitel.",sx_questions:"Fragen",sx_start:"Training starten 🚀",sx_notyet:"Noch nicht geübt",sx_yourprog:"Dein Fortschritt",sx_multi_h:"☑️ Mehrere Kapitel wählen",sx_multi_sub:"Kreuze Kapitel an und starte — Fragen kommen nur aus der Auswahl.",sx_multi_btn:"Ausgewähltes Training starten 🚀",sx_mixed_h:"🔀 Alle Kapitel — gemischt",sx_mixed_sub:"Gemischtes Training aus allen Kapiteln, echt gemischt.",sx_mixed_btn:"Gemischt starten 🌍",sx_nochoice:"Wähle mindestens ein Kapitel ☑️",sx_noqs:"Keine Fragen für diese Auswahl ⚠️",sx_result:"🎯 Ergebnis — ",sx_empty:"Noch keine Fragen.",sx_errors:"Deine Fehler (",sx_noerr:"Ausgezeichnet — keine Fehler! 🎉",sx_order_hint:"Ordne die Wörter durch Antippen in der richtigen Reihenfolge.",sx_again:"🔄 Neues Training",sx_gomist:"❌ Meine Fehler ansehen",sx_home:"🏠 Startseite",sx_correct:"Richtig ✅ ",sx_wrong:"Falsch ❌ ",sx_yourans:"Deine Antwort: ",sx_correctans:"Richtig: ",home_eyebrow:"🇩🇪 Von A1 bis B2 • Dein Deutsch-Weg",home_headline:"Beherrsche Deutsch. Schritt für Schritt.",home_sub:"Übe Wortschatz, Grammatik, Sätze, Aussprache und Sprechen zu A1–B2-Themen; die Abdeckung variiert je Niveau.",home_start:"Lernen starten 🚀",home_continue:"Weiterlernen ▶️",home_placement:"Einstufungstest machen 🎯",home_review:"Heutige Wiederholung 🧠",home_trust_words:"Wörter auf deinem Weg",home_trust_path:"Lernpfad A1 → B2",home_trust_offline:"Funktioniert offline",home_cont_title:"Setze deine Deutsch-Reise fort",home_cont_empty:"Starte deine erste Lektion, dann erscheint hier dein nächster Schritt.",home_cont_btn:"Jetzt weiter",home_today:"🎯 Heutiges Lernen",home_today_sub:"Kleine Schritte jeden Tag machen den Unterschied.",home_t_goal:"Tagesziel",home_t_review:"Zur Wiederholung fällig",home_t_mistakes:"Fehler warten auf Wiederholung",home_t_challenge:"Tages-Challenge",home_quick:"⚡ Lernwerkzeuge",home_quick_sub:"Alle Werkzeuge an einem Ort.",home_road:"🗺️ Lernreise",home_road_sub:"Von A1 bis B2 — dein echter Fortschritt.",home_mot_new:"Jeder Experte war einmal Anfänger. Starte heute mit einem Wort. 🌱",home_mot_mid:"Du baust Deutsch Wort für Wort auf. Weiter so! 💪",home_mot_streak:"Halte deine Serie am Leben — tägliches Üben bringt dich näher ans nächste Niveau. 🔥",home_done:"Abgeschlossen ✓",home_current:"⭐ Dein aktuelles Niveau",home_open:"Öffnen",home_due:"fällig",hq_vocab_d:"Bildbasierten A1-Wortschatz K1–K10 mit Karten wiederholen",hq_sent_d:"Verfügbare Lehrplansätze mit Audio üben",hq_gram_d:"Einfach erklärte Grammatik",hq_verbs_d:"Häufige Verben konjugieren",hq_flash_d:"Schnelle Karteikarten-Wiederholung",hq_smart_d:"Training für deine Lücken",hq_tutor_d:"Fragen und Fehler korrigieren",hq_listen_d:"Dein Ohr für Deutsch trainieren",hq_speak_d:"Von Anfang an selbstbewusst sprechen",hq_ref_d:"Vollständige Grammatik-Referenz",hq_art_d:"Schnelltest: der/die/das",hq_lis_d:"Schneller Hörtest",cmd_brand_tag:"Deutsch-Lernsystem",cmd_h1a:"Beherrsche Deutsch mit",cmd_h1b:"System, nicht Zufallslektionen.",cmd_sub:"Wortschatz, Grammatik, Sätze, Aussprache, Hören, Sprechen und intelligente Wiederholung — alles in einem System rund um dein Niveau.",cmd_start:"Lernen starten 🚀",nav_help:"Hilfe",ref_chal_open:"Noch nicht gestartet",ref_today:"Heutiger Fortschritt",ref_details:"Details",ref_from_words:"deiner Wörter",ref_learned:"Gelernte Wörter",ref_due:"Fällige Wiederholungen",ref_goal_today:"Tagesziel",ref_shortcuts_t:"Lern-Abkürzungen",ref_speak_t:"Gespräch",ref_flash_t:"Karteikarten",ref_vocab_t:"Bildwortschatz",ref_sc_listen_d:"Trainiere dein Gehör mit echtem Deutsch",ref_sc_speak_d:"Sprich von Tag eins an sicher",ref_sc_quiz_d:"Teste dich auf jedem Niveau",ref_sc_gram_d:"Einfache Erklärungen auf Arabisch mit Übungen",ref_sc_flash_d:"Schnell wiederholen mit smarter Wiederholung",ref_sc_vocab_d:"A1-B2 Wörter mit Bildern, Artikeln und Plural",ref_ai_t:"Dein smarter Deutsch-Assistent",ref_ai_d:"Stelle Fragen, korrigiere deine Sätze und übe Gespräch und Grammatik im KI-Center von Deutsch Master.",ref_ai_btn:"Jetzt starten",ref_plan_t:"Heutiger Plan",ref_plan_btn:"Plan ansehen",ref_plan_goal:"Tägliches Wortziel",ref_stats_t:"Meine Statistik",ref_stats_all:"Alle Statistiken",ref_stat_streak:"Streak-Tage",ref_stat_days:"Aktive Tage",ref_academy_t:"Akademie",ref_academy_d:"Strukturierte Kurse mit Trainerbegleitung und Schritt-für-Schritt-Fortschrittsverfolgung",ref_academy_btn:"Akademie entdecken",ref_hero_credit:"Brandenburger Tor, Berlin • Thomas Wolf / Wikimedia Commons (CC BY-SA 3.0)",cmd_continue:"Weiterlernen ▶️",cmd_welcome_back:"Willkommen zurück 👋",cmd_new_h:"Starte deine Deutsch-Reise",cmd_step1t:"Finde dein Niveau",cmd_step1d:"12-Fragen-Test",cmd_step2t:"Starte Lektion eins",cmd_step2d:"Niveau A1",cmd_step3t:"Baue deine Routine",cmd_step3d:"Täglich eine Mission",cmd_place:"Einstufungstest machen 🎯",cmd_start_a1:"A1 starten 🟢",cmd_how:"Lernmethode 📖",cmd_core:"Dein Gesamtfortschritt",skd_vocab:"Wörter mit Artikeln + Plural",skd_grammar:"Regeln erklärt + geübt",skd_sent:"Verfügbare Lehrplansätze mit Audio üben",skd_speak:"Sprechen mit Spracheingabe",skd_listen:"Trainiere dein Ohr für Deutsch",skd_review:"Intelligente SRS-Wiederholung",cmd_words:"Wörter",cmd_sents:"Sätze",cmd_sessions:"Einheiten",cmd_next:"Dein nächster bester Schritt",cmd_next_new_t:"Finde zuerst dein Niveau",cmd_next_new_d:"Ein 12-Fragen-Test findet deinen Startpunkt auf dem Pfad.",cmd_next_due:"Vokabelwiederholungen warten",cmd_next_mist:"offene Fehler",cmd_next_mist_t:"Korrigiere deine Fehler",cmd_next_chal_t:"Die Tages-Challenge ist bereit",cmd_next_chal_d:"10 gemischte Fragen — heute für alle dieselbe Challenge.",cmd_next_weak_t:"Stärke deine Schwäche",cmd_next_go_t:"Mach weiter, wo du aufgehört hast",cmd_next_start_t:"Starte deine erste Lektion",cmd_go:"Jetzt starten",cmd_why_step:"Warum das?",cmd_mission:"Tagesmission",cmd_mission_sub:"Kleine Schritte jeden Tag machen den Unterschied.",cmd_m_goal:"Wortziel",cmd_m_chal:"Tages-Challenge",cmd_m_rev:"Fällige Wiederholungen",cmd_m_done:"Mission erfüllt 🎉",cmd_m_cta:"Erfülle die Tagesmission",cmd_journey:"Deine Deutsch-Reise",cmd_journey_sub:"Von A1 bis B1 — jeder Schritt zählt.",cmd_locked:"Gesperrt 🔒",cmd_now:"Aktuell",cmd_smart:"Intelligentes Training",cmd_smart_sub:"Übe, womit du wirklich kämpfst — das System wählt automatisch deine schwächsten Wörter.",cmd_smart_cta:"Intelligentes Training starten",cmd_smart_empty:"Übe irgendetwas — deine echten Schwächen erscheinen hier beim Lernen.",cmd_focus:"Heutiger Fokus",cmd_mini:"Probiere eine Mini-Lektion",cmd_mini_sub:"Ein echter Satz. Dreißig Sekunden.",cmd_mini_listen:"Anhören 🔊",cmd_mini_q:"Was bedeutet „lernen“?",cmd_mini_ok:"Richtig! lernen = lernen. ✅",cmd_mini_no:"Nicht ganz — die richtige Antwort ist markiert.",cmd_mini_ex:"„lernen“ heißt: sich Wissen aneignen. Der ganze Satz: Ich eigne mir Deutsch an.",cmd_mini_more:"Weiter in Deutsch Master",cmd_explore:"Entdecke Deutsch Master",cmd_explore_sub:"Vier Welten, ein System.",cmd_g_learn:"Lernen",cmd_g_practice:"Üben",cmd_g_real:"Echtes Deutsch",cmd_g_master:"Meistern",cmd_loop:"Der Deutsch-Master-Kreislauf",cmd_loop_sub:"Lerne es. Nutze es. Behalte es.",cmd_remember:"Behalten",cmd_progress:"Fortschrittszentrale",cmd_week:"Diese Woche",cmd_vs:"vs. letzte Woche",cmd_active:"aktive Tage",cmd_pipe:"Von Fehlern zu Können",cmd_pipe_sub:"Jeder Fehler wird verfolgt, erklärt und trainiert, bis er sitzt.",cmd_pipe_open:"offen",cmd_pipe_fixed:"behoben",cmd_pipe_cta:"Fehler wiederholen",cmd_pipe_clean:"Du bist auf Stand. Übe weiter.",cmd_why:"Warum Deutsch Master?",cmd_why1t:"Strukturierter A1-Pfad",cmd_why1d:"Kapitel und Lektionen der Reihe nach, mit Abschlusstest.",cmd_why2t:"Artikel + Plural bei jedem Nomen",cmd_why2d:"der/die/das und Plural werden mit dem Wort gelernt — kein Raten.",cmd_why3t:"Echte Sätze mit Audio",cmd_why3d:"Hunderte Sätze mit deutschem Audio und Übersetzung.",cmd_why4t:"Grammatik-Referenz + Übungen",cmd_why4d:"Einfache Erklärung jeder Regel mit sofortigen Übungen.",cmd_why5t:"Intelligente Fehlerwiederholung",cmd_why5d:"Ein SRS-System wiederholt deine Fehler, bis sie sitzen.",cmd_why6t:"Hören, Sprechen, Tracking",cmd_why6d:"Audio-Labore plus präzise Fortschrittsdaten.",cmd_method_t:"Die Deutsch-Lernmethode",cmd_method_sub:"Merken → Verstehen → Bilden → Trainieren → Wiederholen → Anwenden.",cmd_m1:"Merken",cmd_m2:"Verstehen",cmd_m3:"Sätze bilden",cmd_m4:"Trainieren",cmd_m5:"Wiederholen",cmd_m6:"Anwenden",cmd_method_cta:"Lernmethode entdecken",cmd_final_t:"Deine deutsche Zukunft beginnt heute.",hq_chal_d:"Tages-Challenge: 10 Fragen",hq_mist_d:"Deine gespeicherten Fehler wiederholen",hq_rev_d:"Intelligente SRS-Wiederholung",hq_talk_d:"Interaktive Gespräche",hq_quiz_d:"Tests aller Art",title_simulator:"🇩🇪 Deutschland Life — Leben-in-Deutschland-Simulation",title_ankidroid:"🧠 AnkiDroid",anki_study:"📖 Lernen",anki_add:"➕ Hinzufügen",anki_browse:"🔍 Karten suchen",anki_stats:"📊 Statistiken",anki_show_answer:"👁️ Antwort zeigen",anki_inmin:"in {n} Min.",anki_indays:"in {n} T.",anki_deck:"Stapel",anki_overview:"Stapelübersicht",anki_settings:"⚙️ Anki-Einstellungen",anki_new:"Neu",anki_learning:"Lernen",anki_review:"Wiederholung",anki_due:"Heute fällig",anki_search_ph:"Suchen: deck: oder tag: ...",anki_front:"Vorderseite",anki_back:"Rückseite",anki_tags:"Schlagwörter",anki_save:"Speichern ✅",anki_cancel:"Abbrechen",anki_delete:"🗑️ Löschen",anki_rename:"✏️ Umbenennen",anki_export:"📤 CSV exportieren",anki_import:"📥 CSV importieren",anki_suspend:"⏸️ Aussetzen",anki_bury:"📥 Vergraben",anki_unsuspend:"▶️ Reaktivieren",anki_unbury:"📤 Ausgraben",anki_hero_sub:"Erstelle Karten und lerne sie mit Spaced Repetition.",anki_hero_note:"Lerne zum richtigen Zeitpunkt und behalte mehr mit weniger Aufwand.",anki_create_card:"+ Neue Karte",anki_create_deck:"+ Neuer Stapel",anki_stat_decks:"Stapel",anki_stat_cards:"Karten",anki_stat_due:"Fällig",anki_stat_done:"Gelernt",anki_what_next:"Was möchtest du tun?",anki_act_study_d:"Fällige Karten wiederholen",anki_act_card_d:"Neue Karte hinzufügen",anki_act_deck_d:"Karten in einem Stapel organisieren",anki_act_import_d:"Bestehende Karten hinzufügen",anki_my_decks:"Meine Stapel",anki_start_study:"Jetzt lernen",anki_empty_title:"Noch keine Stapel",anki_import_deck:"Stapel importieren",anki_unit_cards:"Karten",anki_unit_due:"fällig",anki_manage_cards:"Karten verwalten",anki_front_side:"Vorderseite",anki_back_side:"Rückseite",anki_media_sec:"Medien",anki_preview_sec:"Vorschau",anki_reset:"↺ Fortschritt zurücksetzen",anki_reschedule:"📅 Neu planen",anki_undo:"↩️ Rückgängig",anki_custom_study:"🎯 Eigenes Lernen",anki_deck_options:"⚙️ Stapeloptionen",anki_note_type:"Notiztyp",anki_templates:"🧪 Kartenvorlagen",anki_browser:"🔍 Kartenbrowser",anki_collection:"🗄️ Sammlung",anki_empty_state:"Noch keine Stapel. Erstelle deinen ersten Stapel oder generiere ihn aus Deutsch-Master-Inhalten.",anki_generate:"⚡ Aus App-Inhalten generieren",anki_confirm_delete:"Diesen Stapel löschen? Das kann nicht rückgängig gemacht werden.",anki_session_done:"🎉 Sitzung beendet!",anki_back_decks:"← Zurück zu den Stapeln",anki_pick_deck:"Wähle zuerst einen Stapel",anki_record:"🎤 Aufnehmen",anki_replay:"🔊 Wiedergeben",anki_check_pron:"Aussprache prüfen",anki_add_image:"🖼️ Bild hinzufügen",anki_from_device:"📁 Vom Gerät",anki_from_internet:"🌐 Aus dem Internet",anki_fetch_attach:"⬇ Laden & anhängen",anki_replace:"🔄 Ersetzen",anki_remove:"🗑️ Entfernen",anki_media:"🖼️ Medien",anki_unused_media:"Unbenutzte Medien",anki_cleanup:"🧹 Aufräumen",anki_no_unused:"Keine unbenutzten Medien",anki_img_too_large:"Bild zu groß (Limit 500KB nach Komprimierung)",anki_img_bad_file:"Ungültige oder beschädigte Bilddatei",anki_img_bad_type:"Nicht unterstützter Typ (nur JPG/PNG/WEBP/GIF)",anki_img_svg:"SVG-Dateien aus Sicherheit abgelehnt",anki_img_bad_url:"Ungültige Bild-URL",anki_img_load_fail:"Bild konnte nicht geladen werden (nicht erreichbar, blockiert oder kein Bild)",anki_img_budget:"Medienspeicher voll (3MB)",anki_img_saved:"Bild angehängt ✅",anki_gif_static:"Animierte GIFs werden als Standbild gespeichert",anki_csv_media_note:"CSV behält nur Bildverweise — das JSON-Backup erhält die Bilddateien",anki_basic:"Basic",anki_advanced:"Erweitert",anki_filter_all:"Alle",anki_filter_new:"Neu",anki_filter_due:"Fällig",anki_filter_media:"Medien",anki_next:"Weiter",anki_actions:"Schnellzugriff",anki_study_now:"Jetzt lernen",anki_progress:"Fortschritt",anki_last_studied:"Zuletzt gelernt",anki_never:"Noch nicht gelernt",anki_today:"heute",anki_empty_decks_t:"Noch keine Decks",anki_empty_decks_s:"Erstelle dein erstes Deck und füge Karten hinzu.",anki_empty_deck_t:"Dieses Deck ist leer",anki_empty_deck_s:"Füge die erste Karte hinzu und beginne.",anki_add_first_card:"Erste Karte hinzufügen",anki_step_deck:"Deck wählen",anki_step_type:"Kartentyp",anki_step_front:"Vorderseite",anki_step_back:"Rückseite",anki_front_ph:"z. B. der Tisch",anki_back_ph:"z. B. die Antwort",anki_live_preview:"Live-Vorschau",anki_listen:"Anhören",anki_cards:"Karten",anki_filter_deck:"Alle Decks",anki_filter_type:"Alle Typen",anki_edit:"Bearbeiten",anki_duplicate:"Duplizieren",anki_preview:"Vorschau",anki_import_title:"Deck importieren",anki_import_sub:"Füge ein vorhandenes Kartendeck zu Deutsch Master hinzu.",anki_export_title:"Deck exportieren",anki_export_sub:"Speichere deine Karten für später oder zum Übertragen.",anki_formats:"Unterstützte Formate: CSV für Listen, JSON für vollständige Sicherung (inkl. Bilder). .apkg wird nicht unterstützt.",anki_new_deck:"+ Neues Deck",anki_total:"Karten",anki_due_now:"jetzt fällig",anki_study_mode:"Lernen",sent_all:"Alle",quiz_level:"Niveau:",qlv_mixed:"🎲 Alle Niveaus",set_voice_title:"Deutsche Aussprachestimme",set_voice_desc:"Waehle die Stimme fuer die deutsche Aussprache in der gesamten App",set_voice_test:"Stimme testen",set_voice_default:"Standardstimme",set_voice_none:"Keine deutschen Stimmen auf diesem Gerät verfügbar",set_voice_loading:"Stimmen werden geladen…",set_voice_refresh:"Stimmen aktualisieren",set_voice_refreshed:"Stimmenliste aktualisiert",set_voice_local:"(lokal)",set_voice_ok:"✓ Deutsche Stimme verfügbar",set_voice_unavailable:"Systemsprachausgabe ist in diesem Browser nicht verfügbar",set_voice_hint:"Du kannst eine deutsche Stimme in den Geräteeinstellungen installieren oder die eingebaute Ersatz-Aussprache in Deutsch Master verwenden.",nav_grp_home:"Start",nav_grp_learn:"Lernen",nav_grp_master:"Meistern",nav_grp_live:"Leben & Praxis",nav_grp_test:"Test & Training",nav_grp_tools:"Tools",toolkit:"Alle Werkzeuge",career:"Karriere",simulator:"Deutschland-Simulator",bnav_anki:"AnkiDroid",bnav_quiz:"Tests",toolkit_title:"🧭 Alle Deutsch-Master-Werkzeuge",toolkit_ai_help:"Öffne den KI-Lehrer für Grammatikerklärungen, Satzkorrekturen und Übungen passend zur aktuellen Seite.",toolkit_academy_ai_help:"Der lokale Tutor ist hier verfügbar. KI für das Akademieportal benötigt ein separates Gateway und eigene Tests.",nav_grp_skills:"Sprachfertigkeiten",tool_reference:"Umfassendes Nachschlagewerk",tool_shadowing:"Nachsprechen",tool_writing:"Schreiben",tool_dictation:"Diktat",tool_situations:"Alltagssituationen",tool_erreplay:"Fehler wiederholen",tool_howto:"Lernanleitung",tool_account_link:"Akademiekonto verknüpfen"}
};
try{
  Object.assign(I18N.ar,{
    tutor_heading:"المدرّس الذكي",
    tutor_subtitle:"مدرّس ألماني يشرح أخطاءك ويتكيّف مع مستواك. يعمل محليًا للضيف وبالذكاء الاصطناعي للحساب المسجّل.",
    tutor_level_title:"مستوى التدريب",
    tutor_input_ph:"اكتب بالألمانية أو الصق نصًا للمراجعة...",
    tutor_send:"إرسال ➤",
    tutor_history:"آخر المحادثات",
    tutor_empty_history:"لا توجد محادثات بعد.",
    tutor_mode_prefix:"الوضع: ",
    tutor_level_label:"مستوى التدريب: ",
    tutor_mode_correct:"تصحيح",
    tutor_mode_translate:"ترجمة",
    tutor_mode_vocab:"كلمة",
    tutor_mode_conv:"محادثة",
    tutor_mode_explain:"اشرح",
    tutor_mode_examples:"أمثلة",
    tutor_mode_writing_review:"مراجعة كتابة",
    tutor_mode_practice:"تدريب ذكي",
    tutor_correction:"التصحيح:",
    tutor_explanation:"الشرح:",
    tutor_followup:"سؤال متابعة:",
    tutor_error:"تعذّر تشغيل المدرّب الآن. حاول مرة أخرى."
  });
  Object.assign(I18N.en,{
    tutor_heading:"AI German tutor",
    tutor_subtitle:"A German teacher that explains mistakes and adapts to your level. Guests use the local tutor; signed-in learners can use AI.",
    tutor_level_title:"Practice level",
    tutor_input_ph:"Write in German or paste text for review...",
    tutor_send:"Send ➤",
    tutor_history:"Recent conversations",
    tutor_empty_history:"No conversations yet.",
    tutor_mode_prefix:"Mode: ",
    tutor_level_label:"Practice level: ",
    tutor_mode_correct:"Correct",
    tutor_mode_translate:"Translate",
    tutor_mode_vocab:"Word",
    tutor_mode_conv:"Conversation",
    tutor_mode_explain:"Explain",
    tutor_mode_examples:"Examples",
    tutor_mode_writing_review:"Writing review",
    tutor_mode_practice:"Smart practice",
    tutor_correction:"Correction:",
    tutor_explanation:"Explanation:",
    tutor_followup:"Follow-up question:",
    tutor_error:"The tutor could not start. Please try again."
  });
  Object.assign(I18N.de,{
    tutor_heading:"KI-Deutschlehrer",
    tutor_subtitle:"Ein Deutschlehrer, der Fehler erklärt und sich deinem Niveau anpasst. Gäste nutzen den lokalen Tutor; angemeldete Lernende können KI nutzen.",
    tutor_level_title:"Übungsniveau",
    tutor_input_ph:"Schreibe auf Deutsch oder füge einen Text zur Korrektur ein...",
    tutor_send:"Senden ➤",
    tutor_history:"Letzte Gespräche",
    tutor_empty_history:"Noch keine Gespräche.",
    tutor_mode_prefix:"Modus: ",
    tutor_level_label:"Übungsniveau: ",
    tutor_mode_correct:"Korrigieren",
    tutor_mode_translate:"Übersetzen",
    tutor_mode_vocab:"Wort",
    tutor_mode_conv:"Gespräch",
    tutor_mode_explain:"Erklären",
    tutor_mode_examples:"Beispiele",
    tutor_mode_writing_review:"Textprüfung",
    tutor_mode_practice:"Intelligentes Training",
    tutor_correction:"Korrektur:",
    tutor_explanation:"Erklärung:",
    tutor_followup:"Rückfrage:",
    tutor_error:"Der Tutor konnte nicht gestartet werden. Bitte versuche es erneut."
  });
}catch(e){}
 /* ---------- early-module i18n queue (same I18N system, no second dictionary) ----------
   Modules that load BEFORE this file (launch/explain/script/learn/play/sentex/
   sentx packs/world/life) cannot Object.assign(I18N) at load time (I18N is still
   undefined, so the keys would be silently dropped). They queue blocks via
   window.__earlyI18N.push({ar:{...},en:{...},de:{...}}); merged here exactly
   once into the same I18N dict consumed by the same t()/applyLang below. */
try{
  var __eq=(typeof window!=="undefined"&&window.__earlyI18N)||[];
  for(var __ei=0;__ei<__eq.length;__ei++){
    var __eb=__eq[__ei]||{};
    if(__eb.ar){try{Object.assign(I18N.ar,__eb.ar);}catch(__e1){}}
    if(__eb.en){try{Object.assign(I18N.en,__eb.en);}catch(__e2){}}
    if(__eb.de){try{Object.assign(I18N.de,__eb.de);}catch(__e3){}}
  }
  try{if(typeof window!=="undefined")window.__earlyI18N=null;}catch(__e4){}
}catch(__eqe){}
/* ---------- interface language + language-aware content field selection ----------
   Same i18n system (S.uiLang + I18N + t()): these helpers only SELECT which
   existing data field to display. German source material is never altered.
   - uilang(): "ar" (default) | "en" | "de".
   - wordMeaning(w): English gloss in en/de UI when the word carries w.en,
     otherwise the original Arabic gloss (data preserved, never blanked).
   - wordExMeaning(w): example-sentence translation (exEn when available).
   - sentMeaning(s): sentence translation (s.en when available).
   - refTitleLang(r): reference topic title (de/en/ar fields). */
function uilang(){try{var L=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";if(L==="en")return "en";if(L==="de")return "de";return "ar";}catch(e){return "ar";}}
function uiLocale(){try{var L=uilang();return L==="de"?"de":(L==="en"?"en":"ar");}catch(e){return "ar";}}
/* Fill empty English glosses from identical words (same German + article) found
   in already-loaded banks (curriculum/lib packs carry w.en; the base A1 bank
   does not), plus unambiguous German-only matches (exactly one English gloss
   exists bank-wide for that German form). Data-driven only: never invents
   translations, never touches Arabic fields or user words, idempotent,
   re-runs only when the bank grows (lazy merges append over time). */
var __enFillStamp=-1;
function backfillWordEn(){
  try{
    if(typeof VOCAB==="undefined"||!VOCAB||!VOCAB.length)return;
    if(__enFillStamp===VOCAB.length)return;
    var donor={},i,k,w,g,seen;
    for(i=0;i<VOCAB.length;i++){w=VOCAB[i];if(w&&w.en&&w.de){k=(w.de+"|"+(w.art||"")).toLowerCase();if(!donor[k])donor[k]=w.en;}}
    seen={};
    for(i=0;i<VOCAB.length;i++){w=VOCAB[i];if(w&&!w.en&&w.de){k=(w.de+"|"+(w.art||"")).toLowerCase();if(donor[k])w.en=donor[k];}}
    var uniq={},amb={};
    for(i=0;i<VOCAB.length;i++){w=VOCAB[i];if(w&&w.en&&w.de){g=w.de.toLowerCase();if(uniq[g]===undefined)uniq[g]=w.en;else if(uniq[g]!==w.en)amb[g]=1;}}
    for(i=0;i<VOCAB.length;i++){w=VOCAB[i];if(w&&!w.en&&w.de){g=w.de.toLowerCase();if(!amb[g]&&uniq[g])w.en=uniq[g];}}
    __enFillStamp=VOCAB.length;
  }catch(e){}
}
function wordMeaning(w){try{if(!w)return "";if(uilang()!=="ar"&&(w.en||""))return w.en;return w.ar||w.en||"";}catch(e){try{return (w&&w.ar)||"";}catch(_){return "";}}}
function wordExMeaning(w){try{if(!w)return "";if(uilang()!=="ar"&&(w.exEn||""))return w.exEn;return w.exAr||w.exEn||"";}catch(e){try{return (w&&w.exAr)||"";}catch(_){return "";}}}
function sentMeaning(s){try{if(!s)return "";if(uilang()!=="ar"&&(s.en||""))return s.en;return s.ar||s.en||"";}catch(e){try{return (s&&s.ar)||"";}catch(_){return "";}}}
function refTitleLang(r){try{if(!r)return "";var L=uilang();if(L==="de")return r.de||r.en||r.ar||"";if(L==="en")return r.en||r.ar||"";return r.ar||r.en||r.de||"";}catch(e){try{return (r&&r.ar)||"";}catch(_){return "";}}}
/* Re-render safe dynamic views after a language switch (no reload required).
   Active training/quiz sessions are NEVER rebuilt here (their next question or
   screen renders in the new language automatically because prompts resolve via
   t() at render time); lists, cards and summaries re-render immediately, and
   return visits to any page render fresh because the preserved-DOM cache is
   invalidated. Persistence itself is untouched (S.uiLang already saved). */
var DM_LANG_SAFE=["dashboard","vocab","sentences","verbs","grammar","review","mistakes","stats","planner","favorites","explain","settings","profile","analytics","flashcards","quiz"];
function refreshLangViews(){
  try{if(typeof DMPageState!=="undefined"&&DMPageState&&DMPageState.mem)DMPageState.mem={};}catch(e0){}
  try{window.__dmAppliedLang=null;}catch(e1){}
  try{if(typeof applyLang==="function")applyLang();}catch(e2){}
  var cur="";try{if(typeof DMPageState!=="undefined"&&DMPageState&&DMPageState.current)cur=DMPageState.current;else if(typeof dmActivePage==="function")cur=dmActivePage()||"";}catch(e3){}
  try{
    if(!cur||DM_LANG_SAFE.indexOf(cur)<0)return;
    if(cur==="dashboard"){try{if(typeof renderDashboard==="function")renderDashboard();}catch(e){}try{if(typeof renderStudyDash==="function")renderStudyDash();}catch(e){}try{if(typeof renderNotifBell==="function")renderNotifBell();}catch(e){}}
    else if(cur==="vocab"){try{if(typeof renderVocab==="function")renderVocab();}catch(e){}}
    else if(cur==="sentences"){try{if(typeof renderSentences==="function")renderSentences();}catch(e){}}
    else if(cur==="verbs"){try{if(typeof renderVerbs==="function")renderVerbs();}catch(e){}}
    else if(cur==="grammar"){try{if(typeof renderGrammar==="function")renderGrammar();}catch(e){}}
    else if(cur==="review"){try{if(typeof renderReview==="function")renderReview();}catch(e){}}
    else if(cur==="mistakes"){try{if(typeof renderMistakes==="function")renderMistakes();}catch(e){}}
    else if(cur==="stats"){try{if(typeof renderStats==="function")renderStats();}catch(e){}}
    else if(cur==="planner"){try{if(typeof renderPlanner==="function")renderPlanner();}catch(e){}}
    else if(cur==="favorites"){try{if(typeof renderFavs==="function")renderFavs();}catch(e){}}
    else if(cur==="flashcards"){try{if(typeof renderFlash==="function")renderFlash();}catch(e){}}
    else if(cur==="explain"){try{if(typeof renderExplainIndex==="function")renderExplainIndex();}catch(e){}}
    else if(cur==="profile"){try{if(typeof renderProfile==="function")renderProfile();}catch(e){}}
    else if(cur==="analytics"){try{if(typeof renderAnalytics==="function")renderAnalytics();}catch(e){}}
    else if(cur==="quiz"){
      /* Assessment Center home + TestCenter picker re-render immediately
         (picker state lives in DMTestCenter.sel, so nothing is lost); a live
         quiz session or its results screen is NEVER rebuilt here — the next
         question/navigation renders in the new language automatically. */
      try{
        var _s=null;try{if(typeof DMAssess!=="undefined"&&DMAssess.app&&typeof DMAssess.app.getSess==="function")_s=DMAssess.app.getSess();}catch(e){}
        var _live=false;
        try{_live=!!(document.querySelector("#asrBody")||document.querySelector("#assessResult"));}catch(e){}
        if(!_s&&!_live&&typeof DMAssess!=="undefined"&&DMAssess.center&&typeof DMAssess.center.renderCenter==="function")DMAssess.center.renderCenter();
      }catch(e){}
    }
    try{if(typeof applyLang==="function")applyLang();}catch(e){e=null;}
  }catch(e4){}
}
function tv(k){try{const L=S.uiLang||"ar";const d=I18N[L]||{};if(d[k]!==undefined&&d[k]!==null&&d[k]!=="")return d[k];const a=(I18N.ar||{})[k];if(a!==undefined&&a!==null&&a!=="")return a;return null;}catch(e){return null;}}
function t(k){const v=tv(k);return v===null?k:v;}
/* Dedicated AI Center navigation and page labels. */
Object.assign(I18N.ar,{toolkit_ai_help:"افتح مركز الذكاء الاصطناعي لشرح القواعد وتصحيح الجمل والتدريب المتكيف حسب مستواك."});
Object.assign(I18N.en,{toolkit_ai_help:"Open the AI Learning Center for grammar coaching, sentence correction and adaptive practice."});
Object.assign(I18N.de,{toolkit_ai_help:"Öffne das KI-Lernzentrum für Grammatik, Satzkorrektur und adaptives Üben."});

function applyLang(){
  try{
    const L=S.uiLang||"ar";
    document.documentElement.setAttribute("dir",L==="ar"?"rtl":"ltr");
    document.documentElement.setAttribute("lang",L==="ar"?"ar":(L==="de"?"de":"en"));
    try{if(I18N[L]&&I18N[L].app_title)document.title=I18N[L].app_title;}catch(e){}
  }catch(e){}
  try{
    document.querySelectorAll(".nav-item").forEach(b=>{
      const p=b.dataset.page;if(!p||!I18N[S.uiLang||"ar"][p])return;
      // Root-cause hardening: snapshot children first (live NodeList mutates
      // during removal), and enforce exactly ONE .nav-ico so the icon can
      // never render twice no matter how often applyLang runs.
      // If the button already carries its label in an inner [data-i18n] span
      // (reference entry), update that span in place instead of appending a
      // second text node, otherwise the label renders twice next to the icon.
      const kids=Array.prototype.slice.call(b.childNodes);
      kids.forEach(n=>{if(n.nodeType===3)n.remove();});
      const icons=b.querySelectorAll(".nav-ico");
      const ic=icons[0]||null;
      for(let k=1;k<icons.length;k++){try{icons[k].remove();}catch(e){}}
      const labs=b.querySelectorAll("[data-i18n]");
      if(labs.length){labs.forEach(function(el){try{el.textContent=t(el.getAttribute("data-i18n"));}catch(e){}});}
      else{b.appendChild(document.createTextNode(" "+t(p)));}
      if(ic)b.insertBefore(ic,b.firstChild);
    });
  }catch(e){}
  try{
    document.querySelectorAll("[data-i18n]").forEach(el=>{const v=tv(el.getAttribute("data-i18n"));if(v!==null)el.textContent=v;});
    document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const v=tv(el.getAttribute("data-i18n-ph"));if(v!==null)el.setAttribute("placeholder",v);});
    document.querySelectorAll("[data-i18n-title]").forEach(el=>{const v=tv(el.getAttribute("data-i18n-title"));if(v!==null)el.setAttribute("title",v);});
    document.querySelectorAll("[data-i18n-aria]").forEach(el=>{const v=tv(el.getAttribute("data-i18n-aria"));if(v!==null)el.setAttribute("aria-label",v);});
    const ls=$("langSel");if(ls)ls.value=S.uiLang||"ar";
  }catch(e){}
  try{
    const L2=S.uiLang||"ar";
    const lb=$("langBtnLabel");if(lb)lb.textContent=L2==="de"?"DE":(L2==="en"?"EN":"عربي");
    document.querySelectorAll("#langMenu [data-lang]").forEach(function(b){b.setAttribute("aria-checked",b.getAttribute("data-lang")===L2?"true":"false");});
    document.querySelectorAll("[data-setlang]").forEach(function(b){
      const on=b.getAttribute("data-setlang")===L2;
      b.classList.toggle("btn-primary",on);b.classList.toggle("btn-ghost",!on);
      b.setAttribute("aria-pressed",on?"true":"false");
    });
  }catch(e){}
  try{if(typeof populateGermanVoiceSelect==="function")populateGermanVoiceSelect();}catch(e){}
  /* DM-004: dynamic chrome rendered outside [data-i18n] is translated from its
     Arabic source through the same I18N dictionaries (content containers are
     skipped inside the helper). */
  try{if(typeof dmApplyChromeI18n==="function")dmApplyChromeI18n();}catch(e){}
  /* Bookkeeping for the showPage navigation fast-path below: records which
     language the visible chrome was last stamped with, so sidebar navigation
     can skip the full-document re-translation (plus the dashboard command
     rebuild it triggers) when the language has not changed. */
  try{window.__dmAppliedLang=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";}catch(e){}
}
/* ---------- mobile header language menu (same i18n system, no new backend) ---------- */
function setHeaderLang(v){
  if(v!=="ar"&&v!=="de"&&v!=="en")return;
  S.uiLang=v;Store.save();refreshLangViews();
  toast(v==="de"?t("toast_de"):(v==="en"?t("toast_en"):t("toast_ar")),"ok");
}
function initHeaderLang(){
  try{
    /* sidebar + settings language buttons (work with or without the old header menu) */
    document.querySelectorAll("[data-setlang]").forEach(function(b){
      if(b._wired)return;b._wired=true;
      b.addEventListener("click",function(){setHeaderLang(b.getAttribute("data-setlang"));});
    });
    const btn=$("langBtn"),menu=$("langMenu");
    if(!btn||!menu||btn._wired)return;btn._wired=true;
    const close=function(){menu.hidden=true;btn.setAttribute("aria-expanded","false");};
    btn.addEventListener("click",function(e){try{e.stopPropagation();}catch(_){}
      if(menu.hidden){menu.hidden=false;btn.setAttribute("aria-expanded","true");}
      else close();
    });
    menu.querySelectorAll("[data-lang]").forEach(function(b){
      b.addEventListener("click",function(){setHeaderLang(b.getAttribute("data-lang"));close();});
    });
    document.addEventListener("click",function(e){
      try{if(!menu.hidden&&!menu.contains(e.target)&&!btn.contains(e.target))close();}catch(_){}
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape"){try{close();}catch(_){}}});
  }catch(e){}
  try{if(typeof updateFlashDirBtn==="function")updateFlashDirBtn();}catch(e){}
}
/* ---------- notifications (in-app only) ---------- */
function buildNotifs(){
  ensureStudy();
  const out=[];
  const snapN=(typeof dmDashSnap==="function"?dmDashSnap():null);
  const due=snapN?snapN.srsDue:((typeof srsDueCount==="function")?srsDueCount():srsDue().length);
  if((S.streak.count||0)>0)out.push({i:"🔥",t:"لا تخسر سلسلتك! ("+(S.streak.count||0)+" أيام)"});
  if(due>0)out.push({i:"🧠",t:due+" كلمات تحتاج مراجعة."});
  try{
    const p=S.planner||{};const dw=(p.day===todayStr()?p.dw:0);
    if((p.words||0)>0&&dw<(p.words||0))out.push({i:"📚",t:"خطتك اليومية مكتملة بنسبة "+Math.round(dw/(p.words||1)*100)+"%. نشاط واحد آخر ويكتمل هدفك!"});
  }catch(e){}
  return out;
}
function renderNotifBell(){
  try{
    let bell=$("notifBell");
    if(!bell){
      const ta=document.querySelector(".top-actions");if(!ta)return;
      bell=document.createElement("button");bell.className="icon-btn";bell.id="notifBell";bell.title="التنبيهات";
      ta.insertBefore(bell,ta.firstChild);
      const drop=document.createElement("div");drop.id="notifDrop";ta.appendChild(drop);
      bell.addEventListener("click",()=>{
        const box=$("notifDrop");if(!box)return;
        box.classList.toggle("show");
        S.notifRead=Date.now();Store.save();
        const n=buildNotifs();
        box.innerHTML=n.length?n.map(x=>'<div class="search-hit">'+x.i+" "+escapeHtml(x.t)+"</div>").join(""):'<div class="search-hit">لا تنبيهات جديدة 🎉</div>';
        renderNotifBell();
      });
    }
    const n=buildNotifs().length;
    bell.textContent=n>0?("🔔"+n):"🔔";
  }catch(e){}
}
/* ---------- SRS (additive layer over review/mistakes) ---------- */
function srsEnsure(id){
  ensureStudy();
  if(!S.srs[id])S.srs[id]={ease:2.5,due:todayStr(),reps:0};
  return S.srs[id];
}
function srsUpdate(id,ok){
  /* Single scheduler: one rating writer for the whole app. Legacy fallback
     is kept only for a page where progress.js failed to load. */
  try{
    ensureStudy();
    if(typeof DMProgress!=="undefined"&&DMProgress&&typeof DMProgress.srsGrade==="function"){
      DMProgress.srsGrade(S,id,ok?"good":"again",Date.now());
    }else{
      const s=srsEnsure(id);
      if(ok){s.reps++;s.ease=Math.min(3,(s.ease||2.5)+0.15);const gap=s.reps<=1?1:s.reps===2?3:7;s.due=todayPlus(gap);}
      else{s.reps=0;s.ease=Math.max(1.3,(s.ease||2.5)-0.3);s.due=todayStr();}
    }
    Store.save();
  }catch(e){}
}
function srsIsDueCard(w,now){
  try{
    if(typeof DMProgress==="undefined"||!DMProgress||typeof DMProgress.srsCard!=="function")return null;
    const c=DMProgress.srsCard(S,w.id,now);
    return (c.st!=="new"&&DMProgress.srsIsDue(c,now))?c:null;
  }catch(e){return null;}
}
function srsDueCount(){
  /* Perf 104k bank: count-only twin of srsDue (same predicate, no output
     array) for length-only callers. */
  try{
    ensureStudy();
    const now=Date.now(),t=todayStr();let c=0;
    const words=(typeof dmWords==="function"?dmWords():allWords());
    for(let i=0;i<words.length;i++){const w=words[i];
      const s=S.srs[w.id];
      const m=S.mistakes&&S.mistakes[w.id];
      if(srsIsDueCard(w,now))c++;
      else if(!s&&m&&m.n>=2)c++;
      else if(s&&typeof DMProgress==="undefined"&&s.due<=t)c++;
    }
    return c;
  }catch(e){return 0;}
}
function srsDue(){
  ensureStudy();
  const now=Date.now(),out=[];
  (typeof dmWords==="function"?dmWords():allWords()).forEach(w=>{
    const s=S.srs[w.id];
    const m=S.mistakes&&S.mistakes[w.id];
    if(srsIsDueCard(w,now))out.push(w);
    else if(!s&&m&&m.n>=2)out.push(w);
  });
  return out;
}
/* ---------- dashboard upgrade: overview + continue + weak + goal + notifs ---------- */
function weakAreas(){
  const cats={};
  Object.keys(S.mistakes||{}).forEach(id=>{
    const w=wordById(id);if(!w)return;
    const k=(w.cat||"عام");
    cats[k]=(cats[k]||0)+S.mistakes[id].n;
  });
  const arr=Object.keys(cats).map(k=>({k:k,n:cats[k]})).sort((a,b)=>b.n-a.n);
  return arr.slice(0,3).map(x=>({k:x.k,n:x.n,lvl:x.n>=8?"🔴":x.n>=4?"🟠":"🟡"}));
}
function goalProgress(){
  ensureStudy();
  const g=S.plan2;
  if(g.goalType==="minutes"){const m=S.timeLog[todayStr()]||0;return {have:m,need:g.goalN,unit:"دقيقة"};}
  if(g.goalType==="acts"){const n=(_sess?_sess.n:0);return {have:n,need:g.goalN,unit:"نشاط"};}
  const p=S.planner||{};const have=(p.day===todayStr()?p.dw:0);
  return {have:have,need:(p.words||g.goalN||15),unit:"كلمة"};
}
function renderStudyDash(){
  try{
    ensureStudy();
    let host=$("dashStudy");
    if(!host){
      const anchor=$("dashLearn")||$("gamerStrip");
      if(!anchor)return;
      host=document.createElement("div");host.id="dashStudy";
      anchor.parentNode.insertBefore(host,anchor.nextSibling);
    }
    /* Perf 104k bank: cached view (same elements/order). */
    const snap=(typeof dmDashSnap==="function"?dmDashSnap():null);
    const words=snap?snap.words:((typeof dmWords==="function")?dmWords():allWords());
    const known=snap?snap.known:words.filter(w=>getStatus(w.id)==="known").length;
    const gp=goalProgress();
    const gpct=Math.min(100,Math.round(gp.have/Math.max(1,gp.need)*100));
    const last=S.lastActivity;
    const weak=weakAreas();
    const notifs=buildNotifs();
    /* --- personalized block: A1 mastery + weak grammar + recent + next steps (all from real saved data) --- */
    let a1html="",gwhtml="",acthtml="",rechtml="";
    try{
      const a1b=snap&&snap.byLevel?snap.byLevel["A1"]:null;
      const a1=a1b?{length:a1b.tot}:words.filter(w=>(w.level||"A1")==="A1");
      const a1k=a1b?a1b.kn:a1.filter(w=>getStatus(w.id)==="known").length;
      const apct=a1.length?Math.round(a1k/a1.length*100):0;
      let gsum=0,gcnt=0;Object.keys((S.grammar||{})).forEach(id=>{try{const m=typeof gramMastery==="function"?gramMastery(id):null;if(m){gsum+=m.pct;gcnt++;}}catch(e){}});
      const gavg=gcnt?Math.round(gsum/gcnt):0;
      a1html='<div class="muted">📚 مفردات A1: '+a1k+'/'+a1.length+' ('+apct+'%)</div><div class="progress"><div class="progress-fill" style="width:'+apct+'%"></div></div>'
        +'<div class="muted">📐 متوسط إتقان القواعد: '+(gcnt?gavg+'% ('+gcnt+' قاعدة مختبرة)':'لا نتائج بعد — أجب على اختبارات القواعد')+'</div>'+(gcnt?'<div class="progress"><div class="progress-fill gold" style="width:'+gavg+'%"></div></div>':"");
    }catch(e){a1html='<div class="muted">لا بيانات كافية بعد.</div>';}
    try{
      const gl=[];
      Object.keys((S.grammar||{})).forEach(id=>{try{const m=typeof gramMastery==="function"?gramMastery(id):null;if(m&&m.pct<50)gl.push({id:id,m:m});}catch(e){}});
      gl.sort((a,b)=>a.m.pct-b.m.pct);
      const gw2=Object.keys((S.gweak||{})).map(id=>({id:id,n:S.gweak[id]}));
      gwhtml=gl.length?gl.slice(0,3).map(x=>{let t=x.id;try{const g=GRAMMAR.find(g=>g.id===x.id);if(g)t=g.title;}catch(e){}return '<div class="muted">🔴 '+escapeHtml(t)+' ('+x.m.pct+'%)</div>';}).join("")
        :(gw2.length?gw2.sort((a,b)=>b.n-a.n).slice(0,3).map(x=>{let t=x.id;try{const g=GRAMMAR.find(g=>g.id===x.id);if(g)t=g.title;}catch(e){}return '<div class="muted">🟠 '+escapeHtml(t)+' ('+x.n+' أخطاء)</div>';}).join(""):'<div class="muted">لا قواعد ضعيفة — استمر! 🟢</div>');
    }catch(e){gwhtml='<div class="muted">لا بيانات بعد.</div>';}
    try{
      const h=(S.quizHistory||[]).slice(0,4);
      acthtml=h.length?h.map(q=>'<div class="muted">📝 '+escapeHtml(q.type||"اختبار")+' — '+q.score+'/'+q.total+' ('+(q.date||"")+')</div>').join(""):'<div class="muted">لا نشاط مسجل بعد — ابدأ أول اختبار! 🚀</div>';
      if(S.place&&S.place.lvl)acthtml+='<div class="muted">🎯 تحديد المستوى: <b>'+escapeHtml(S.place.lvl)+'</b></div>';
    }catch(e){acthtml='<div class="muted">لا نشاط بعد.</div>';}
    try{
      const recs=[];
      let dueN=0;try{dueN=(typeof dueCount==="function")?dueCount():dueWords().length;}catch(e){}
      if(dueN>0)recs.push({t:"🧠 راجع "+dueN+" كلمة مستحقة",go:"review"});
      const openMist=Object.keys(S.mistakes||{}).filter(id=>!S.mistakes[id].done).length;
      if(openMist>0)recs.push({t:"❌ تدرب على "+openMist+" خطأ مفتوح",go:"mistakes"});
      let wg=null;try{Object.keys((S.grammar||{})).forEach(id=>{const m=typeof gramMastery==="function"?gramMastery(id):null;if(m&&m.pct<50&&(!wg||m.pct<wg.m.pct))wg={id:id,m:m};});}catch(e){}
      if(wg){let t=wg.id;try{const g=GRAMMAR.find(g=>g.id===wg.id);if(g)t=g.title;}catch(e){}recs.push({t:"📐 راجع قاعدة: "+t,go:"grammar"});}
      if(!recs.length)recs.push({t:"⚡ تحدَّ نفسك اليوم",go:"challenge"});
      rechtml=recs.slice(0,3).map((r,i)=>'<button class="btn btn-ghost sm" data-rec="'+i+'">'+escapeHtml(r.t)+' ←</button>').join("");
      setTimeout(()=>{try{document.querySelectorAll("[data-rec]").forEach(b=>b.addEventListener("click",()=>{const r=recs[parseInt(b.getAttribute("data-rec"),10)];if(r)showPage(r.go);}));}catch(e){}},0);
    }catch(e){rechtml="";}
    host.innerHTML='<div class="panel glass reveal"><h3>🎯 هدف اليوم</h3>'
      +'<div class="row-flex"><select id="goalType"><option value="words">كلمات</option><option value="minutes">دقائق</option><option value="acts">أنشطة</option></select>'
      +'<input type="number" id="goalN" min="1" max="300" value="'+gp.need+'"><button class="btn btn-primary sm" id="goalSave">حفظ 🎯</button></div>'
      +'<div class="muted">'+gp.have+' / '+gp.need+' '+gp.unit+' ('+gpct+'%)</div><div class="progress"><div class="progress-fill" style="width:'+gpct+'%"></div></div>'
      +(last?'<div class="row-flex"><button class="btn btn-gold sm" id="contBtn">▶️ Continue Learning: '+escapeHtml(last.t)+'</button></div>':"")
      +'<h3>⚠️ نقاط الضعف</h3>'+(weak.length?weak.map(w=>'<div class="muted">'+w.lvl+" "+escapeHtml(w.k)+" ("+w.n+" أخطاء)</div>").join(""):'<div class="muted">لا أخطاء مسجلة — ممتاز! 🟢</div>')
      +'<h3>🔔 تنبيهات ('+notifs.length+')</h3>'+(notifs.length?notifs.map(n=>'<div class="muted">'+n.i+" "+escapeHtml(n.t)+"</div>").join(""):'<div class="muted">كل شيء تمام 🎉</div>')
      +'<div class="muted">📚 كلمات محفوظة: '+known+'/'+words.length+'</div></div>'
      +'<div class="panel glass reveal"><h3>🎓 إتقان A1 (من نتائجك الحقيقية)</h3>'+a1html+'</div>'
      +'<div class="panel glass reveal"><h3>📐 قواعد تحتاج مراجعة</h3>'+gwhtml+'</div>'
      +'<div class="panel glass reveal"><h3>🕘 النشاط الأخير</h3>'+acthtml+'</div>'
      +(rechtml?'<div class="panel glass reveal"><h3>➡️ خطوتك التالية</h3><div class="row-flex">'+rechtml+'</div></div>':"");
    $("goalType").value=S.plan2.goalType;$("goalN").value=gp.need;
    $("goalSave").addEventListener("click",()=>{S.plan2={goalType:$("goalType").value,goalN:Math.max(1,parseInt($("goalN").value||"15",10))};Store.save();renderStudyDash();toast("تم حفظ هدفك 🎯","ok");});
    const cb=$("contBtn");
    if(cb)cb.addEventListener("click",()=>{try{showPage(last.go);}catch(e){}});
  }catch(e){}
}
/* ---------- AI Tutor (local engine; remote hook ready, no keys in frontend) ---------- */
const TutorAPI={
  backend:"local",
  remote:null,
  ask(mode,text,context){
    if(this.backend==="remote"&&this.remote&&this.remote.ask)return this.remote.ask(mode,text,context||{});
    return Promise.resolve(TutorLocal.ask(mode,text));
  }
};
try{if(typeof window!=="undefined")window.TutorAPI=TutorAPI;}catch(e){}
const TutorLocal={
  findNoun(tok){
    const clean=tok.replace(/^[.,!?;:"]+|[.,!?;:"]+$/g,"");
    return allWords().find(w=>w.de.toLowerCase()===clean.toLowerCase()&&w.type==="اسم");
  },
  ask(mode,text){
    if(mode==="translate")return this.translate(text);
    if(mode==="vocab")return this.vocabHelp(text);
    if(mode==="explain")return this.explain(text);
    if(mode==="examples")return this.examples(text);
    if(mode==="conv")return {echo:text};
    return this.correct(text);
  },
  correct(text){
    const issues=[],fixes=[];
    let out=text.trim();
    if(out&&/[a-zäöü]/.test(out[0])){issues.push("الجملة الألمانية تبدأ بحرف كبير.");fixes.push("ابدأ بحرف كبير.");out=out[0].toUpperCase()+out.slice(1);}
    if(out&&!/[.?!]$/.test(out)){issues.push("الجملة بدون علامة نهاية.");fixes.push("أضف . أو ؟ أو ! في النهاية.");out=out+".";}
    const toks=out.split(/\s+/);
    const ARTN={der:"der",die:"die",das:"das",eine:"die",einen:"der",keine:"die",keinen:"der"};
    for(let i=0;i<toks.length-1;i++){
      const a=toks[i].replace(/[^A-Za-zäöüÄÖÜß]/g,"");
      const al=a.toLowerCase();
      const w=this.findNoun(toks[i+1]);
      if(!w)continue;
      if(al==="der"||al==="die"||al==="das"){
        if(al!==w.art){issues.push("الأداة قبل «"+w.de+"» غير صحيحة ("+a+" ← "+w.art+").");fixes.push("استخدم «"+w.art+" "+w.de+"».");toks[i]=(/^[A-ZÄÖÜ]/.test(toks[i][0])?w.art.charAt(0).toUpperCase()+w.art.slice(1):w.art);}
      }else if(al==="ein"||al==="eine"||al==="einen"){
        const should=w.art==="die"?"eine":"ein";
        if(al!==should){issues.push("النكرة قبل «"+w.de+"» غير صحيحة ("+a+" ← "+should+").");fixes.push("استخدم «"+should+" "+w.de+"».");toks[i]=should;}
      }else if(al==="kein"||al==="keine"||al==="keinen"){
        const should=w.art==="die"?"keine":"kein";
        if(al!==should){issues.push("النفي قبل «"+w.de+"» غير صحيح.");fixes.push("استخدم «"+should+" "+w.de+"».");toks[i]=should;}
      }
    }
    out=toks.join(" ");
    if(/\bnicht\s+(ein|eine)\b/i.test(out)){issues.push("بعد nicht لا تأتي أداة نكرة.");fixes.push("استخدم kein/keine بدل nicht ein: مثل Ich habe kein Auto.");out=out.replace(/\bnicht\s+ein\b/i,"kein").replace(/\bnicht\s+eine\b/i,"keine");}
    const sv=out.match(/\b(ich|du|er|sie|es|wir|ihr)\s+(bin|bist|ist|sind|seid)\s+([A-Za-zäöüÄÖÜß]+en)\b/i);
    if(sv){issues.push("لا يجتمع فعل sein مع مصدر للتعبير عن فعل تقوم به.");fixes.push("احذف "+sv[2]+" وصرّف الفعل: مثل Ich gehe zur Schule.");out=out.replace(new RegExp("\\b"+sv[2]+"\\s+","i"),"");}
    const knownNouns={};
    allWords().filter(w=>w.type==="اسم"&&/^[A-ZÄÖÜ]/.test(w.de)).forEach(w=>{knownNouns[w.de.toLowerCase()]=w.de;});
    out=out.split(/\s+/).map(tk=>{
      const core=tk.replace(/[^A-Za-zäöüÄÖÜß]/g,"");
      if(/^[a-zäöü]/.test(core)&&knownNouns[core.toLowerCase()]){
        issues.push("الاسم «"+knownNouns[core.toLowerCase()]+"» يجب أن يُكتب بحرف كبير.");fixes.push("اكتب "+knownNouns[core.toLowerCase()]+" بحرف كبير.");
        return tk.replace(core,knownNouns[core.toLowerCase()]);
      }
      return tk;
    }).join(" ");
    return {ok:issues.length===0,corrected:out,issues:issues.slice(0,5),fixes:fixes.slice(0,5)};
  },
  translate(text){
    const parts=text.split(/\s+/).map(tok=>{
      const w=allWords().find(w=>w.de.toLowerCase()===tok.replace(/[^A-Za-zäöüÄÖÜß]/g,"").toLowerCase());
      return w?w.ar+" ("+w.de+")":tok;
    });
    return {literal:parts.join(" "),note:"ترجمة حرفية كلمة-بكلمة للمساعدة، وليست ترجمة احترافية."};
  },
  vocabHelp(q){
    const t=q.trim();
    return allWords().find(w=>w.de.toLowerCase()===t.toLowerCase())||allWords().find(w=>(w.ar||"").indexOf(t)>=0&&t.length>1)||null;
  },
  explain(q){
    const t=q.trim().toLowerCase();
    return GRAMMAR.find(g=>(g.title+g.body).toLowerCase().indexOf(t)>=0&&t.length>1)||null;
  },
  examples(q){
    const w=allWords().find(w=>w.de.toLowerCase()===q.trim().toLowerCase());
    if(!w)return [];
    return [{de:w.ex||w.de+".",ar:w.exAr||w.ar}];
  }
};
try{if(typeof window!=="undefined")window.TutorLocal=TutorLocal;}catch(e){}
const TUTOR_CONV=[
{bot:"Hallo! Wie heißt du?",ar:"أهلًا! ما اسمك؟",hint:"أجب: Ich heiße ...",keys:["heiße","heisse","bin"],ok:"ممتاز! تعريف بالنفس واضح. 🎉",no:"حاول: Ich heiße + اسمك."},
{bot:"Woher kommst du?",ar:"من أين أنت؟",hint:"أجب: Ich komme aus ...",keys:["komme","aus"],ok:"رائع! استخدمت aus بشكل صحيح.",no:"حاول: Ich komme aus + بلدك."},
{bot:"Was möchtest du trinken?",ar:"ماذا تريد أن تشرب؟",hint:"أجب: Ich möchte ...",keys:["möchte","will","mag"],ok:"طلب مهذب وجميل! ☕",no:"حاول: Ich möchte + مشروب."},
{bot:"Willkommen am Flughafen! Wohin fliegen Sie?",ar:"أهلًا في المطار! إلى أين تسافر؟",hint:"أجب: Ich fliege nach ...",keys:["fliege","nach","berlin","kairo"],ok:"ممتاز! إجابة سفر واضحة. ✈️",no:"حاول: Ich fliege nach + المدينة."},
{bot:"Guten Tag! Was fehlt Ihnen?",ar:"طاب يومك! ما مشكلتك؟ (عند الطبيب)",hint:"أجب: Ich habe ...",keys:["habe","kopf","schmerzen","fieber","husten"],ok:"وصف جيد للأعراض. 🏥",no:"حاول: Ich habe + العرض (مثال: Kopfschmerzen)."}];
/* Tutor conversation stats (real counts only): turns + per-scenario practice. */
let tutorSessionResetListener=null;
function tutorStats(){try{if(!S.tutorStats)S.tutorStats={turns:0,ok:0,scen:{}};return S.tutorStats;}catch(e){return {turns:0,ok:0,scen:{}};}}
function renderTutor(){
  ensureStudy();
  $("tutorBox").innerHTML='<div class="panel glass"><h3>🤖 '+escapeHtml(t("tutor_heading"))+'</h3><div class="muted">'+escapeHtml(t("tutor_subtitle"))+'</div>'
  +'<div class="row-flex" id="tutorModes">'+["correct","translate","vocab","conv","explain","examples","writing_review","practice"].map(m=>'<button class="btn btn-ghost sm" data-tm="'+m+'">'+escapeHtml(t("tutor_mode_"+m))+'</button>').join("")
  +'<select id="tutorLevel" title="'+escapeHtml(t("tutor_level_title"))+'"><option value="A1">A1 🟢</option><option value="A2">A2 🟡</option><option value="B1">B1 🔵</option><option value="B2">B2 🟣</option></select></div>'
  +'<div class="quiz-write"><textarea id="tutorIn" maxlength="1600" rows="3" placeholder="'+escapeHtml(t("tutor_input_ph"))+'"></textarea><button class="btn btn-primary sm" id="tutorGo">'+escapeHtml(t("tutor_send"))+'</button></div>'
  +'<div id="tutorOut"></div><h4>📜 '+escapeHtml(t("tutor_history"))+'</h4><div id="tutorHist"></div></div>';
  let mode="correct";
  try{if(!S.tutorLevel)S.tutorLevel="A1";}catch(e){}
  let tutorLastSay="",usingAIHistory=false;
  const remoteTutorHistory=[];
  try{
    $("tutorLevel").value=S.tutorLevel;
    $("tutorLevel").addEventListener("change",()=>{S.tutorLevel=$("tutorLevel").value;Store.save();toast(t("tutor_level_label")+S.tutorLevel,"ok");});
    const st0=tutorStats();
    if(st0.turns)$("tutorHist").insertAdjacentHTML("beforebegin",'<div class="muted">💬 جولات المحادثة: '+st0.turns+' • إجابات موفقة: '+(st0.ok||0)+'</div>');
  }catch(e){}
  $("tutorModes").querySelectorAll("[data-tm]").forEach(b=>b.addEventListener("click",()=>{
    mode=b.getAttribute("data-tm");
    $("tutorModes").querySelectorAll("[data-tm]").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");toast(t("tutor_mode_prefix")+b.textContent,"ok");
  }));
  const hist=()=>{
    const rows=usingAIHistory?remoteTutorHistory:S.tutor.hist;
    $("tutorHist").innerHTML=rows.slice(-5).reverse().map(h=>'<div class="muted">🧑 '+escapeHtml(h.q)+'<br>🤖 '+escapeHtml(h.a)+'</div>').join("")||'<div class="muted">'+escapeHtml(t("tutor_empty_history"))+'</div>';
  };
  try{if(tutorSessionResetListener)window.removeEventListener("dm-ai-session-reset",tutorSessionResetListener);}catch(e){}
  tutorSessionResetListener=()=>{remoteTutorHistory.length=0;usingAIHistory=false;try{hist();}catch(e){}};
  try{window.addEventListener("dm-ai-session-reset",tutorSessionResetListener);}catch(e){}
  hist();
  const run=()=>{
    const q=$("tutorIn").value.trim(),go=$("tutorGo");if(!q||go&&go.disabled)return;
    if(go){go.disabled=true;go.dataset.originalLabel=go.textContent;go.textContent="…";}
    Promise.resolve().then(()=>TutorAPI.ask(mode,q,{level:S.tutorLevel||"A1",uiLanguage:S.uiLang||"ar"})).then(r=>{
      if(r&&r.localFallback)r=r.legacy;
      let a="";
      if(r&&r.aiResult){
        const z=r.aiResult;
        const ex=Array.isArray(z.examples)?z.examples.slice(0,3).map(e=>"🇩🇪 "+escapeHtml(e.german||"")+"<br>🇪🇬 "+escapeHtml(e.arabic||"")).join("<br>"):"";
        a=(z.answer?escapeHtml(z.answer):"")+(z.answer_ar?"<br><span class=muted>"+escapeHtml(z.answer_ar)+"</span>":"")+(z.corrected_text?"<br><b>"+escapeHtml(t("tutor_correction"))+"</b> "+escapeHtml(z.corrected_text):"")+(z.explanation?"<br><b>"+escapeHtml(t("tutor_explanation"))+"</b> "+escapeHtml(z.explanation):"")+(ex?"<hr>"+ex:"")+(z.next_question?"<br><b>"+escapeHtml(t("tutor_followup"))+"</b> "+escapeHtml(z.next_question):"");
        if(mode==="correct"&&z.is_correct===false)addXP(2,"tutor");
      }else if(mode==="correct"||mode==="writing_review"){
        a=(r.ok?"✅ صحيح! ممتاز.":"❌ يحتاج تصحيح.")+"<br>✅ "+escapeHtml(r.corrected)
          +(r.issues.length?"<br>لماذا؟<br>• "+r.issues.map(escapeHtml).join("<br>• "):"")
          +(r.fixes.length?"<br>💡 "+r.fixes.map(escapeHtml).join("<br>💡 "):"");
        if(!r.ok)addXP(2,"tutor");
      }else if(mode==="translate"){a="📝 "+escapeHtml(r.literal)+"<br><span class=muted>"+escapeHtml(r.note)+"</span>";}
      else if(mode==="vocab"){
        const w=r;
        a=w?("📚 "+escapeHtml(fullDe(w))+" = "+escapeHtml(w.ar)+"<br>الجمع: "+escapeHtml(w.plural||"—")+"<br>مثال: "+escapeHtml(w.ex||"—")):"لم أجد الكلمة. جرّب كلمة من القاموس.";
      }
      else if(mode==="practice"){a='<span class="muted">التدريب الذكي المخصص يحتاج تسجيل الدخول. تقدر تستخدم الاختبارات والتدريبات المحلية المتاحة كضيف.</span>';}
      else if(mode==="conv"){
        const pool=(S.tutorLevel==="A2"?TUTOR_CONV.slice(2):TUTOR_CONV.slice(0,3));
        const list=pool.length?pool:TUTOR_CONV;
        const hit=list.find(s=>s.keys.some(k=>q.toLowerCase().indexOf(k)>=0));
        const st=tutorStats();st.turns=(st.turns||0)+1;
        const sayBtn='<button class="mini-btn" id="tutorSay">🔊 استمع</button>';
        if(hit){
          st.ok=(st.ok||0)+1;
          try{st.scen[hit.bot]=(st.scen[hit.bot]||0)+1;save();}catch(e){}
          tutorLastSay=list[(list.indexOf(hit)+1)%list.length].bot;
          a=("✅ "+hit.ok+"<br>التالي ("+(S.tutorLevel||"A1")+"): "+tutorLastSay+" "+sayBtn);
        }else{
          tutorLastSay=list[0].bot;
          a=("🤖 "+tutorLastSay+" "+sayBtn+"<br><span class=muted>"+list[0].ar+" — "+list[0].hint+"</span>");
        }
        try{save();}catch(e){}
        addXP(3,"tutor-conv");
      }
      else if(mode==="explain"){
        const g=r;
        a=g?("📐 "+escapeHtml(g.title)+": "+escapeHtml(g.body)+" <button class='btn btn-ghost sm' id='tutorOpenG'>افتح الشرح 📖</button>"):"لم أجد قاعدة مطابقة. جرّب: der، Akkusativ، Plural.";
        setTimeout(()=>{const b=$("tutorOpenG");if(b&&g)b.addEventListener("click",()=>openExplain(g.id));},0);
      }
      else if(mode==="examples"){
        a=r.length?r.map(e=>"🇩🇪 "+escapeHtml(e.de)+"<br>🇪🇬 "+escapeHtml(e.ar)).join("<br>"):"لم أجد أمثلة. جرّب كلمة ألمانية.";
      }
      $("tutorOut").innerHTML='<div class="panel glass">'+a+'</div>';
      try{const sb=$("tutorSay");if(sb&&tutorLastSay)sb.addEventListener("click",()=>speak(tutorLastSay));}catch(e){}
      const tutorEntry={q:q,a:$("tutorOut").textContent.slice(0,160)};
      if(r&&r.aiResult){usingAIHistory=true;remoteTutorHistory.push(tutorEntry);while(remoteTutorHistory.length>5)remoteTutorHistory.shift();}
      else{usingAIHistory=false;S.tutor.hist.push(tutorEntry);Store.save();}
      hist();
    }).catch(err=>{
      const message=window.AICore&&typeof window.AICore.userMessage==="function"?window.AICore.userMessage(err) :t("tutor_error");
      $("tutorOut").innerHTML='<div class="quiz-feedback no">'+escapeHtml(message)+'</div>';
    }).finally(()=>{
      if(go){go.disabled=false;go.textContent=go.dataset.originalLabel||"إرسال ➤";delete go.dataset.originalLabel;}
    });
  };
  $("tutorGo").addEventListener("click",run);
  $("tutorIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();run();}});
}
/* ---------- roadmap ---------- */
const ROADMAP=[
{lvl:"A1",units:[
 {t:"المفردات الأساسية",go:"vocab",done:()=>allWords().filter(w=>getStatus(w.id)==="known").length>=50},
 {t:"القواعد الأساسية",go:"explain",done:()=>Object.keys((S.journey&&S.journey.lessons)||{}).length>=10},
 {t:"الاستماع",go:"listen",done:()=>(S.lstats.lok||0)>=5},
 {t:"التحدث",go:"speak",done:()=>(S.lstats.sok||0)>=3},
 {t:"الاختبار النهائي A1",go:"journey",done:()=>!!(S.journey&&S.journey.final&&S.journey.final.A1)}]},
{lvl:"A2",locked:true,units:[]},
{lvl:"B1",locked:true,units:[]}];
function renderRoadmap(){
  ensureStudy();
  let h="";
  ROADMAP.forEach(R=>{
    if(R.locked){h+='<div class="panel glass"><h3>🔒 '+R.lvl+' — Coming in future level</h3><div class="muted">سيُفتح بعد إتمام المستوى السابق.</div></div>';return;}
    const ds=R.units.map(u=>({u:u,ok:u.done()}));
    const doneN=ds.filter(x=>x.ok).length;
    const cur=ds.find(x=>!x.ok);
    h+='<div class="panel glass"><h3>'+R.lvl+' ('+doneN+'/'+ds.length+')</h3><div class="progress"><div class="progress-fill" style="width:'+Math.round(doneN/Math.max(1,ds.length)*100)+'%"></div></div>'
      +ds.map((x,i)=>'<div class="j-stage"><div><b>'+(x.ok?"✅ ":x.u===cur?"🔵 ":"🔒 ")+escapeHtml(x.u.t)+'</b></div><button class="btn btn-ghost sm" data-rgo="'+x.u.go+'">فتح ←</button></div>').join("")+'</div>';
  });
  $("roadmapBox").innerHTML=h;
  $("roadmapBox").querySelectorAll("[data-rgo]").forEach(b=>b.addEventListener("click",()=>showPage(b.getAttribute("data-rgo"))));
}
/* ---------- labs (listening + speaking, A1 content) ---------- */
function renderLabs(){
  ensureStudy();
  $("labsBox").innerHTML='<div class="panel glass"><h3>🧪 المختبر</h3><div class="row-flex"><button class="btn btn-primary sm" data-lab="li">🎧 استماع</button><button class="btn btn-ghost sm" data-lab="sp">🗣️ تحدث</button><span class="tag">A1</span><span class="tag">🔒 A2/B1 قريبًا</span></div><div class="row-flex"><span>السرعة:</span><select id="labSpeed"><option value="0.75">0.75x</option><option value="1" selected>1x</option><option value="1.25">1.25x</option></select></div><div id="labBody"></div></div>';
  $("labsBox").querySelectorAll("[data-lab]").forEach(b=>b.addEventListener("click",()=>labShow(b.getAttribute("data-lab"))));
  labShow("li");
}
function labRate(){try{return parseFloat($("labSpeed").value||"1");}catch(e){return 1;}}
function labShow(which){
  const box=$("labBody");if(!box)return;
  if(which==="sp"){labSpeak(box);return;}
  const pool=shuffle(LISTEN_ITEMS).slice(0,5);
  let i=0,score=0;
  function q(){
    if(i>=pool.length){addXP(15,"lab-listen");Store.save();box.innerHTML='<div class="quiz-feedback ok">انتهى المختبر: '+score+'/'+pool.length+' ⭐+15</div>';return;}
    const it=pool[i],mode=i%3;
    box.innerHTML='<div class="muted">تمرين '+(i+1)+'/'+pool.length+'</div><div class="row-flex"><button class="btn btn-primary sm" id="labHear">🔊 استمع</button></div><div id="labQ"></div><div class="quiz-feedback hidden" id="labFb"></div>';
    $("labHear").addEventListener("click",()=>{try{const r=currentRate();S.settings.speed=labRate();speakGerman(it.de);S.settings.speed=r;}catch(e){speakGerman(it.de);}});
    const qq=$("labQ"),fb=$("labFb");
    const done=(ok,msg)=>{
      fb.classList.remove("hidden");
      if(ok){fb.className="quiz-feedback ok";score++;S.totalCorrect++;}
      else{fb.className="quiz-feedback no";const w=findWord(it.w);if(w)recordMistake(w,msg||"","lab-listen");}
      S.totalAnswered++;S.lstats.ln++;if(ok)S.lstats.lok++;Store.save();
      setTimeout(()=>{i++;q();},2000);
    };
    if(mode===0){
      const opts=shuffle([it.ar].concat(shuffle(LISTEN_ITEMS.filter(x=>x!==it)).slice(0,3).map(x=>x.ar)));
      qq.innerHTML='<div class="muted">اختر المعنى:</div><div class="quiz-opts">'+opts.map((o,j)=>'<button class="quiz-opt" data-j="'+j+'">'+escapeHtml(o)+'</button>').join("")+'</div>';
      qq.querySelectorAll(".quiz-opt").forEach(b=>b.addEventListener("click",()=>{
        const j=parseInt(b.getAttribute("data-j"),10);
        qq.querySelectorAll(".quiz-opt").forEach(x=>x.disabled=true);
        const ok=opts[j]===it.ar;
        if(ok)b.classList.add("correct");else{b.classList.add("wrong");qq.querySelectorAll(".quiz-opt")[opts.indexOf(it.ar)].classList.add("correct");}
        fb.classList.remove("hidden");
        if(ok){fb.className="quiz-feedback ok";fb.textContent="صحيح ✅ "+it.de;score++;S.totalCorrect++;}
        else{fb.className="quiz-feedback no";fb.textContent="❌ "+it.de+" = "+it.ar;const w=findWord(it.w);if(w)recordMistake(w,opts[j],"lab-listen");}
        S.totalAnswered++;S.lstats.ln++;if(ok)S.lstats.lok++;Store.save();
        setTimeout(()=>{i++;q();},2000);
      }));
    }else if(mode===1){
      qq.innerHTML='<div class="muted">اكتب ما سمعت:</div><div class="quiz-write"><input type="text" id="labIn" autocomplete="off"><button class="btn btn-primary sm" id="labOk">تحقق ✅</button></div>';
      $("labOk").addEventListener("click",()=>{
        const v=$("labIn").value.trim();
        done(v.toLowerCase()===it.de.toLowerCase(),"");
        if(v.toLowerCase()===it.de.toLowerCase())fb.textContent="صحيح ✅ "+it.de;
        else fb.textContent="❌ الصحيح: "+it.de+" = "+it.ar;
      });
    }else{
      const blank=it.de.replace(/\b(\w+)\b/,(m)=>"___");
      const answer=(it.de.match(/\b\w+\b/)||[""])[0];
      qq.innerHTML='<div class="muted">أكمل: <b style="direction:ltr">'+escapeHtml(blank)+'</b> ('+escapeHtml(it.ar)+')</div><div class="quiz-write"><input type="text" id="labIn" autocomplete="off"><button class="btn btn-primary sm" id="labOk">تحقق ✅</button></div>';
      $("labOk").addEventListener("click",()=>{
        const v=$("labIn").value.trim().toLowerCase();
        done(v===answer.toLowerCase(),"");
        if(v===answer.toLowerCase())fb.textContent="صحيح ✅ "+it.de;
        else fb.textContent="❌ الكلمة: "+answer+" — الجملة: "+it.de;
      });
    }
  }
  q();
}
function labSpeak(box){
  const pool=shuffle(SPEAK_ITEMS).slice(0,4);
  let i=0;
  function q(){
    if(i>=pool.length){addXP(15,"lab-speak");Store.save();box.innerHTML='<div class="quiz-feedback ok">انتهى مختبر التحدث ⭐+15</div>';return;}
    const it=pool[i];
    box.innerHTML='<div class="muted">موضوع '+(i+1)+'/'+pool.length+'</div><h4>'+escapeHtml(it.q)+'</h4><div class="muted">'+escapeHtml(it.ar)+'</div><div class="row-flex"><button class="btn btn-ghost sm" id="labHear">🔊 اسمع</button></div><div class="quiz-write"><input type="text" id="labSpIn" placeholder="تحدث أو اكتب بالألمانية..."><button class="btn btn-primary sm" id="labMic">🎤 تحدث</button><button class="btn btn-gold sm" id="labSpOk">تحقق ✅</button></div><div class="quiz-feedback hidden" id="labSpFb"></div><div class="muted">مثال: '+escapeHtml(it.sample)+'</div>';
    $("labHear").addEventListener("click",()=>speakGerman(it.q));
    const Ctor=(typeof window!=="undefined")&&(window.SpeechRecognition||window.webkitSpeechRecognition);
    $("labMic").addEventListener("click",()=>{
      if(!Ctor){toast("التعرف الصوتي غير مدعوم — اكتب إجابتك ⌨️","err");return;}
      try{
        const r=new Ctor();r.lang="de-DE";r.interimResults=false;
        try{if(typeof dmMicStart==="function")dmMicStart(r);}catch(ee){}
        toast("🎤 تحدث الآن...","ok");
        r.onresult=e=>{const tx=e.results[0][0].transcript;$("labSpIn").value=tx;toast("سمعتك: "+tx,"ok");};
        r.onerror=()=>{try{if(typeof dmMicEnd==="function")dmMicEnd(r);}catch(ee){}toast("تعذر السماع — اكتب إجابتك ⌨️","err");};
        r.onend=()=>{try{if(typeof dmMicEnd==="function")dmMicEnd(r);}catch(ee){}};
        r.start();
      }catch(e){toast("تعذر تشغيل المايك","err");}
    });
    $("labSpOk").addEventListener("click",()=>{
      const v=$("labSpIn").value.trim(),fb=$("labSpFb");fb.classList.remove("hidden");
      if(v.length<2){fb.className="quiz-feedback no";fb.textContent="اكتب أو قل إجابة أولًا.";return;}
      const ev=(typeof evaluateSpoken==="function")?evaluateSpoken(v,it.sample):null;
      fb.className="quiz-feedback ok";
      fb.textContent="إجابتك: "+v+(ev?(" — تطابق الكلمات: "+ev.vocab+"%"):"")+" ✅";
      S.lstats.sn++;S.lstats.sok++;Store.save();addXP(10,"lab-speak");
      setTimeout(()=>{i++;q();},2200);
    });
  }
  q();
}
/* ---------- interactive branching stories ---------- */
const ISTORIES=[
{id:"bahnhof",t:"🚆 في المحطة",lvl:"A1",nodes:[
 {id:"s",de:"Du bist am Bahnhof. Wohin möchtest du?",ar:"أنت في المحطة. إلى أين تريد؟",choices:[{t:"Ich möchte nach Berlin.",ar:"أريد إلى برلين.",next:"b"},{t:"Ich bin 19 Jahre alt.",ar:"عمري 19.",next:"x1"},{t:"Ich habe einen Bruder.",ar:"لدي أخ.",next:"x1"}]},
 {id:"b",de:"Der Zug fährt um halb acht. Eine Fahrkarte?",ar:"القطار يتحرك 7:30. تذكرة؟",choices:[{t:"Ja, eine Fahrkarte, bitte.",ar:"نعم، تذكرة من فضلك.",next:"e"},{t:"Nein, danke.",ar:"لا، شكرًا.",next:"x2"}]},
 {id:"e",de:"Gute Reise! Der Zug kommt.",ar:"رحلة سعيدة! القطار قادم.",end:"🎉 وصلت! أحسنت.",xp:20},
 {id:"x1",de:"Wie bitte? Wohin möchten Sie?",ar:"عفوًا؟ إلى أين تريد؟",choices:[{t:"Ich möchte nach Berlin.",ar:"أريد إلى برلين.",next:"b"},{t:"Tschüs!",ar:"سلام!",next:"x2"}]},
 {id:"x2",de:"Ok. Tschüs!",ar:"حسنًا. سلام!",end:"انتهت المحادثة. حاول مجددًا!",xp:2}]},
{id:"restaurant",t:"🍔 في المطعم",lvl:"A1",nodes:[
 {id:"s",de:"Guten Tag! Was möchten Sie bestellen?",ar:"نهارك سعيد! ماذا تريد أن تطلب؟",choices:[{t:"Ich möchte eine Pizza.",ar:"أريد بيتزا.",next:"b"},{t:"Ich wohne in Berlin.",ar:"أسكن في برلين.",next:"x1"},{t:"Heute ist Montag.",ar:"اليوم الاثنين.",next:"x1"}]},
 {id:"b",de:"Sonst noch etwas?",ar:"شيء آخر؟",choices:[{t:"Nein, danke. Zahlen, bitte.",ar:"لا، شكرًا. الحساب من فضلك.",next:"e"},{t:"Ja, ein Auto.",ar:"نعم، سيارة.",next:"x1"}]},
 {id:"e",de:"Das macht 12 Euro. Guten Appetit!",ar:"الحساب 12 يورو. بالهناء!",end:"🎉 وجبة سعيدة!",xp:20},
 {id:"x1",de:"Wie bitte?",ar:"عفوًا؟",choices:[{t:"Ich möchte eine Pizza.",ar:"أريد بيتزا.",next:"b"},{t:"Tschüs!",ar:"سلام!",next:"x2"}]},
 {id:"x2",de:"Ok. Tschüs!",ar:"حسنًا. سلام!",end:"انتهت المحادثة. حاول مجددًا!",xp:2}]}];
function renderIStories(){
  ensureStudy();
  const host=$("istoriesBox")||$("storiesBox");
  if(!host)return;
  // Idempotent: one persistent grid (old code appended a fresh grid on EVERY
  // stories visit, duplicating it; previously masked only by world.js wipe).
  let wrap=$("istoryGrid");
  if(!wrap){wrap=document.createElement("div");wrap.id="istoryGrid";host.appendChild(wrap);}
  wrap.innerHTML='<div class="panel glass"><h3>🎭 قصص تفاعلية — قراراتك تغيّر الأحداث</h3></div><div class="grid-2">'+ISTORIES.map(s=>'<div class="panel glass"><h4>'+s.t+'</h4><div class="muted">'+s.lvl+'</div><button class="btn btn-primary sm" data-ist="'+s.id+'">ابدأ ▶️</button></div>').join("")+'</div><div id="istBox"></div>';
  wrap.querySelectorAll("[data-ist]").forEach(b=>b.addEventListener("click",()=>playIstory(b.getAttribute("data-ist"))));
}
function playIstory(id){
  const s=ISTORIES.find(x=>x.id===id);if(!s)return;
  const box=$("istBox")||$("storiesBox");
  let score=0,done=0;
  function node(nid){
    const n=s.nodes.find(x=>x.id===nid);
    if(n.end){
      addXP(n.xp||10,"istory");Store.save();
      box.innerHTML='<div class="quiz-feedback ok">'+escapeHtml(n.end)+'<br>⭐+'+(n.xp||10)+'</div>';return;
    }
    const sh=shuffle(n.choices.map((c,i)=>i));
    const opts=sh.map(i=>n.choices[i]);
    box.innerHTML='<div class="panel glass"><div class="ex-de-l">🧑‍✈️ '+escapeHtml(n.de)+' <button class="mini-btn" id="istHear">🔊</button></div><div class="ex-ar">'+escapeHtml(n.ar)+'</div><div class="quiz-opts">'+opts.map((c,j)=>'<button class="quiz-opt" data-j="'+j+'">'+escapeHtml(c.t)+'<br><span class=muted>'+escapeHtml(c.ar)+'</span></button>').join("")+'</div></div>';
    $("istHear").addEventListener("click",()=>speakGerman(n.de));
    setTimeout(()=>speakGerman(n.de),300);
    box.querySelectorAll(".quiz-opt").forEach(b=>b.addEventListener("click",()=>{
      const j=parseInt(b.getAttribute("data-j"),10);
      done++;if(opts[j].next&&!opts[j].next.startsWith("x")){score++;S.totalCorrect++;}
      S.totalAnswered++;Store.save();
      node(opts[j].next);
    }));
  }
  node("s");box.scrollIntoView({behavior:"smooth"});
}
/* ---------- grammar lab ---------- */
function renderGLab(){
  ensureStudy();
  $("glabBox").innerHTML='<div class="panel glass"><h3>🧪 مختبر القواعد</h3><div class="muted">اختر موضوعًا: شرح + تدريب + اختبار.</div><div class="grid-2" id="glabGrid"></div><div id="glabBody"></div></div>';
  $("glabGrid").innerHTML=GRAMMAR.map(g=>'<button class="quick-btn" data-gg="'+g.id+'">📐 '+escapeHtml(g.title)+'</button>').join("");
  $("glabGrid").querySelectorAll("[data-gg]").forEach(b=>b.addEventListener("click",()=>openGLab(b.getAttribute("data-gg"))));
}
function glShuffle(a){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=x[i];x[i]=x[j];x[j]=t;}return x;}
function openGLab(id){
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return;
  const box=$("glabBody");
  const B=(typeof GLAB_BANK!=="undefined"&&GLAB_BANK[id])?GLAB_BANK[id]:null;
  let qs,examplesHtml;
  if(B){
    examplesHtml='<h4>'+escapeHtml(t("gl_examples"))+'</h4>'+B.examples.map(function(e){return '<div class="grammar-ex"><div style="direction:ltr;text-align:left;font-weight:800">'+escapeHtml(e[0])+'</div><div style="color:var(--gold)">'+escapeHtml(e[1])+'</div></div>';}).join("");
    qs=B.questions.map(function(q){return {t:q.t,ar:q.ar||"",type:q.type||"choice",opts:(q.opts||[]).slice(),correct:q.correct,words:(q.words||[]).slice(),why:q.why||""};});
  }else{
    examplesHtml="";
    qs=[{t:g.quiz.q,ar:"",type:"choice",opts:g.quiz.opts.slice(),correct:g.quiz.correct,why:g.quiz.explain}];
  }
  let i=0,score=0;const results=[];
  box.innerHTML='<div class="panel glass"><h4>📐 '+escapeHtml(g.title)+'</h4><div class="muted">'+escapeHtml(g.body)+'</div>'
    +examplesHtml
    +'<div class="row-flex"><button class="btn btn-ghost sm" id="glFull">الشرح الكامل 📖</button></div><div id="glQ"></div></div>';
  $("glFull").addEventListener("click",function(){openExplain(id);});
  const qb=$("glQ");
  function renderQ(){
    const it=qs[i];
    if(!it){finish();return;}
    const head='<div class="muted">'+escapeHtml(t("gl_qof").split("{i}").join(String(i+1)).split("{n}").join(String(qs.length)))+'</div><h4>'+escapeHtml(it.t)+'</h4>'
      +(it.ar?'<div class="muted">'+escapeHtml(it.ar)+'</div>':"");
    if(it.type==="order"){
      const sh=glShuffle(it.words.map(function(w,k){return k;}));
      qb.innerHTML=head+'<div class="quiz-opts" id="glChips" dir="ltr">'+sh.map(function(k){return '<button class="quiz-opt" data-k="'+k+'">'+escapeHtml(it.words[k])+'</button>';}).join("")+'</div>'
        +'<div class="quiz-opts" id="glAns" style="min-height:52px;border:1px dashed var(--border);border-radius:12px" dir="ltr"></div>'
        +'<div class="quiz-feedback hidden" id="glFb"></div>'
        +'<div class="row-flex"><button class="btn btn-gold sm" id="glCheck">'+escapeHtml(t("gl_check"))+'</button><button class="btn btn-ghost sm" id="glClear">'+escapeHtml(t("gl_clear"))+'</button></div>';
      const picked=[];
      qb.querySelectorAll("#glChips .quiz-opt").forEach(function(b){
        b.addEventListener("click",function(){
          if(b.disabled)return;b.disabled=true;
          const k=parseInt(b.getAttribute("data-k"),10);
          picked.push(k);
          const a=$("glAns");const s=document.createElement("button");s.className="quiz-opt";s.textContent=b.textContent;
          s.addEventListener("click",function(){
            try{a.removeChild(s);}catch(e){}
            const ix=picked.indexOf(k);if(ix>=0)picked.splice(ix,1);
            b.disabled=false;
          });
          a.appendChild(s);
        });
      });
      $("glClear").addEventListener("click",function(){picked.length=0;$("glAns").innerHTML="";qb.querySelectorAll("#glChips .quiz-opt").forEach(function(x){x.disabled=false;});});
      $("glCheck").addEventListener("click",function(){
        const ok=picked.length===it.words.length&&picked.every(function(v,ix){return v===ix;});
        grade(ok,picked.map(function(k){return it.words[k];}).join(" "),it.words.join(" "));
      });
    }else{
      // Shuffle choice display per render so bank order never leaks the answer position
      const order=glShuffle(it.opts.map(function(_,ix){return ix;}));
      qb.innerHTML=head+'<div class="quiz-opts">'+order.map(function(oi){return '<button class="quiz-opt" data-j="'+oi+'" dir="auto">'+escapeHtml(it.opts[oi])+'</button>';}).join("")+'</div><div class="quiz-feedback hidden" id="glFb"></div>';
      qb.querySelectorAll(".quiz-opt").forEach(function(b){
        b.addEventListener("click",function(){
          const j=parseInt(b.getAttribute("data-j"),10);
          qb.querySelectorAll(".quiz-opt").forEach(function(x){x.disabled=true;});
          const isOk=j===it.correct;
          if(isOk)b.classList.add("correct");
          else{b.classList.add("wrong");const ci=qb.querySelector('.quiz-opt[data-j="'+it.correct+'"]');if(ci)ci.classList.add("correct");}
          grade(isOk,it.opts[j],it.opts[it.correct]);
        });
      });
    }
  }
  function grade(ok,pickedStr,correctStr){
    const it=qs[i];
    qb.querySelectorAll(".quiz-opt").forEach(function(x){x.disabled=true;});
    const gc=$("glCheck");if(gc)gc.disabled=true;
    const fb=$("glFb");fb.classList.remove("hidden");
    if(ok){fb.className="quiz-feedback ok";fb.textContent=t("sx_correct")+" "+it.why;score++;try{S.totalCorrect++;}catch(e){}}
    else{fb.className="quiz-feedback no";
      fb.innerHTML=escapeHtml(t("sx_wrong"))+" "+escapeHtml(t("sx_yourans"))+"<b>"+escapeHtml(pickedStr)+"</b> • "+escapeHtml(t("sx_correctans"))+"<b style='color:var(--green)'>"+escapeHtml(correctStr)+"</b><br><span class='muted'>"+escapeHtml(it.why)+"</span>";
      try{S.gweak=S.gweak||{};S.gweak[id]=(S.gweak[id]||0)+1;}catch(e){}}
    try{S.totalAnswered++;}catch(e){}
    try{Store.save();}catch(e){}
    results.push({ok:ok,picked:pickedStr,correct:correctStr,t:it.t,why:it.why});
    const nx=document.createElement("button");nx.className="btn btn-primary sm";nx.textContent=t("gl_next");
    fb.appendChild(document.createElement("br"));fb.appendChild(nx);
    nx.addEventListener("click",function(){i++;renderQ();});
  }
  function finish(){
    const total=qs.length,pct=total?Math.round(score/total*100):0;
    try{
      if(pct>=60&&typeof completeLesson==="function")completeLesson(id);
      addXP(10,"glab");markStudyDay();Store.save();
    }catch(e){}
    const wrongs=results.filter(function(r){return !r.ok;});
    const rows=wrongs.length?wrongs.map(function(r){
      return '<div class="mist-err">❌ <b>'+escapeHtml(r.t)+'</b><br>'+escapeHtml(t("sx_yourans"))+"<b>"+escapeHtml(r.picked)+"</b> | "+escapeHtml(t("sx_correctans"))+'<b style="color:var(--green)">'+escapeHtml(r.correct)+"</b><br><span class='muted'>"+escapeHtml(r.why)+"</span></div>";
    }).join(""):'<div class="muted">'+escapeHtml(t("sx_noerr"))+'</div>';
    const extra=(B?B.examples.slice(0,2):g.ex.slice(0,2)).map(function(e){return '<div class="muted">📚 <b dir="ltr">'+escapeHtml(e[0])+'</b> — '+escapeHtml(e[1])+'</div>';}).join("");
    qb.innerHTML='<div class="panel glass" style="text-align:center"><h3>'+escapeHtml(t("gl_result"))+': '+escapeHtml(g.title)+'</h3>'
      +'<div class="stat-num" style="font-size:44px">'+score+' / '+total+'</div>'
      +'<div class="stat-num" style="font-size:28px">'+pct+'%</div>'
      +'<div class="progress" style="margin:10px 0"><div class="progress-fill" style="width:'+pct+'%"></div></div>'
      +'<h4>'+escapeHtml(t("gl_errs"))+' ('+wrongs.length+')</h4>'+rows
      +'<h4>'+escapeHtml(t("gl_recap"))+'</h4><div class="muted">'+escapeHtml(g.body)+'</div>'+extra
      +'<div class="row-flex" style="justify-content:center;margin-top:12px"><button class="btn btn-primary sm" id="glAgain">'+escapeHtml(t("gl_again"))+'</button>'
      +'<button class="btn btn-ghost sm" id="glBackRules">'+escapeHtml(t("gl_back"))+'</button></div></div>';
    $("glAgain").addEventListener("click",function(){openGLab(id);});
    $("glBackRules").addEventListener("click",function(){showPage("grammar");});
    try{if(typeof renderAll==="function")renderAll();}catch(e){}
    box.scrollIntoView({behavior:"smooth"});
  }
  renderQ();box.scrollIntoView({behavior:"smooth"});
}

/* ---------- profile ---------- */
function renderProfile(){
  ensureLearn();
  const words=allWords(),known=words.filter(w=>getStatus(w.id)==="known").length;
  const L=levelFor(S.xp||0);
  const ds=achDefs(),got=ds.filter(a=>S.ach[a.id]).length;
  $("profileBox").innerHTML='<div class="panel glass" style="text-align:center"><div style="font-size:64px">'+S.avatar.face+'</div><h3>'+escapeHtml(S.avatar.title||"طالب ألماني")+'</h3><div class="muted">المستوى '+L.lvl+' • '+L.name+'</div><h4>اختر صورتك:</h4><div class="row-flex" style="justify-content:center">'+AV_FACES.map(f=>'<button class="icon-btn" data-pav="'+f+'">'+f+'</button>').join("")+'</div></div>'
  +'<div class="grid-2"><div class="panel glass"><h3>📊 إحصائياتي</h3><div class="muted">⭐ XP: '+(S.xp||0)+'<br>🔥 Streak: '+(S.streak.count||0)+'<br>📚 كلمات: '+known+'/'+words.length+'<br>🏆 إنجازات: '+got+'/'+ds.length+'<br>📝 اختبارات: '+(S.testsTaken||0)+'</div></div>'
  +'<div class="panel glass"><h3>🏆 أحدث الإنجازات</h3>'+ds.filter(a=>S.ach[a.id]).slice(-4).map(a=>'<div class="muted">🏆 '+escapeHtml(a.t)+'</div>').join("")+'</div></div>';
  $("profileBox").querySelectorAll("[data-pav]").forEach(b=>b.addEventListener("click",()=>{S.avatar.face=b.getAttribute("data-pav");Store.save();renderProfile();toast("تم 👍","ok");}));
}
/* ---------- analytics ---------- */
function skillStats(){
  const w=allWords();
  const vocab={n:w.length,ok:w.filter(x=>getStatus(x.id)==="known").length};
  const gram={n:GRAMMAR.length,ok:Object.keys((S.journey&&S.journey.lessons)||{}).length};
  /* Denominators are content totals, not attempt counters: lstats.ln/sn
     count individual checks (fresh user = 0 -> meaningless "0/0"). */
  const liN=(()=>{try{return LISTEN_ITEMS.length;}catch(e){return 0;}})();
  const spN=(()=>{try{return SPEAK_ITEMS.length;}catch(e){return 0;}})();
  const li={n:liN,ok:Math.min((S.lstats.lok||0),liN)};
  const sp={n:spN,ok:Math.min((S.lstats.sok||0),spN)};
  const rd={n:SENTENCES.length,ok:0};
  const wr={n:0,ok:0};
  const rvN=(typeof dueWords==="function")?dueWords().length:Object.keys(S.review||{}).length;
  const rv={n:rvN,ok:Math.min(Object.keys(S.review||{}).filter(k=>getStatus(k)==="known").length,rvN)};
  return {vocab:vocab,gram:gram,li:li,sp:sp,rd:rd,wr:wr,rv:rv};
}
function renderAnalytics(){
  ensureLearn();
  const s=skillStats();
  const row=(t,v,col)=>'<div class="stat-bar-row"><span class="lbl">'+t+'</span><div class="bar"><div class="fill" style="width:'+Math.round(v.ok/Math.max(1,v.n)*100)+'%;background:'+col+'"></div></div><b>'+v.ok+'/'+v.n+'</b></div>';
  const weak=weakAreas();
  $("analyticsBox").innerHTML='<div class="panel glass"><h3>📈 تقدمي</h3>'
  +row("📚 مفردات",s.vocab,"linear-gradient(90deg,#285DFF,#4DA3FF)")
  +row("📐 قواعد",s.gram,"linear-gradient(90deg,#1E7A55,#2FA97C)")
  +row("🎧 استماع",s.li,"linear-gradient(90deg,#1D46C8,#4DA3FF)")
  +row("🗣️ تحدث",s.sp,"linear-gradient(90deg,#8A6A2E,#D8B56A)")
  +row("📖 قراءة",{n:s.rd.n,ok:Math.min(s.rd.n,Math.round(s.vocab.ok/10))},"linear-gradient(90deg,#285DFF,#B9E6FF)")
  +row("🔄 مراجعة",s.rv,"linear-gradient(90deg,#93303D,#D3616E)")
  +'<h3>🎯 تحتاج تحسين</h3>'+(weak.length?weak.map(x=>'<div class="muted">'+x.lvl+' '+escapeHtml(x.k)+' ('+x.n+')</div>').join(""):'<div class="muted">🟢 كل المجالات قوية!</div>')
  +'</div>';
}
/* ---------- wiring ---------- */
const STUDY_PAGES={tutor:renderTutor,roadmap:renderRoadmap,labs:renderLabs,profile:renderProfile,analytics:renderAnalytics};
(function(){
  try{
    const _sp=showPage;
    showPage=function(n){
      _sp(n);
      /* Perf: applyLang() walks the entire document (4 full querySelectorAll
         passes over ~9.5k nodes plus nav-label DOM surgery) and — via the
         home.js wrapper — rebuilds the whole dashboard command center with
         full-bank scans on EVERY call, even when navigating between hidden
         pages. Language output only changes when uiLang changes, so propagate
         only then. Dashboard/settings keep their explicit per-visit refresh
         below (fresh data needs one pass); every other page skips it. */
      try{
        var _nl="ar"; try{_nl=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";}catch(_e0){}
        if(window.__dmAppliedLang!==_nl){try{applyLang();}catch(_e1){}}
      }catch(_e2){}
      try{
        /* Page-state preservation: session pages (tutor/labs/stories) keep live
           DOM on return visits; summary pages always re-render (see NEVER_SKIP). */
        try{
          if(window.DMPageState&&typeof DMPageState.skipRender==="function"&&DMPageState.skipRender(n)){
            if(n==="tutor"||n==="labs"||n==="stories"){
              try{
                var _tl="ar"; try{_tl=(typeof S!=="undefined"&&S&&S.uiLang)||"ar";}catch(_eT0){}
                if(window.__dmAppliedLang!==_tl){try{applyLang();}catch(_eT1){}}
              }catch(_eT2){}
            }
          } else {
            if(STUDY_PAGES[n])STUDY_PAGES[n]();
            if(n==="stories")renderIStories();
          }
        }catch(_e){
          if(STUDY_PAGES[n])STUDY_PAGES[n]();
          if(n==="stories")renderIStories();
        }
        if(n==="grammar")renderGLabPanel();
        if(n==="review")renderReviewPanel();
        if(n==="dashboard"){renderStudyDash();renderNotifBell();applyLang();}
        if(n==="settings")applyLang();
        /* DM-004: page renderers run after showPage's language fast-path, so
           localize their fresh Arabic chrome even when the locale did not
           change during this navigation. */
        try{if(typeof dmApplyChromeI18n==="function")dmApplyChromeI18n();}catch(_eC){}
      }catch(e){console.error(e);}
      try{if(S){S.lastActivity=S.lastActivity||{};S.lastActivity={go:n,t:document.querySelector('[data-page="'+n+'"]')?document.querySelector('[data-page="'+n+'"]').textContent.trim().slice(0,20):n};Store.save();}}catch(e){}
    };
    const _rd=renderDashboard;
    renderDashboard=function(){_rd();try{renderStudyDash();}catch(e){}};
    ensureStudy();ensureLearn();
    try{
      const ls=$("langSel");
      if(ls){ls.value=S.uiLang||"ar";ls.addEventListener("change",()=>{S.uiLang=ls.value;Store.save();refreshLangViews();toast(ls.value==="de"?t("toast_de"):(ls.value==="en"?t("toast_en"):t("toast_ar")),"ok");});}
      initHeaderLang();
      applyLang();renderNotifBell();
    }catch(e){}
  }catch(e){console.error(e);}
})();
function renderGLabPanel(){
  try{
    if($("glabHost"))return;
    const list=document.querySelector(".grammar-list")||$("grammarList");
    if(!list)return;
    const d=document.createElement("div");d.id="glabHost";d.className="panel glass";
    d.innerHTML='<div class="row-flex"><button class="btn btn-ghost sm" id="gramSearchBtn" data-i18n="gram_search_btn">🔎 بحث عن قاعدة</button>'
      +'<button class="btn btn-ghost sm" id="gramLabBtn" data-i18n="gram_lab_btn">🧪 مختبر القواعد</button></div>'
      +'<div id="gramSearchBox" class="hidden"><div class="quiz-write"><input type="text" id="gramSearchIn" data-i18n-ph="gram_search_ph" placeholder="ابحث: Akkusativ / Artikel / sein..." autocomplete="off"><button class="btn btn-primary sm" id="gramSearchGo">🔎</button></div><div id="gramSearchRes"></div></div>'
      +'<div id="gramLabWrap" class="hidden"><div id="glabBox"></div><div class="row-flex"><button class="btn btn-ghost sm" id="gramLabClose" data-i18n="gram_lab_close">✖ إغلاق والعودة للشرح</button></div></div>';
    list.parentNode.insertBefore(d,list);
    let labBuilt=false;
    $("gramSearchBtn").addEventListener("click",()=>{
      const b=$("gramSearchBox");if(!b)return;
      b.classList.toggle("hidden");
      if(!b.classList.contains("hidden")){const inp=$("gramSearchIn");if(inp)inp.focus();}
    });
    const run=()=>gramRunSearch(($("gramSearchIn")||{}).value||"");
    $("gramSearchIn").addEventListener("input",run);
    $("gramSearchGo").addEventListener("click",run);
    $("gramLabBtn").addEventListener("click",()=>{
      const w=$("gramLabWrap");if(!w)return;
      if(w.classList.contains("hidden")){
        if(!labBuilt){try{renderGLab();}catch(e){}labBuilt=true;}
        w.classList.remove("hidden");w.scrollIntoView({behavior:"smooth"});
      }else{
        w.classList.add("hidden");
        const l=document.querySelector(".grammar-list")||$("grammarList");
        if(l)l.scrollIntoView({behavior:"smooth"});
      }
    });
    $("gramLabClose").addEventListener("click",()=>{
      const w=$("gramLabWrap");if(w)w.classList.add("hidden");
      const l=document.querySelector(".grammar-list")||$("grammarList");
      if(l)l.scrollIntoView({behavior:"smooth"});
    });
  }catch(e){}
}
function gramHay(g){
  try{
    const parts=[g.title,g.body,(g.ex||[]).map(e=>(e[0]||"")+" "+(e[1]||"")).join(" "),
      g.quiz?(g.quiz.q+" "+(g.quiz.opts||[]).join(" ")+" "+g.quiz.explain):""];
    try{
      const E=(typeof EXPLAIN!=="undefined"&&EXPLAIN[g.id])?EXPLAIN[g.id]:null;
      if(E)parts.push(JSON.stringify(E));
    }catch(_){}
    return parts.join(" ").toLowerCase();
  }catch(e){return "";}
}
function gramRunSearch(q){
  try{
    const box=$("gramSearchRes");if(!box)return;
    q=String(q||"").trim().toLowerCase();
    if(q.length<2){box.innerHTML="";return;}
    const hits=GRAMMAR.filter(g=>gramHay(g).indexOf(q)>=0).slice(0,20);
    if(!hits.length){box.innerHTML='<div class="muted">'+escapeHtml(t("gram_noresults"))+'</div>';return;}
    box.innerHTML=hits.map(g=>'<div class="j-stage"><div><b>📐 '+escapeHtml(g.title)+'</b><div class="muted">'+escapeHtml(String(g.body||"").slice(0,90))+'…</div></div><button class="btn btn-ghost sm" data-gopen="'+g.id+'">'+escapeHtml(t("gram_open"))+'</button></div>').join("");
    box.querySelectorAll("[data-gopen]").forEach(b=>b.addEventListener("click",()=>{
      try{openExplain(b.getAttribute("data-gopen"));}catch(e){}
    }));
  }catch(e){}
}
function renderReviewPanel(){
  try{
    if($("srsHost"))return;
    const due=srsDue();
    const anchor=$("dueGrid")||$("reviewLevels");
    if(!anchor)return;
    const d=document.createElement("div");d.id="srsHost";d.className="panel glass";
    d.innerHTML='<h3>🧠 مراجعة اليوم ('+due.length+')</h3><div class="muted">مرتبة ذكيًا: الأكثر خطأ أولًا.</div><div class="row-flex"><button class="btn btn-primary sm" id="srsGo">ابدأ المراجعة 🚀</button></div>';
    anchor.parentNode.insertBefore(d,anchor);
    $("srsGo").addEventListener("click",()=>{due.slice(0,10).forEach(w=>{if(getStatus(w.id)==="new")setStatus(w.id,"review");});Store.save();toast("أُضيفت "+Math.min(10,due.length)+" كلمات للمراجعة","ok");showPage("review");});
  }catch(e){}
}
