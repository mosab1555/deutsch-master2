# Current verified status — 19 December 2026

- PR #8 (AI Learning Center + monthly budget ledger) is merged into `main` at `4007c72203d4de27823b325b66a8e56f7111d580`.
- GitHub Pages deployment for that commit completed successfully (workflow run #214 / run ID `50517168990`). Public learner site: https://mosab1555.github.io/deutsch-master2/.
- Post-merge Phase 0 regression passed. The separate real-browser QA job was still running at the time of this update; do not treat browser QA as passed until its job concludes successfully.
- Staging migration `20261219122708_ai_monthly_budget` is applied and its pgTAP suite passed 38/38 assertions with rollback and no residual fixtures.
- Staging `ai-core` is deployed as version 3 with JWT verification enabled. `AI_ENABLED=false` remains in effect and no `OPENAI_API_KEY` is configured; provider-backed AI has not been activated or live-smoke-tested.
- Production database schema, secrets, Edge Functions, and Auth settings were not changed.
- Current Supabase issue scans show one warning on each project: leaked-password protection is disabled. Enable it after the Supabase plan supports the feature.
- A separate Academy Supabase project has not been provisioned. Academy AI remains undeployed and must not share learner data or credentials.
- Remaining owner-controlled activation gates: configure the provider key securely in Staging, perform authenticated live smoke tests, then explicitly enable Staging AI; separately provision and validate the Academy project before deploying Academy AI. Keep Production disabled until a distinct production rollout is planned.

---

# Deutsch Master AI Core — implementation notes

## Current published milestone (18 December 2026)
The shared AI gateway, site-wide quick assistant, dedicated AI Learning Center, AI-backed tutor UI, compact primary navigation, and dedicated tool hub are merged into `main` at `4b1a775ae45e72e46ba38326ae339f8820b5e1cd` and published to GitHub Pages. Phase 0 and Browser QA both pass on this commit (GitHub Actions run #255). The interface is published; real provider-backed AI remains disabled pending secrets and authenticated live smoke tests. Existing learning modules remain reachable from the hub while their deeper overlap is audited and consolidated in later passes.

## Architecture
- The learner portal calls the Supabase ai-core Edge Function through its existing AuthModule client; the floating AI Teacher is loaded in the learner app only.
- The Edge Function validates the user bearer token against Supabase Auth, reads Supabase publishable/secret key dictionaries with legacy-key fallbacks, keeps new `sb_secret_` keys in the `apikey` header only, validates task/level/input bounds, consumes an atomic per-user daily quota, retrieves recent learning-signal tags, and calls the OpenAI Responses API.
- OpenAI's API key is stored only as a Supabase Edge Function secret (OPENAI_API_KEY). The default model is gpt-6.2-sol; OPENAI_MODEL can override it server-side.
- Structured Outputs keeps the result contract stable for correction, vocabulary explanations, grammar explanations, translation, examples, practice, roleplay, and writing review. The vocabulary mode uses the AI path for signed-in learners and preserves the local dictionary fallback for guests. Refusal and incomplete responses are classified explicitly before parsing.
- The supported tutor actions include free-form tutoring, sentence correction, translation, vocabulary explanations, grammar explanations, examples, adaptive practice, roleplay, and writing review.
- Raw prompts and the short conversation history are sent to the OpenAI API to generate answers (`store: false` is set on Responses requests). AI conversation history is held only in the active page memory, is cleared on sign-out/account changes or page reload, and is never added to the cloud-synced `user_progress.state`. Deutsch Master does not persist raw prompts or transcripts in its database; it stores only assessed task, CEFR level, correctness, and compact skill/error tags from a fixed allow-list enforced both by the Edge Function schema and PostgreSQL CHECK constraints. Provider-side processing and any applicable abuse-monitoring retention remain subject to the provider account settings and terms.
- Learning memory records assessed sentence corrections, writing reviews, and submitted practice/roleplay attempts only when the model explicitly marks `evaluated_attempt=true`; requesting another exercise, asking for clarification, changing a scenario, or sending a non-answer is never stored as an attempt. Vocabulary lookups, translations, explanations, examples, and first-turn exercise generation are not treated as wrong answers. The database retains at most the latest 300 compact learning events per learner; correct attempts do not carry error tags.
- Quota defaults to 30 requests per learner per day and 500 requests per platform per day (`AI_REQUESTS_PER_DAY` and `AI_GLOBAL_REQUESTS_PER_DAY`); the platform-wide reservation is atomic and quota counters are retained for 90 days.
- The learner gateway is deployed to Staging as `ai-core` with JWT verification enabled. It remains disabled by default (`AI_ENABLED=false`) until `OPENAI_API_KEY` is configured as an Edge Function secret and authenticated live smoke tests pass. Keep the disabled value as an emergency kill switch.
- AI usage is limited to 30 requests per authenticated user per UTC day by default. AI_REQUESTS_PER_DAY can set a value from 1 to 100.
- The Academy portal has a separate `AcademyAuth` session/client boundary, but the current Academy config still targets learner Staging (`uafwvkgaijmcofistjum`). This is session isolation, not database isolation. A distinct Academy Supabase project has not yet been provisioned. The `academy-ai-core` gateway and teacher panel exist on this branch only and must remain undeployed until the separate project is created and its Academy schema is installed. That project will need `ACADEMY_AI_ENABLED=true` only after role-scope smoke tests, a separate `ACADEMY_OPENAI_API_KEY`, and the quota-only migration `20261218000001_academy_ai_quota.sql`. The server verifies active membership, role, tenant, and assigned class for teachers; `student`, removed, unassigned, and cross-academy access is denied. It does not read learner progress, profiles, enrollments, or student personal data, and does not store teacher prompts or responses.

## AI Learning Center UI milestone (18 December 2026)
- The learner navigation now has a dedicated **AI Learning Center** page rather than treating the floating helper as the whole AI experience. Dashboard and toolkit shortcuts open this page; the floating assistant remains a quick contextual helper.
- The center exposes eight focused modes: adaptive practice, realistic roleplay, sentence correction, grammar coaching, vocabulary coaching, translation, natural examples, and writing review. It includes CEFR A1-B2 selection, page context, selected-text explanation, starter prompts, selected-text explanation, German speech-to-text input where supported (never auto-submitted), clear-session controls, a cloud-AI sign-in action, a route to the local guest tutor, and Arabic/English/German UI labels.
- Practice and roleplay assistant turns retain their task identity in the bounded request history. This is essential: the Edge Function grades a reply only when the immediately preceding assistant turn was an exercise or roleplay question of the same task.
- A1/A2 prompt guidance prioritizes Nominativ, Akkusativ, Dativ, core verb forms, and common prepositions; Genitiv is not introduced unless explicitly requested or required by supplied text.
- The learner UI never stores raw AI chat transcripts in cloud progress. The backend can store compact evaluated skill/error signals only; the page conversation remains in memory and resets on account changes/reload.
- The new AI Center UI is mirrored in `www/` and the service-worker cache version is bumped so installed clients can fetch the new shell.

## Staging deployment status (18 December 2026)
- Staging `deutsch-master-staging` is `ACTIVE_HEALTHY`.
- `supabase/migrations/20261218125520_ai_core.sql` is applied; Supabase records migration version `20261218125520` as `ai_core`.
- The live pgTAP suite `supabase/tests/ai_core_rls_test.sql` passed **36/36** assertions inside a transaction that was rolled back.
- Staging also applied `20261218131636 rls_policy_security_hardening` and `20261218131742 fix_rls_progress_wrapper_ambiguity`. Nine SECURITY DEFINER implementations now live in the non-exposed `private` schema with empty `search_path`; their public compatibility wrappers are SECURITY INVOKER. The RLS policies use statement-level `(SELECT auth.uid())` and duplicate profile/progress SELECT policies were consolidated without changing their OR-based access rules.
- Live pgTAP passed: RLS hardening **19/19**, Academy core isolation **52/52**, consent RLS **31/31**, and learner AI RLS/quota **36/36**. Every suite ended in `ROLLBACK`; post-run checks found no test users or test rows left behind.
- After hardening, Supabase Staging reports only one warning: `auth_leaked_password_protection` is disabled. The 25 RLS init-plan warnings, 9 exposed SECURITY DEFINER function warnings, and 12 duplicate permissive-policy warnings are cleared.

- `ai-core` is deployed to Staging as Edge Function version 2 with `verify_jwt=true`; Production still has no AI function. It remains disabled by default (`AI_ENABLED=false`) and no OpenAI secret was added.
- AI remains off (`AI_ENABLED=false` by default). `OPENAI_API_KEY` has not yet been provisioned through the available secrets manager, so no real OpenAI request has been made. The connected Supabase organization is still on Free; a separate Academy project is not yet provisioned.
- `20261026000000_translation_quota.sql` was restored to source control from the already-applied Staging catalog. It is already present in Staging and must not be re-applied there.
- Production schema, secrets, Edge Functions, and the public Pages site were not changed.

## Remaining learner AI activation steps
1. Add `OPENAI_API_KEY` using the Staging project's Edge Function Secrets manager; never commit it or paste it into chat. Keep `AI_ENABLED=false` while configuring.
2. Run authenticated browser/API smoke tests for signed-in users, guest rejection, quotas, CORS, timeouts, and upstream failures.
3. Only after all checks pass, set `AI_ENABLED=true` in Staging. Do not enable it in Production as part of this change.

## Not yet in this milestone
- Realtime voice conversation and pronunciation scoring.
- AI feedback inside every individual exam/writing/listening activity.
- Full assignment lifecycle (teacher assignment publishing, learner submission, teacher review), cohort analytics, and reporting. The separate Academy AI assistant can draft lesson plans, worksheets, class activities, and rubrics, but does not assign them to students or read student progress.
- A full delete/merge pass for duplicate legacy tools. The current UI consolidation groups existing tools and preserves them until each dependency path is verified.

## Validation
npm test includes tools/test-ai-core-contract.js. npm run www remains the source-of-truth mirror generation step. CI must pass before this branch is ready for review.

## AI Learning Center UX hardening (19 December 2026)
- Added A1-B2-specific starter prompts and mode-specific guidance for adaptive practice, roleplay, sentence correction, grammar, vocabulary, translation, examples, and writing review.
- Added Ctrl/Command+Enter submission, textarea auto-sizing, preservation of draft text after request failures, and cleaner reset behavior for account changes and new conversations.
- Added local browser speech playback for structured German corrections, examples, and next questions. Playback uses the device/browser speech engine; it does not call the AI provider or send additional text to a service.
- Learning-signal tags are shown as learner-friendly labels in the selected UI language.
- These changes do not modify the Edge Function, database schema, quota limits, provider prompts, transcript retention, or Academy AI boundary.
- Staging remains intentionally gated: learner `ai-core` is deployed with JWT verification, but `AI_ENABLED=false` and `OPENAI_API_KEY` has not been provisioned. Do not enable or deploy a provider-backed change until the key is configured securely and authenticated live smoke tests pass. Production remains unchanged.


## First-turn continuity and browser QA (19 December 2026)
- Session identity is preflighted before the learner message is rendered, so the first signed-in turn is not erased by account-scoped chat reset.
- Async session-status reads are sequence-guarded; a slower, stale auth read cannot override a newer account state.
- A deterministic Chromium/CDP suite now drives the real learner AI Center with a local-only provider/session stub. It checks eight modes, A1-B2 starter prompts, first-turn retention, keyboard submission, local German speech, new-conversation reset, and guest gating.
- The test does not use a real API key, call OpenAI, write Supabase data, or consume AI quota.


## Monthly AI cost guardrails (19 December 2026)
- Added a private server-only ledger with an initial $10 USD global platform cap per UTC month and $2 USD per learner per UTC month. These values are database-owner configuration, not browser-controlled settings.
- The standard API model price allowlist is server-side; current seed rates use $2/M input and $10/M output tokens. No cached-input discount is assumed when reserving. Each reservation snapshots its price so later price edits cannot change an in-flight settlement.
- Every request reserves against server-enforced ceilings of 20,000 input tokens and 1,000 output tokens, plus a 25% safety buffer, before calling OpenAI.
- After a Responses API reply, actual `usage.input_tokens` and `usage.output_tokens` are settled before the model answer is returned. Missing/malformed usage retains the reservation; failed settlement never returns model output.
- If actual provider cost exceeds a reservation, actual spend is recorded and subsequent requests are blocked by the cap. A reservation is a conservative guardrail, not an absolute guarantee that the provider cannot bill more for a request already sent.
- Financial rows contain reservation IDs, model names, rate snapshots, token counts, timestamps and micro-USD amounts only. They do not store learner prompts or response transcripts.
- Added Edge runtime and pgTAP coverage for reserve-before-provider, platform/per-learner caps, unknown models, missing usage, idempotent settlement, and over-reservation accounting.
- Staging migration `20261219122708_ai_monthly_budget` is applied and the repository migration filename now matches the live Staging migration history. The live pgTAP suite passed **38/38** assertions in a rolled-back transaction; a post-run check confirmed no fixture users/reservations or ledger usage remained. The updated Edge source is present in this PR but has **not** been redeployed to Staging; the currently deployed `ai-core` remains version 2. `AI_ENABLED=false`, no OpenAI secret was provisioned, and Production was not changed.

- The monthly ledger is intentionally conservative: it prices all input tokens at the standard non-cached rate. Cached-input discounts are not applied, so the tracked amount is an upper estimate rather than an exact replica of the provider invoice; this can stop usage earlier but avoids relying on uncertain discounts.
