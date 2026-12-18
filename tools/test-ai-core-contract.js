/* Deutsch Master AI Core contract tests — static, deterministic, no secrets/network. */
"use strict";
const fs=require("fs"),path=require("path"),vm=require("vm"),root=path.join(__dirname,"..");
function read(f){return fs.readFileSync(path.join(root,f),"utf8");}
let pass=0,fail=0;function check(n,c){if(c){pass++;console.log("PASS "+n);}else{fail++;console.error("FAIL "+n);}}
const edge=read("supabase/functions/ai-core/index.ts"),sql=read("supabase/migrations/20261218000000_ai_core.sql"),js=read("client/ai-core.js"),css=read("client/ai-core.css"),study=read("client/study.js"),sw=read("client/sw.js"),pkg=JSON.parse(read("package.json"));
for(const p of ["client/index.html","client/academy.html"]){
 const html=read(p),nav=(html.match(/<nav class="nav" id="mainNav">([\s\S]*?)<\/nav>/)||[])[1]||"",primary=(nav.match(/class="nav-item(?! hidden)[^"]*"/g)||[]).length;
 const learnerPortal=p==="client/index.html";
 check(p+" AI assets match the portal auth boundary",learnerPortal===html.includes('<link rel="stylesheet" href="ai-core.css">')&&learnerPortal===html.includes('<script src="ai-core.js"></script>')&&(!learnerPortal||html.indexOf('<script src="ai-core.js"></script>')>html.indexOf('<script src="app-init.js"></script>')));
 check(p+" includes consolidated tool hub",html.includes('id="page-toolkit"'));
 check(p+" primary navigation is compact",primary<=13);
 const pageIds=new Set([...html.matchAll(/id="page-([^"]+)"/g)].map(m=>m[1]));
 const targets=[...html.matchAll(/(?:data-goto|data-page)="([^"]+)"/g)].map(m=>m[1]);
 check(p+" every navigation and shortcut target resolves",targets.every(t=>pageIds.has(t)));
}
check("Edge Function validates bearer token through Supabase Auth",edge.includes("/auth/v1/user")&&edge.includes("Bearer"+String.fromCharCode(92)+"s+"+String.fromCharCode(92)+"S+"));
let edgeSyntaxError="";check("Edge Function JavaScript syntax parses",(()=>{try{new vm.Script(edge,{filename:"ai-core/index.ts"});return true;}catch(e){edgeSyntaxError=String(e&&e.stack||e);console.error("AI_EDGE_SYNTAX_ERROR",edgeSyntaxError);return false;}})());
const keyEnv={};
const edgeContext={Deno:{env:{get:k=>keyEnv[k]},serve:handler=>{edgeContext.handler=handler;}},console};
vm.createContext(edgeContext);
let edgeRuntimeError="";try{vm.runInContext(edge,edgeContext,{timeout:1000});}catch(e){edgeRuntimeError=String(e&&e.stack||e);console.error("AI_EDGE_RUNTIME_ERROR",edgeRuntimeError);}
keyEnv.SUPABASE_PUBLISHABLE_KEYS=JSON.stringify({default:"sb_publishable_test"});
keyEnv.SUPABASE_SECRET_KEYS=JSON.stringify({default:"sb_secret_test"});
check("Edge Function test harness initialized",typeof edgeContext.publishableKey==="function"&&typeof edgeContext.secretKey==="function"&&typeof edgeContext.serviceHeaders==="function"&&typeof edgeContext.validResult==="function");
check("new Supabase key dictionaries resolve default keys",edgeContext.publishableKey()==="sb_publishable_test"&&edgeContext.secretKey()==="sb_secret_test");
const newSecretHeaders=edgeContext.serviceHeaders("sb_secret_test");
check("new Supabase secret key uses apikey only",newSecretHeaders.apikey==="sb_secret_test"&&!Object.prototype.hasOwnProperty.call(newSecretHeaders,"authorization"));
delete keyEnv.SUPABASE_SECRET_KEYS;
keyEnv.SUPABASE_SERVICE_ROLE_KEY="legacy-service-role-jwt";
check("legacy service role fallback retains bearer auth",edgeContext.secretKey()==="legacy-service-role-jwt"&&edgeContext.serviceHeaders(edgeContext.secretKey()).authorization==="Bearer legacy-service-role-jwt");
keyEnv.SUPABASE_SECRET_KEYS="{malformed";
check("malformed new secret dictionary fails closed",edgeContext.secretKey()==="");
check("Edge Function accepts only exact trusted web origins",edgeContext.allowedOrigin("https://mosab1555.github.io")==="https://mosab1555.github.io"&&edgeContext.allowedOrigin("https://evil.example")===null);
const boundedRows=edgeContext.historyRows([{role:"user",content:"u0"},...Array.from({length:10},(_,i)=>({role:"assistant",content:"x".repeat(900)+i}))]);
check("server-side history is bounded by message count and size",boundedRows.length===8&&boundedRows.every(x=>x.content.length<=700));
const validShape={answer:"",answer_ar:"",corrected_text:"",is_correct:false,explanation:"",examples:[{german:"Guten Tag.",arabic:"مرحبًا."}],next_question:"",error_tags:["articles"],skill_tags:["grammar"]};
check("AI result validator accepts the expected structured shape",edgeContext.validResult(validShape));
const invalidShape=Object.assign({},validShape,{examples:[{german:"Hallo"}]});
check("AI result validator rejects malformed examples and oversized tags",!edgeContext.validResult(invalidShape)&&!edgeContext.validResult(Object.assign({},validShape,{skill_tags:["x".repeat(81)]})));
check("persisted AI learning tags use a fixed taxonomy",edge.includes("const LEARNING_TAGS=[")&&edge.includes("enum:LEARNING_TAGS")&&edgeContext.validResult(Object.assign({},validShape,{error_tags:["articles"]}))&&!edgeContext.validResult(Object.assign({},validShape,{error_tags:["learner-private-text"]})));
check("Supabase auth, quota, memory, and telemetry reads have time bounds",edge.split("AbortSignal.timeout(8000)").length>=3&&edge.split("AbortSignal.timeout(6000)").length>=3&&edge.includes("AI learning-signal read failed")&&edge.includes("AI_SIGNAL_WRITE_FAILED"));
check("Supabase new and legacy key environments are supported",edge.includes("SUPABASE_PUBLISHABLE_KEYS")&&edge.includes("SUPABASE_SECRET_KEYS")&&edge.includes("SUPABASE_ANON_KEY")&&edge.includes("SUPABASE_SERVICE_ROLE_KEY"));
check("new Supabase secret key never enters Authorization bearer",edge.includes('key.startsWith("sb_secret_")')&&edge.includes('headers.authorization="Bearer "+key'));check("OpenAI key remains server-only",edge.includes("OPENAI_API_KEY")&&!js.includes("OPENAI_API_KEY"));
check("Responses API uses strict JSON schema",edge.includes("api.openai.com/v1/responses")&&edge.includes('type:"json_schema"')&&edge.includes("strict:true"));
check("Input and history have hard limits",edge.includes("MAX_TEXT_CHARS=1600")&&edge.includes("slice(-8)")&&edge.includes("MAX_BODY_BYTES"));
check("Atomic quota is checked before OpenAI call",edge.indexOf("await quota(")<edge.indexOf('fetch("https://api.openai.com/v1/responses"'));
check("CORS uses an explicit allowlist",edge.includes("ORIGIN_NOT_ALLOWED")&&!edge.includes('access-control-allow-origin":"*"'));
check("Learning telemetry avoids raw prompts",sql.includes("ai_learning_events")&&sql.includes("error_tags")&&!sql.includes("input_text text"));
check("Database independently enforces fixed learning-tag taxonomy",sql.includes("cardinality(error_tags)<=5")&&sql.includes("cardinality(skill_tags)<=5")&&sql.includes("error_tags <@ array[")&&sql.includes("skill_tags <@ array["));
check("Learning signal table has RLS and owner filter",sql.includes("enable row level security")&&sql.includes("auth.uid())=user_id"));
check("Quota function is invoker and service-role-only",sql.includes("security invoker")&&sql.includes("usage_row.request_count<p_limit")&&sql.includes("to service_role"));
check("Browser adapter uses the shared authenticated Supabase client",js.includes("AuthModule.getClient")&&js.includes('functions.invoke("ai-core"'));
check("Tutor history preserves both user and assistant turns",js.includes('rows.push({role:"user",content:q})')&&js.includes('rows.push({role:"assistant",content:a})')&&js.includes("rows.slice(-8)"));
const aiTestContext={window:{},document:{readyState:"loading",addEventListener:()=>{}}};
vm.createContext(aiTestContext);
try{vm.runInContext(js,aiTestContext,{timeout:1000});}catch(e){}
const normalized=aiTestContext.window.AICore&&aiTestContext.window.AICore.normalizeHistory([{q:"Wie heißt du?",a:"Ich heiße Mosab."},{q:"Wo wohnst du?",a:"Ich wohne in Alexandria."}]);
check("legacy tutor history converts to alternating user and assistant messages",JSON.stringify(normalized)==='[{"role":"user","content":"Wie heißt du?"},{"role":"assistant","content":"Ich heiße Mosab."},{"role":"user","content":"Wo wohnst du?"},{"role":"assistant","content":"Ich wohne in Alexandria."}]');
check("normalized AI history is bounded to eight messages",Array.isArray(normalized)&&aiTestContext.window.AICore.normalizeHistory(Array.from({length:6},(_,i)=>({q:"q"+i,a:"a"+i}))).length===8);
check("AI refusals are handled explicitly",edge.includes("function hasRefusal(data)")&&edge.includes('fail("AI_REFUSED",422,origin)')&&js.includes("AI_REFUSED"));
check("AI gateway is disabled by default until explicitly enabled",edge.includes('function aiEnabled(){return env("AI_ENABLED","false").toLowerCase()==="true";}')&&edge.includes('if(!aiEnabled())return fail("AI_DISABLED",503,origin);')&&js.includes("AI_DISABLED"));
check("Browser adapter reads structured Edge Function error codes",js.includes("r.error.context")&&js.includes("response.clone()")&&js.includes("AI_PROVIDER_BUSY")&&js.includes("AI_TIMEOUT"));
check("OpenAI and privileged Supabase keys are never shipped in browser code",edge.includes('env("OPENAI_API_KEY")')&&!js.includes("OPENAI_API_KEY")&&!js.includes("sb_secret_")&&!study.includes("OPENAI_API_KEY"));
const privacy=read("client/privacy.html"),terms=read("client/terms.html");
check("Privacy policy discloses AI provider processing",privacy.includes("OpenAI API")&&privacy.includes("آخر 8 رسائل")&&privacy.includes("لا تخزّن Deutsch Master") );
check("Terms disclose limits of AI-generated learning guidance",terms.includes("مساعد الذكاء الاصطناعي")&&terms.includes("قد تحتوي على أخطاء"));
check("privacy and terms are mirrored to www",privacy===read("www/privacy.html")&&terms===read("www/terms.html"));
check("Guest fallback remains available",js.includes("localFallback:true")&&study.includes("window.TutorLocal=TutorLocal"));
check("Tutor unwraps local guest result before rendering",study.includes("if(r&&r.localFallback)r=r.legacy;"));
check("Tutor shows readable failures and resets submit state",study.includes(".catch(err=>")&&study.includes("AICore.userMessage")&&study.includes(".finally(()=>"));
check("Global assistant launches in the learner portal",js.includes("dmAiLauncher")&&js.includes("mountAssistant")&&read("client/index.html").includes('<script src="ai-core.js"></script>'));
check("Academy auth remains isolated from the learner AI Edge Function",!read("client/academy.html").includes("ai-core.js")&&!read("client/academy.html").includes("ai-core.css")&&read("client/academy.html").includes("academy-auth.js")&&!read("client/academy.html").includes("AuthModule"));
check("Service worker precaches versioned AI assets",sw.includes("german-academy-v73")&&sw.includes('"./ai-core.css"')&&sw.includes('"./ai-core.js"'));
check("AI contract suite is part of npm test",pkg.scripts.test.includes("test-ai-core-contract.js"));
check("AI CSS provides a mobile layout",css.includes("@media(max-width:600px)")&&css.includes(".dm-ai-panel"));
for(const f of ["ai-core.js","ai-core.css","index.html","academy.html","study.js","sw.js"])check("www mirror matches client/"+f,read("client/"+f)===read("www/"+f));
console.log("TOTAL pass="+pass+" fail="+fail+" RESULT: "+(fail?"FAIL":"PASS"));process.exit(fail?1:0);