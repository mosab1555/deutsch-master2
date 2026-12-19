"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { webcrypto } = require("crypto");

const edgeSource = fs.readFileSync(
  path.join(__dirname, "..", "supabase", "functions", "ai-core", "index.ts"),
  "utf8"
);
const USER_ID = "11111111-2222-4333-8444-555555555555";
const ORIGIN = "https://mosab1555.github.io";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function resultShape(overrides) {
  return Object.assign({
    answer: "Gut gemacht.",
    answer_ar: "أحسنت.",
    corrected_text: "Ich lerne Deutsch.",
    is_correct: false,
    evaluated_attempt: true,
    explanation: "Verbposition geprüft.",
    examples: [{ german: "Ich lerne Deutsch.", arabic: "أنا أتعلم الألمانية." }],
    next_question: "Was lernst du heute?",
    error_tags: ["word_order"],
    skill_tags: ["grammar"]
  }, overrides || {});
}

function createHarness(options) {
  options = options || {};
  const env = Object.assign({
    AI_ENABLED: "true",
    SUPABASE_URL: "https://project.test",
    SUPABASE_PUBLISHABLE_KEYS: JSON.stringify({ default: "sb_publishable_test" }),
    SUPABASE_SECRET_KEYS: JSON.stringify({ default: "sb_secret_test" }),
    OPENAI_API_KEY: "sk-test-only",
    OPENAI_MODEL: "gpt-6.2-sol"
  }, options.env || {});
  const calls = [];
  const writes = [];
  const state = { handler: null, openAiBody: null, quotaBody: null, budgetReserveBody:null, budgetSettleBody:null, budgetRetainBody:null, authHeaders: null, serviceHeaders: [] };
  const modelResult = options.modelResult || resultShape();
  const quotaAllowed = options.quotaAllowed !== false;
  const budgetAllowed = options.budgetAllowed !== false;
  const budgetSettleAllowed = options.budgetSettleAllowed !== false;
  const usageAbsent = options.usageAbsent === true;
  const budgetRpcFailure = options.budgetRpcFailure === true;

  async function fakeFetch(url, init) {
    init = init || {};
    const key = String(url);
    calls.push({ url: key, method: init.method || "GET" });
    if (key.endsWith("/auth/v1/user")) {
      state.authHeaders = init.headers || {};
      if (!init.headers || init.headers.authorization !== "Bearer learner-token") {
        return new Response("{}", { status: 401 });
      }
      return new Response(JSON.stringify({ id: USER_ID }), {
        status: 200, headers: { "content-type": "application/json" }
      });
    }
    if (key.endsWith("/rpc/consume_ai_daily_quota")) {
      state.quotaBody = JSON.parse(init.body || "{}");
      state.serviceHeaders.push(init.headers || {});
      return new Response(JSON.stringify(quotaAllowed), {
        status: 200, headers: { "content-type": "application/json" }
      });
    }
    if (key.endsWith("/rpc/reserve_ai_monthly_budget")) {
      state.budgetReserveBody = JSON.parse(init.body || "{}");
      state.serviceHeaders.push(init.headers || {});
      if (budgetRpcFailure) return new Response("{}", { status: 500 });
      return new Response(JSON.stringify([{
        allowed: budgetAllowed,
        reservation_id: state.budgetReserveBody.p_reservation_id,
        reserved_micro_usd: 62500,
        error_code: budgetAllowed ? null : (options.budgetErrorCode || "MONTHLY_BUDGET_EXHAUSTED")
      }]), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (key.endsWith("/rpc/settle_ai_monthly_budget")) {
      state.budgetSettleBody = JSON.parse(init.body || "{}");
      state.serviceHeaders.push(init.headers || {});
      return new Response(JSON.stringify([{
        settled: budgetSettleAllowed,
        actual_micro_usd: 3000,
        error_code: budgetSettleAllowed ? null : "ACTUAL_COST_EXCEEDS_RESERVATION"
      }]), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (key.endsWith("/rpc/retain_ai_monthly_budget")) {
      state.budgetRetainBody = JSON.parse(init.body || "{}");
      state.serviceHeaders.push(init.headers || {});
      return new Response("true", { status: 200, headers: { "content-type": "application/json" } });
    }
    if (key.includes("/rest/v1/ai_learning_events?")) {
      state.serviceHeaders.push(init.headers || {});
      return new Response("[]", {
        status: 200, headers: { "content-type": "application/json" }
      });
    }
    if (key.endsWith("/rpc/record_ai_learning_event")) {
      writes.push(JSON.parse(init.body || "{}"));
      state.serviceHeaders.push(init.headers || {});
      return new Response(null, { status: 204 });
    }
    if (key === "https://api.openai.com/v1/responses") {
      state.openAiBody = JSON.parse(init.body || "{}");
      assert(init.headers && init.headers.authorization === "Bearer sk-test-only",
        "OpenAI request did not use the server-side API key");
      const response = {
        status: "completed",
        usage: usageAbsent ? undefined : { input_tokens: 300, output_tokens: 200, total_tokens: 500 },
        output: [{
          type: "message",
          content: [{ type: "output_text", text: JSON.stringify(modelResult) }]
        }]
      };
      return new Response(JSON.stringify(response), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error("Unexpected outbound URL: " + key);
  }

  const context = {
    Deno: {
      env: { get: key => env[key] },
      serve: handler => { state.handler = handler; }
    },
    fetch: fakeFetch,
    crypto: webcrypto,
    TextEncoder,
    TextDecoder,
    Headers,
    Response,
    AbortSignal,
    AbortController,
    setTimeout,
    clearTimeout,
    console: { log() {}, warn() {}, error() {} }
  };
  vm.createContext(context);
  vm.runInContext(edgeSource, context, { timeout: 1000 });
  assert(typeof state.handler === "function", "Deno.serve did not register an Edge handler");

  async function send(body, options2) {
    options2 = options2 || {};
    const headers = {
      origin: options2.origin === undefined ? ORIGIN : options2.origin,
      "content-type": "application/json"
    };
    if (options2.auth !== false) headers.authorization = options2.auth || "Bearer learner-token";
    const req = new Request("https://edge.test/ai-core", {
      method: options2.method || "POST",
      headers,
      body: options2.method === "OPTIONS" || options2.method === "GET"
        ? undefined : JSON.stringify(body || { task: "correct", text: "Ich lerne Deutsch." })
    });
    return state.handler(req);
  }
  return { send, calls, writes, state, env };
}

async function main() {
  const preflight = createHarness({ env: { AI_ENABLED: "false" } });
  const options = await preflight.send({}, { method: "OPTIONS" });
  assert(options.status === 204 &&
    options.headers.get("access-control-allow-origin") === ORIGIN,
    "CORS preflight did not return an allowed 204 response");

  const evil = createHarness();
  const deniedOrigin = await evil.send({}, { origin: "https://evil.example" });
  assert(deniedOrigin.status === 403 && evil.calls.length === 0,
    "Untrusted web origin was not rejected before outbound calls");

  const disabled = createHarness({ env: { AI_ENABLED: "false" } });
  const disabledResponse = await disabled.send();
  const disabledBody = await disabledResponse.json();
  assert(disabledResponse.status === 503 && disabledBody.error === "AI_DISABLED" && disabled.calls.length === 0,
    "AI kill switch did not fail closed: status=" + disabledResponse.status + " error=" + disabledBody.error + " outbound=" + disabled.calls.length + " configured=" + disabled.env.AI_ENABLED);

  const noAuth = createHarness();
  const unauthenticated = await noAuth.send(undefined, { auth: false });
  assert(unauthenticated.status === 401 && noAuth.calls.length === 0,
    "Unauthenticated request reached Supabase or OpenAI: status=" + unauthenticated.status + " outbound=" + noAuth.calls.length + " calls=" + JSON.stringify(noAuth.calls));

  const invalid = createHarness();
  const invalidResponse = await invalid.send({ task: "correct", text: "x".repeat(1601) });
  assert(invalidResponse.status === 400 &&
    (await invalidResponse.json()).error === "INVALID_REQUEST" &&
    invalid.calls.length === 0,
    "Oversized learner input was not rejected before outbound calls");

  const budgetUnavailable = createHarness({ budgetRpcFailure: true });
  const budgetUnavailableResponse = await budgetUnavailable.send();
  assert(budgetUnavailableResponse.status === 503 &&
    (await budgetUnavailableResponse.json()).error === "AI_BUDGET_NOT_READY" &&
    !budgetUnavailable.calls.some(x => x.url === "https://api.openai.com/v1/responses"),
    "Missing monthly budget ledger did not fail closed before the provider call");

  const monthlyExhausted = createHarness({ budgetAllowed: false, budgetErrorCode: "MONTHLY_BUDGET_EXHAUSTED" });
  const monthlyBudgetResponse = await monthlyExhausted.send();
  assert(monthlyBudgetResponse.status === 429 &&
    (await monthlyBudgetResponse.json()).error === "AI_MONTHLY_BUDGET_EXHAUSTED" &&
    !monthlyExhausted.calls.some(x => x.url === "https://api.openai.com/v1/responses"),
    "Exhausted platform monthly budget did not stop the provider call");

  const learnerExhausted = createHarness({ budgetAllowed: false, budgetErrorCode: "USER_MONTHLY_BUDGET_EXHAUSTED" });
  const learnerBudgetResponse = await learnerExhausted.send();
  assert(learnerBudgetResponse.status === 429 &&
    (await learnerBudgetResponse.json()).error === "AI_USER_MONTHLY_BUDGET_EXHAUSTED" &&
    !learnerExhausted.calls.some(x => x.url === "https://api.openai.com/v1/responses"),
    "Exhausted learner monthly budget did not stop the provider call");

  const overQuota = createHarness({ quotaAllowed: false });
  const quotaResponse = await overQuota.send();
  assert(quotaResponse.status === 429 &&
    (await quotaResponse.json()).error === "AI_DAILY_LIMIT",
    "Exhausted quota did not return the daily-limit response");
  assert(!overQuota.calls.some(x => x.url === "https://api.openai.com/v1/responses"),
    "OpenAI was called after quota rejection");

  const successful = createHarness();
  const successResponse = await successful.send({
    task: "correct",
    text: "Ich lerne Deutsch.",
    level: "A1",
    uiLanguage: "ar",
    pageContext: "tutor",
    history: []
  });
  const successBody = await successResponse.json();
  assert(successResponse.status === 200 && successBody.ok === true &&
    successBody.result.evaluated_attempt === true,
    "Valid authenticated AI request did not return a structured success");
  assert(successful.state.quotaBody.p_limit === 30 &&
    successful.state.quotaBody.p_global_limit === 500,
    "Default per-user and platform quota limits were not passed to the database");
  assert(successful.state.openAiBody.model === "gpt-6.2-sol" &&
    successful.state.openAiBody.store === false &&
    successful.state.openAiBody.max_output_tokens === 1000 &&
    typeof successful.state.openAiBody.safety_identifier === "string",
    "OpenAI request did not include the expected model, token ceiling, store=false, or safety identifier");
  assert(successful.state.budgetReserveBody.p_model_name === "gpt-6.2-sol" &&
    successful.state.budgetReserveBody.p_max_input_tokens === 20000 &&
    successful.state.budgetReserveBody.p_max_output_tokens === 1000,
    "Monthly budget reservation did not use server-side model and token ceilings");
  assert(successful.state.budgetSettleBody.p_input_tokens === 300 &&
    successful.state.budgetSettleBody.p_output_tokens === 200,
    "Actual provider usage was not reconciled through the monthly ledger");
  assert(successful.writes.length === 1 &&
    successful.writes[0].p_user_id === USER_ID &&
    successful.writes[0].p_was_correct === false &&
    successful.writes[0].p_error_tags[0] === "word_order",
    "An explicitly assessed learner attempt was not recorded as a compact signal");
  assert(successful.state.serviceHeaders.every(h =>
    h.apikey === "sb_secret_test" && !Object.prototype.hasOwnProperty.call(h, "authorization")),
    "Supabase secret key was incorrectly placed in the Authorization header");
  assert(successResponse.headers.get("access-control-allow-origin") === ORIGIN,
    "Successful response omitted the trusted CORS origin");

  const settlementFailure = createHarness({ budgetSettleAllowed: false });
  const settlementFailureResponse = await settlementFailure.send();
  assert(settlementFailureResponse.status === 503 &&
    (await settlementFailureResponse.json()).error === "AI_BUDGET_SETTLEMENT_FAILED",
    "The Edge Function returned a learner reply after budget settlement failed");

  const missingUsage = createHarness({ usageAbsent: true });
  const missingUsageResponse = await missingUsage.send();
  assert(missingUsageResponse.status === 200 &&
    missingUsage.state.budgetRetainBody !== null &&
    missingUsage.state.budgetSettleBody === null,
    "Missing provider usage released the conservative budget reservation");

  const unassessed = createHarness({ modelResult: resultShape({ evaluated_attempt: false }) });
  const unassessedResponse = await unassessed.send({
    task: "correct", text: "اشرح لي القاعدة", level: "A1", history: []
  });
  assert(unassessedResponse.status === 200 && unassessed.writes.length === 0,
    "An unassessed explanation request was incorrectly stored as a learner attempt");

  const practice = createHarness({ modelResult: resultShape({ evaluated_attempt: true }) });
  const practiceResponse = await practice.send({
    task: "practice",
    text: "Ich lerne Deutsch.",
    level: "A1",
    history: [{ role: "assistant", task: "practice", content: "Bilde einen Satz mit lernen." }]
  });
  assert(practiceResponse.status === 200 && practice.writes.length === 1 &&
    practice.writes[0].p_task === "practice",
    "A real answer to a previous adaptive exercise was not recorded");

  const mismatchedPractice = createHarness({ modelResult: resultShape({ evaluated_attempt: true }) });
  const mismatchedResponse = await mismatchedPractice.send({
    task: "practice",
    text: "Neues Thema",
    level: "A1",
    history: [{ role: "assistant", task: "roleplay", content: "Wie heißt du?" }]
  });
  assert(mismatchedResponse.status === 200 && mismatchedPractice.writes.length === 0,
    "A mismatched conversation task was incorrectly stored as a practice attempt");

  console.log("PASS Edge CORS, input limits, and default-off kill switch");
  console.log("PASS Edge rejects invalid origins and unauthenticated callers");
  console.log("PASS Edge enforces daily and monthly budget reservations before provider calls");
  console.log("PASS Edge reconciles actual provider usage and retains unknown usage reservations");
  console.log("PASS Edge fails closed when reserve or settlement fails");
  console.log("PASS Edge authenticates, calls OpenAI, and stores compact assessed signals");
  console.log("PASS Edge never stores unassessed requests or mismatched task turns");
  console.log("PASS Supabase secret key stays in apikey-only header form");
  console.log("AI Edge runtime tests: PASS");
}

main().catch(error => {
  console.error("AI Edge runtime tests failed:", error && error.stack || error);
  process.exitCode = 1;
});
