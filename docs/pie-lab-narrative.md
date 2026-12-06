# PIE Lab narrative infrastructure — part one

This branch is a review preview, not a production-ready Campus Connections story. The user supplied the final content separately and explicitly asked to review the infrastructure before it is loaded. The authored scenario's story fields remain empty and its status remains `awaiting-content`.

## Reused foundation

The existing application, main navigation, branding, card illustrations, Plan/Implement/Evaluate tools, and program storage remain intact. Only PIE Lab launches the new narrative component. The previous quiz modules and their storage keys remain in the repository for recoverability, but no navigation launches the old games. Mountain Table and Heat Ready are gated as Coming Soon both in the cards and at the scenario launch boundary.

## Files and data

- `lib/pie-narrative/types.ts`: scenario, screen, response, dialogue, conditions, and saved-state contracts.
- `lib/pie-narrative/engine.ts`: selection, Continue, memory, conditional presentation, validation, and safe replay of saved routes.
- `lib/pie-narrative/scenarios/campus-connections.ts`: the exact 23-screen routing scaffold, four character identities, intervention/evaluation memory effects, and endings supplied in the infrastructure instructions. No finalized story narrative or response text is loaded.
- `lib/pie-narrative/infrastructure-preview.ts`: explicit operational placeholders for reviewing the layout. Its storage revision differs from the eventual authored story.
- `lib/pie-narrative/catalog.ts`: scenario metadata and availability. Future scenarios can add a data definition here and update their availability; the engine does not need rebuilding.
- `app/components/NarrativeSimulation.tsx`: introduction, dialogue, four response cards, the selected insight, Continue, progress, saved resume, and concise endings.
- `app/components/TestItLanding.tsx`: Easy/Medium/Hard scenario selection.
- `tests/pie-narrative.test.ts`: exact routing, graph coverage and path counts, conditional content, persistence, restart, and launch gates.

## State and routing

A run stores its scenario ID/revision, phase, current screen and decision level, complete committed decision history, pending response, selected intervention, selected evaluation approach, sustainability strategy reference, and ending. There is no scoring field or hidden numerical grade.

Selecting a response reveals only that response's insight. Continue commits it to history and applies the data-defined memory effects. Screen 5 records evaluation but chooses its next screen using the intervention remembered from 3A/3B. All other transitions use the supplied routing table.

Saved state is reconstructed by replaying its history. Invalid paths, foreign scenario IDs, changed revisions, and inconsistent derived memory are rejected rather than overwritten. Each scenario revision has a distinct `phpl.pie-story.*` key. The previous seven-step and earlier Campus Connections keys, and real program keys, are never migrated or changed. Save failures and cross-tab changes pause persistence while preserving the current session. Play Again clears the new run's history, pending choice, and all remembered decisions.

## Conditional content

Narrative and dialogue use text blocks with optional `when` rules. Rules can check an earlier screen/response, the selected intervention, or the selected evaluation approach, and combine these using `all`, `any`, or `not`. Response `insightVariants` can append a matching short construct-specific passage only after that response is selected. Each level-nine screen has four separate `evaluationFindings` arrays; only the selected evaluation approach is presented. Individual finding blocks can also depend on the intervention or prior choices. Conditional content does not alter fixed routing.

## Part two handoff

After the user approves the infrastructure:

1. Read the complete user-provided content document. Preserve response A/B/C/D ordering and exact routing.
2. Fill the existing scenario data: introduction, screen titles, semester time, narrative, character dialogue, prompts, 92 labels and educational insights, conditional variations, and 12 evaluation finding panels.
3. Preserve the four named characters and the supplied three concise endings. Do not add scores or runtime AI.
4. Keep the scaffold's destinations/memory effects. Add authored conditions for the previous-decision variations and intervention-specific theory constructs.
5. Run content validation and the branching tests before changing the authored scenario status to `ready`.
6. Preview the complete authored story and request production approval. Do not merge this infrastructure-only branch to main.

## Preview safety

`next.config.ts` enables the placeholder interface for Vercel preview builds, local development, or an explicit local `PIE_LAB_PREVIEW=1` build. `VERCEL_ENV=production` overrides those flags and disables placeholders. Even outside the interface, normal launch validation rejects incomplete authored content. Mountain Table and Heat Ready remain unavailable in every mode.

The preview copy intentionally describes empty content slots; it is not a replacement scenario. The final supplied narrative has not been imported into any runtime data file. Source documents stay private and outside the repository.

## Verification

The automated graph test covers all 23 screens, all three endings, and the 1,048,576 possible response sequences through ten decisions using memoized state traversal. Other tests check every fixed route, all eight intervention mappings from 3A/3B, evaluation-independent routing at Screen 5, all 12 evaluation panels, selected-only insight presentation, conditional dialogue/narrative, tamper rejection, restart, and unavailable-case gates.

Manual review covers desktop and 390px phone layouts, keyboard tab order, selected insight placement, a complete ten-decision route, saved pending-response resume, Play Again, disabled Coming Soon buttons, and existing planning navigation. A final authored-story playthrough is intentionally deferred until part two.
