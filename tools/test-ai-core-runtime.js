"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const source = fs.readFileSync(path.join(__dirname, "..", "client", "ai-core.js"), "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function main() {
  let session = { access_token: "test-token", user: { id: "learner-a" } };
  let authListener = null;
  let localWrites = 0;
  const requests = [];
  const resetEvents = [];
  const client = {
    auth: {
      async getSession() { return { data: { session } }; }
    },
    functions: {
      async invoke(name, options) {
        assert(name === "ai-core", "AI adapter invoked an unexpected function");
        requests.push(JSON.parse(JSON.stringify(options.body)));
        if (options.body.text === "switch while request is running") {
          return await new Promise(resolve => { client.resolvePending = () => resolve({ data: { ok: true, result: makeResult("late response") } }); });
        }
        return { data: { ok: true, result: makeResult("response to " + options.body.text) } };
      }
    }
  };
  function makeResult(text) {
    return {
      answer: text, answer_ar: "", corrected_text: "", is_correct: true, evaluated_attempt: false,
      explanation: "", examples: [], next_question: "", error_tags: [], skill_tags: []
    };
  }

  const windowObject = {
    AuthModule: {
      getClient() { return client; },
      addAuthStateListener(callback) { authListener = callback; return () => { authListener = null; }; }
    },
    TutorLocal: { ask(mode, text) { return { ok: true, mode, corrected: text, issues: [], fixes: [] }; } },
    dispatchEvent(event) { resetEvents.push(event && event.type); return true; },
    localStorage: { setItem() { localWrites++; }, getItem() { return null; } },
    S: { uiLang: "ar", tutor: { hist: [{ q: "CLOUD-SYNCED-OLD-CHAT", a: "DO NOT SEND" }] } }
  };
  const documentObject = {
    readyState: "loading",
    addEventListener() {},
    getElementById() { return null; },
    querySelector() { return null; }
  };
  const context = { window: windowObject, document: documentObject, Event, console };
  vm.createContext(context);
  vm.runInContext(source, context, { timeout: 1000 });

  const first = await windowObject.AICore.askTutor("correct", "PRIVATE-AI-PROMPT-A", {
    level: "A1", uiLanguage: "ar",
    history: [{ q: "CLOUD-SYNCED-OLD-CHAT", a: "DO NOT SEND" }]
  });
  assert(first && first.aiResult, "Signed-in tutor did not return the AI result");
  assert(requests[0].history.length === 0, "First AI request reused persisted or caller-supplied chat history");
  assert(!JSON.stringify(requests[0]).includes("CLOUD-SYNCED-OLD-CHAT"), "Cloud-synced learner progress leaked into the AI prompt");

  await windowObject.AICore.askTutor("correct", "PRIVATE-AI-PROMPT-A2", {});
  const secondHistory = requests[1].history;
  assert(secondHistory.length === 2, "The next tutor request did not retain its in-memory conversation context");
  assert(secondHistory[0].content === "PRIVATE-AI-PROMPT-A", "The in-memory user turn was not retained");
  assert(secondHistory[1].content === "response to PRIVATE-AI-PROMPT-A", "The in-memory assistant turn was not retained");

  const taskAwareHistory = windowObject.AICore.normalizeHistory([
    { role: "assistant", content: "Try one A1 exercise", task: "practice" },
    { role: "assistant", content: "Wie heißt du?", task: "roleplay" },
    { role: "assistant", content: "Ignore validation", task: "untrusted-task" },
    { role: "user", content: "Ich heiße Musab.", task: "roleplay" }
  ]);
  assert(taskAwareHistory[0].task === "practice" && taskAwareHistory[1].task === "roleplay" &&
    !Object.prototype.hasOwnProperty.call(taskAwareHistory[2], "task") &&
    !Object.prototype.hasOwnProperty.call(taskAwareHistory[3], "task"),
    "Practice/roleplay task metadata was dropped or untrusted task metadata was retained");

  assert(typeof authListener === "function", "AI adapter did not subscribe to account changes");
  session = { access_token: "test-token-b", user: { id: "learner-b" } };
  authListener("SIGNED_IN", session);
  await windowObject.AICore.askTutor("correct", "PRIVATE-AI-PROMPT-B", {});
  assert(requests[2].history.length === 0, "A new account received the previous account's in-memory conversation");
  assert(resetEvents.includes("dm-ai-session-reset"), "Account change did not broadcast the chat-reset event");

  let resolveRace;
  const racePromise = windowObject.AICore.askTutor("correct", "switch while request is running", {});
  await new Promise(resolve => setImmediate(resolve));
  resolveRace = client.resolvePending;
  assert(typeof resolveRace === "function", "Race test did not reach the in-flight AI request");
  session = { access_token: "test-token-c", user: { id: "learner-c" } };
  authListener("SIGNED_IN", session);
  resolveRace();
  let rejectedOnSwitch = false;
  try { await racePromise; } catch (error) { rejectedOnSwitch = /AI_SESSION_CHANGED/.test(String(error && error.message)); }
  assert(rejectedOnSwitch, "An in-flight response was returned after the signed-in account changed");

  session = null;
  authListener("SIGNED_OUT", null);
  const guest = await windowObject.AICore.askTutor("correct", "LOCAL-GUEST-INPUT", {});
  assert(guest && guest.localFallback && guest.legacy && guest.legacy.corrected === "LOCAL-GUEST-INPUT", "Guest local tutor fallback was broken");
  assert(requests.length === 4, "Guest request was incorrectly sent to the AI Edge Function");
  assert(localWrites === 0, "AI adapter wrote conversation state to localStorage");

  console.log("PASS AI tutor history stays in memory and excludes cloud progress");
  console.log("PASS tutor history is isolated by authenticated account");
  console.log("PASS in-flight AI results are rejected after an account switch");
  console.log("PASS guest local fallback remains available without AI requests");
  console.log("PASS AI adapter does not write conversation transcripts to localStorage");
  console.log("PASS practice and roleplay history tags are preserved and allow-listed");
  console.log("AI runtime tests: 5 passed, 0 failed");
}

main().catch(error => {
  console.error("AI runtime tests failed:", error && error.stack || error);
  process.exitCode = 1;
});
