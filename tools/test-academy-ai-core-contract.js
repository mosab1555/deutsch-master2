"use strict";
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
function read(p){return fs.readFileSync(path.join(root,p),"utf8");}
let pass=0,fail=0;function check(n,c){if(c){pass++;console.log("PASS "+n);}else{fail++;console.error("FAIL "+n);}}
const edge=read("supabase/functions/academy-ai-core/index.ts"),portal=read("client/academy-portal.js"),www=read("www/academy-portal.js"),auth=read("client/academy-auth.js"),config=read("supabase/config.toml"),migration=read("supabase/migrations/20261218125520_ai_core.sql"),academyQuotaMigration=read("supabase/migrations/20261218000001_academy_ai_quota.sql"),privacy=read("client/privacy.html"),terms=read("client/terms.html"),docs=read("docs/AI_CORE_ROADMAP.md"),pkg=JSON.parse(read("package.json"));
const runtime=read("tools/test-academy-ai-core-runtime.js");
check("Academy AI is a distinct JWT-protected Edge Function",config.includes("[functions.academy-ai-core]")&&config.includes("verify_jwt = true")&&edge.includes("Deno.serve"));
check("Academy AI is off by default and uses a separate OpenAI secret",edge.includes('ACADEMY_AI_ENABLED","false"')&&edge.includes("ACADEMY_OPENAI_API_KEY")&&!edge.includes('env("OPENAI_API_KEY")'));
check("Obvious student identifiers are rejected before quota or OpenAI",edge.includes("function containsDirectIdentifiers")&&edge.includes("ACADEMY_PERSONAL_DATA_NOT_ALLOWED")&&runtime.includes("Direct student identifiers were not blocked"));
check("Academy gateway validates the isolated Academy Supabase session",edge.includes("/auth/v1/user")&&edge.includes("SUPABASE_PUBLISHABLE_KEYS")&&auth.includes("dm-academy-auth-v1"));
check("Academy runtime rejects learner portal tokens",runtime.includes("Learner portal token was accepted by the isolated Academy gateway")&&runtime.includes("Bearer learner-portal-token"));
check("Academy AI UI never uses learner AuthModule or client",!portal.includes("AuthModule")&&!portal.includes("supabaseClient")&&portal.includes("AcademyAuth.getClient()"));
check("Active academy membership and staff role are verified on the server",edge.includes("academy_members")&&edge.includes('["platform_owner","academy_owner","academy_admin","teacher"]')&&edge.includes("status=eq.active"));
check("Provider configuration is checked only after Academy role and tenant verification",edge.indexOf("verifyAcademyScope(base,service,user.id,academyId,classId)")<edge.lastIndexOf("ACADEMY_OPENAI_API_KEY"));
check("Teacher scope requires matching academy class and an active assignment",edge.includes("ACADEMY_CLASS_REQUIRED")&&edge.includes("class_teachers")&&edge.includes("teacher_id")&&edge.includes("academy_id=eq."));
check("Student, removed member, unassigned, and wrong-tenant cases are tested",runtime.includes('memberRole:"student"')&&runtime.includes("active:false")&&runtime.includes("assigned:false")&&runtime.includes("classExists:false"));
check("Teacher portal calls only academy-ai-core with Academy session",portal.includes('functions.invoke("academy-ai-core"')&&!portal.includes("AICore.call"));
check("Teacher UI maps server errors and discards stale class responses",portal.includes("function academyAiStatusText(code)")&&portal.includes("academyAiResponseError(response)")&&portal.includes("currentClassId !== classId")&&portal.includes("ACADEMY_CLASS_REQUIRED")&&portal.includes("ACADEMY_ACCESS_DENIED"));
check("Client and www Academy portal files match byte-for-byte",portal===www);
check("Academy Edge does not query learner progress/profile/enrollment tables",!(/user_progress|class_enrollments|profiles|student_id|student_name/.test(edge)));
check("Academy has a separate quota-only migration without learner AI memory",academyQuotaMigration.includes("consume_academy_ai_daily_quota")&&academyQuotaMigration.includes("academy_ai_daily_usage")&&academyQuotaMigration.includes("academy_ai_global_daily_usage")&&!academyQuotaMigration.includes("ai_learning_events")&&!academyQuotaMigration.includes("user_progress"));
const academyQuotaTest=read("supabase/tests/academy_ai_quota_test.sql");
check("Academy quota-only pgTAP suite is isolated, rolls back, and has a correct plan",academyQuotaTest.includes("SELECT plan(18)")&&academyQuotaTest.includes("NEVER run against learner Production")&&academyQuotaTest.trim().endsWith("ROLLBACK;")&&academyQuotaTest.split("\n").filter(line=>line.startsWith("SELECT has_table(")||line.startsWith("SELECT ok(")||line.startsWith("SELECT is(")||line.startsWith("SELECT lives_ok(")||line.startsWith("SELECT throws_like(")).length===18);
check("Academy Edge calls only the isolated Academy quota RPC",edge.includes("/rpc/consume_academy_ai_daily_quota")&&!edge.includes("/rpc/consume_ai_daily_quota"));
check("Academy prompt never sends tenant or class identifiers to OpenAI",edge.includes("JSON.stringify({task:task,level:effectiveLevel,message:text})"));
check("Privacy and terms disclose staff-only non-deployed Academy AI",privacy.includes("مساعد منفصل للمدرسين")&&terms.includes("لم تُنشر أو تُفعّل")&&docs.includes("ACADEMY_AI_ENABLED=true"));
check("Academy runtime and static contract tests are in npm test",pkg.scripts.test.includes("test-academy-ai-core-runtime.js")&&pkg.scripts.test.includes("test-academy-ai-core-contract.js"));
console.log("TOTAL pass="+pass+" fail="+fail+" RESULT: "+(fail?"FAIL":"PASS"));process.exit(fail?1:0);
