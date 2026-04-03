# Muscle Recovery Tracker V1 Implementation Tickets

Date: 2026-04-03
Source: [MuscleRecoveryTracker_Full_Product_Spec_vNext.md](C:\Development\MuscleRecoveryTracker\docs\design_docs\MuscleRecoveryTracker_Full_Product_Spec_vNext.md)
Purpose: Turn the approved V1 scope into build-ready implementation tickets.

## Approved V1 assumptions

These decisions are treated as fixed for this backlog:

- AI-assisted exercise resolution ships in V1.
- The launch app uses a single neutral body model.
- Body-model selection is not part of V1 onboarding unless more production-ready assets appear.
- The app remains local-first and fully useful offline for known exercises.
- The 2D body map is launch-critical. The 3D shell is included, but the product must degrade gracefully if the 3D layer slips.

## Ticket conventions

- Priority:
  - `P0` = launch blocker
  - `P1` = launch-important
  - `P2` = useful but deferrable
- Size:
  - `S` = 1 to 2 days
  - `M` = 3 to 5 days
  - `L` = about 1 engineer week
- Status is intentionally omitted. This document is meant to seed issues or sprint tickets.

## Suggested epic order

1. Foundation and app shell
2. Domain data and storage
3. Recovery engine
4. Onboarding and Home
5. Logging and AI
6. History and Settings
7. 3D shell integration
8. Hardening and release readiness

## Critical path

The fastest path to a shippable V1 runs through these tickets first:

- `MRT-001`
- `MRT-002`
- `MRT-003`
- `MRT-004`
- `MRT-005`
- `MRT-006`
- `MRT-007`
- `MRT-008`
- `MRT-009`
- `MRT-010`
- `MRT-011`
- `MRT-012`
- `MRT-013`
- `MRT-014`
- `MRT-015`
- `MRT-016`
- `MRT-018`
- `MRT-019`
- `MRT-020`
- `MRT-021`
- `MRT-022`
- `MRT-023`
- `MRT-024`
- `MRT-025`
- `MRT-026`
- `MRT-027`
- `MRT-028`
- `MRT-029`
- `MRT-030`
- `MRT-031`
- `MRT-032`
- `MRT-036`
- `MRT-037`
- `MRT-038`

The 3D shell tickets are planned for V1, but the app can still be functionally complete before they land because the 2D body map is the required fallback path.

## Epic A: Foundation and App Shell

### MRT-001 - Initialize Expo app and baseline tooling

Priority: `P0`
Size: `M`
Depends on: none

Scope:

- Create the Expo + React Native + TypeScript project baseline.
- Set up linting, formatting, TypeScript config, path aliases, and test runner.
- Add project scripts for local dev, tests, and type checks.

Acceptance criteria:

- App runs locally in Expo on iOS and Android targets.
- TypeScript, lint, and unit test scripts run from the root project.
- Folder structure exists for `core`, `features`, `ui`, `assets`, and `docs`.
- Basic CI-friendly commands are documented in `README`.

### MRT-002 - Create app shell, navigation skeleton, and module boundaries

Priority: `P0`
Size: `M`
Depends on: `MRT-001`

Scope:

- Set up React Navigation with bottom tabs and modal stack patterns.
- Stub the launch tabs: Home, Log, History, Settings.
- Create placeholder screens and shared layout primitives.
- Enforce the architecture split between domain logic and UI layers.

Acceptance criteria:

- Bottom tab navigation works with all four launch tabs.
- A modal or sheet route pattern exists for the muscle detail and log flows.
- Navigation types are strongly typed in TypeScript.
- Project folders reflect the boundaries in the product spec:
  - `core/taxonomy`
  - `core/recovery`
  - `core/exercise-resolution`
  - `core/storage`
  - `features/home`
  - `features/log-exercise`
  - `features/history`
  - `features/settings`
  - `ui/body-map-2d`
  - `ui/body-shell-3d`

### MRT-003 - Define design tokens and shared UI primitives

Priority: `P0`
Size: `M`
Depends on: `MRT-001`

Scope:

- Implement the base color tokens, spacing scale, type scale, and component tokens.
- Create shared primitives for buttons, chips, cards, sliders, headers, sheets, and empty states.
- Preserve the dark anatomical dashboard direction from the mockup while keeping contrast compliant.

Acceptance criteria:

- Design tokens exist in a single source of truth.
- Shared components are reusable across Home, Log, History, and Settings.
- Recovery state colors and selected-state accent are not conflated.
- Base UI components meet minimum tap target requirements.

### MRT-004 - Add environment config and AI secret strategy

Priority: `P0`
Size: `S`
Depends on: `MRT-001`

Scope:

- Define environment handling for development and production.
- Support a proxy-ready AI endpoint contract for production use.
- Prevent accidental hardcoding of production API secrets in the client.

Acceptance criteria:

- App reads AI configuration from environment-safe config.
- Production mode does not require embedding a raw provider key in the mobile bundle.
- A dev-only configuration path exists for local integration testing.
- Missing AI config degrades the app to manual resolution instead of crashing.

## Epic B: Domain Data and Seed Assets

### MRT-005 - Create canonical muscle taxonomy dataset

Priority: `P0`
Size: `M`
Depends on: `MRT-001`

Scope:

- Encode the canonical tracked muscle list from the product spec.
- Store CSCS name, common name, category, side handling, and grouping metadata.
- Make this dataset the source of truth for IDs used across storage, UI, and AI responses.

Acceptance criteria:

- Every tracked muscle in the spec has a stable canonical ID.
- Each record includes:
  - `muscleId`
  - `cscsName`
  - `commonName`
  - `category`
  - `surfaceRegionId` or relationship metadata
- No UI or resolution logic relies on hardcoded muscle strings outside this dataset.
- Invalid muscle IDs fail validation during development.

### MRT-006 - Create launch `surfaceRegion` mapping dataset

Priority: `P0`
Size: `M`
Depends on: `MRT-005`

Scope:

- Define the reduced launch interaction layer used by the Home screen body map.
- Map each `surfaceRegion` to one or more tracked muscles.
- Define how region state is computed from underlying muscle states.

Acceptance criteria:

- Launch `surfaceRegion` IDs exist for all regions named in the product spec.
- Each region includes front/back visibility metadata.
- Each region declares the muscles it represents.
- Region-state aggregation rule is explicit and implemented as one of:
  - worst member state
  - weighted average
- The dataset is reusable by both the 2D map and the 3D shell layer.

### MRT-007 - Seed the bundled exercise library for V1

Priority: `P0`
Size: `L`
Depends on: `MRT-005`

Scope:

- Build the initial bundled library of common exercises and their primary and secondary muscle mappings.
- Include normalized aliases and common naming variations.
- Aim for the launch coverage target defined in the spec.

Acceptance criteria:

- Library contains at least 200 common gym exercises or documented agreed launch minimum.
- Each entry includes:
  - normalized exercise key
  - display name
  - aliases
  - primary muscles
  - secondary muscles
  - default intensity bucket
  - movement category
- The library covers all major movement families:
  - squat
  - hinge
  - press
  - pull
  - lunge
  - machine
  - arms
  - calves
  - core
- Library data validates against the shared schema.

### MRT-008 - Add schemas and validators for bundled data and AI payloads

Priority: `P0`
Size: `M`
Depends on: `MRT-005`, `MRT-006`, `MRT-007`

Scope:

- Create runtime validators for taxonomy data, surface regions, exercise library entries, AI responses, and export payloads.
- Fail safely when malformed data is encountered.

Acceptance criteria:

- Invalid bundled JSON fails loudly in development.
- Invalid AI payloads are rejected with recoverable user-facing handling.
- Unknown muscle IDs in AI responses are rejected.
- Exported JSON uses a versioned schema.

## Epic C: Storage and App State

### MRT-009 - Implement storage repositories and persistence adapters

Priority: `P0`
Size: `M`
Depends on: `MRT-001`, `MRT-005`

Scope:

- Add local repositories for profile, muscle states, workout entries, custom mappings, and settings.
- Use AsyncStorage for V1 with clean adapter boundaries.
- Version persisted keys and plan for migration.

Acceptance criteria:

- Storage layer is abstracted behind repository functions, not called ad hoc from screens.
- Repositories exist for:
  - user profile
  - muscle state
  - workout history
  - exercise mapping cache
  - app settings
- Stored payloads are versioned.
- Corrupt or missing persisted data does not crash the app.

### MRT-010 - Implement Zustand stores and selectors

Priority: `P0`
Size: `M`
Depends on: `MRT-009`

Scope:

- Create the in-memory app stores that power Home, Log, History, and Settings.
- Separate write actions from derived selectors.
- Keep domain state independent of whether the view is 2D or 3D.

Acceptance criteria:

- Stores exist for app hydration, user profile, muscle states, workout history, settings, and transient UI selection.
- Derived selectors exist for:
  - grouped muscle list data
  - region readiness state
  - recent contributors
  - latest workout history
- UI components do not duplicate transformation logic already handled by selectors.
- Store actions are testable without rendering screens.

### MRT-011 - Implement boot hydration, offline-first startup, and failure handling

Priority: `P0`
Size: `M`
Depends on: `MRT-009`, `MRT-010`

Scope:

- Hydrate local state during app launch.
- Ensure Home can render from local data without waiting on network.
- Add boot-time loading, empty, and recovery states.

Acceptance criteria:

- Warm app open reaches a usable Home screen from local data only.
- The app handles first-run, empty-state, and corrupted-state scenarios.
- Network availability is not required to render Home.
- AI config or network failure does not block normal app boot.

### MRT-012 - Implement data export and destructive reset primitives

Priority: `P0`
Size: `M`
Depends on: `MRT-009`, `MRT-010`, `MRT-008`

Scope:

- Create the underlying functions for full JSON export and complete local reset.
- Prepare these actions for use in Settings.

Acceptance criteria:

- Export returns valid versioned JSON for all critical entities.
- Export includes:
  - profile
  - muscle states
  - workout history
  - custom mappings
  - manual adjustments
  - settings
- Reset clears all local user data and reinitializes default app state.
- Destructive reset requires confirmation and is not callable accidentally.

## Epic D: Recovery Engine

### MRT-013 - Implement the core recovery calculation engine

Priority: `P0`
Size: `L`
Depends on: `MRT-005`, `MRT-009`

Scope:

- Implement the fatigue accumulation, time decay, and recovery-percent model.
- Encode intensity multipliers, role weights, thresholds, and category defaults.
- Replace the ambiguous prior readiness-score approach with the clarified model from the product spec.

Acceptance criteria:

- Engine inputs support:
  - sets
  - reps
  - intensity bucket
  - primary and secondary muscles
  - elapsed time
  - manual deltas
- Engine outputs include:
  - `fatiguePool`
  - `recoveryPercent`
  - `statusState`
  - `updatedAt`
- State thresholds map exactly to the launch definitions:
  - `0-24` = `rest`
  - `25-49` = `recovering`
  - `50-79` = `mostly_ready`
  - `80-100` = `ready`
- Domain logic is pure and testable without UI.

### MRT-014 - Implement workout application pipeline

Priority: `P0`
Size: `M`
Depends on: `MRT-013`, `MRT-009`, `MRT-005`

Scope:

- Create the write path that takes a confirmed workout entry and mutates affected muscle states.
- Support primary and secondary muscle weighting.
- Persist both the workout entry and resulting muscle-state changes.

Acceptance criteria:

- Logging a workout updates all impacted muscles in one transaction-like flow.
- The latest workout timestamp is stored for directly affected muscles.
- Primary and secondary muscles affect recovery differently.
- Home screen data refreshes immediately after a successful log.

### MRT-015 - Implement manual adjustment pipeline

Priority: `P0`
Size: `M`
Depends on: `MRT-013`, `MRT-009`

Scope:

- Support user-driven edits from the muscle detail sheet.
- Persist soreness, workload modifier, notes, and optional direct fatigue or day adjustments.
- Record a manual adjustment history entry for explainability.

Acceptance criteria:

- User can change soreness and workload from the detail sheet.
- Manual changes update the selected muscle state immediately.
- Manual adjustments are stored separately enough to appear in History and explanations.
- Manual overrides never get silently discarded by subsequent AI or library resolutions.

### MRT-016 - Implement recovery explanation and contributor summary generation

Priority: `P0`
Size: `M`
Depends on: `MRT-014`, `MRT-015`, `MRT-010`

Scope:

- Generate human-readable explanation data for the detail sheet.
- Surface recent workouts and manual adjustments that contributed to a current state.

Acceptance criteria:

- For any selected muscle or surface region, the app can show:
  - last direct training event
  - last manual edit
  - current soreness and workload modifiers
  - top recent contributing workouts
- Explanation data is selector-driven, not hardcoded into the screen.
- Empty contributor states are handled cleanly.
- The explanation does not imply medical certainty.

### MRT-017 - Add unit tests for the recovery engine

Priority: `P0`
Size: `M`
Depends on: `MRT-013`, `MRT-014`, `MRT-015`, `MRT-016`

Scope:

- Cover the calculation engine, state thresholds, and manual adjustment behavior.

Acceptance criteria:

- Tests cover decay math, threshold mapping, repeated loading, and manual corrections.
- Tests include primary vs secondary muscle impact.
- Tests verify no negative `recoveryPercent` or invalid state transitions.
- Regression tests exist for the explanation-selector inputs.

## Epic E: Onboarding and Home Experience

### MRT-018 - Implement onboarding flow and profile defaults

Priority: `P0`
Size: `M`
Depends on: `MRT-002`, `MRT-003`, `MRT-010`

Scope:

- Build the launch onboarding flow only.
- Collect training frequency, primary goal, experience level, and optional display name.
- Seed default profile values and initial muscle state.

Acceptance criteria:

- First-run users complete onboarding and land on Home.
- V1 onboarding does not expose notification setup or body-model selection.
- All muscles initialize as fully recovered on first run.
- Returning users skip onboarding once profile setup is complete.

### MRT-019 - Implement the 2D body map component

Priority: `P0`
Size: `L`
Depends on: `MRT-003`, `MRT-006`, `MRT-010`

Scope:

- Build the launch-safe 2D interactive body map for front and back views.
- Support region highlight, selection, and readiness-state coloring.
- Carry forward the useful interaction concepts from the HTML mockup into native UI.

Acceptance criteria:

- Front and back views both render launch `surfaceRegion` hotspots.
- Each region reflects the derived readiness state from current store data.
- Tapping a region selects it and surfaces detail-sheet data.
- A selected region has a distinct treatment beyond raw color alone.
- The component remains usable on common phone screen sizes.

### MRT-020 - Implement categorized muscle list and grouped readiness UI

Priority: `P0`
Size: `M`
Depends on: `MRT-005`, `MRT-010`, `MRT-003`

Scope:

- Build the grouped muscle list beneath the body map.
- Support collapsible groups and shared selection state.
- Show readiness color and status text for each row.

Acceptance criteria:

- List groups exist for the launch anatomy categories.
- Each row shows muscle name, status label, and status indicator.
- Selecting a row updates the current Home selection.
- Grouped list data is selector-driven from canonical taxonomy and current state.

### MRT-021 - Implement shared selection model, legend, and front/back toggle

Priority: `P0`
Size: `M`
Depends on: `MRT-019`, `MRT-020`

Scope:

- Wire shared selection between the body map and the list.
- Implement the readiness legend and front/back view toggle.
- Ensure the selection state remains coherent while switching views.

Acceptance criteria:

- Tapping a region highlights the corresponding list items or owning group context.
- Tapping a list row highlights the corresponding surface region.
- Front/back toggle updates the body map while preserving a sensible selection.
- Legend labels match the launch state names exactly.

### MRT-022 - Implement muscle detail bottom sheet

Priority: `P0`
Size: `M`
Depends on: `MRT-015`, `MRT-016`, `MRT-021`

Scope:

- Build the bottom sheet for muscle or surface-region detail.
- Allow the user to review state and make manual corrections.

Acceptance criteria:

- Sheet displays:
  - CSCS name
  - common name
  - recovery percent
  - status label
  - last trained
  - source
  - soreness
  - workload
  - note
  - contributor summary
- Save persists manual changes.
- Reset reverts unsaved edits in the active session.
- The sheet is usable from both body-map and list selection paths.

### MRT-023 - Compose the Home screen and add loading, empty, and error states

Priority: `P0`
Size: `M`
Depends on: `MRT-018`, `MRT-021`, `MRT-022`, `MRT-011`

Scope:

- Assemble the full Home dashboard.
- Add first-run, no-history, and hydration states.
- Keep logging CTA visible and obvious.

Acceptance criteria:

- Home renders correctly after onboarding and after subsequent relaunches.
- Empty-state copy is useful and points users to logging.
- FAB to Log is always visible on Home.
- Home state never depends on a successful AI request.

## Epic F: Exercise Logging and AI Resolution

### MRT-024 - Build the Log Exercise screen UI

Priority: `P0`
Size: `M`
Depends on: `MRT-002`, `MRT-003`

Scope:

- Build the logging screen or modal UI.
- Support exercise input, sets, reps, intensity, optional load, and notes.
- Prepare the layout for source badges and mapping review.

Acceptance criteria:

- User can open Log from the Home FAB and tab navigation.
- Required fields for a basic workout log are present and validated.
- Optional fields do not block submission.
- UI includes space for mapping source, confidence, and manual edits.

### MRT-025 - Implement local exercise search and resolution pipeline

Priority: `P0`
Size: `L`
Depends on: `MRT-007`, `MRT-008`, `MRT-010`, `MRT-024`

Scope:

- Implement normalized search against user custom mappings and bundled library.
- Resolve exercises locally before any AI call.
- Return structured candidates with source metadata.

Acceptance criteria:

- Resolution order is:
  - custom mapping
  - library
  - AI fallback
- Common exercise names resolve locally without network.
- Aliases and normalized matching work for common naming variation.
- Returned candidate objects include source metadata and canonical muscle IDs.

### MRT-026 - Implement AI classification service and response handling

Priority: `P0`
Size: `L`
Depends on: `MRT-004`, `MRT-008`, `MRT-024`

Scope:

- Implement the AI fallback service contract for unresolved exercises.
- Send unresolved exercise text and parse strict JSON responses.
- Support failure-safe behavior when AI is unavailable or malformed.

Acceptance criteria:

- AI is called only after custom and library resolution fail or are insufficient.
- The app rejects malformed, non-JSON, or unknown-muscle responses.
- AI results include:
  - primary muscles
  - secondary muscles
  - intensity
  - exercise category
  - confidence
- If AI fails, the user can still manually choose muscles and save the workout.

### MRT-027 - Implement mapping review, confirmation, and custom override flow

Priority: `P0`
Size: `M`
Depends on: `MRT-025`, `MRT-026`

Scope:

- Let the user review the resolved mapping before saving.
- Surface confidence and source badges.
- Allow user edits that create a new custom mapping.

Acceptance criteria:

- User can accept a suggested mapping as-is.
- User can edit primary and secondary muscles before save.
- Edited mappings can be saved as custom authoritative mappings.
- AI results below the chosen confidence threshold require review before final logging.

### MRT-028 - Persist workout entries and trigger downstream state refresh

Priority: `P0`
Size: `M`
Depends on: `MRT-014`, `MRT-025`, `MRT-027`, `MRT-009`

Scope:

- Complete the full save path from log confirmation to storage and UI update.
- Ensure workout logs, muscle-state changes, and cache updates remain consistent.

Acceptance criteria:

- Saving a log writes the workout entry, mapping cache updates, and muscle-state updates.
- Home reflects the updated readiness state immediately after save.
- Custom mapping confirmations persist for future local resolution.
- User is returned to a sensible post-save state without duplicate submissions.

### MRT-029 - Add tests for resolution pipeline, AI fallback, and log flow

Priority: `P0`
Size: `M`
Depends on: `MRT-025`, `MRT-026`, `MRT-027`, `MRT-028`

Scope:

- Add integration tests for search, library hits, AI fallback, failure handling, and save path.

Acceptance criteria:

- Tests cover:
  - custom mapping hit
  - library hit
  - AI success
  - AI malformed response
  - manual override
  - final save path
- Unknown exercise logging is still possible without AI.
- Common log flows remain under the intended interaction budget in manual QA.
- Regression tests exist for duplicate or conflicting mapping behavior.

## Epic G: History and Settings

### MRT-030 - Implement the History screen and audit trail

Priority: `P0`
Size: `M`
Depends on: `MRT-028`, `MRT-015`, `MRT-010`, `MRT-002`

Scope:

- Build the chronological history view for workout logs and manual changes.
- Support basic filters and read-only detail inspection.

Acceptance criteria:

- History shows workout logs and manual adjustments in time order.
- Each entry surfaces the key metadata relevant to the entry type.
- Filters exist for at least muscle group and date range.
- Tapping an entry opens a read-only detail view or detail state.

### MRT-031 - Implement the Settings screen and profile editing

Priority: `P0`
Size: `M`
Depends on: `MRT-018`, `MRT-010`, `MRT-002`

Scope:

- Build Settings sections for profile, training defaults, recovery defaults, and app info.
- Allow editing of launch profile fields.

Acceptance criteria:

- User can edit display name, experience level, and training frequency.
- Recovery defaults or preset controls are surfaced in a launch-safe way.
- About section includes version and credits placeholders.
- Settings read and write through the shared store and repositories.

### MRT-032 - Wire export and reset into the Settings UI

Priority: `P0`
Size: `S`
Depends on: `MRT-012`, `MRT-031`

Scope:

- Expose export JSON and clear-all-data actions from Settings.
- Add confirmation and result states.

Acceptance criteria:

- Export can be triggered from Settings and returns the full payload.
- Clear-all-data flow requires explicit confirmation.
- After reset, the app returns to a first-run state.
- Export and reset failures are surfaced cleanly.

## Epic H: 3D Neutral Body Shell

### MRT-033 - Prepare the current Blender asset for mobile use

Priority: `P1`
Size: `M`
Depends on: none

Scope:

- Convert `assets/Human Model/human_model.blend` into a mobile-ready export path.
- Preserve the neutral shell role defined in the spec.
- Do not assume the asset is already segmented into muscles.

Acceptance criteria:

- A `.glb` export path exists from the current Blender source.
- Exported model has predictable orientation and scale.
- Fixed front and back camera framing values are documented.
- Asset notes clearly state that the model is a shell, not a per-muscle mesh.

### MRT-034 - Implement the 3D shell viewer with fixed camera states

Priority: `P1`
Size: `L`
Depends on: `MRT-033`, `MRT-003`

Scope:

- Render the neutral body shell in-app using the chosen 3D approach.
- Support fixed front and back views only for V1.
- Keep the component optional and isolated from domain logic.

Acceptance criteria:

- The 3D shell renders on supported devices.
- Front and back camera states match the Home toggle.
- If the 3D layer fails to initialize, the app still works through the 2D map.
- The component does not own or duplicate recovery logic.

### MRT-035 - Integrate the 3D shell into Home with graceful fallback behavior

Priority: `P1`
Size: `M`
Depends on: `MRT-023`, `MRT-034`

Scope:

- Place the 3D shell into the Home screen without breaking the primary 2D interaction path.
- Keep the 2D map available as the reliable launch interaction layer.

Acceptance criteria:

- Home can show the neutral 3D shell in the intended body-visualization area.
- Front/back toggle stays synchronized between 3D and 2D presentation modes.
- The app can disable or hide 3D on devices where performance or compatibility is insufficient.
- The product remains fully usable if only the 2D map is available.

## Epic I: Hardening, Accessibility, and Release Readiness

### MRT-036 - Performance and reliability hardening

Priority: `P0`
Size: `M`
Depends on: `MRT-023`, `MRT-028`, `MRT-035`

Scope:

- Validate launch performance and fallback behavior.
- Remove obvious bottlenecks in hydration, Home rendering, and log-save flow.

Acceptance criteria:

- Warm open to usable Home is within target on agreed test devices.
- Common exercise logging remains responsive and does not block on nonessential work.
- 3D fallback behavior is deterministic and does not leave Home in a broken intermediate state.
- No required network round trip exists for boot or local exercise logging.

### MRT-037 - Accessibility and state-communication pass

Priority: `P0`
Size: `M`
Depends on: `MRT-023`, `MRT-024`, `MRT-030`, `MRT-031`, `MRT-035`

Scope:

- Ensure the launch app does not rely on color alone.
- Improve contrast, tap targets, text scaling, and semantic labels.

Acceptance criteria:

- Home, Log, History, and Settings support minimum tap target sizing.
- Recovery state is always readable through text labels, not just color.
- Critical controls and list items have accessible labels.
- The app remains legible under larger font settings in common user flows.

### MRT-038 - Beta readiness, mapping review, and release checklist

Priority: `P0`
Size: `M`
Depends on: all `P0` launch tickets

Scope:

- Prepare the app for controlled beta testing.
- Review seeded exercise mappings and recovery defaults for plausibility.
- Create a final launch checklist.

Acceptance criteria:

- A beta checklist exists for:
  - install and boot
  - onboarding
  - Home
  - logging
  - AI fallback
  - offline behavior
  - history
  - settings
  - export and reset
- Seeded mappings are reviewed by a knowledgeable fitness reviewer or explicitly marked as provisional.
- Known launch limitations are documented clearly.
- Final go/no-go blockers are listed before release.

## Recommended sprint grouping

### Sprint 1

- `MRT-001`
- `MRT-002`
- `MRT-003`
- `MRT-004`
- `MRT-005`
- `MRT-006`
- `MRT-009`
- `MRT-010`

Goal:

- running app shell
- stable architecture
- canonical data model
- local persistence foundation

### Sprint 2

- `MRT-007`
- `MRT-008`
- `MRT-011`
- `MRT-012`
- `MRT-013`
- `MRT-014`
- `MRT-015`
- `MRT-016`
- `MRT-017`

Goal:

- trusted domain core
- seeded exercise data
- recovery engine and mutation pipelines

### Sprint 3

- `MRT-018`
- `MRT-019`
- `MRT-020`
- `MRT-021`
- `MRT-022`
- `MRT-023`

Goal:

- fully functional Home experience with manual editing

### Sprint 4

- `MRT-024`
- `MRT-025`
- `MRT-026`
- `MRT-027`
- `MRT-028`
- `MRT-029`

Goal:

- complete workout logging flow with AI fallback

### Sprint 5

- `MRT-030`
- `MRT-031`
- `MRT-032`
- `MRT-033`
- `MRT-034`
- `MRT-035`

Goal:

- complete supporting screens
- neutral 3D shell integration

### Sprint 6

- `MRT-036`
- `MRT-037`
- `MRT-038`

Goal:

- performance
- accessibility
- beta readiness

## Highest-risk tickets

These should be monitored closely because they can distort schedule or quality if they slip:

- `MRT-007` exercise library seeding
- `MRT-013` recovery engine tuning
- `MRT-019` 2D body map interaction quality
- `MRT-026` AI response handling and security
- `MRT-033` and `MRT-034` neutral 3D shell integration
- `MRT-036` performance hardening

## Recommended next step

Convert this file into your issue tracker with these fields on every ticket:

- ID
- title
- epic
- priority
- estimate
- dependency list
- acceptance criteria

After that, the next artifact should be a screen-by-screen wireframe and state spec so the Home, Log, and detail-sheet flows are locked before implementation starts.
