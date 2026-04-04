# Muscle Recovery Tracker

Next Stages Implementation Plan

Date: 2026-04-03
Context: This plan picks up from the current scaffolded SDK 54 Expo app and translates the broader product vision into the next implementation stages.

## 1. Current State

The app is no longer a docs-only repo. It now has:

- Expo SDK 54 app shell
- tab navigation
- seed Zustand store
- first-pass Home screen
- launch-safe 2D body map placeholder
- grouped muscle list
- placeholder Log, History, and Settings screens
- test, lint, and typecheck setup

What it does not have yet:

- persisted data
- real recovery engine
- real exercise resolution
- AI integration
- workout history model
- settings persistence
- 3D shell integration
- export/reset
- production-grade explainability

This means the current app is a scaffold, not a product slice. The next stages should focus on replacing mock state with real domain behavior before spending time on visual polish.

## 2. Guiding Implementation Principles

1. Build the product core before polishing the presentation layer.
2. Keep the domain model independent from 2D vs 3D rendering.
3. Maintain local-first behavior at every stage.
4. Keep AI as a fallback layer, not the primary dependency.
5. Ship complete vertical slices, not disconnected utilities.
6. Treat the current 3D asset as optional presentation until the core app is trustworthy.

## 3. Stage Overview

The recommended next build sequence is:

1. Stage 1: Stateful Core
2. Stage 2: Recovery Intelligence
3. Stage 3: Workout Logging and AI Resolution
4. Stage 4: History, Settings, and Data Safety
5. Stage 5: 3D Shell Integration and Product Hardening

Each stage should end in a testable milestone with visible user value.

## 4. Stage 1: Stateful Core

### Goal

Replace the current seeded in-memory demo state with the real domain data structure and local persistence foundation.

### Why this stage comes first

Without this stage, every reload resets the app and nothing meaningful can be validated. The app needs real state before it needs more screens.

### Primary tickets

- `MRT-005`
- `MRT-006`
- `MRT-008`
- `MRT-009`
- `MRT-010`
- `MRT-011`

### Deliverables

- complete canonical muscle taxonomy dataset
- complete launch `surfaceRegion` mapping dataset
- shared validators for taxonomy and region data
- AsyncStorage repositories
- hydration flow on boot
- store selectors powered by repository data, not hardcoded seed objects
- first-run default initialization logic

### Codebase targets

- `src/core/taxonomy`
- `src/core/storage`
- `src/store`
- `src/features/home/lib`
- `src/bootstrap`

### Required implementation work

1. Expand the taxonomy from the current subset to the full tracked launch set.
2. Expand `surfaceRegion` definitions beyond the current thin placeholder subset.
3. Add repository modules for:
   - user profile
   - muscle state
   - workout history
   - custom mapping cache
   - settings
4. Replace the hardcoded seed state in `useAppStore.ts` with repository hydration.
5. Introduce versioned storage keys and safe migration hooks.
6. Handle first-run initialization explicitly.

### Exit criteria

- app reloads preserve state
- Home renders from stored local data
- first-run users get default initialized muscle states
- no UI depends on hardcoded seed arrays for core behavior
- corrupted or missing storage does not crash boot

### Risks

- taxonomy drift between UI labels, storage IDs, and future AI payloads
- store logic becoming coupled to screen structure

### Recommended test coverage

- repository read/write tests
- first-run initialization tests
- hydration tests
- schema validation tests

## 5. Stage 2: Recovery Intelligence

### Goal

Replace static readiness percentages with a real recovery model that evolves over time and supports manual corrections.

### Why this stage matters

This is the real product differentiator. Until the recovery engine exists, the app is only a visual shell.

### Primary tickets

- `MRT-013`
- `MRT-014`
- `MRT-015`
- `MRT-016`
- `MRT-017`

### Deliverables

- core recovery engine
- fatigue accumulation and time decay
- `recoveryPercent` and `statusState` derivation
- workout application pipeline
- manual adjustment pipeline
- contributor summary generation for detail views

### Codebase targets

- `src/core/recovery`
- `src/store`
- `src/features/home`
- `src/features/history`

### Required implementation work

1. Implement the fatigue model defined in the product spec.
2. Add category defaults for thresholds and decay rates.
3. Add utility functions for:
   - stimulus scoring
   - primary vs secondary weighting
   - elapsed-time decay
   - `statusState` mapping
4. Wire the detail sheet controls to real manual adjustment actions.
5. Add derived selectors for:
   - current recovery label
   - last direct training event
   - top contributors
   - modifier summaries
6. Replace the current placeholder “Why this state?” content with real data.

### Exit criteria

- selected muscles and regions show computed recovery, not hardcoded values
- manual changes persist and affect the computed state
- Home updates immediately when a manual adjustment is made
- detail state can explain current fatigue drivers

### Risks

- tuning the model too early instead of first getting it working end to end
- exposing “scientific precision” language before the model is validated

### Recommended test coverage

- decay math
- threshold boundaries
- repeated loading behavior
- manual override behavior
- explanation selector correctness

## 6. Stage 3: Workout Logging and AI Resolution

### Goal

Turn the app into a usable training tracker by enabling exercise logging, local muscle resolution, and AI fallback for unknown movements.

### Why this stage matters

This is when the app becomes behaviorally real. Users can finally record training and see recovery change because of an actual logged session.

### Primary tickets

- `MRT-007`
- `MRT-024`
- `MRT-025`
- `MRT-026`
- `MRT-027`
- `MRT-028`
- `MRT-029`

### Deliverables

- exercise library dataset
- exercise search and normalization
- local-first resolution pipeline
- AI fallback service contract
- mapping review and confirmation UI
- workout save path that updates muscle state and history

### Codebase targets

- `src/core/exercise-resolution`
- `src/features/log-exercise`
- `src/store`
- `src/core/storage`

### Required implementation work

1. Seed the bundled exercise library with a realistic launch dataset.
2. Add exercise normalization and alias matching.
3. Build a resolver order:
   - custom mapping
   - local library
   - AI fallback
4. Add strict response validation for AI output.
5. Add user review/edit before saving uncertain mappings.
6. Persist accepted custom mappings for future local resolution.
7. On save:
   - create workout entry
   - apply workout to muscle state
   - refresh Home
   - update history

### Exit criteria

- user can log a known exercise offline
- user can log an unknown exercise using AI fallback when online
- user can override AI results before saving
- logged exercises visibly change recovery state on Home

### Risks

- AI payload drift from canonical muscle IDs
- overcomplicating the log UI before the save path is stable
- building too small an exercise library and overusing AI

### Recommended test coverage

- custom mapping hit
- library hit
- AI success
- AI malformed JSON
- unknown muscle rejection
- post-save state mutation

## 7. Stage 4: History, Settings, and Data Safety

### Goal

Make the app feel dependable by exposing its audit trail, user defaults, and data management controls.

### Why this stage matters

A readiness app without history or user control will not feel trustworthy. This stage turns the app from “interesting demo” into “tool I can keep using.”

### Primary tickets

- `MRT-012`
- `MRT-030`
- `MRT-031`
- `MRT-032`

### Deliverables

- real History screen
- profile editing
- recovery default controls
- export JSON flow
- destructive reset flow

### Codebase targets

- `src/features/history`
- `src/features/settings`
- `src/core/storage`

### Required implementation work

1. Add a unified history entry model for workouts and manual adjustments.
2. Build date and muscle-group filters.
3. Implement editable profile defaults in Settings.
4. Add export generation against a versioned schema.
5. Add confirmation gates for destructive reset.
6. Ensure reset reinitializes the app to a valid first-run state.

### Exit criteria

- user can inspect past workouts and manual changes
- user can edit launch profile defaults
- user can export all relevant app data
- user can clear local data safely

### Risks

- flattening history into an unreadable list
- exporting incomplete or inconsistent data structures

### Recommended test coverage

- export payload completeness
- reset flow correctness
- history sorting and filtering
- persisted settings updates

## 8. Stage 5: 3D Shell Integration and Product Hardening

### Goal

Layer the neutral body model into the product while keeping the 2D path stable, then harden the app for broader testing.

### Why this stage is later

The 3D shell should improve the product, not define it. It belongs after state, recovery, logging, and trust are already working.

### Primary tickets

- `MRT-033`
- `MRT-034`
- `MRT-035`
- `MRT-036`
- `MRT-037`
- `MRT-038`

### Deliverables

- mobile-ready neutral 3D shell export path
- fixed front/back 3D viewer
- Home integration with graceful fallback
- performance pass
- accessibility pass
- beta checklist

### Codebase targets

- `assets/Human Model`
- `src/ui/body-shell-3d`
- `src/features/home`

### Required implementation work

1. Export the Blender asset into a mobile-usable `.glb`.
2. Keep the model as a shell, not a per-muscle region mesh.
3. Build fixed front/back camera states.
4. Keep the 2D body interaction path fully functional.
5. Add feature gating or runtime fallback for devices where 3D is weak.
6. Run performance and accessibility cleanup before beta.

### Exit criteria

- 3D shell renders where supported
- Home still works if 3D fails or is disabled
- front/back remains synchronized across 2D and 3D presentations
- app is ready for controlled beta testing

### Risks

- spending too much time on 3D polish before validating the core product loop
- trying to fake per-muscle 3D interaction with the current non-segmented asset

### Recommended test coverage

- Home fallback behavior
- selection synchronization
- performance checks on target devices
- accessibility pass for state communication

## 9. Recommended Milestones

The stages above should be grouped into milestones users can actually feel.

### Milestone A: “The app remembers me”

Includes:

- Stage 1
- onboarding persistence cleanup
- Home reading from real stored data

User-visible result:

- the app no longer resets to fake demo state every restart

### Milestone B: “The app knows recovery”

Includes:

- Stage 2

User-visible result:

- the app computes recovery state and manual edits actually matter

### Milestone C: “I can log a workout”

Includes:

- Stage 3

User-visible result:

- workouts update recovery and the app behaves like a real tracker

### Milestone D: “I can trust my data”

Includes:

- Stage 4

User-visible result:

- history, profile controls, export, and reset all exist

### Milestone E: “Ready for broader testing”

Includes:

- Stage 5

User-visible result:

- improved presentation, better performance, and beta readiness

## 10. Recommended Sequence for the Very Next Build

Do not jump into AI or 3D next. The next concrete slice should be:

1. complete taxonomy data
2. complete `surfaceRegion` data
3. AsyncStorage repositories
4. hydration and first-run initialization
5. swap Home from seeded mock store to real persisted store

That is the right next slice because it unlocks every stage after it.

## 11. Suggested Execution Rhythm

### Cycle 1

Focus:

- Stage 1

Deliverable:

- persistent local app state

### Cycle 2

Focus:

- Stage 2

Deliverable:

- real recovery behavior and manual adjustment logic

### Cycle 3

Focus:

- Stage 3

Deliverable:

- complete log flow with AI fallback

### Cycle 4

Focus:

- Stage 4

Deliverable:

- history, settings, export, reset

### Cycle 5

Focus:

- Stage 5

Deliverable:

- neutral 3D shell and release hardening

## 12. Explicit Non-Priorities for the Next Stages

Do not spend the next cycles on:

- advanced animation polish
- extra onboarding complexity
- multi-body model support
- conversational AI coach
- charts and analytics
- social features
- deep 3D anatomy segmentation

These can come later. They are not the next bottlenecks.

## 13. Recommended Definition of “V1 Complete”

V1 should be considered complete when:

- the app persists all user state locally
- recovery state is computed, not mocked
- workouts can be logged locally
- AI fallback works for unresolved exercises
- users can inspect history and manage data
- the product remains useful offline for known exercises
- the app can explain why a muscle is fatigued
- the neutral 3D shell is additive, not required

## 14. Recommended Next Action

The best next implementation target is:

### Stage 1, Slice 1

Build the real data foundation:

- full taxonomy dataset
- full `surfaceRegion` dataset
- repository interfaces
- AsyncStorage adapters
- hydration
- replacement of the current hardcoded seed store

That is the shortest route from “primitive scaffold” to “real app core.”

