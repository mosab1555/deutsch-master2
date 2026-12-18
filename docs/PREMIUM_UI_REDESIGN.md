# Premium UI Redesign — Visual System v1

## Direction
Deutsch Master adopts a calm, premium learning-product interface inspired by the approved dashboard concept:
- Deep navy navigation shell.
- Porcelain/light workspace surfaces with a matching dark-theme treatment.
- Royal-blue primary actions, cyan secondary accents, restrained warm-gold highlights.
- Rounded but disciplined cards, clearer spacing, stronger typography hierarchy, and mobile-first layouts.
- Arabic RTL remains the default; German/English LTR and the existing theme switch remain supported.

## Implementation constraints
- This is an additive visual layer loaded after the existing stylesheets.
- Existing page IDs, `data-page` navigation hooks, button IDs, form controls, data attributes, and script order are intentionally unchanged.
- No authentication, Supabase schema, learner data, SRS, progress, favorites, or AI behavior is changed.
- Existing light/dark theme selection is preserved.
- Reduced-motion and visible keyboard-focus treatments are included.

## First implementation slice
- Restyle the app shell, sidebar, topbar, dashboard hero, dashboard cards, and shared controls.
- Apply responsive spacing and stacking for tablet/mobile widths.
- Keep all existing learning destinations and tools in place; this pass changes presentation, not information architecture.

## QA gates before merge/deploy
1. Run the repository's full `npm test` pipeline in CI.
2. Verify the deployed preview at desktop, tablet, and mobile widths.
3. Verify RTL Arabic, LTR German/English, light/dark themes, keyboard focus, drawer navigation, and theme persistence.
4. Smoke-test representative learning flows: vocabulary, flashcards, grammar, listening, speaking, quizzes, review, AI center, and profile.
5. Confirm no console errors and no missing stylesheet/assets.
6. Do not merge or publish to the production Pages site until the owner reviews the preview and explicitly approves.

## Known validation limitation
The GitHub connector can author the branch and inspect CI, but it does not provide a local browser session in this workflow. Browser visual QA must be completed against the PR preview before merge.
