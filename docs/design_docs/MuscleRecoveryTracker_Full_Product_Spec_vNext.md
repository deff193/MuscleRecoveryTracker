# Muscle Recovery Tracker

Full Product Design Spec vNext

Date: 2026-04-03
Status: Working draft replacing prior v1.1 design notes and mockup assumptions
Primary platform: iOS and Android
Recommended stack: React Native + Expo + TypeScript

## 1. Purpose

Muscle Recovery Tracker is a mobile-first training readiness app for lifters, athletes, and general fitness users who want a fast answer to one question:

"What can I train today without overloading muscles that are still recovering?"

The product uses a body-based visual interface, but its core value is not the 3D model itself. The core value is a trustworthy local-first decision system that turns workout history, overlap, elapsed time, and user feedback into a simple readiness signal.

The main loop is:

1. Log an exercise quickly.
2. Map that exercise to muscles with local data first, LLM fallback only when needed.
3. Update fatigue and recovery.
4. Show what is ready, what is borderline, and what should rest.
5. Let the user correct the model at any time.

## 2. Product Goals

### Primary goals

- Give the user a useful readiness view in under 5 seconds after opening the app.
- Make common workout logging take under 10 seconds.
- Keep V1 fully useful offline for viewing, editing, and logging known exercises.
- Make the system explainable enough that users trust it.
- Use the existing 3D asset in a realistic way without making the product depend on a segmented anatomical mesh that does not exist yet.

### Secondary goals

- Build a clean path to richer exercise coverage, better analytics, and optional AI assistance later.
- Keep the architecture ready for optional cloud sync without requiring accounts in V1.
- Preserve a premium visual feel while still shipping a resilient fallback path.

## 3. Non-Goals and Guardrails

### V1 non-goals

- No diagnosis, injury detection, rehab prescribing, or medical advice.
- No coaching chat as a launch requirement.
- No social feed, workout programming engine, or community layer.
- No mandatory user account.
- No dependence on network connectivity for core product value.

### Product guardrails

- The app estimates training readiness. It does not claim clinical accuracy.
- Manual user edits always override automated estimates.
- The user must be able to log and correct state even if the LLM is unavailable.
- Color cannot be the only way state is communicated.

## 4. Target Users

### Core audience

- Recreational lifters who train 3 to 6 days per week.
- Intermediate and advanced gym users managing split overlap.
- Athletes doing resistance training in addition to sport practice.

### Secondary audience

- Beginners who want a simpler recovery signal than a full training log.
- Coaches using the app for quick personal tracking.

### Not the primary audience in V1

- Physical therapy and injury rehab patients.
- Clinical users who require validated medical interpretation.

## 5. Key Product Decisions

These decisions sharpen gaps in the prior documents and should be treated as the current recommendation.

1. V1 should ship as a local-first readiness tracker, not as a medical recovery app.
2. V1 should use the current `assets/Human Model/human_model.blend` asset as a neutral body shell and presentation layer, not as a per-muscle interactive mesh.
3. V1 body interaction should rely on a synchronized 2D muscle map, categorized list, and optional 3D shell selection overlays.
4. Multi-model body selection should be hidden or deferred until more than one production-ready body asset exists.
5. Notification preference should not appear in onboarding until reminders actually ship.
6. The existing "readinessScore" naming should be replaced with clearer internal and user-facing terms:
   - `fatiguePool`: internal accumulated strain value
   - `recoveryPercent`: user-facing 0 to 100 recovered state
   - `statusState`: `rest`, `recovering`, `mostly_ready`, `ready`
7. The launch product should focus on trust and clarity over excessive anatomy detail in the main view.

## 6. Release Scope

### Launch scope: V1

- Onboarding with basic profile and training context
- Home dashboard with body view, front/back toggle, legend, muscle list, and detail sheet
- Local-first exercise logging with:
  - custom mapping cache
  - bundled exercise library
  - optional LLM fallback for unknown exercises
- Recovery engine with time decay, overlap weighting, and manual corrections
- History screen for workouts and manual edits
- Settings screen with export and reset
- Full offline use for known exercises and all existing data
- 2D fallback path that is always available

### Near-term scope: V1.1

- Favorite exercises
- Better history filters
- Additional readiness explanation UI
- Reminders and notifications
- Expanded exercise library

### Later scope: V2+

- Freeform note parsing
- Conversational recovery coach
- Optional cloud sync and accounts
- Trend charts and analytics
- Additional body assets and more granular 3D interaction

## 7. Core User Experience

### 7.1 Main user stories

- As a user, I can open the app and instantly see which muscle groups are safe to train.
- As a user, I can tap a body region or a list item and understand why that area is marked as recovered or fatigued.
- As a user, I can log a common exercise without waiting on an AI call.
- As a user, I can correct the app when my soreness or effort did not match the default estimate.
- As a user, I can still use the app when offline.

### 7.2 Onboarding

### Goal

Collect only the information needed to seed defaults and personalize the initial experience.

### Launch flow

1. Welcome
   - App name
   - one-line value proposition
   - CTA: `Get Started`
2. Training context
   - training frequency: 1 to 7 days per week
   - primary goal: strength, hypertrophy, endurance, general fitness
   - experience level: beginner, intermediate, advanced
3. Optional profile setup
   - display name optional
4. Finish
   - land on Home
   - all muscles begin fully recovered

### Deferred onboarding items

- Notification preference
- Body model selection if only one asset ships
- Account creation

### 7.3 Home screen

The Home screen is the product. It must answer the training-readiness question immediately.

### Required layout

- Header with app name and date
- Front/back toggle
- Body visualization area
- Readiness legend
- Scrollable categorized muscle list
- Persistent FAB for logging
- Bottom tab bar with Home, Log, History, Settings

### Required behavior

- Selecting a region in the body view highlights the matching list item.
- Selecting a list item highlights the matching body region.
- Only one region is selected at a time.
- Tapping a selection opens a bottom sheet with detail and controls.
- State labels are always shown alongside color:
  - Ready
  - Mostly ready
  - Recovering
  - Rest

### Detail sheet contents

- CSCS muscle name
- common name
- recovery percent
- status label
- last trained timestamp
- source of latest update
- soreness slider
- workload slider
- optional note
- save and reset
- short "Why this state?" explanation with recent contributing workouts

### 7.4 Log Exercise screen

This is the highest-frequency input screen. It needs speed, trust, and clear source attribution.

### Required fields

- exercise name input with search and typeahead
- sets
- reps
- intensity bucket or effort selector
- optional load
- optional notes

### Resolution pipeline

1. Check user custom mappings.
2. Check local bundled exercise library.
3. If still unresolved, optionally call LLM fallback.
4. Show suggested muscles and source.
5. Let the user confirm or edit before saving.
6. Cache confirmed mapping for future use.

### Required UX details

- Source labels: `Custom`, `Library`, `AI`, `Manual`
- Confidence only shown when AI was used
- If AI confidence is low or conflicts with local data, require confirmation
- Manual edit creates or updates a user-owned mapping

### 7.5 History screen

### Purpose

Provide an audit trail of workouts and manual changes so the recovery state feels accountable rather than arbitrary.

### Required features

- Chronological list
- Each entry shows:
  - exercise name or manual adjustment label
  - date and time
  - affected muscle chips
  - sets x reps and intensity when relevant
  - visual indicator for manual overrides
- Filters:
  - date range
  - muscle group
  - source type
- Read-only detail view for past entries

### 7.6 Settings screen

### Required sections

- Profile
- Training defaults
- Recovery defaults
- Data management
- About

### Required controls

- display name optional
- experience level
- training days per week
- default recovery presets
- units if load tracking is enabled
- export data as JSON
- clear all data
- credits and license attribution

## 8. Recovery Model

### 8.1 Terminology cleanup

The prior docs mixed "readiness" with a score where higher values meant more strain. That is hard to implement and harder to explain.

Use this model instead:

- `fatiguePool`: internal accumulated strain value; higher is worse
- `recoveryPercent`: user-facing percent; higher is better
- `statusState`: discrete label derived from `recoveryPercent`

### 8.2 Status thresholds

- `0-24`: `rest`
- `25-49`: `recovering`
- `50-79`: `mostly_ready`
- `80-100`: `ready`

These thresholds can be tuned during beta, but the naming direction should stay fixed.

### 8.3 Stimulus formula

Recommended V1 formula:

```text
stimulusLoad = sets * reps * intensityMultiplier
muscleImpact = stimulusLoad * roleWeight * overlapWeight
decayedFatigue = fatiguePool * e^(-recoveryRate * elapsedHours)
newFatiguePool = decayedFatigue + muscleImpact + manualDelta
recoveryPercent = clamp(100 - ((newFatiguePool / muscleThreshold) * 100), 0, 100)
```

### Default multipliers

- intensityMultiplier
  - low: `0.75`
  - moderate: `1.0`
  - high: `1.25`
- roleWeight
  - primary: `1.0`
  - secondary: `0.55`
  - stabilizer: `0.25`

### Manual correction inputs

- soreness slider influences `manualDelta`
- workload slider influences `manualDelta`
- optional manual add/remove day control directly changes `fatiguePool` or `recoveryRate`

### 8.4 Category defaults

- Large compound regions: slower decay, higher threshold
- Medium compound regions: moderate decay, medium-high threshold
- Isolation-heavy regions: faster decay, medium threshold
- Core and stabilizers: fast decay, lower threshold

### Launch recommendation

Ship with category presets first, then tune per-muscle values during beta instead of pretending the starting numbers are scientifically exact.

### 8.5 Explainability requirement

Every muscle detail sheet should be able to explain:

- last direct training event
- last manual change
- current soreness/workload modifiers
- top contributing exercises over the last 72 hours

If the app cannot explain a state, users will stop trusting it.

## 9. Muscle Taxonomy and Visualization Scope

### 9.1 Source-of-truth taxonomy

The app should keep CSCS-style naming as the canonical muscle taxonomy used by storage, exercise mapping, and detail views.

Canonical tracked muscles:

- Chest: `pec_major_upper`, `pec_major_lower`, `pec_minor`
- Shoulders: `delt_anterior`, `delt_medial`, `delt_posterior`, `rotator_cuff`
- Arms: `biceps_long`, `biceps_short`, `brachialis`, `brachioradialis`, `triceps_long`, `triceps_lateral`, `triceps_medial`, `wrist_flexors`, `wrist_extensors`
- Back: `lats`, `traps_upper`, `traps_mid`, `traps_lower`, `rhomboid_major`, `rhomboid_minor`, `teres_major`, `teres_minor`, `infraspinatus`
- Spinal: `erector_spinae`, `multifidus`
- Core: `rectus_abdominis`, `oblique_external`, `oblique_internal`, `transverse_abdominis`
- Hips and glutes: `glute_max`, `glute_med`, `glute_min`, `hip_flexors`, `piriformis`
- Legs: `quad_rectus`, `quad_vl`, `quad_vm`, `quad_vi`, `hamstring_bf_long`, `hamstring_bf_short`, `hamstring_semi_t`, `hamstring_semi_m`, `adductors`, `tfl`, `gastroc_medial`, `gastroc_lateral`, `soleus`, `tibialis_anterior`

### 9.2 Surface regions vs tracked muscles

This distinction is necessary.

The launch interface should not try to render every tracked muscle as a unique visible region on the current model. That would create a brittle implementation with poor visual clarity.

Instead:

- Tracked muscles remain the data-level source of truth.
- The Home screen uses a smaller set of `surfaceRegions`.
- Each `surfaceRegion` maps to one or more tracked muscles.
- The visible status for a region is derived from the worst or weighted-average member muscle.

### Recommended launch surface regions

- chest_upper
- chest_lower
- front_delts
- side_delts
- rear_delts
- biceps
- triceps
- forearms_front
- forearms_back
- upper_traps
- lats
- mid_back
- lower_back
- abs
- obliques
- glutes
- hip_flexors
- quads
- adductors
- hamstrings
- calves
- shins

This is realistic for the current asset and still detailed enough to be useful.

### 9.3 Muscle list behavior

The muscle list can remain more detailed than the visible body regions. When a user taps a broad body region, the detail sheet can show the mapped tracked muscles inside that region.

Example:

- tapping `quads` may surface:
  - `quad_rectus`
  - `quad_vl`
  - `quad_vm`
  - `quad_vi`

## 10. 3D and Body Map Strategy

### 10.1 Current asset assessment

The existing asset at `assets/Human Model/human_model.blend` appears, based on the included screenshots, to be a simple neutral full-body mesh. It is suitable as:

- a polished body shell
- a framing/reference model
- a front/back visual anchor

It is not yet suitable as:

- a fully segmented per-muscle selectable mesh
- a per-muscle recolor model
- a direct source of CSCS muscle region IDs

That gap needs to be explicit in the spec.

### 10.2 Recommended launch use of the existing asset

Use the current model in V1 as a neutral 3D shell behind or alongside the interactive layer.

### Recommended behavior

- Keep the shell grayscale by default.
- Support fixed front and back camera states.
- Show selection through overlays, outlines, ghosted region highlights, or synchronized 2D hotspots.
- If 3D performance or implementation slips, the product remains fully usable through the 2D SVG body map and muscle list.

### 10.3 Required launch fallback

The existing 2D body map concept from `docs/design_docs/muscle_recovery_tracker_mockup.html` should be treated as a launch-safe interaction path, not as a backup afterthought.

If the 3D layer misses the performance budget, the 2D map can remain primary in V1 and the 3D shell can be decorative or deferred.

### 10.4 Asset pipeline for future deeper 3D interaction

Before per-muscle 3D interaction is promised, the asset pipeline must support:

- export to `.glb`
- named region meshes or invisible proxy hit meshes
- predictable front/back camera framing
- lightweight materials for mobile
- a clear mapping from mesh names to `surfaceRegion` IDs

### Recommended Blender tasks

1. Keep the visible body shell as one clean mesh.
2. Create low-poly invisible proxy meshes for each `surfaceRegion`.
3. Name each proxy mesh using the launch `surfaceRegion` IDs.
4. Export shell plus proxies as one `.glb`.
5. Use the proxies for hit testing and state overlays.

This is the cleanest way to use the current model without needing a fully anatomical segmentation pass.

### 10.5 Performance targets

- Home screen interactive in under 1.5 seconds on a mid-range phone
- 3D scene load in under 1.0 second after warm start
- Fallback to 2D if the renderer misses budget or fails to initialize
- No frame drops during front/back toggle on target devices

## 11. Exercise Resolution and AI

### 11.1 Local-first rule

Common exercise resolution should happen locally. AI is a fallback, not the primary engine.

### Resolution order

1. User custom mappings
2. Bundled exercise library
3. LLM fallback
4. Manual editing by user

### 11.2 Launch library target

The bundled exercise library should cover roughly 200 to 300 common gym movements before launch.

This should include:

- squat patterns
- hinge patterns
- presses
- pulls
- lunges and split squats
- common machine movements
- basic arm and calf isolation work
- common core movements

### 11.3 AI response contract

When AI is used, the result must be strict JSON:

```json
{
  "primary_muscles": ["quad_rectus"],
  "secondary_muscles": ["glute_max", "adductors"],
  "intensity": "moderate",
  "exercise_category": "compound lower",
  "confidence": 0.86
}
```

### Launch rules

- Reject non-JSON responses.
- Reject unknown muscle IDs.
- Require user confirmation if confidence is below `0.70`.
- Never let an AI response silently override a user custom mapping.

### 11.4 Failure handling

If AI is unavailable:

- let the user manually choose muscles
- save the manual mapping if they confirm it
- continue logging without blocking the workout entry

### 11.5 Security

If AI ships in production, the API key should be proxied through a backend service. It should not live directly in the client app.

## 12. Data Architecture

### 12.1 Storage strategy

### Launch

- AsyncStorage for local persistence
- bundled JSON for exercise library
- local cache for resolved mappings

### Upgrade path

- SQLite once history filtering or analytics become too heavy for flat JSON
- optional cloud sync later

### 12.2 Core entities

### UserProfile

```ts
type UserProfile = {
  id: string;
  displayName?: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  trainingDaysPerWeek: number;
  primaryGoal: "strength" | "hypertrophy" | "endurance" | "general_fitness";
  createdAt: string;
};
```

### MuscleState

```ts
type MuscleState = {
  muscleId: string;
  surfaceRegionId?: string;
  fatiguePool: number;
  recoveryPercent: number;
  statusState: "rest" | "recovering" | "mostly_ready" | "ready";
  soreness: number;
  workloadModifier: number;
  recoveryRate: number;
  muscleThreshold: number;
  lastDirectTrainAt?: string;
  lastDecayAt: string;
  updatedAt: string;
  source: "log" | "manual";
  note?: string;
};
```

### WorkoutEntry

```ts
type WorkoutEntry = {
  id: string;
  exerciseName: string;
  resolutionSource: "custom" | "library" | "ai" | "manual";
  primaryMuscles: string[];
  secondaryMuscles: string[];
  sets: number;
  reps: number | string;
  load?: number;
  intensity: "low" | "moderate" | "high";
  stimulusLoad: number;
  createdAt: string;
  note?: string;
};
```

### ExerciseMappingCache

```ts
type ExerciseMappingCache = {
  exerciseKey: string;
  displayName: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  intensity: "low" | "moderate" | "high";
  sourceType: "library" | "ai" | "custom";
  isCustom: boolean;
  confidence?: number;
  cachedAt: string;
};
```

### ManualAdjustmentEntry

```ts
type ManualAdjustmentEntry = {
  id: string;
  muscleId: string;
  soreness: number;
  workloadModifier: number;
  deltaFatigue?: number;
  note?: string;
  createdAt: string;
};
```

### 12.3 Export format

The app must export all user-owned data as JSON. That includes:

- profile
- muscle states
- workout history
- custom mappings
- manual adjustments
- app settings

## 13. Design System Direction

The HTML mockup already establishes a strong direction. Keep that direction, but make it more intentional and more accessible.

### Visual direction

- dark anatomical dashboard
- restrained grayscale shell with bright recovery states
- clear emphasis on readiness color and state labels
- compact, premium mobile layout

### Color tokens

- ready: `#27AE60`
- mostly ready: `#F1C40F`
- recovering: `#E67E22`
- rest: `#E74C3C`
- background: deep graphite or blue-black
- selected accent: a distinct accent color that is not reused for recovery state

### Accessibility requirements

- state must be communicated by text, not only color
- minimum tap target `44 x 44`
- sufficient contrast in all state chips and labels
- support dynamic text sizing
- provide non-color indicator options later such as icons or patterns

## 14. Technical Architecture

### Recommended stack

- React Native + Expo + TypeScript
- React Navigation
- Zustand
- AsyncStorage
- Reanimated
- WebView-backed Three.js only if needed for the 3D shell

### Architectural rule

The recovery engine, storage, taxonomy, and logging logic must not depend on whether the current body layer is 2D or 3D.

That separation is important because the visualization will evolve faster than the core decision model.

### Suggested module boundaries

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

## 15. Privacy, Offline, and Reliability

### Privacy

- V1 stores all user data locally.
- No account is required.
- Export is user-initiated only.
- Personal note content should never be sent to analytics by default.

### Offline behavior

Offline must support:

- opening the app
- viewing current readiness
- editing muscle states
- logging known exercises
- viewing history
- exporting data

Offline may disable:

- unknown exercise AI resolution

### Reliability requirements

- app state survives force-close and device restart
- no required network round trip to show Home
- corrupted AI responses cannot block manual logging

## 16. Metrics and Acceptance Criteria

### Product metrics

- warm open to usable Home screen: under 2 seconds
- common exercise resolution from local data: at least 90 percent for beta users
- average common log flow duration: under 10 seconds
- percentage of sessions completed without network: meaningful and supported
- manual override rate tracked to tune thresholds and defaults

### Launch acceptance criteria

- user can log a known exercise offline
- user can manually log an unknown exercise without AI
- user can inspect and edit at least one muscle or surface region from Home
- app explains recent contributors for a fatigued region
- export produces valid JSON with all critical entities

## 17. Testing and Validation

### Required test coverage

- unit tests for decay logic
- unit tests for threshold mapping
- unit tests for overlap weighting
- parser tests for AI JSON handling
- integration tests for log -> state update -> Home refresh
- persistence tests across relaunch

### Human validation plan

- review default exercise mappings with a qualified strength coach or CSCS-informed reviewer
- run closed beta with lifters using common split patterns
- collect cases where the recovery signal clearly felt wrong
- tune thresholds and defaults before broad release

## 18. Risks and Mitigations

### Risk: 3D asset mismatch

The current model is not segmented by muscle.

Mitigation:

- use it as a shell
- interact through 2D and proxy regions
- keep 3D optional

### Risk: overpromising scientific precision

Mitigation:

- position the model as a readiness estimate
- show contributing factors
- allow manual override everywhere

### Risk: AI inconsistency

Mitigation:

- local-first library
- strict JSON contract
- confidence threshold
- manual confirmation

### Risk: history and filtering complexity

Mitigation:

- launch with AsyncStorage
- plan SQLite migration once volume grows

## 19. Roadmap

### Phase 1: Foundation

- app scaffold
- taxonomy
- recovery engine
- local storage
- 2D body map and muscle list

### Phase 2: Core UX

- Home dashboard
- detail sheet
- manual adjustments
- history basics

### Phase 3: Logging

- exercise search
- local exercise library
- cache
- AI fallback

### Phase 4: Asset integration and polish

- current 3D shell integration
- front/back transitions
- performance fallback behavior
- accessibility improvements

### Phase 5: Post-launch

- notifications
- favorites
- analytics
- cloud sync
- coaching features

## 20. Recommended Open Questions

These are the questions that still need owner decisions.

1. Should V1 ship with AI fallback enabled at launch, or should the first release be fully local-only?
2. Do we want to ship one neutral body shell first, or wait until multiple body assets exist?
3. How many exercises must the bundled library cover before the product is acceptable?
4. Do we want load tracking in the launch UI, or keep it as an optional hidden field?
5. Who will review the initial exercise-to-muscle mappings for plausibility?
6. Are we explicitly positioning this as a general fitness readiness app rather than a rehab tool?

## 21. Recommended Next Artifact

The next document should be a build-ready technical spec with:

- screen-by-screen wireframes
- exact entity JSON examples
- `surfaceRegion` mapping table
- seeded exercise library format
- state store design
- implementation tickets by phase
