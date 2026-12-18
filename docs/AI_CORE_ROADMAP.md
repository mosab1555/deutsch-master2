# Deutsch Master AI Core — implementation notes

## Current branch milestone
This branch introduces a shared AI gateway, a site-wide assistant, an AI-backed tutor, compact primary navigation, and a dedicated tool hub. Existing learning modules remain reachable from the hub while their deeper overlap is audited and consolidated in later passes.

## Architecture
- The learner portal calls the Supabase ai-core Edge Function through its existing AuthModule client; the floating AI Teacher is loaded in the learner app only.
- The Edge Function validates the user bearer token against Supabase Auth, reads Supabase publishable/secret key dictionaries with legacy-key fallbacks, keeps new `sb_secret_` keys in the `apikey` header only, validates task/level/input bounds, consumes an atomic per-user daily quota, retrieves recent learning-signal tags, and calls the OpenAI Responses API.
- OpenAI's API key is stored only as a Supabase Edge Function secret (OPENAI_API_KEY). The default model is gpt-6.2-sol; OPENAI_MODEL can override it server-side.
- Structured Outputs keeps the result contract stable for correction, vocabulary explanations, grammar explanations, translation, examples, practice, roleplay, and writing review. The vocabulary mode uses the AI path for signed-in learners and preserves the local dictionary fallback for guests. Refusal and incomplete responses are classified explicitly before parsing.
- The supported tutor actions include free-form tutoring, sentence correction, translation, vocabulary explanations, grammar explanations, examples, adaptive practice, roleplay, and writing review.
- Raw prompts and the short conversation history are sent to the OpenAI API to generate answers (`store: false` is set on Responses requests). AI conversation history is held only in the active page memory, is cleared on sign-out/account changes or page reload, and is never added to the cloud-synced `user_progress.state`. Deutsch Master does not persist raw prompts or transcripts in its database; it stores only assessed task, CEFR level, correctness, and compact skill/error tags from a fixed allow-list enforced both by the Edge Function schema and PostgreSQL CHECK constraints. Provider-side processing and any applicable abuse-monitoring retention remain subject to the provider account settings and terms.
- Learning memory records assessed sentence corrections, writing reviews, and submitted practice/roleplay attempts only when the model explicitly marks `evaluated_attempt=true`; requesting another exercise, asking for clarification, changing a scenario, or sending a non-answer is never stored as an attempt. Vocabulary lookups, translations, explanations, examples, and first-turn exercise generation are not treated as wrong answers. The database retains at most the latest 300 compact learning events per learner; correct attempts do not carry error tags.
- Quota defaults to 30 requests per learner per day and 500 requests per platform per day (`AI_REQUESTS_PER_DAY` and `AI_GLOBAL_REQUESTS_PER_DAY`); the platform-wide reservation is atomic and quota counters are retained for 90 days.
- The gateway is disabled by default; set server secret `AI_ENABLED=true` only after staging verification. Keep it false as an emergency kill switch.
- AI usage is limited to 30 requests per authenticated user per UTC day by default. AI_REQUESTS_PER_DAY can set a value from 1 to 100.
- The Academy portal uses a separate, intentionally isolated AcademyAuth Supabase client. The new `academy-ai-core` gateway and teacher-panel UI are present on this feature branch only; they require an independently approved Academy Supabase deployment, `ACADEMY_AI_ENABLED=true`, a separate `ACADEMY_OPENAI_API_KEY`, and the dedicated quota-only migration `20261218000001_academy_ai_quota.sql` on that Academy project. The server verifies active membership, role, tenant, and assigned class for teachers; `student`, removed, unassigned, and cross-academy access is denied. The gateway does not read learner progress, profiles, enrollments, or student personal data, and does not store teacher prompts or responses. It is not deployed or enabled in any environment yet.

## Required staging setup before live AI calls
1. Apply supabase/migrations/20261218000000_ai_core.sql to the staging project.
2. Set Supabase Edge Function secrets OPENAI_API_KEY; keep `AI_ENABLED=false` during setup. After the smoke tests pass, explicitly set `AI_ENABLED=true`. Optionally set OPENAI_MODEL, AI_REQUESTS_PER_DAY, and AI_ALLOWED_ORIGINS.
3. Deploy supabase/functions/ai-core/index.ts as ai-core with JWT verification enabled.
4. Verify authenticated tutor requests, unauthenticated rejection, quota exhaustion, invalid input, and upstream failure mapping.
5. Only after staging verification, schedule a separate production migration/deployment review. This branch does not deploy to production.

## Not yet in this milestone
- Realtime voice conversation and pronunciation scoring.
- AI feedback inside every individual exam/writing/listening activity.
- Full assignment lifecycle (teacher assignment publishing, learner submission, teacher review), cohort analytics, and reporting. The separate Academy AI assistant can draft lesson plans, worksheets, class activities, and rubrics, but does not assign them to students or read student progress.
- A full delete/merge pass for duplicate legacy tools. The current UI consolidation groups existing tools and preserves them until each dependency path is verified.

## Validation
npm test includes tools/test-ai-core-contract.js. npm run www remains the source-of-truth mirror generation step. CI must pass before this branch is ready for review.