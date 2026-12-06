# PIE Lab — Illustrated Campus Connections preview

The infrastructure preview was reviewed, and the user then explicitly authorized loading the complete supplied narrative to judge the experience as a whole. This branch now contains the authored story and illustrations. It remains a preview; do not promote to main without user approval.

## Content and interface

Campus Connections uses the supplied 23 screens, 92 responses and educational insights, four recurring characters, twelve conditional evaluation panels, and three concise endings. Each playthrough contains exactly ten decisions. No score, correctness marker, runtime AI, paid service, or new dependency is used.

The supplied response order and destinations are preserved. The source import independently checked every explicit response route against the source master table. Source fingerprints and automated tests protect all 92 labels and insights against accidental changes. `campus-connections-content.ts` contains the authored copy and conditional passages; the adjacent scenario module retains route and memory configuration.

Dialogue presentation distinguishes in-person conversations, emails, and text messages. Dr. Morgan’s proposal and launch emails use sender styling; the launch message includes its supplied subject. Jordan’s phone-message scene uses text styling. Four small vector portraits keep the characters recognizable, with consistent clothing and appearance. Each decision has a relevant scene illustration; each ending has a distinct illustration. These are local SVG components, not generated photos or external image requests.

Insights appear as plain text in a subtle gray container, directly under the selected response; the Educational Insight heading is removed. Consequences are revealed after Continue on the next scene, never on unselected response cards. Closing endings keep only the authored ending, takeaway, illustration, and the requested navigation.

## Reusable architecture

- `lib/pie-narrative/types.ts`: scenario, response, dialogue, condition, illustration, and saved-state contracts.
- `lib/pie-narrative/engine.ts`: selection, Continue, remembered decisions, conditional presentation, validation, and replay of saved routes.
- `lib/pie-narrative/scenarios/campus-connections.ts`: exact routing, character identities, intervention/evaluation memory, illustration assignments, and endings.
- `lib/pie-narrative/scenarios/campus-connections-content.ts`: user-authored narrative, dialogue, prompts, responses, insights, consequences, conditional openings and findings.
- `lib/pie-narrative/catalog.ts`: Easy/Medium/Hard cards and availability. Heat Ready displays Sugarcane farmers and Guatemala City, Guatemala, without Moon.
- `app/components/NarrativeSimulation.tsx`: introduction, story decisions, communication styling, selected insight, progress, save/resume, restart, and endings.
- `app/components/NarrativeArtwork.tsx`: character portraits and scene/ending illustrations.

Future scenarios can add structured data and update catalog availability; the engine can be reused. Mountain Table and Heat Ready remain disabled Coming Soon cases, including at the launch boundary. They cannot launch the previous scored games.

## Memory and routing

A run stores scenario ID/revision, phase, current screen and decision level, committed decision history, pending response, intervention, evaluation approach, final sustainability strategy, and ending. Screen 5 remembers its evaluation choice but routes using the intervention chosen on 3A/3B. All other routes are fixed.

Saved state is reconstructed by replaying its history. Invalid paths, foreign IDs, changed revisions, and inconsistent memory are rejected without overwriting the saved data. Each revision uses a distinct `phpl.pie-story.*` key. Existing program storage and old case-game keys are untouched. Preview-placeholder saves and authored-story saves are separate. Save failures and cross-tab changes pause persistence. Play Again clears the current run’s history and remembered decisions.

## Conditional presentation

Text and dialogue blocks can check earlier responses, intervention, or evaluation approach using `all`, `any`, and `not`. Conditional openings and Dr. Morgan’s final dialogue reflect the actual preceding choices. The selected evaluation approach determines which of four finding-and-limitation panels appears on each results screen. Theory-based insight variants identify the selected intervention’s supplied constructs. Conditional content never changes fixed routing.

Narration that follows dialogue and narration that follows evaluation findings have separate ordered fields, preserving the source’s sequence. There are no invented replacement messages.

## Production and preview

The earlier explicit layout placeholders remain available only as an authoring/test helper for incomplete content. Production builds disable placeholder mode even if a local preview override is set. Completed authored content is always selected ahead of that helper, so the review branch no longer displays placeholder banners or placeholder copy.

The existing application navigation, Home, Plan/Implement/Evaluate tools, typography, and program data remain the foundation. Do not deploy unrelated changes.

## Verification

Automated tests cover all 23 screens, all three endings, all 1,048,576 possible ten-decision paths using memoized traversal, every fixed response route, all intervention mappings, all twelve evaluation panels, source-text fingerprints, conditional openings/dialogue, theory-construct variants, message formatting, selected-only insights, saved-state replay and tamper rejection, restart, and Coming Soon gates.

Manual browser tests include four complete authored-story runs covering all four interventions, all four evaluation approaches, all initial branches, all three results screens, and all three endings. Email subject, text bubbles, portraits, scene/ending graphics, absence of the insight heading, pending-response resume, restart, keyboard tab navigation, and a 390px mobile layout were checked. No horizontal overflow was found in the tested mobile story view. Authored findings retained their evaluation limitations. No blocking errors remained in these checks.
