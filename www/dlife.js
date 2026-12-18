function expEscape(v){
  return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderExp(){
  const box=$("expBox");if(!box)return;
  box.innerHTML='<div class="grid-2">'
  +'<div class="panel glass exp-myg"><h3>🌍 MY GERMANY</h3><div class="muted">Live a virtual life in Germany.</div><div class="muted">عِش حياة افتراضية: بيت، شغل، بنك، قرارات ومهنة.</div><button class="btn btn-primary sm" id="expMy">Enter My Germany ←</button></div>'
  +'<div class="panel glass exp-dl"><h3>🇩🇪 DEUTSCHLAND SIMULATOR</h3><div class="muted">Practice German in interactive Germany-life scenarios.</div><div class="muted">تدرّب في محاكاة تفاعلية لمواقف الحياة في ألمانيا مع تقييم وتسجيل للأخطاء.</div><button class="btn btn-gold sm" id="expDl">افتح محاكي الحياة ←</button></div></div>';
  $("expMy").addEventListener("click",()=>showPage("mygermany"));
  $("expDl").addEventListener("click",()=>showPage("simulator"));
}
function renderExpWidgets(){
  try{
    const el=$("dashLearn");
    if(el){
      ensureMyg();
      // Idempotent: reuse one persistent panel (old code appended a fresh
      // panel on EVERY renderDashboard, duplicating it after every action).
      let d=$("expWidgets");
      if(!d){d=document.createElement("div");d.id="expWidgets";d.className="panel glass reveal";el.appendChild(d);}
      const m=S.myg;
      d.innerHTML='<h3>🇩🇪 تجارب ألمانية</h3>'
      +'<div class="muted">🌍 حياتي: يوم '+expEscape(m.day)+' • '+expEscape(euro(m.balance))+' • مهارات '+expEscape(mygSkillAvg())+'%</div>'
      +'<div class="muted">🎭 محاكي المواقف: سيناريوهات تفاعلية وتقييم للأخطاء.</div>'
      +'<div class="row-flex"><button class="btn btn-primary sm" data-exp="mygermany">🌍 حياتي</button><button class="btn btn-gold sm" data-exp="simulator">🎭 محاكي المواقف</button><button class="btn btn-ghost sm" data-exp="exp">🌍 التجارب</button></div>';
      d.querySelectorAll("[data-exp]").forEach(b=>b.addEventListener("click",()=>showPage(b.getAttribute("data-exp"))));
    }
  }catch(e){}
}
/* wiring */
const DLIFE_PAGES={exp:renderExp};
(function(){
  try{
    const _sp=showPage;
    /* Page-state preservation: keep the active scenario as-left on return visits. */
    showPage=function(n){_sp(n);try{if(DLIFE_PAGES[n]&&!(window.DMPageState&&DMPageState.skipRender&&DMPageState.skipRender(n)))DLIFE_PAGES[n]();}catch(e){console.error(e);}};
    const _rd=renderDashboard;
    renderDashboard=function(){_rd();try{renderExpWidgets();}catch(e){}};
  }catch(e){console.error(e);}
})();
