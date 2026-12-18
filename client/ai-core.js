/* Deutsch Master AI Core — shared browser adapter and site-wide tutor. */
(function(){
  "use strict";
  const TASKS={correct:"correct",translate:"translate",vocab:"vocab",conv:"roleplay",explain:"explain",examples:"examples",practice:"practice",writing_review:"writing_review"},history=[],tutorAiHistory=[];
  let activeAIUserId=null,authObserverAttached=false;
  function authClient(){try{return window.AuthModule&&window.AuthModule.getClient?window.AuthModule.getClient():null;}catch(e){return null;}}
  function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function pageName(){try{const p=document.querySelector(".page.active");return p&&p.id?p.id.replace(/^page-/,""):"dashboard";}catch(e){return "dashboard";}}
  function cleanHistory(v){const rows=[];(Array.isArray(v)?v:[]).slice(-8).forEach(x=>{if(!x)return;if(typeof x.content==="string"){const content=x.content.slice(0,700);if(content.trim())rows.push({role:x.role==="assistant"?"assistant":"user",content:content});return;}const q=String(x.q||"").slice(0,700),a=String(x.a||"").slice(0,700),task=["tutor","correct","translate","vocab","explain","examples","practice","roleplay","writing_review"].includes(x.task)?x.task:"";if(q.trim())rows.push({role:"user",content:q});if(a.trim()){const assistant={role:"assistant",content:a};if(task)assistant.task=task;rows.push(assistant);}});return rows.slice(-8);}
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
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountAssistant,{once:true});else mountAssistant();
})();