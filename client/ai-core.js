/* Deutsch Master AI Core — shared browser adapter and site-wide tutor. */
(function(){
  "use strict";
  const TASKS={correct:"correct",translate:"translate",vocab:"vocab",conv:"roleplay",explain:"explain",examples:"examples"},history=[];
  function authClient(){try{return window.AuthModule&&window.AuthModule.getClient?window.AuthModule.getClient():null;}catch(e){return null;}}
  function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function pageName(){try{const p=document.querySelector(".page.active");return p&&p.id?p.id.replace(/^page-/,""):"dashboard";}catch(e){return "dashboard";}}
  function cleanHistory(v){const rows=[];(Array.isArray(v)?v:[]).slice(-8).forEach(x=>{if(!x)return;if(typeof x.content==="string"){const content=x.content.slice(0,700);if(content.trim())rows.push({role:x.role==="assistant"?"assistant":"user",content:content});return;}const q=String(x.q||"").slice(0,700),a=String(x.a||"").slice(0,700);if(q.trim())rows.push({role:"user",content:q});if(a.trim())rows.push({role:"assistant",content:a});});return rows.slice(-8);}
  async function hasSession(c){if(!c||!c.auth||!c.auth.getSession)return false;const r=await c.auth.getSession();return !!(r&&r.data&&r.data.session&&r.data.session.access_token);}
  async function call(task,message,context){
    const c=authClient();if(!c)throw new Error("AI_AUTH_REQUIRED");if(!(await hasSession(c)))throw new Error("AI_AUTH_REQUIRED");
    const x=context||{},body={task:task,text:String(message||"").slice(0,1600),level:["A1","A2","B1","B2"].includes(x.level)?x.level:"A1",uiLanguage:["ar","de","en"].includes(x.uiLanguage)?x.uiLanguage:"ar",pageContext:String(x.pageContext||pageName()).slice(0,80),history:cleanHistory(x.history||history)};
    const r=await c.functions.invoke("ai-core",{body:body});if(r.error){let code="";try{const response=r.error.context,copy=response&&typeof response.clone==="function"?response.clone():null,detail=copy?await copy.json():null;if(detail&&typeof detail.error==="string")code=detail.error;}catch(e){}if(code)throw new Error(code==="UNAUTHORIZED"?"AI_AUTH_REQUIRED":code);}if(!r.data||r.data.ok!==true||!r.data.result)throw new Error(r.data&&r.data.error||"AI_REQUEST_FAILED");return r.data.result;
  }
  async function askTutor(mode,message,context){
    if(mode==="vocab")return {localFallback:true,legacy:window.TutorLocal&&window.TutorLocal.ask?window.TutorLocal.ask(mode,message):null};
    const c=authClient();if(!(await hasSession(c)))return {localFallback:true,legacy:window.TutorLocal&&window.TutorLocal.ask?window.TutorLocal.ask(mode,message):null};
    const result=await call(TASKS[mode]||"tutor",message,context);return {aiResult:result};
  }
  function userMessage(error){
    const raw=String(error&&(error.message||error.name)||error||"");
    if(raw.indexOf("AI_AUTH_REQUIRED")>=0||raw.indexOf("401")>=0)return "سجّل الدخول لتشغيل المدرس الذكي. المساعد المحلي يظل متاحًا للضيف.";
    if(raw.indexOf("AI_DISABLED")>=0)return "مساعد الذكاء الاصطناعي متوقف مؤقتًا. سيتم تفعيله بعد اكتمال الاختبارات واعتماد التشغيل.";
    if(raw.indexOf("AI_TIMEOUT")>=0)return "استغرق رد المدرّس وقتًا أطول من اللازم. حاول مرة أخرى بعد قليل.";
    if(raw.indexOf("AI_PROVIDER_BUSY")>=0)return "خدمة الذكاء الاصطناعي مشغولة حاليًا. حاول مرة أخرى بعد قليل.";
    if(raw.indexOf("AI_NOT_CONFIGURED")>=0||raw.indexOf("AI_NOT_READY")>=0)return "خدمة AI لم تُجهّز بعد على الخادم. يلزم إعداد المفتاح وتطبيق ترحيل قاعدة البيانات.";
    if(raw.indexOf("AI_DAILY_LIMIT")>=0||raw.indexOf("429")>=0)return "وصلت إلى حد استخدام AI اليومي. جرّب مرة أخرى غدًا.";
    if(raw.indexOf("AI_REFUSED")>=0)return "لا أستطيع تنفيذ الطلب بهذه الصياغة. اكتب سؤالك في إطار تعلم اللغة الألمانية وسأساعدك.";
    return "حدث خطأ في المدرس الذكي. راجع اتصالك وحاول مرة أخرى.";
  }
  window.AICore={call:call,askTutor:askTutor,userMessage:userMessage,normalizeHistory:cleanHistory};
  try{if(window.TutorAPI){window.TutorAPI.backend="remote";window.TutorAPI.remote={ask:askTutor};}}catch(e){}
  function addMessage(log,role,html){const n=document.createElement("div");n.className="dm-ai-msg "+role;n.innerHTML=html;log.appendChild(n);log.scrollTop=log.scrollHeight;}
  function answerHtml(r){
    const b=[];if(r.answer)b.push(esc(r.answer));if(r.answer_ar)b.push("<span>"+esc(r.answer_ar)+"</span>");if(r.corrected_text)b.push("<b>التصحيح:</b> "+esc(r.corrected_text));if(r.explanation)b.push("<b>الشرح:</b> "+esc(r.explanation));
    (Array.isArray(r.examples)?r.examples.slice(0,3):[]).forEach(x=>b.push("🇩🇪 "+esc(x.german||"")+"<br>🇪🇬 "+esc(x.arabic||"")));if(r.next_question)b.push("<b>سؤالي التالي:</b> "+esc(r.next_question));return b.join("<br><br>")||"لم يصل محتوى تعليمي في الرد.";
  }
  function mountAssistant(){
    if(document.getElementById("dmAiLauncher"))return;
    const launch=document.createElement("button");launch.id="dmAiLauncher";launch.type="button";launch.className="dm-ai-launcher";launch.textContent="🤖 AI Teacher";launch.setAttribute("aria-haspopup","dialog");launch.setAttribute("aria-expanded","false");
    const panel=document.createElement("section");panel.id="dmAiPanel";panel.className="dm-ai-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Deutsch Master AI Teacher");panel.setAttribute("data-open","false");
    panel.innerHTML='<div class="dm-ai-head"><div><strong>Deutsch Master AI</strong><small>مدرسك الذكي في كل صفحة</small></div><button class="dm-ai-close" type="button" aria-label="إغلاق">×</button></div><div class="dm-ai-log" id="dmAiLog" aria-live="polite"><div class="dm-ai-msg assistant">اسأل عن كلمة أو قاعدة أو اطلب مني تصحيح جملة. سأراعي موضوع الصفحة الحالية ومستواك.</div></div><div class="dm-ai-note" id="dmAiNote">يلزم تسجيل الدخول لاستخدام AI. يُرسل سؤالك لمزوّد الخدمة لتوليد الرد؛ لا نخزّن نص المحادثة في قاعدة Deutsch Master، ونحفظ إشارات تعلم مختصرة فقط.</div><form class="dm-ai-composer" id="dmAiForm"><textarea id="dmAiInput" maxlength="1600" rows="2" placeholder="اكتب سؤالك هنا…"></textarea><button class="dm-ai-send" id="dmAiSend" type="submit">إرسال</button></form>';
    document.body.appendChild(panel);document.body.appendChild(launch);
    const log=panel.querySelector("#dmAiLog"),input=panel.querySelector("#dmAiInput"),form=panel.querySelector("#dmAiForm"),send=panel.querySelector("#dmAiSend");
    function toggle(open){panel.setAttribute("data-open",open?"true":"false");launch.setAttribute("aria-expanded",open?"true":"false");if(open)input.focus();}
    launch.addEventListener("click",()=>toggle(panel.getAttribute("data-open")!=="true"));panel.querySelector(".dm-ai-close").addEventListener("click",()=>toggle(false));
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.getAttribute("data-open")==="true")toggle(false);});
    form.addEventListener("submit",async e=>{
      e.preventDefault();const q=input.value.trim();if(!q||send.disabled)return;input.value="";addMessage(log,"user",esc(q));send.disabled=true;send.textContent="…";
      const pending=document.createElement("div");pending.className="dm-ai-msg assistant";pending.textContent="أفكر في سؤالك…";log.appendChild(pending);log.scrollTop=log.scrollHeight;
      try{
        const r=await call("tutor",q,{level:(window.S&&S.tutorLevel)||"A1",uiLanguage:(window.S&&S.uiLang)||"ar",pageContext:pageName(),history:history});
        pending.remove();addMessage(log,"assistant",answerHtml(r));history.push({role:"user",content:q},{role:"assistant",content:String(r.answer||"").slice(0,700)});while(history.length>8)history.shift();
        panel.querySelector("#dmAiNote").textContent="تتعلم الآن في: "+pageName()+" • يتم استخدام إشارات الأخطاء السابقة لتخصيص التدريب.";
      }catch(err){pending.remove();addMessage(log,"assistant",esc(userMessage(err)));}
      finally{send.disabled=false;send.textContent="إرسال";input.focus();}
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountAssistant,{once:true});else mountAssistant();
})();