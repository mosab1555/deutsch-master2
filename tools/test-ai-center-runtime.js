/* Deutsch Master AI Learning Center browser regression.
 * Real Chromium + CDP; authenticated session and provider are deterministic stubs.
 * No API key, Supabase write, paid request or external AI provider is used.
 */
"use strict";
const { spawn } = require("child_process");
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const CLIENT = path.join(ROOT, "client");
const CHROME = process.env.CHROME || process.env.CHROME_PATH ||
  (process.platform === "win32" ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" : "google-chrome");
const CDP_PORT = 19421;
const MIME = {
  ".html":"text/html", ".js":"text/javascript", ".css":"text/css",
  ".json":"application/json", ".webmanifest":"application/manifest+json",
  ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".svg":"image/svg+xml", ".ico":"image/x-icon", ".woff2":"font/woff2"
};
let pass = 0, fail = 0;
function check(id, name, ok, evidence) {
  const detail = String(evidence == null ? "" : evidence).slice(0, 220);
  if (ok) { pass++; console.log("PASS " + id + " " + name + (detail ? " [" + detail + "]" : "")); }
  else { fail++; console.error("FAIL " + id + " " + name + (detail ? " [" + detail + "]" : "")); }
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function serveClient() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      try {
        let pathname = decodeURIComponent((req.url || "/").split("?")[0]);
        if (pathname === "/") pathname = "/index.html";
        const file = path.resolve(CLIENT, "." + pathname);
        if (!file.startsWith(CLIENT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
          res.writeHead(404); res.end("not found"); return;
        }
        res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
        fs.createReadStream(file).pipe(res);
      } catch (error) { res.writeHead(500); res.end("server error"); }
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}
function getJson(url, attempts) {
  return new Promise((resolve, reject) => {
    const attempt = remaining => {
      http.get(url, response => {
        let body = "";
        response.on("data", chunk => body += chunk);
        response.on("end", () => {
          try { resolve(JSON.parse(body)); }
          catch (error) {
            if (remaining > 0) setTimeout(() => attempt(remaining - 1), 200);
            else reject(error);
          }
        });
      }).on("error", error => {
        if (remaining > 0) setTimeout(() => attempt(remaining - 1), 200);
        else reject(error);
      });
    };
    attempt(attempts == null ? 60 : attempts);
  });
}
class CDP {
  constructor(url) { this.url = url; this.nextId = 0; this.pending = new Map(); this.errors = []; }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.url);
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", () => reject(new Error("Chrome DevTools websocket failed")), { once: true });
      this.ws.addEventListener("message", event => {
        let message;
        try { message = JSON.parse(event.data); } catch (_) { return; }
        if (message.id && this.pending.has(message.id)) {
          const slot = this.pending.get(message.id);
          this.pending.delete(message.id);
          clearTimeout(slot.timer);
          if (message.error) slot.reject(new Error(JSON.stringify(message.error).slice(0, 250)));
          else slot.resolve(message.result);
          return;
        }
        if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
          this.errors.push("console:" + JSON.stringify(message.params.args).slice(0, 180));
        } else if (message.method === "Runtime.exceptionThrown") {
          this.errors.push("exception:" + String((message.params.exceptionDetails || {}).text || "runtime exception").slice(0, 180));
        } else if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
          this.errors.push("log:" + String(message.params.entry.text || "").slice(0, 180));
        }
      });
    });
  }
  send(method, params, timeout) {
    const id = ++this.nextId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error("CDP timeout: " + method));
      }, timeout || 20000);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }
  evaluate(expression, awaitPromise) {
    return this.send("Runtime.evaluate", {
      expression: expression, awaitPromise: !!awaitPromise, returnByValue: true
    }).then(result => {
      if (result.exceptionDetails) throw new Error("Browser expression failed: " + JSON.stringify(result.exceptionDetails).slice(0, 250));
      return result.result ? result.result.value : undefined;
    });
  }
  close() { try { if (this.ws) this.ws.close(); } catch (_) {} }
}
(async function main() {
  let server, chrome, cdp, profile;
  try {
    const served = await serveClient();
    server = served.server;
    profile = fs.mkdtempSync(path.join(os.tmpdir(), "dm-ai-center-"));
    chrome = spawn(CHROME, [
      "--headless=new", "--no-sandbox", "--disable-gpu", "--no-first-run",
      "--disable-background-networking", "--disable-default-apps",
      "--user-data-dir=" + profile, "--remote-debugging-port=" + CDP_PORT,
      "--remote-allow-origins=*", "about:blank"
    ], { stdio: "ignore" });
    const targets = await getJson("http://127.0.0.1:" + CDP_PORT + "/json/list", 80);
    const page = targets.find(target => target.type === "page");
    if (!page) throw new Error("Chrome did not expose a page target");
    cdp = new CDP(page.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");
    await cdp.send("Page.enable");
    await cdp.send("Page.navigate", { url: "http://127.0.0.1:" + served.port + "/index.html" });
    await cdp.evaluate("new Promise(resolve=>{if(document.readyState==='complete')resolve(true);else window.addEventListener('load',()=>resolve(true),{once:true});setTimeout(()=>resolve(false),20000);})", true);
    const deadline = Date.now() + 20000;
    let mounted = false;
    while (Date.now() < deadline) {
      mounted = await cdp.evaluate("!!document.querySelector('#aiCenterRoot .dm-ai-center')");
      if (mounted) break;
      await sleep(200);
    }
    check("AI-BOOT", "dedicated AI Center mounts", mounted, mounted ? "root ready" : "root missing");
    if (!mounted) throw new Error("AI Center failed to mount");

    const brand = await cdp.evaluate("(() => {const root=document.querySelector('#aiCenterRoot');const hero=root&&root.querySelector('.dm-ai-center-hero');const mode=root&&root.querySelector('[data-ai-mode]');const send=root&&root.querySelector('.dm-ai-center-send');if(!hero||!mode||!send)return {missing:true};const h=getComputedStyle(hero),m=getComputedStyle(mode),s=getComputedStyle(send);return {hero:h.backgroundColor+' '+h.backgroundImage,modeBorder:m.borderTopColor,send:s.backgroundImage,sendText:s.color};})()");
    check("AI-BRAND", "AI Center uses the shared navy, cobalt and champagne palette",
      !brand.missing && brand.hero.includes("rgb(13, 25, 45)") && brand.modeBorder === "rgb(79, 131, 255)" && brand.send.includes("rgb(214, 180, 106)"),
      JSON.stringify(brand));
    const modes = await cdp.evaluate("document.querySelectorAll('#aiCenterRoot [data-ai-mode]').length");
    check("AI-MODES", "all eight learning modes render", modes === 8, "count=" + modes);
    const guidance = await cdp.evaluate("(() => {const ids=['practice','roleplay','correct','explain','vocab','translate','examples','writing_review'];let count=0;for(const id of ids){const b=document.querySelector('[data-ai-mode=\"'+id+'\"]');if(!b)return {count,missing:id};b.click();const hint=document.getElementById('dmAiCModeHint');if(!hint||!hint.textContent.trim())return {count,missing:id};count++;}return {count,missing:''};})()");
    check("AI-GUIDANCE", "each mode displays its own guidance", guidance.count === 8 && !guidance.missing, JSON.stringify(guidance));

    const level = await cdp.evaluate("(() => {const n=document.getElementById('dmAiCLevel');n.value='B2';n.dispatchEvent(new Event('change',{bubbles:true}));const rows=[...document.querySelectorAll('#dmAiCSuggestions [data-ai-prompt]')].map(x=>x.textContent);return {count:rows.length,first:rows[0]||'',matched:rows.some(x=>/Konjunktiv|قضية|Debate|Diskutiere/.test(x))};})()");
    check("AI-LEVEL", "CEFR level selects B2-specific starter prompts", level.count === 4 && level.matched, JSON.stringify(level));

    await cdp.evaluate("(() => {window.__dmAiCalls=[];window.__dmAiSession={access_token:'stub-access-token',user:{id:'ai-center-browser-test'}};const result={answer:'Sehr gut!',answer_ar:'ممتاز.',corrected_text:'Ich lerne Deutsch.',is_correct:true,evaluated_attempt:false,explanation:'The sentence has the correct subject and verb form.',examples:[{german:'Ich lerne jeden Tag.',arabic:'أنا أتعلم كل يوم.'}],next_question:'Was lernst du heute?',error_tags:[],skill_tags:['writing']};window.AuthModule={getClient(){return {auth:{async getSession(){return {data:{session:window.__dmAiSession}};}},functions:{async invoke(name,options){window.__dmAiCalls.push({name:name,body:JSON.parse(JSON.stringify(options.body))});return {data:{ok:true,result:result}};}}};},addAuthStateListener(callback){window.__dmAiAuthListener=callback;return ()=>{};}};return true;})()");
    await cdp.evaluate("(() => {document.querySelector('[data-ai-mode=\"correct\"]').click();const input=document.getElementById('dmAiCInput');input.value='Ich lerne Deutsch.';input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true}));return true;})()");
    const completed = await cdp.evaluate("new Promise(resolve=>{const started=Date.now();(function poll(){const log=document.getElementById('dmAiCLog');const text=log?log.innerText:'';if(window.__dmAiCalls&&window.__dmAiCalls.length===1&&text.includes('Sehr gut!'))return resolve(true);if(Date.now()-started>8000)return resolve(false);setTimeout(poll,50);})();})", true);
    const transcript = await cdp.evaluate("(() => {const log=document.getElementById('dmAiCLog');const user=log&&log.querySelector('.dm-ai-center-message.user');const answer=log&&log.querySelector('.dm-ai-center-message.assistant:not(.dm-ai-center-intro)');const call=window.__dmAiCalls&&window.__dmAiCalls[0];return {user:user&&user.textContent.trim(),answer:answer&&answer.textContent.trim(),task:call&&call.body.task,level:call&&call.body.level,speech:!!(answer&&answer.querySelector('[data-ai-speak]'))};})()");
    check("AI-FIRST-TURN", "first learner message remains visible beside its AI reply",
      completed && transcript.user === "Ich lerne Deutsch." && String(transcript.answer).includes("Sehr gut!") &&
      transcript.task === "correct" && transcript.level === "B2", JSON.stringify(transcript));
    const signedIn = await cdp.evaluate("document.getElementById('dmAiCStatus').classList.contains('is-authenticated')");
    check("AI-SESSION", "the current learner session is recognized after the first request", signedIn, String(signedIn));
    check("AI-READ-ALOUD", "structured German answer exposes a read-aloud action", transcript.speech, String(transcript.speech));

    const spoken = await cdp.evaluate("(() => {window.__dmSpoken=null;const synth=window.speechSynthesis;if(!synth||typeof window.SpeechSynthesisUtterance!=='function')return {error:'browser speech API unavailable'};let original;try{original=Object.getOwnPropertyDescriptor(synth,'speak');Object.defineProperty(synth,'speak',{configurable:true,writable:true,value:function(utterance){window.__dmSpoken={text:utterance.text,lang:utterance.lang,rate:utterance.rate};}});}catch(error){return {error:'could not instrument browser speech: '+String(error)};}const button=document.querySelector('#dmAiCLog [data-ai-speak]');if(button)button.click();const captured=window.__dmSpoken;try{if(original)Object.defineProperty(synth,'speak',original);else delete synth.speak;}catch(ignore){}return captured;})()");
    check("AI-SPEECH", "German read-aloud uses the local browser speech engine",
      !!spoken && spoken.lang === "de-DE" && String(spoken.text).includes("Ich lerne Deutsch."), JSON.stringify(spoken));

    await cdp.evaluate("document.getElementById('dmAiCClear').click()");
    const cleared = await cdp.evaluate("(() => ({messages:document.querySelectorAll('#dmAiCLog .dm-ai-center-message:not(.dm-ai-center-intro)').length,input:document.getElementById('dmAiCInput').value,counter:document.getElementById('dmAiCCount').textContent}))()");
    check("AI-CLEAR", "new conversation clears messages and draft",
      cleared.messages === 0 && cleared.input === "" && cleared.counter === "0 / 1600", JSON.stringify(cleared));

    await cdp.evaluate("(() => {window.__dmAiSession=null;window.dispatchEvent(new Event('dm-ai-session-reset'));})()");
    const guestState = await cdp.evaluate("new Promise(resolve=>{const started=Date.now();(function poll(){const b=document.getElementById('dmAiCLogin');if(b&&!b.hidden)return resolve(true);if(Date.now()-started>5000)return resolve(false);setTimeout(poll,50);})();})", true);
    check("AI-GUEST", "sign-out changes the Center to its guest state", guestState, String(guestState));
    await cdp.evaluate("(() => {document.querySelector('[data-ai-mode=\"correct\"]').click();const input=document.getElementById('dmAiCInput');input.value='Ich bin ein Gast.';document.getElementById('dmAiCForm').requestSubmit();})()");
    const guestSubmit = await cdp.evaluate("new Promise(resolve=>{const started=Date.now();(function poll(){const input=document.getElementById('dmAiCInput');const text=document.getElementById('dmAiCLog').innerText;const calls=window.__dmAiCalls.length;if(input.value==='Ich bin ein Gast.'&&text.includes('سجّل الدخول')&&calls===1)return resolve({ok:true,calls:calls,input:input.value});if(Date.now()-started>5000)return resolve({ok:false,calls:calls,input:input.value,text:text.slice(-120)});setTimeout(poll,50);})();})", true);
    check("AI-GUEST-GATE", "guest messages are not sent to the provider and are preserved for retry",
      guestSubmit.ok === true && guestSubmit.calls === 1, JSON.stringify(guestSubmit));
    check("AI-CONSOLE", "AI Center interactions raise no new browser runtime errors",
      cdp.errors.length === 0, cdp.errors.slice(0,5).join(" | ") || "no errors");
  } catch (error) {
    check("AI-UNCAUGHT", "AI Center browser test completes", false, error && error.stack || String(error));
  } finally {
    if (cdp) cdp.close();
    if (chrome && chrome.pid) { try { chrome.kill("SIGTERM"); } catch (_) {} }
    if (server) await new Promise(resolve => server.close(resolve));
    if (profile) { try { fs.rmSync(profile,{recursive:true,force:true}); } catch (_) {} }
  }
  console.log("----");
  console.log("AI Learning Center browser tests: pass=" + pass + " fail=" + fail);
  if (fail) process.exitCode = 1;
})().catch(error => { console.error("AI Learning Center browser test failed:",error&&error.stack||error);process.exitCode=1; });
