/* Deutsch Master AI Core — shared browser adapter and site-wide tutor. */
(function(){
  "use strict";
  const TASKS={correct:"correct",translate:"translate",vocab:"vocab",conv:"roleplay",explain:"explain",examples:"examples",practice:"practice",writing_review:"writing_review"},history=[],tutorAiHistory=[];
  let activeAIUserId=null,authObserverAttached=false;
  function authClient(){try{return window.AuthModule&&window.AuthModule.getClient?window.AuthModule.getClient():null;}catch(e){return null;}}
  function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function pageName(){try{const p=document.querySelector(".page.active");return p&&p.id?p.id.replace(/^page-/,""):"dashboard";}catch(e){return "dashboard";}}
  function cleanHistory(v){const rows=[],allowed=["tutor","correct","translate","vocab","explain","examples","practice","roleplay","writing_review"];(Array.isArray(v)?v:[]).slice(-8).forEach(x=>{if(!x)return;if(typeof x.content==="string"){const content=x.content.slice(0,700);if(content.trim()){const row={role:x.role==="assistant"?"assistant":"user",content:content};if(row.role==="assistant"&&allowed.includes(x.task))row.task=x.task;rows.push(row);}return;}const q=String(x.q||"").slice(0,700),a=String(x.a||"").slice(0,700),task=allowed.includes(x.task)?x.task:"";if(q.trim())rows.push({role:"user",content:q});if(a.trim()){const assistant={role:"assistant",content:a};if(task)assistant.task=task;rows.push(assistant);}});return rows.slice(-8);}
  async function sessionUserId(c){if(!c||!c.auth||!c.auth.getSession)return null;const r=await c.auth.getSession();const s=r&&r.data&&r.data.session;return s&&s.access_token&&s.user&&typeof s.user.id==="string"?s.user.id:null;}
  function resetSessionChats(userId){const next=userId||null;if(activeAIUserId===next)return;activeAIUserId=next;history.length=0;tutorAiHistory.length=0;try{if(typeof window.dispatchEvent==="function"&&typeof Event==="function")window.dispatchEvent(new Event("dm-ai-session-reset"));}catch(e){}try{const log=document.getElementById("dmAiLog");if(log)log.querySelectorAll(".dm-ai-msg:not(.dm-ai-intro)").forEach(n=>n.remove());}catch(e){}}
  function observeAuthChanges(){if(authObserverAttached)return;try{const auth=window.AuthModule;if(auth&&typeof auth.addAuthStateListener==="function"){auth.addAuthStateListener(function(event,session){const uid=session&&session.user&&typeof session.user.id==="string"?session.user.id:null;resetSessionChats(uid);});authObserverAttached=true;}}catch(e){}}
  async function call(task,message,context){
    const c=authClient();if(!c)throw new Error("AI_AUTH_REQUIRED");const uid=await sessionUserId(c);if(!uid)throw new Error("AI_AUTH_REQUIRED");resetSessionChats(uid);observeAuthChanges();
    const x=context||{},body={task:task,text:String(message||"").slice(0,1600),level:["A1","A2","B1","B2"].includes(x.level)?x.level:"A1",uiLanguage:["ar","de","en"].includes(x.uiLanguage)?x.uiLanguage:"ar",pageContext:String(x.pageContext||pageName()).slice(0,80),history:cleanHistory(Array.isArray(x.history)?x.history:history)};
    const r=await c.functions.invoke("ai-core",{body:body});const liveUid=await sessionUserId(c);if(liveUid!==uid){resetSessionChats(liveUid);throw new Error("AI_SESSION_CHANGED");}if(r.error){let code="";try{const response=r.error.context,copy=response&&typeof response.clone==="function"?response.clone():null,detail=copy?await copy.json():null;if(detail&&typeof detail.error==="string")code=detail.error;}catch(e){}if(code)throw new Error(code==="UNAUTHORIZED"?"AI_AUTH_REQUIRED":code);}if(!r.data||r.data.ok!==true||!r.data.result)throw new Error(r.data&&r.data.error||"AI_REQUEST_FAILED");return r.data.result;
  }
  async function askTutor(mode,message,context){
    const c=authClient(),uid=await sessionUserId(c);if(!uid){if(mode==="practice")return {localFallback:true,legacy:null};if(mode==="writing_review")return {localFallback:true,legacy:window.TutorLocal&&window.TutorLocal.ask?window.TutorLocal.ask("correct",message):null};return {localFallback:true,legacy:window.TutorLocal&&window.TutorLocal.ask?window.TutorLocal.ask(mode,message):null};}
    resetSessionChats(uid);observeAuthChanges();const x=context||{};const result=await call(TASKS[mode]||"tutor",message,{level:x.level,uiLanguage:x.uiLanguage,pageContext:x.pageContext,history:tutorAiHistory});
    const liveUid=await sessionUserId(c);if(liveUid!==uid){resetSessionChats(liveUid);throw new Error("AI_SESSION_CHANGED");}
    const assistantText=[result.answer,result.answer_ar,result.corrected_text,result.explanation].filter(Boolean).join("\n").slice(0,700);tutorAiHistory.push({role:"user",content:String(message||"").slice(0,700)},{role:"assistant",content:assistantText,task:TASKS[mode]||"tutor"});while(tutorAiHistory.length>8)tutorAiHistory.shift();return {aiResult:result};
  }
  function uiLanguage(){try{return window.S&&["ar","en","de"].includes(S.uiLang)?S.uiLang:"ar";}catch(e){return "ar";}}
  const ERROR_TEXT={
    ar:{auth:"سجّل الدخول لتشغيل المدرس الذكي. المساعد المحلي يظل متاحًا للضيف.",disabled:"مساعد الذكاء الاصطناعي متوقف مؤقتًا حتى اكتمال الاختبارات واعتماد التشغيل.",timeout:"استغرق رد المدرّس وقتًا أطول من اللازم. حاول مرة أخرى بعد قليل.",busy:"خدمة الذكاء الاصطناعي مشغولة حاليًا. حاول مرة أخرى بعد قليل.",setup:"خدمة AI لم تُجهّز بعد على الخادم. يلزم إعداد المفتاح وتطبيق ترحيل قاعدة البيانات.",limit:"وصلت إلى حد استخدام AI اليومي. جرّب مرة أخرى غدًا.",refused:"اكتب سؤالك في إطار تعلم اللغة الألمانية وسأساعدك.",generic:"حدث خطأ في المدرس الذكي. راجع اتصالك وحاول مرة أخرى."},
    en:{auth:"Sign in to use the AI teacher. The local tutor remains available to guests.",disabled:"The AI assistant is temporarily disabled until staging checks and launch approval are complete.",timeout:"The AI teacher took too long to respond. Please try again shortly.",busy:"The AI service is busy right now. Please try again shortly.",setup:"The AI service is not configured on the server yet. Its secret and database migration are required.",limit:"You have reached today's AI usage limit. Please try again tomorrow.",refused:"Please ask your question in the context of learning German.",generic:"The AI teacher encountered an error. Check your connection and try again."},
    de:{auth:"Bitte melde dich an, um den KI-Lehrer zu verwenden. Der lokale Tutor bleibt für Gäste verfügbar.",disabled:"Der KI-Assistent ist vorübergehend deaktiviert, bis die Staging-Tests und die Freigabe abgeschlossen sind.",timeout:"Der KI-Lehrer hat zu lange gebraucht. Bitte versuche es gleich noch einmal.",busy:"Der KI-Dienst ist momentan ausgelastet. Bitte versuche es später erneut.",setup:"Der KI-Dienst ist auf dem Server noch nicht eingerichtet. Der geheime Schlüssel und die Datenbankmigration fehlen.",limit:"Du hast dein tägliches KI-Nutzungslimit erreicht. Bitte versuche es morgen erneut.",refused:"Stelle deine Frage bitte im Kontext des Deutschlernens.",generic:"Beim KI-Lehrer ist ein Fehler aufgetreten. Prüfe deine Verbindung und versuche es erneut."}
  };
  function userMessage(error){
    const raw=String(error&&(error.message||error.name)||error||""),m=ERROR_TEXT[uiLanguage()];
    if(raw.indexOf("AI_AUTH_REQUIRED")>=0||raw.indexOf("401")>=0)return m.auth;
    if(raw.indexOf("AI_DISABLED")>=0)return m.disabled;
    if(raw.indexOf("AI_TIMEOUT")>=0)return m.timeout;
    if(raw.indexOf("AI_PROVIDER_BUSY")>=0)return m.busy;
    if(raw.indexOf("AI_NOT_CONFIGURED")>=0||raw.indexOf("AI_NOT_READY")>=0)return m.setup;
    if(raw.indexOf("AI_DAILY_LIMIT")>=0||raw.indexOf("429")>=0)return m.limit;
    if(raw.indexOf("AI_REFUSED")>=0)return m.refused;
    return m.generic;
  }
  window.AICore={call:call,askTutor:askTutor,userMessage:userMessage,normalizeHistory:cleanHistory};
  try{if(window.TutorAPI){window.TutorAPI.backend="remote";window.TutorAPI.remote={ask:askTutor};}}catch(e){}
  function addMessage(log,role,html){const n=document.createElement("div");n.className="dm-ai-msg "+role;n.innerHTML=html;log.appendChild(n);log.scrollTop=log.scrollHeight;}
  function answerHtml(r,labels){
    const t=labels||{correction:"التصحيح:",explanation:"الشرح:",examples:"أمثلة:",nextQuestion:"سؤالي التالي:"};
    const b=[];if(r.answer)b.push(esc(r.answer));if(r.answer_ar)b.push("<span>"+esc(r.answer_ar)+"</span>");if(r.corrected_text)b.push("<b>"+esc(t.correction)+"</b> "+esc(r.corrected_text));if(r.explanation)b.push("<b>"+esc(t.explanation)+"</b> "+esc(r.explanation));
    const examples=Array.isArray(r.examples)?r.examples.slice(0,3):[];if(examples.length)b.push("<b>"+esc(t.examples)+"</b>");examples.forEach(x=>b.push("🇩🇪 "+esc(x.german||"")+"<br>🇪🇬 "+esc(x.arabic||"")));if(r.next_question)b.push("<b>"+esc(t.nextQuestion)+"</b> "+esc(r.next_question));return b.join("<br><br>")||"لم يصل محتوى تعليمي في الرد.";
  }
  function mountAssistant(){
    if(document.getElementById("dmAiLauncher"))return;
    const launch=document.createElement("button");launch.id="dmAiLauncher";launch.type="button";launch.className="dm-ai-launcher";launch.setAttribute("aria-haspopup","dialog");launch.setAttribute("aria-expanded","false");launch.setAttribute("aria-controls","dmAiPanel");
    const panel=document.createElement("section");panel.id="dmAiPanel";panel.className="dm-ai-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","false");panel.setAttribute("aria-labelledby","dmAiTitle");panel.setAttribute("data-open","false");
    panel.innerHTML='<div class="dm-ai-head"><div><strong class="dm-ai-title" id="dmAiTitle"></strong><small class="dm-ai-sub"></small></div><button class="dm-ai-close" type="button">×</button></div><div class="dm-ai-log" id="dmAiLog" aria-live="polite"><div class="dm-ai-msg assistant dm-ai-intro"></div></div><div class="dm-ai-note" id="dmAiNote"></div><div class="dm-ai-tools"><button class="dm-ai-context" id="dmAiUseSelection" type="button"></button></div><form class="dm-ai-composer" id="dmAiForm"><textarea id="dmAiInput" maxlength="1600" rows="2"></textarea><button class="dm-ai-send" id="dmAiSend" type="submit"></button></form>';
    document.body.appendChild(panel);document.body.appendChild(launch);
    const log=panel.querySelector("#dmAiLog"),input=panel.querySelector("#dmAiInput"),form=panel.querySelector("#dmAiForm"),send=panel.querySelector("#dmAiSend"),note=panel.querySelector("#dmAiNote"),selectionButton=panel.querySelector("#dmAiUseSelection");
    let noteMode="idle";
    const COPY={
      ar:{launcher:"🤖 AI Teacher",heading:"Deutsch Master AI",sub:"مدرّسك الذكي في كل صفحة",intro:"اسأل عن كلمة أو قاعدة أو اطلب تصحيح جملة. سأراعي موضوع الصفحة الحالية ومستواك.",note:"يلزم تسجيل الدخول لاستخدام AI. يُرسل سؤالك لمزوّد الخدمة، ويظل سياق المحادثة مؤقتًا في ذاكرة الصفحة ولا يُزامن مع تقدمك.",placeholder:"اكتب سؤالك هنا…",send:"إرسال",thinking:"أفكر في سؤالك…",close:"إغلاق",active:"تتعلم الآن في: ",selection:"اشرح النص المحدد",selectionEmpty:"حدد كلمة أو فقرة من الصفحة أولًا.",selectionPrefix:"اشرح النص الألماني المحدد بما يناسب مستواي، واذكر المعنى والقاعدة ومثالًا:",correction:"التصحيح:",explanation:"الشرح:",examples:"أمثلة:",nextQuestion:"سؤالي التالي:"},
      en:{launcher:"🤖 AI Teacher",heading:"Deutsch Master AI",sub:"Your smart teacher on every page",intro:"Ask about a word or grammar point, or request a sentence correction. I'll consider your current page and level.",note:"Sign in to use AI. Your prompt is sent to the AI provider; conversation context stays temporarily in this page and is not synced to your learning progress.",placeholder:"Ask your question…",send:"Send",thinking:"Thinking…",close:"Close",active:"Learning on: ",selection:"Explain selected text",selectionEmpty:"Select a word or passage on this page first.",selectionPrefix:"Explain the selected German text for my level, including its meaning, grammar point, and one example:",correction:"Correction:",explanation:"Explanation:",examples:"Examples:",nextQuestion:"Next question:"},
      de:{launcher:"🤖 KI-Lehrer",heading:"Deutsch Master AI",sub:"Dein intelligenter Lehrer auf jeder Seite",intro:"Frage nach einem Wort oder einer Grammaregel oder bitte um Satzkorrektur. Ich berücksichtige deine aktuelle Seite und dein Niveau.",note:"Bitte melde dich an. Deine Frage wird an den KI-Anbieter gesendet; der Gesprächskontext bleibt nur vorübergehend im Arbeitsspeicher dieser Seite und wird nicht mit deinem Lernfortschritt synchronisiert.",placeholder:"Stelle deine Frage…",send:"Senden",thinking:"Ich denke nach…",close:"Schließen",active:"Aktuelles Lernmodul: ",selection:"Markierten Text erklären",selectionEmpty:"Wähle zuerst ein Wort oder einen Abschnitt auf dieser Seite aus.",selectionPrefix:"Erkläre den markierten deutschen Text passend zu meinem Niveau mit Bedeutung, Grammatik und einem Beispiel:",correction:"Korrektur:",explanation:"Erklärung:",examples:"Beispiele:",nextQuestion:"Nächste Frage:"}
    };
    function applyLanguage(){
      const L=uiLanguage(),x=COPY[L];
      launch.textContent=x.launcher;launch.setAttribute("aria-label",x.launcher);panel.setAttribute("aria-label",x.heading);
      panel.querySelector(".dm-ai-title").textContent=x.heading;panel.querySelector(".dm-ai-sub").textContent=x.sub;
      panel.querySelector(".dm-ai-intro").textContent=x.intro;panel.querySelector(".dm-ai-close").setAttribute("aria-label",x.close);
      input.placeholder=x.placeholder;send.textContent=x.send;selectionButton.textContent=x.selection;selectionButton.setAttribute("aria-label",x.selection);
      note.textContent=noteMode==="active"?x.active+pageName():x.note;
      panel.dir=L==="ar"?"rtl":"ltr";
    }
    function toggle(open){applyLanguage();panel.setAttribute("data-open",open?"true":"false");launch.setAttribute("aria-expanded",open?"true":"false");if(open)input.focus();else launch.focus();}
    window.addEventListener("dm-ai-session-reset",()=>{noteMode="idle";applyLanguage();});
    launch.addEventListener("click",()=>toggle(panel.getAttribute("data-open")!=="true"));panel.querySelector(".dm-ai-close").addEventListener("click",()=>toggle(false));
    selectionButton.addEventListener("click",()=>{
      let selected="";try{selected=String(window.getSelection?window.getSelection():"").trim().slice(0,900);}catch(e){}
      if(!selected){addMessage(log,"assistant",esc(COPY[uiLanguage()].selectionEmpty));return;}
      const prefix=COPY[uiLanguage()].selectionPrefix,existing=input.value.trim();
      const combined=(existing?existing+"\n\n":"")+prefix+"\n"+selected;
      input.value=combined.slice(0,1600);input.focus();
    });
    document.addEventListener("click",e=>{const b=e.target&&e.target.closest?e.target.closest("[data-setlang]"):null;if(b)setTimeout(applyLanguage,0);});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.getAttribute("data-open")==="true")toggle(false);});
    applyLanguage();
    form.addEventListener("submit",async e=>{
      e.preventDefault();const q=input.value.trim();if(!q||send.disabled)return;input.value="";addMessage(log,"user",esc(q));send.disabled=true;send.textContent=COPY[uiLanguage()].thinking;
      const pending=document.createElement("div");pending.className="dm-ai-msg assistant";pending.textContent=COPY[uiLanguage()].thinking;log.appendChild(pending);log.scrollTop=log.scrollHeight;
      try{
        const r=await call("tutor",q,{level:(window.S&&S.tutorLevel)||"A1",uiLanguage:uiLanguage(),pageContext:pageName(),history:history});
        pending.remove();addMessage(log,"assistant",answerHtml(r,COPY[uiLanguage()]));history.push({role:"user",content:q},{role:"assistant",content:String(r.answer||"").slice(0,700)});while(history.length>8)history.shift();
        noteMode="active";applyLanguage();
      }catch(err){pending.remove();addMessage(log,"assistant",esc(userMessage(err)));}
      finally{send.disabled=false;applyLanguage();input.focus();}
    });
  }
  /* Dedicated AI Center: task-specific, adaptive, account-scoped, ephemeral chat. */
  function mountCenter(){
    const root=document.getElementById("aiCenterRoot");
    if(!root||root.dataset.mounted==="true")return;
    root.dataset.mounted="true";
    const MODES=[
      {id:"practice",icon:"🎯",ar:"تدريب متكيف",en:"Adaptive practice",de:"Adaptives Üben"},
      {id:"roleplay",icon:"🗣️",ar:"محادثة واقعية",en:"Roleplay",de:"Rollenspiel"},
      {id:"correct",icon:"✍️",ar:"تصحيح الجمل",en:"Sentence correction",de:"Satzkorrektur"},
      {id:"explain",icon:"📘",ar:"شرح القواعد",en:"Grammar coach",de:"Grammatik erklären"},
      {id:"vocab",icon:"🧠",ar:"مدرّس المفردات",en:"Vocabulary coach",de:"Wortschatztrainer"},
      {id:"translate",icon:"🌍",ar:"ترجمة دقيقة",en:"Translation",de:"Übersetzung"},
      {id:"examples",icon:"🧩",ar:"أمثلة طبيعية",en:"Natural examples",de:"Natürliche Beispiele"},
      {id:"writing_review",icon:"📝",ar:"مراجعة الكتابة",en:"Writing review",de:"Schreibkorrektur"}
    ];
    const COPY={
      ar:{eyebrow:"DEUTSCH MASTER • AI LAB",title:"مدرّسك الألماني الشخصي",sub:"تدريب ذكي يتكيّف مع مستواك، يشرح سبب الخطأ، ويختبرك خطوة بخطوة بدل إعطائك الإجابة وخلاص.",ready:"الحساب متصل؛ جاهزية AI تُفحص عند أول طلب",login:"سجّل الدخول لتفعيل المدرّس السحابي",loginButton:"تسجيل الدخول",level:"مستواك الألماني",mode:"اختر طريقة التعلّم",context:"سياق التعلّم",contextHint:"سأراعي آخر صفحة كنت تذاكرها ومستواك المحدد.",selection:"اشرح النص المحدد",clear:"محادثة جديدة",intro:"أهلًا! اختار وضع التعلّم، واكتب سؤالك أو ابدأ تمرينًا. في التدريب والمحادثة هسألك سؤالًا واحدًا كل مرة، وأقيّم إجابتك قبل ما نكمل.",privacy:"المحادثة مؤقتة داخل الصفحة ولا تُحفظ كنص في سجل تقدمك. بعد تقييم الإجابة قد تُحفظ إشارات مهارية محدودة فقط لتحسين التدريب التالي.",localLabel:"للضيوف",localButton:"فتح المدرّب المحلي",adaptive:"تعلّم متكيف",adaptiveDesc:"يستخدم أنماط المهارات والأخطاء السابقة — دون حفظ نصوص إجاباتك — لاختيار شرح وتمرين أنسب.",placeholder:"اكتب بالألمانية أو العربية… أو اطلب تمرينًا",send:"إرسال",thinking:"المدرّس يفكر…",loginNeeded:"سجّل الدخول من زر الحساب لاستخدام الذكاء الاصطناعي السحابي.",selectFirst:"حدد كلمة أو جملة ألمانية من الصفحة أولًا.",selectedPrefix:"اشرح النص الألماني المحدد لمستوى",next:"السؤال التالي:",correction:"التصحيح:",explanation:"الشرح:",examples:"أمثلة:",correct:"إجابة صحيحة",review:"نراجعها معًا",voice:"🎙️ تحدث بالألمانية",voiceListening:"⏹ إيقاف الاستماع",voiceUnsupported:"الإملاء الصوتي غير مدعوم هنا؛ اكتب إجابتك أو استخدم قسم التحدث.",voiceError:"تعذر التقاط الصوت. تحقق من إذن الميكروفون وحاول مرة أخرى.",modePractice:"ابدأ تمرينًا واحدًا مناسبًا لمستواي، ولا تكشف الإجابة حتى أحاول.",modeRoleplay:"ابدأ موقف محادثة واقعيًا في ألمانيا. اسألني سؤالًا واحدًا بالألمانية وانتظر إجابتي.",suggestions:["اختبرني في Akkusativ وDativ","اشرح الفرق بين sein و haben في Perfekt","صحح: Ich gehe gestern zur Schule","ابدأ محادثة في السوبر ماركت"]},
      en:{eyebrow:"DEUTSCH MASTER • AI LAB",title:"Your personal German teacher",sub:"Adaptive practice that meets your level, explains why an answer is wrong, and teaches one step at a time.",ready:"Account connected; AI availability is checked on first request",login:"Sign in to activate cloud AI",loginButton:"Sign in",level:"German level",mode:"Choose a learning mode",context:"Learning context",contextHint:"I'll consider the last learning page you visited and your selected level.",selection:"Explain selected text",clear:"New conversation",intro:"Welcome! Choose a learning mode and ask a question or start a practice. In practice and roleplay, I'll ask one question at a time and assess your answer before moving on.",privacy:"Conversation text stays temporarily in this page and is not saved as learning history. After an evaluated answer, only limited skill signals may be stored to improve future practice.",localLabel:"For guests",localButton:"Open local tutor",adaptive:"Adaptive learning",adaptiveDesc:"Uses recent skill and error patterns — not your answer text — to choose more relevant explanations and exercises.",placeholder:"Write in German or English… or request an exercise",send:"Send",thinking:"Your teacher is thinking…",loginNeeded:"Sign in using the account button to use cloud AI.",selectFirst:"Select a German word or sentence on the page first.",selectedPrefix:"Explain the selected German text for level",next:"Next question:",correction:"Correction:",explanation:"Explanation:",examples:"Examples:",correct:"Correct answer",review:"Let's review it",voice:"🎙️ Speak German",voiceListening:"⏹ Stop listening",voiceUnsupported:"Speech input is not supported here. Type your answer or use the Speaking section.",voiceError:"Speech could not be captured. Check microphone permission and try again.",modePractice:"Give me one exercise for my level. Do not reveal the answer until I try.",modeRoleplay:"Start a realistic conversation in Germany. Ask one German question at a time and wait for my reply.",suggestions:["Quiz me on Akkusativ and Dativ","Explain sein vs haben in the Perfekt","Correct: Ich gehe gestern zur Schule","Start a supermarket conversation"]},
      de:{eyebrow:"DEUTSCH MASTER • AI LAB",title:"Dein persönlicher Deutschlehrer",sub:"Adaptives Training auf deinem Niveau: Fehler verstehen, Schritt für Schritt üben und Antworten gezielt verbessern.",ready:"Konto verbunden; KI-Verfügbarkeit wird beim ersten Aufruf geprüft",login:"Anmelden, um Cloud-KI zu aktivieren",loginButton:"Anmelden",level:"Dein Deutschniveau",mode:"Lernmodus wählen",context:"Lernkontext",contextHint:"Ich berücksichtige dein zuletzt besuchtes Lernmodul und dein Niveau.",selection:"Markierten Text erklären",clear:"Neues Gespräch",intro:"Willkommen! Wähle einen Lernmodus und stelle eine Frage oder starte eine Übung. Beim Üben und Rollenspiel stelle ich jeweils eine Frage und bewerte deine Antwort, bevor wir fortfahren.",privacy:"Der Gesprächstext bleibt nur vorübergehend auf dieser Seite und wird nicht als Lernverlauf gespeichert. Nach einer bewerteten Antwort können nur begrenzte Kompetenzsignale gespeichert werden.",localLabel:"Für Gäste",localButton:"Lokalen Tutor öffnen",adaptive:"Adaptives Lernen",adaptiveDesc:"Nutzt aktuelle Kompetenz- und Fehlermuster — nicht deinen Antworttext — für passendere Erklärungen und Übungen.",placeholder:"Schreibe auf Deutsch oder Englisch…",send:"Senden",thinking:"Der Lehrer denkt nach…",loginNeeded:"Melde dich über die Konto-Schaltfläche an, um Cloud-KI zu nutzen.",selectFirst:"Wähle zuerst ein deutsches Wort oder einen Satz aus.",selectedPrefix:"Erkläre den markierten deutschen Text für Niveau",next:"Nächste Frage:",correction:"Korrektur:",explanation:"Erklärung:",examples:"Beispiele:",correct:"Richtige Antwort",review:"Lass uns das wiederholen",voice:"🎙️ Deutsch sprechen",voiceListening:"⏹ Aufnahme stoppen",voiceUnsupported:"Spracheingabe wird hier nicht unterstützt. Schreibe deine Antwort oder nutze den Sprechen-Bereich.",voiceError:"Die Sprache konnte nicht erfasst werden. Prüfe die Mikrofonberechtigung und versuche es erneut.",modePractice:"Gib mir eine Übung für mein Niveau. Zeige die Lösung erst nach meinem Versuch.",modeRoleplay:"Starte ein realistisches Gespräch in Deutschland. Stelle eine deutsche Frage und warte auf meine Antwort.",suggestions:["Teste mich zu Akkusativ und Dativ","Erkläre sein und haben im Perfekt","Korrigiere: Ich gehe gestern zur Schule","Starte ein Gespräch im Supermarkt"]}
    };
    let mode="practice",busy=false,signedIn=false,centerHistory=[];
    root.innerHTML='<div class="dm-ai-center"><section class="dm-ai-center-hero"><div class="dm-ai-center-eyebrow" id="dmAiCEyebrow"></div><div class="dm-ai-center-hero-main"><div><h3 id="dmAiCTitle"></h3><p id="dmAiCSub"></p></div><div class="dm-ai-center-orb" aria-hidden="true">🧠</div></div><div class="dm-ai-center-status" id="dmAiCStatus" role="status"></div><button type="button" class="dm-ai-center-login" id="dmAiCLogin" hidden></button></section><div class="dm-ai-center-grid"><aside class="dm-ai-center-tools"><div class="dm-ai-center-section-title" id="dmAiCModeTitle"></div><div class="dm-ai-mode-grid" id="dmAiCModes"></div><label class="dm-ai-center-level"><span id="dmAiCLevelLabel"></span><select id="dmAiCLevel"><option value="A1">A1 · Anfänger</option><option value="A2">A2 · Grundstufe</option><option value="B1">B1 · Mittelstufe</option><option value="B2">B2 · Fortgeschritten</option></select></label><div class="dm-ai-adaptive-card"><strong id="dmAiCAdaptive"></strong><p id="dmAiCAdaptiveDesc"></p></div><div class="dm-ai-privacy" id="dmAiCPrivacy"></div><div class="dm-ai-local"><span id="dmAiCLocalLabel"></span><button type="button" id="dmAiCLocal"></button></div></aside><section class="dm-ai-center-workspace"><div class="dm-ai-center-toolbar"><div><strong id="dmAiCContext"></strong><small id="dmAiCContextHint"></small></div><div class="dm-ai-center-toolbar-actions"><button type="button" class="dm-ai-center-quiet" id="dmAiCSelection"></button><button type="button" class="dm-ai-center-quiet" id="dmAiCClear"></button></div></div><div class="dm-ai-center-log" id="dmAiCLog" role="log" aria-live="polite" aria-relevant="additions text"><div class="dm-ai-center-message assistant dm-ai-center-intro" id="dmAiCIntro"></div></div><div class="dm-ai-center-suggestions" id="dmAiCSuggestions"></div><form class="dm-ai-center-composer" id="dmAiCForm"><textarea id="dmAiCInput" maxlength="1600" rows="3"></textarea><div class="dm-ai-center-composer-actions"><span id="dmAiCCount">0 / 1600</span><div class="dm-ai-center-action-group"><button type="button" class="dm-ai-center-voice" id="dmAiCVoice"></button><button class="dm-ai-center-send" id="dmAiCSend" type="submit"></button></div></div></form></section></div></div>';
    const $=id=>root.querySelector("#"+id),log=$("dmAiCLog"),input=$("dmAiCInput"),send=$("dmAiCSend"),level=$("dmAiCLevel");
    function lang(){return COPY[uiLanguage()]?uiLanguage():"ar";}
    function activePage(){return String(window.DM_AI_LAST_PAGE||"dashboard").slice(0,80);}
    function renderModeButtons(){$("dmAiCModes").innerHTML=MODES.map(m=>'<button type="button" class="dm-ai-mode'+(m.id===mode?' active':'')+'" data-ai-mode="'+m.id+'" aria-pressed="'+(m.id===mode?'true':'false')+'"><span>'+m.icon+'</span><b>'+esc(m[lang()])+'</b></button>').join("");}
    function applyLanguage(){
      const c=COPY[lang()];
      $("dmAiCEyebrow").textContent=c.eyebrow;$("dmAiCTitle").textContent=c.title;$("dmAiCSub").textContent=c.sub;
      $("dmAiCModeTitle").textContent=c.mode;$("dmAiCLevelLabel").textContent=c.level;
      $("dmAiCAdaptive").textContent=c.adaptive;$("dmAiCAdaptiveDesc").textContent=c.adaptiveDesc;
      $("dmAiCPrivacy").textContent=c.privacy;$("dmAiCLocalLabel").textContent=c.localLabel;$("dmAiCLocal").textContent=c.localButton;$("dmAiCContext").textContent=c.context;
      $("dmAiCContextHint").textContent=c.contextHint+" ("+activePage()+")";
      $("dmAiCSelection").textContent=c.selection;$("dmAiCClear").textContent=c.clear;
      $("dmAiCIntro").textContent=c.intro;$("dmAiCInput").placeholder=c.placeholder;
      $("dmAiCSend").textContent=c.send;$("dmAiCVoice").textContent=c.voice;$("dmAiCVoice").setAttribute("aria-label",c.voice);$("dmAiCStatus").textContent=signedIn?c.ready:c.login;$("dmAiCLogin").textContent=c.loginButton;$("dmAiCLogin").hidden=signedIn;
      renderModeButtons();
      $("dmAiCSuggestions").innerHTML=c.suggestions.map((x,i)=>'<button type="button" class="dm-ai-center-suggestion" data-ai-prompt="'+i+'">'+esc(x)+'</button>').join("");
    }
    function addMessage(role,content,html){
      const node=document.createElement("div");node.className="dm-ai-center-message "+role;
      if(html)node.innerHTML=content;else node.textContent=content;
      log.appendChild(node);log.scrollTop=log.scrollHeight;return node;
    }
    function renderResult(result){
      const c=COPY[lang()],parts=[];
      if(result.evaluated_attempt)parts.push('<div class="dm-ai-evaluation '+(result.is_correct?'correct':'review')+'">'+(result.is_correct?c.correct:c.review)+'</div>');
      parts.push(answerHtml(result,{correction:c.correction,explanation:c.explanation,examples:c.examples,nextQuestion:c.next}));
      const tags=[].concat(result.error_tags||[],result.skill_tags||[]).filter(Boolean).slice(0,8);
      if(tags.length)parts.push('<div class="dm-ai-center-tags">'+tags.map(tg=>'<span>'+esc(tg)+'</span>').join("")+'</div>');
      return parts.join("");
    }
    async function refreshStatus(){
      const uid=await sessionUserId(authClient());
      signedIn=!!uid;$("dmAiCStatus").textContent=signedIn?COPY[lang()].ready:COPY[lang()].login;
      $("dmAiCStatus").classList.toggle("is-authenticated",signedIn);$("dmAiCLogin").hidden=signedIn;
    }
    function setMode(next){
      if(!MODES.some(m=>m.id===next))return;mode=next;renderModeButtons();
      const c=COPY[lang()];
      input.placeholder=mode==="practice"?c.modePractice:mode==="roleplay"?c.modeRoleplay:c.placeholder;
    }
    $("dmAiCModes").addEventListener("click",e=>{const b=e.target.closest("[data-ai-mode]");if(b)setMode(b.getAttribute("data-ai-mode"));});
    $("dmAiCSuggestions").addEventListener("click",e=>{const b=e.target.closest("[data-ai-prompt]");if(!b)return;input.value=COPY[lang()].suggestions[Number(b.getAttribute("data-ai-prompt"))]||"";$("dmAiCCount").textContent=input.value.length+" / 1600";input.focus();});
    input.addEventListener("input",()=>{$("dmAiCCount").textContent=input.value.length+" / 1600";});
    let recognition=null,listening=false;
    $("dmAiCVoice").addEventListener("click",()=>{
      if(listening&&recognition){try{recognition.stop();}catch(e){}return;}
      const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!SR){addMessage("assistant",COPY[lang()].voiceUnsupported);return;}
      try{
        recognition=new SR();recognition.lang="de-DE";recognition.interimResults=false;recognition.maxAlternatives=1;
        recognition.onstart=()=>{listening=true;$("dmAiCVoice").textContent=COPY[lang()].voiceListening;};
        recognition.onresult=event=>{const result=event&&event.results&&event.results[0]&&event.results[0][0];const transcript=String(result&&result.transcript||"").trim();if(transcript){input.value=(input.value?input.value+" ":"")+transcript;input.value=input.value.slice(0,1600);$("dmAiCCount").textContent=input.value.length+" / 1600";input.focus();}};
        recognition.onerror=()=>addMessage("assistant",COPY[lang()].voiceError);
        recognition.onend=()=>{listening=false;$("dmAiCVoice").textContent=COPY[lang()].voice;};
        recognition.start();
      }catch(e){listening=false;$("dmAiCVoice").textContent=COPY[lang()].voice;addMessage("assistant",COPY[lang()].voiceError);}
    });
    level.value=(window.S&&["A1","A2","B1","B2"].includes(S.tutorLevel)?S.tutorLevel:"A1");
    level.addEventListener("change",()=>{try{if(window.S){S.tutorLevel=level.value;if(window.Store&&Store.save)Store.save();}}catch(e){}});
    $("dmAiCLogin").addEventListener("click",()=>{const b=document.getElementById("loginBtn");if(b)b.click();});
    $("dmAiCLocal").addEventListener("click",()=>{if(typeof window.showPage==="function")window.showPage("tutor");});
    $("dmAiCClear").addEventListener("click",()=>{centerHistory=[];window.DM_AI_SELECTED_TEXT="";log.querySelectorAll(".dm-ai-center-message:not(.dm-ai-center-intro)").forEach(n=>n.remove());});
    $("dmAiCSelection").addEventListener("click",()=>{
      let selected="";try{selected=String(window.getSelection?window.getSelection():"").trim().slice(0,900)||String(window.DM_AI_SELECTED_TEXT||"").trim().slice(0,900);}catch(e){}
      if(!selected){addMessage("assistant",COPY[lang()].selectFirst);return;}
      input.value=(COPY[lang()].selectedPrefix+" "+level.value+":\n"+selected).slice(0,1600);window.DM_AI_SELECTED_TEXT="";$("dmAiCCount").textContent=input.value.length+" / 1600";input.focus();
    });
    document.addEventListener("click",e=>{const b=e.target&&e.target.closest?e.target.closest("[data-setlang]"):null;if(b)setTimeout(applyLanguage,0);});
    document.addEventListener("click",e=>{const b=e.target&&e.target.closest?e.target.closest(".nav-item[data-page]"):null;if(!b)return;if(b.dataset.page==="ai-center"){try{const selected=String(window.getSelection?window.getSelection():"").trim().slice(0,900);if(selected)window.DM_AI_SELECTED_TEXT=selected;}catch(e){}}else window.DM_AI_LAST_PAGE=b.dataset.page;});
    window.addEventListener("dm-ai-session-reset",()=>{if(listening&&recognition){try{recognition.stop();}catch(e){}}window.DM_AI_SELECTED_TEXT="";centerHistory=[];log.querySelectorAll(".dm-ai-center-message:not(.dm-ai-center-intro)").forEach(n=>n.remove());refreshStatus();});
    $("dmAiCForm").addEventListener("submit",async e=>{
      e.preventDefault();if(busy)return;
      let q=input.value.trim();
      if(!q&&mode==="practice")q=COPY[lang()].modePractice;
      if(!q&&mode==="roleplay")q=COPY[lang()].modeRoleplay;
      if(!q)return;
      busy=true;send.disabled=true;send.textContent=COPY[lang()].thinking;
      input.value="";$("dmAiCCount").textContent="0 / 1600";addMessage("user",q);
      const pending=addMessage("assistant",COPY[lang()].thinking);
      try{
        const uid=await sessionUserId(authClient());if(!uid)throw new Error("AI_AUTH_REQUIRED");
        const context={level:level.value,uiLanguage:lang(),pageContext:activePage(),history:centerHistory};
        const result=await call(mode,q,context);
        pending.remove();addMessage("assistant",renderResult(result),true);
        const summary=[result.answer,result.answer_ar,result.corrected_text,result.explanation].filter(Boolean).join("\n").slice(0,700);
        centerHistory.push({role:"user",content:q},{role:"assistant",content:summary,task:mode});
        centerHistory=centerHistory.slice(-8);
        refreshStatus();
      }catch(err){pending.remove();addMessage("assistant",userMessage(err));}
      finally{busy=false;send.disabled=false;send.textContent=COPY[lang()].send;input.focus();}
    });
    applyLanguage();setMode("practice");observeAuthChanges();refreshStatus();
    try{if(window.MutationObserver){const langObserver=new MutationObserver(records=>{if(records.some(r=>r.attributeName==="lang"))applyLanguage();});langObserver.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}}catch(e){}
    try{if(window.DM_AI_LAST_PAGE==null)window.DM_AI_LAST_PAGE="dashboard";}catch(e){}
  }

  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",mountAssistant,{once:true});document.addEventListener("DOMContentLoaded",mountCenter,{once:true});}else{mountAssistant();mountCenter();}
})();