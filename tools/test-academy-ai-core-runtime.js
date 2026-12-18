"use strict";
const fs=require("fs"),path=require("path"),vm=require("vm");
const {webcrypto}=require("crypto");
const source=fs.readFileSync(path.join(__dirname,"..","supabase","functions","academy-ai-core","index.ts"),"utf8");
const USER="11111111-2222-4333-8444-555555555555";
const ACADEMY="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const CLASS="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const ORIGIN="https://mosab1555.github.io";
function assert(ok,msg){if(!ok)throw new Error(msg);}
function output(overrides){return Object.assign({answer:"خطة جاهزة.",answer_ar:"A ready lesson plan.",title:"A2 lesson",objectives:["Use modal verbs"],steps:[{title:"Warm-up",description:"Ask a short question.",duration_minutes:5}],materials:["Board"],questions:[{prompt:"Form a sentence.",answer_key:"Ich kann Deutsch sprechen.",points:2}],teacher_notes:"Accept equivalent correct answers.",next_step:"Review the target verbs."},overrides||{});}
function harness(opts){
 opts=opts||{};
 const env=Object.assign({ACADEMY_AI_ENABLED:"true",SUPABASE_URL:"https://academy-project.test",SUPABASE_PUBLISHABLE_KEYS:JSON.stringify({default:"sb_publishable_academy"}),SUPABASE_SECRET_KEYS:JSON.stringify({default:"sb_secret_academy"}),ACADEMY_OPENAI_API_KEY:"sk-academy-test",ACADEMY_AI_MODEL:"gpt-6.2-sol"},opts.env||{});
 const calls=[],quotaWrites=[],state={handler:null,openAiBody:null,quotaBody:null};
 const modelResult=opts.result||output();
 async function fakeFetch(url,init){
  init=init||{};const u=String(url);calls.push(u);
  if(u.endsWith("/auth/v1/user"))return init.headers&&init.headers.authorization==="Bearer academy-token"?new Response(JSON.stringify({id:USER}),{status:200,headers:{"content-type":"application/json"}}):new Response("{}",{status:401});
  if(u.includes("/rest/v1/platform_owners?"))return new Response(JSON.stringify(opts.platformOwner?[{user_id:USER}]:[]),{status:200});
  if(u.includes("/rest/v1/academy_members?"))return new Response(JSON.stringify(opts.memberRole&&opts.active!==false?[{role:opts.memberRole}]:[]),{status:200});
  if(u.includes("/rest/v1/academies?"))return new Response(JSON.stringify(opts.academyExists===false?[]:[{id:ACADEMY}]),{status:200});
  if(u.includes("/rest/v1/classes?"))return new Response(JSON.stringify(opts.classExists===false?[]:[{id:CLASS,level:opts.classLevel||"A2"}]),{status:200});
  if(u.includes("/rest/v1/class_teachers?"))return new Response(JSON.stringify(opts.assigned===false?[]:[{class_id:CLASS}]),{status:200});
  if(u.endsWith("/rpc/consume_academy_ai_daily_quota")){state.quotaBody=JSON.parse(init.body||"{}");quotaWrites.push(state.quotaBody);return new Response(JSON.stringify(opts.quotaAllowed!==false),{status:200,headers:{"content-type":"application/json"}});}
  if(u==="https://api.openai.com/v1/responses"){
   state.openAiBody=JSON.parse(init.body||"{}");
   assert(init.headers&&init.headers.authorization==="Bearer sk-academy-test","Academy OpenAI secret was not used on the provider request");
   return new Response(JSON.stringify({status:"completed",output:[{type:"message",content:[{type:"output_text",text:JSON.stringify(modelResult)}]}]}),{status:200,headers:{"content-type":"application/json"}});
  }
  throw new Error("Unexpected Academy AI outbound request: "+u);
 }
 const context={Deno:{env:{get:k=>env[k]},serve:handler=>{state.handler=handler;}},fetch:fakeFetch,crypto:webcrypto,TextEncoder,TextDecoder,Headers,Response,AbortSignal,AbortController,setTimeout,clearTimeout,console:{log(){},warn(){},error(){}}};
 vm.createContext(context);vm.runInContext(source,context,{timeout:1000});
 assert(typeof state.handler==="function","Academy Edge handler not registered");
 async function send(body,options){
  options=options||{};const headers={origin:options.origin===undefined?ORIGIN:options.origin,"content-type":"application/json"};
  if(options.auth!==false)headers.authorization=options.auth||"Bearer academy-token";
  const method=options.method||"POST";
  const req=new Request("https://academy-edge.test/academy-ai-core",{method,headers,body:method==="OPTIONS"||method==="GET"?undefined:JSON.stringify(body||{academyId:ACADEMY,task:"lesson_plan",text:"Plan an A2 lesson about modal verbs."})});
  return state.handler(req);
 }
 return {send,calls,quotaWrites,state,env};
}
async function main(){
 const disabled=harness({env:{ACADEMY_AI_ENABLED:"false"}});
 const disabledRes=await disabled.send();
 assert(disabledRes.status===503&&(await disabledRes.json()).error==="ACADEMY_AI_DISABLED"&&disabled.calls.length===0,"Academy AI kill switch failed");
 const noAuth=harness({memberRole:"teacher",assigned:true});
 const noAuthRes=await noAuth.send({academyId:ACADEMY,classId:CLASS,task:"lesson_plan",text:"Prepare a lesson."},{auth:false});
 assert(noAuthRes.status===401&&noAuth.calls.length===0,"Unauthenticated Academy request reached DB/provider");
 const learnerToken=harness({memberRole:"academy_admin"});
 const learnerTokenRes=await learnerToken.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."},{auth:"Bearer learner-portal-token"});
 assert(learnerTokenRes.status===401&&learnerToken.calls.length===1&&!learnerToken.calls.some(x=>x.includes("/rest/v1/")||x.includes("/v1/responses")),"Learner portal token was accepted by the isolated Academy gateway");
 const student=harness({memberRole:"student"});
 const studentRes=await student.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."});
 assert(studentRes.status===403&&student.quotaWrites.length===0&&!student.calls.some(x=>x.includes("/v1/responses")),"Student role entered the teacher AI gateway");
 const noProviderKeyStudent=harness({memberRole:"student",env:{ACADEMY_OPENAI_API_KEY:""}});
 const noProviderKeyStudentRes=await noProviderKeyStudent.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."});
 assert(noProviderKeyStudentRes.status===403&&(await noProviderKeyStudentRes.json()).error==="ACADEMY_ACCESS_DENIED","Unauthorized student learned provider configuration state");
 const personalData=harness({memberRole:"academy_admin"});
 const personalDataResponse=await personalData.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare for student name Ahmed at ahmed@example.com, phone +201001234567, ID 12345678-1234-4234-8234-123456789abc."});
 assert(personalDataResponse.status===422&&(await personalDataResponse.json()).error==="ACADEMY_PERSONAL_DATA_NOT_ALLOWED"&&personalData.quotaWrites.length===0&&!personalData.calls.some(x=>x==="https://api.openai.com/v1/responses"),"Direct student identifiers were not blocked before quota/provider calls");
 for (const identifierText of ["Contact learner at learner@example.com", "Call learner at +201001234567", "Student UUID 12345678-1234-4234-8234-123456789abc"]) {
  const isolatedIdentifier=harness({memberRole:"academy_admin"});
  const identifierResponse=await isolatedIdentifier.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a class lesson. "+identifierText});
  assert(identifierResponse.status===422&&isolatedIdentifier.quotaWrites.length===0&&!isolatedIdentifier.calls.some(x=>x==="https://api.openai.com/v1/responses"),"An obvious email, phone, or UUID identifier bypassed the Academy prompt guard");
 }
 const noProviderKeyManager=harness({memberRole:"academy_admin",env:{ACADEMY_OPENAI_API_KEY:""}});
 const noProviderKeyManagerRes=await noProviderKeyManager.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."});
 assert(noProviderKeyManagerRes.status===503&&(await noProviderKeyManagerRes.json()).error==="ACADEMY_AI_NOT_CONFIGURED","Authorized academy manager did not receive provider configuration status");
 const teacherNoClass=harness({memberRole:"teacher"});
 const noClassRes=await teacherNoClass.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."});
 assert(noClassRes.status===403&&(await noClassRes.json()).error==="ACADEMY_CLASS_REQUIRED"&&teacherNoClass.quotaWrites.length===0,"Teacher without class failed to fail closed");
 const unassigned=harness({memberRole:"teacher",assigned:false});
 const unassignedRes=await unassigned.send({academyId:ACADEMY,classId:CLASS,task:"worksheet",text:"Create a worksheet."});
 assert(unassignedRes.status===403&&unassigned.quotaWrites.length===0,"Teacher accessed a class they are not assigned to");
 const teacher=harness({memberRole:"teacher",assigned:true,classLevel:"A2"});
 const teacherRes=await teacher.send({academyId:ACADEMY,classId:CLASS,task:"lesson_plan",text:"Plan a lesson about modal verbs.",level:"A1",uiLanguage:"en"});
 const teacherBody=await teacherRes.json(),modelInput=JSON.parse(teacher.state.openAiBody.input[0].content[0].text);
 assert(teacherRes.status===200&&teacherBody.ok===true&&teacherBody.result.title==="A2 lesson","Assigned teacher did not receive structured response");
 assert(modelInput.level==="A2"&&!Object.prototype.hasOwnProperty.call(modelInput,"academyId")&&!Object.prototype.hasOwnProperty.call(modelInput,"classId"),"Tenant ids leaked to provider or verified class level was ignored");
 assert(teacher.state.quotaBody.p_limit===30&&teacher.state.quotaBody.p_global_limit===500,"Academy default quotas were not passed to database");
 assert(teacher.state.openAiBody.store===false&&teacher.state.openAiBody.model==="gpt-6.2-sol","Academy OpenAI request missed no-store/model defaults");
 assert(teacher.calls.every(u=>!u.includes("user_progress")&&!u.includes("class_enrollments")&&!u.includes("profiles")),"Academy AI read student data or personal profiles");
 const manager=harness({memberRole:"academy_admin"});
 const managerRes=await manager.send({academyId:ACADEMY,task:"assessment_rubric",text:"Create an A1 rubric."});
 assert(managerRes.status===200,"Active academy admin could not use Academy AI without selecting a class");
 const platform=harness({platformOwner:true,academyExists:true});
 const platformRes=await platform.send({academyId:ACADEMY,task:"teacher_tutor",text:"How can I scaffold speaking practice?"});
 assert(platformRes.status===200,"Verified platform owner was denied Academy AI");
 const wrongTenant=harness({memberRole:"academy_owner",classExists:false});
 const wrongTenantRes=await wrongTenant.send({academyId:ACADEMY,classId:CLASS,task:"worksheet",text:"Create a worksheet."});
 assert(wrongTenantRes.status===403&&wrongTenant.quotaWrites.length===0,"Class outside selected academy was accepted");
 const removed=harness({memberRole:"teacher",active:false,assigned:true});
 const removedRes=await removed.send({academyId:ACADEMY,classId:CLASS,task:"lesson_plan",text:"Prepare a lesson."});
 assert(removedRes.status===403&&removed.quotaWrites.length===0,"Removed Academy membership was accepted");
 const exhausted=harness({memberRole:"academy_owner",quotaAllowed:false});
 const exhaustedRes=await exhausted.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."});
 assert(exhaustedRes.status===429&&!exhausted.calls.some(x=>x==="https://api.openai.com/v1/responses"),"Academy quota did not gate provider invocation");
 const evil=harness({memberRole:"academy_owner"});
 const evilRes=await evil.send({academyId:ACADEMY,task:"lesson_plan",text:"Prepare a lesson."},{origin:"https://evil.example"});
 assert(evilRes.status===403&&evil.calls.length===0,"Untrusted origin reached Academy AI services");
 console.log("PASS Academy AI disabled by default; dedicated Academy session auth");
 console.log("PASS students, removed members, and unassigned teachers denied");
 console.log("PASS teachers scoped to assigned classes and verified class CEFR");
 console.log("PASS academy managers and platform owners verified");
 console.log("PASS quotas gate provider calls and student tables are not read");
 console.log("PASS tenant identifiers are not sent to the AI provider");
 console.log("Academy AI runtime tests: 6 passed, 0 failed");
}
main().catch(e=>{console.error("Academy AI runtime tests failed:",e&&e.stack||e);process.exitCode=1;});
