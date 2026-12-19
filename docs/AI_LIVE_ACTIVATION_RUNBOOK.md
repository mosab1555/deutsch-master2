# AI Live Activation Runbook

**Last verified:** 19 December 2026  
**Scope:** Learner AI on Staging and the future isolated Academy AI environment. This document is operational guidance, not authorization to enable provider traffic or deploy to Production.

## Verified deployment state

- Learner Edge Function `ai-core` is deployed to Supabase Staging project `uafwvkgaijmcofistjum`, version 3, with JWT verification enabled.
- Learner AI migrations `20261218125520_ai_core` and `20261219122708_ai_monthly_budget` are present in Staging.
- Staging has the per-user/global daily quota tables and the private monthly budget ledger, including reservation, settlement, and retention RPCs.
- The monthly budget is enabled in Staging. The configured default ceiling in the migration is USD 10/month globally and USD 2/month per user; the budget model allowlist is server-controlled.
- The Academy AI function source exists in Git, but no Academy AI function is deployed. The Academy quota migration `20261218000001_academy_ai_quota.sql` is intentionally not applied to learner Staging.
- Production does not have the learner `ai-core` function or the learner AI/monthly-budget migrations. No Production AI activation has been performed.
- Browser AI tests use a stubbed provider. They verify UI flow and client behavior, not successful live OpenAI requests.
- Current learner AI activation is documented as disabled by default. Provider-backed operation must not be described as live until the secret configuration and authenticated live smoke tests have been completed.

## Learner Staging activation sequence

1. Confirm the correct Supabase project is Staging (`uafwvkgaijmcofistjum`), not Production.
2. In the Staging Edge Function secrets manager, configure the provider secret `OPENAI_API_KEY`. Never place it in Git, browser code, build variables, logs, or issue comments.
3. Confirm the server-side Supabase URL and server key configuration is present. The function supports the named `SUPABASE_PUBLISHABLE_KEYS` / `SUPABASE_SECRET_KEYS` dictionaries and legacy publishable/secret key variables. Never expose a secret key to the browser.
4. Keep `AI_ENABLED=false` until an authenticated test account is available and the configured provider/model is verified.
5. Run an authenticated smoke test for each critical path: tutor, correction, translation, vocabulary, grammar explanation, practice, roleplay, and writing review. Confirm the structured response schema, Arabic/German output quality, JWT enforcement, origin allowlist, and account-switch/session isolation.
6. Verify that a real evaluated attempt creates only compact learning-signal metadata; prompts and transcripts must not be persisted in learner tables.
7. Verify daily quota rejection and monthly-budget exhaustion behavior without raising the configured ceilings. Confirm reservations settle on successful provider usage and remain conservatively retained when usage is missing.
8. Review Edge Function logs and Supabase security/performance issues. Do not log API keys, bearer tokens, prompts, or learner personal data.
9. Only after all checks pass, explicitly set `AI_ENABLED=true` in Staging and repeat a short authenticated smoke test. Keep the kill switch documented and immediately reversible.

## Academy isolation gate

- Provision a distinct Academy Supabase project before deploying `academy-ai-core`.
- Apply and verify the Academy schema and the Academy-only quota migration `20261218000001_academy_ai_quota.sql` in that project. Do not apply this migration to learner Staging.
- Configure separate Academy credentials and `ACADEMY_OPENAI_API_KEY`; do not reuse learner database secrets.
- Keep `ACADEMY_AI_ENABLED=false` until role, tenant, assigned-class, and cross-academy denial tests pass against the isolated project.
- Verify that Academy AI cannot read learner profiles, progress, enrollments, or learner chat history.
- Deploy with JWT verification enabled, then run authenticated staff-only live tests.

## Production gate

Production activation is a separate release decision. Before any Production change:

- Confirm the intended Production project and take a fresh schema/migration snapshot.
- Review and approve the exact migration and Edge Function diff.
- Confirm provider billing limits, model pricing, monthly budget, and emergency disable procedure.
- Configure secrets directly in the Production secret manager; never copy secrets through chat or Git.
- Run a documented rollout with authenticated smoke tests and post-deploy monitoring.
- Do not deploy learner or Academy AI to Production as part of a Staging validation.

## Outstanding security setting

The latest Production issue scan reported leaked-password protection disabled. Enable this in Supabase Auth settings when the project plan supports it, then re-run the Auth/security checks. This is not fixed by the AI Edge Function and must not be marked resolved until the setting is verified.

## Release evidence

- Learner UI and browser QA passed in GitHub Actions run [50525043677](https://github.com/mosab1555/deutsch-master2/actions/runs/50525043677).
- GitHub Pages deployment passed in run [50525043639](https://github.com/mosab1555/deutsch-master2/actions/runs/50525043639).
- Staging rollback-only pgTAP suites passed: AI monthly budget 38/38, learner AI RLS 36/36, RLS hardening 19/19, staging advisor hardening 16/16, Academy core RLS 52/52, auth-event hardening 19/19, and consent RLS 31/31.
- Academy quota pgTAP was not run on learner Staging because `public.academy_ai_daily_usage` is intentionally absent there. Run it only after the separate Academy project and migration are provisioned.
