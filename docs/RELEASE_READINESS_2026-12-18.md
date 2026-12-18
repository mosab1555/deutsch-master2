# Deutsch Master — Release Readiness Gate (2026-12-18)

## Current decision

**Learner web release is published; full commercial/AI/Academy readiness is still gated.** Commit `4b1a775ae45e72e46ba38326ae339f8820b5e1cd` is on `main`; GitHub Pages deployment run #207 succeeded, and Phase 0 + Browser QA run #255 both completed successfully on that exact commit. Learner AI remains disabled until the provider secret and authenticated live smoke tests are completed. Academy database isolation and legal/security sign-offs are also outstanding.

This checklist is intentionally conservative: it distinguishes code readiness from a live service that has actually been deployed and tested.

## GitHub change sequence

- PR #2 and PR #4 were merged into `main`; PR #4: https://github.com/mosab1555/deutsch-master2/pull/4
- Merge commit: `4b1a775ae45e72e46ba38326ae339f8820b5e1cd` (`feat: publish learner AI center and hardening`).
- GitHub Pages deployment run #207 succeeded: https://github.com/mosab1555/deutsch-master2/actions/runs/50372313507
- Phase 0 + Browser QA run #255 succeeded: https://github.com/mosab1555/deutsch-master2/actions/runs/50372313541

## Implementation delivered on `main`

- A shared authenticated AI Edge Function using the OpenAI Responses API and strict structured JSON output.
- Server-only `OPENAI_API_KEY`; atomic per-user quota (default 30/day) plus platform-wide quota (default 500/day); 90-day quota-counter retention; bounded request size/history; explicit web-origin allowlist.
- Supabase key support for both named publishable/secret-key dictionaries and the legacy anon/service-role variables. New `sb_secret_` keys are sent only in the `apikey` header.
- Compact learner navigation with a tool hub that keeps specialist tools reachable.
- A site-wide AI Teacher panel and AI-backed learner tutor; local guest tutoring remains available. The learner `ai-core` Edge Function is deployed to Staging with `verify_jwt=true` but is still disabled by default pending `OPENAI_API_KEY` and live authentication/provider tests. A separate Academy teacher assistant and `academy-ai-core` Edge Function are implemented on this feature branch, but are not deployed. Academy sessions are separated through `AcademyAuth`; the configured backend is still learner Staging, so database isolation is not complete.
- Removed two superseded fixed-content conversation surfaces while preserving the rest of the learning modules and content banks.
- Escaped remaining dynamic experience-dashboard values before HTML insertion.
- Privacy and terms pages now disclose AI provider processing, database learning-signal storage, and AI accuracy limitations.
- Source and generated `www/` copies are kept in parity and covered by tests.

## Verified infrastructure state (18 December 2026)

- Production Supabase project `deutsch-master` is active and healthy.
- Production migrations currently list the December 15, 2026 hardening set; the AI Core migration is **not** applied there.
- Production Edge Functions currently include `translate-de-ar`; `ai-core` is **not** deployed there.
- Staging Supabase project `deutsch-master-staging` is now **ACTIVE_HEALTHY**. Its migration history includes `20261218125520 ai_core` and the previously applied `20261026000000 translation_quota` migration. The latter's source file has now been restored in Git.
- Staging Supabase checks now report **one warning only**: leaked-password protection is disabled. The 25 RLS init-plan findings, 9 exposed SECURITY DEFINER function findings, and 12 duplicate permissive-policy findings have been cleared. No critical issues are reported.
- No production migration, secret update, Edge Function deployment, or public Pages deployment was performed for this feature.

## Staging learner AI gate

- [x] Owner approved restoring Staging; project is `ACTIVE_HEALTHY`.
- [x] Apply `supabase/migrations/20261218125520_ai_core.sql` to Staging; Supabase records version `20261218125520`.
- [x] Run live pgTAP: 36/36 assertions passed inside a rolled-back transaction.
- [x] Deploy `ai-core` with JWT verification enabled.
- [x] Apply `20261218131636_rls_policy_security_hardening.sql` and `20261218131742_fix_rls_progress_wrapper_ambiguity.sql`; Supabase records migration versions `20261218131636` and `20261218131742`.
- [x] Run live pgTAP: RLS hardening **19/19**, Academy core **52/52**, consent RLS **31/31**, and learner AI **36/36**; each suite ran inside a rolled-back transaction.
- [x] Recheck Supabase issues after hardening: RLS init-plan, exposed SECURITY DEFINER, and duplicate permissive-policy warnings are cleared; leaked-password protection is the only remaining warning.

- [ ] Set `OPENAI_API_KEY` only in Staging → Edge Functions → Secrets. Never commit it or place it in browser code. `AI_ENABLED` remains false until this is done. The current connected tools have no Edge Function secret-write action; owner dashboard action is required.
- [ ] Verify signed-in request success and guest/unauthenticated rejection with real authenticated sessions.
- [x] Run Phase 0 and `browser-qa` to completion on published `main` commit `4b1a775ae45e72e46ba38326ae339f8820b5e1cd` in run #255. Both jobs succeeded. Browser suites passed: runtime/navigation/PWA, auth DOM, account identity and guest isolation seams, Academy simulator, Anki flashcards, assessment center, language switching, Test Center, and Test Center freeze/performance regression (12/12 checks in the freeze suite). This is browser automation, not real OAuth/SMS/password-reset delivery or physical-device testing.
- [ ] Verify request bounds, CORS rejection, daily quota exhaustion, provider timeout/errors, and the absence of raw prompt/transcript rows.
- [ ] Verify tutor guest/local behavior and signed-in AI behavior in real desktop and mobile browsers.
- [x] Review and remediate Staging database security/performance warnings; only the Auth leaked-password-protection warning remains.

## Academy project provisioning — blocked by Free plan limit

- The connected `Deutsch Master` Supabase organization is on the **Free** plan and already has its two allowed active free projects: learner Production and learner Staging.
- A zero-priced Free project quote was returned, but project creation was rejected because the organization reached the two-active-free-project limit. No Academy project was created and no project was paused.
- Upgrading the organization to Pro is the currently available path to keep all three projects active. Supabase lists Pro from **$25/month**; its billing FAQ gives an example of **about $45/month for three default Micro projects** after the included compute credit. Actual cost depends on compute sizes, usage, and add-ons; owner must approve the plan change in the Supabase Dashboard before provisioning.
- References: https://supabase.com/pricing and https://supabase.com/docs/guides/platform/billing-faq

## Separate Academy AI gate (not deployed)

- [ ] Upgrade the `Deutsch Master` organization from Free to Pro in the Supabase Dashboard, then verify the plan and current project quote. The connected organization is still Free as of the latest check; no separate Academy project exists.
- [ ] Create and verify the distinct Academy Supabase project; never point the Academy function at learner Production or learner Staging.
- [ ] Update Academy build-time URL/key/approved-ref configuration to target the dedicated project only. The current config still targets learner Staging, so no Academy AI deployment is safe yet.
- [ ] Apply `20261218000001_academy_ai_quota.sql` to the approved Academy project to provide independent quotas only; do not create learner AI memory tables in the Academy database.
- [ ] Run `supabase test db --file supabase/tests/academy_ai_quota_test.sql --linked` against the approved Academy project only; never run this suite against learner projects.
- [ ] Set `ACADEMY_OPENAI_API_KEY` only as a secret in that Academy project; keep `ACADEMY_AI_ENABLED=false` until role-scope smoke tests pass.
- [ ] Deploy `academy-ai-core` with JWT verification enabled and separate Academy allowed origins.
- [ ] Verify active `academy_owner` / `academy_admin` access, platform-owner access, assigned-teacher class access, and denial for students, removed members, unassigned teachers, unknown classes, and cross-academy IDs.
- [ ] Verify no student profile, enrollment, or progress records are queried or sent to OpenAI; do not include student names or identifiers in teacher prompts.
- [ ] Review teacher-facing privacy/terms wording and the Academy operator/legal process before enabling staff usage.

## Pre-launch security and legal gate

- [blocked — current Free plan] Supabase Auth leaked-password protection is not available on the organization's current Free plan; Supabase documents this feature as Pro and above. The Auth advisor warning remains open as a plan-level limitation; re-check after the organization plan changes.
- [ ] Set and test account deletion/data export behavior; current in-app cloud-account deletion is not complete.
- [ ] Replace privacy/terms placeholders with an owner privacy contact, retention periods, applicable jurisdiction, and deletion process.
- [ ] Complete legal review of external AI processing, OpenAI API account/data controls, age checks, and guardian-consent flow before allowing minors.
- [ ] Confirm the AI per-user and platform-wide daily limits and model cost budget for expected learner volume; add operational usage monitoring and an alert/disable switch. Defaults are 30 requests per learner/day and 500 platform-wide/day, with `AI_ENABLED=false` unless the owner explicitly enables it.
- [ ] Confirm rights/licenses for all audio, images, texts, and other third-party learning content before commercial sale.

## Product scope still outside this milestone

- Realtime voice conversation and pronunciation assessment.
- AI feedback embedded in every individual vocabulary, listening, writing, grammar, and exam activity.
- Adaptive exam generation/grading with reviewed CEFR/Goethe alignment.
- Full teacher assignment publishing, learner submissions, teacher review workflows, cohort analytics, and reporting. The separate Academy AI assistant can draft teaching materials but does not assign them or access student records.
- A final feature-by-feature duplicate-tool audit beyond the two superseded conversation surfaces removed here.
- A complete legal/commercial readiness audit for subscriptions, payments, certificates, and multi-academy licensing.

These items must not be represented as shipped merely because the shared AI gateway exists.

## Validation

- The branch CI workflow is the source of truth for the deterministic regression suites.
- `tools/test-ai-core-contract.js` additionally parses the Edge Function source and exercises new/legacy Supabase key-selection and header rules without secrets or network access.
- Browser validation of real AI calls cannot pass until staging is active and the OpenAI secret is configured.
