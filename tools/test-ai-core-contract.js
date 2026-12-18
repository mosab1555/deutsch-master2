/* Deutsch Master AI Core contract tests — static, deterministic, no secrets/network. */
"use strict";
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
function read(f){return fs.readFileSync(path.join(root,f),"utf8");}
let pass=0,fail=0;function check(n,c){if(c){pass++;console.log("PASS "+n);}else{fail++;console.error("FAIL "+n);}}
const edge=read("supabase/functions/ai-core/index.ts"),sql=read("supabase/migrations/20261218000000_ai_core.sql"),js=read("client/ai-core.js"),css=read("client/ai-core.css"),study=read("client/study.js"),sw=read("client/sw.js"),pkg=JSON.parse(read("package.json"));
for(const p of ["client/index.html","client/academy.html"]){
 const html=read(p),nav=(html.match(/<nav class="nav" id="mainNav">([\s\S]*?)<\/nav>/)||[])[1]||"",primary=(nav.match(/class="nav-item(?! hidden)[^"]*"/g)||[]).length;
 check(p+" includes AI stylesheet",html.includes('<link rel="stylesheet" href="ai-core.css">'));
 check(p+" loads AI adapter after app boot",html.includes('<script src="ai-core.js"></script>')&&html.indexOf('<script src="ai-core.js"></script>')>html.indexOf('<script src="app-init.js"></script>'));
 check(p+" includes consolidated tool hub",html.includes('id="page-toolkit"'));
 check(p+" primary navigation is compact",primary<=13);
}
check("Edge Function validates bearer token through Supabase Auth",edge.includes("/auth/v1/user")&&edge.includes("Bearer\\\\s+"));
check("Supabase new and legacy key environments are supported",edge.includes("SUPABASE_PUBLISHABLE_KEYS")&&edge.includes("SUPABASE_SECRET_KEYS")&&edge.includes("SUPABASE_ANON_KEY")&&edge.includes("SUPABASE_SERVICE_ROLE_KEY"));
check("new Supabase secret key never enters Authorization bearer",edge.includes('key.startsWith("sb_secret_")')&&edge.includes('headers.authorization="Bearer "+key'));check("OpenAI key remains server-only",edge.includes("OPENAI_API_KEY")&&!js.includes("OPENAI_API_KEY"));
check("Responses API uses strict JSON schema",edge.includes("api.openai.com/v1/responses")&&edge.includes('type:"json_schema"')&&edge.includes("strict:true"));
check("Input and history have hard limits",edge.includes("MAX_TEXT_CHARS=1600")&&edge.includes("slice(-8)")&&edge.includes("MAX_BODY_BYTES"));
check("Atomic quota is checked before OpenAI call",edge.indexOf("await quota(")<edge.indexOf('fetch("https://api.openai.com/v1/responses"'));
check("CORS uses an explicit allowlist",edge.includes("ORIGIN_NOT_ALLOWED")&&!edge.includes('access-control-allow-origin":"*"'));
check("Learning telemetry avoids raw prompts",sql.includes("ai_learning_events")&&sql.includes("error_tags")&&!sql.includes("input_text text"));
check("Learning signal table has RLS and owner filter",sql.includes("enable row level security")&&sql.includes("auth.uid())=user_id"));
check("Quota function is invoker and service-role-only",sql.includes("security invoker")&&sql.includes("usage_row.request_count<p_limit")&&sql.includes("to service_role"));
check("Browser adapter uses the shared authenticated Supabase client",js.includes("AuthModule.getClient")&&js.includes('functions.invoke("ai-core"'));
check("Guest fallback remains available",js.includes("localFallback:true")&&study.includes("window.TutorLocal=TutorLocal"));
check("Global assistant launches across the site",js.includes("dmAiLauncher")&&js.includes("mountAssistant"));
check("Service worker precaches versioned AI assets",sw.includes("german-academy-v73")&&sw.includes('"./ai-core.css"')&&sw.includes('"./ai-core.js"'));
check("AI contract suite is part of npm test",pkg.scripts.test.includes("test-ai-core-contract.js"));
check("AI CSS provides a mobile layout",css.includes("@media(max-width:600px)")&&css.includes(".dm-ai-panel"));
for(const f of ["ai-core.js","ai-core.css","index.html","academy.html","study.js","sw.js"])check("www mirror matches client/"+f,read("client/"+f)===read("www/"+f));
console.log("TOTAL pass="+pass+" fail="+fail+" RESULT: "+(fail?"FAIL":"PASS"));process.exit(fail?1:0);