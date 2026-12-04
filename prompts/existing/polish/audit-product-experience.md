## Context

You are auditing an existing, already-built product — its actual screens, user flows, components, state management, copy, styling, and backend-to-UI boundaries. Even when features work in happy-path demos, products often feel sluggish, confusing, fragile, or inconsistent in real use because small interaction, latency, copy, and system-boundary details were never evaluated together.

This audit uses a structured 8-part vocabulary of 57 product and craft concepts (plus 6 system behaviors that leak into the UI) so you can name what is wrong precisely and recommend targeted fixes.

The rules in **Guardrails** are binding throughout the entire audit.

## Goal

Audit the product end to end across responsiveness, motion, navigation, error tolerance, visual stability, copy, product judgment, and system-to-UI leaks, then produce a prioritized, evidence-backed improvement plan.

## Inputs

This prompt is self-contained — discover the product's routes, core user flows, UI components, stylesheets, copy, state handling, and data-fetching/API boundaries directly from the repository (and a running instance if available).

## Instructions

First, map the product's primary user flows (onboarding/first-run, core daily tasks, destructive/recovery actions, and error/edge states). Then audit the codebase and UI systematically across steps 1–8, recording concrete evidence (file paths, symbols, components, or observed screens) for every finding.

### 1. Responsiveness and perceived speed

Evaluate how fast the product feels, not just raw backend timing:

- **Perceived latency**: Check where users wait without immediate feedback.
- **Response time limits & Doherty threshold**: Flag interactions that take >100 ms without instant visual acknowledgment or >400 ms without progress indication.
- **Optimistic UI**: Identify low-risk mutations (toggles, likes, inline edits, reordering) that block on round-trips instead of updating optimistically with rollback on failure.
- **Skeleton screen**: Check whether loading states preserve layout geometry with skeletons rather than jarring blank screens or generic spinners.
- **Stale-while-revalidate**: Check whether cached/previously viewed data renders immediately while refreshing in the background.
- **Prefetch on intent**: Check whether likely next routes or data are prefetched on hover, focus, or navigation intent.
- **Animate the result, not the wait**: Flag long or distracting loading animations where effort should go into showing or transitioning into real content.

### 2. Motion

Audit animations and transitions for restraint, physics, and accessibility:

- **Frequency-gated motion**: Flag high-frequency or repetitive actions (typing, list scrolling, rapid toggles) that trigger heavy animations every time.
- **Ease-out vs ease-in**: Check whether entrances/responses use crisp ease-out curves and exits use ease-in, rather than sluggish linear or symmetric easing.
- **Interruptible animation**: Check whether animations and transitions can be interrupted or reversed mid-flight when a user clicks or navigates again.
- **Spatial continuity / transform-origin**: Check whether drawers, popovers, modals, and shared elements expand from and return to their trigger origin so users keep spatial context.
- **Rubber-banding**: Check scroll boundaries, drags, and overscroll interactions for natural resistance instead of dead stops or glitches.
- **Reduced motion**: Verify `prefers-reduced-motion` is respected across CSS animations, transitions, and JS-driven motion.
- **Hitstop / juice**: Note where key moments of completion or physical feedback lack subtle, tasteful micro-feedback (or overdo it).

### 3. Information and navigation

Audit how users orient themselves, decide, and move through the product:

- **Progressive disclosure**: Flag screens that dump advanced settings, rare options, or dense configuration upfront instead of revealing complexity on demand.
- **Information scent**: Check whether links, nav items, tabs, and triggers clearly signal where they lead before clicking.
- **Affordance / signifier**: Check whether interactive elements clearly look clickable, draggable, editable, or disabled (and non-interactive elements do not).
- **Recognition over recall**: Flag flows that force users to remember IDs, syntax, prior steps, or hidden shortcuts instead of showing options in context.
- **Hick's law**: Flag menus, toolbars, or decision points overloaded with too many competing choices at once.
- **Fitts's law**: Check whether primary actions are adequately sized and placed near the user's focus, and destructive actions are appropriately distanced.
- **Jakob's law**: Flag unconventional patterns that break standard platform/web conventions without a strong payoff.
- **Mental model**: Check where the UI mirrors internal database tables or implementation concepts instead of how users think about their work.
- **Empty state**: Inspect zero-data, zero-search-result, and first-run states — do they explain what belongs there and offer a clear next action?
- **Keyboard-first / command palette**: Check keyboard navigation, shortcuts, focus management, and whether power users have fast command/jump access where appropriate.

### 4. Error tolerance and trust

Audit how the product prevents mistakes and protects user work:

- **Undo over confirm**: Flag annoying "Are you sure?" modals on reversible actions that should execute immediately with an undo affordance instead.
- **Poka-yoke**: Check whether forms, inputs, and workflows prevent invalid states structurally (constraints, smart selectors, disabled invalid combinations) rather than failing after submission.
- **Error prevention / recovery**: Check whether error messages explain what happened in plain language and provide a direct path to recover without re-entering data.
- **Complete state coverage**: Verify every interactive view and async flow handles default, hover, focus, active, disabled, loading, empty, partial, and error states.
- **Graceful degradation**: Check what happens when network requests fail, third-party services time out, or optional capabilities are unavailable.
- **Idempotency**: Check whether double-clicks, retries, or refreshes on submits, payments, or mutations can create duplicates or corrupt state.
- **Autosave / no lost work**: Check forms, editors, and multi-step flows for draft persistence across accidental navigation, refresh, or session expiry.
- **Local-first**: Identify interactions that unnecessarily block on server availability when local state or offline-tolerant sync could keep the user moving.

### 5. Visual consistency and stability

Audit layout stability, alignment, hierarchy, and visual craft:

- **Layout shift (CLS)**: Flag late-loading images, async banners, injected badges, or font swaps that push content around after initial paint.
- **Stable identity**: Check whether lists, keys, and stateful items preserve identity across updates, sorting, and filtering without flickering or losing focus/scroll position.
- **Visual hierarchy**: Check whether primary, secondary, and tertiary actions and content levels are immediately distinguishable at a glance.
- **Design tokens**: Check for hard-coded colors, spacing, radii, shadows, or typography drifting from shared tokens/theme values.
- **Optical alignment**: Flag icons, text baselines, badges, and buttons that are mathematically centered but look visually off-balance.
- **Concentric radius**: Check nested rounded containers (cards inside cards, buttons inside modals, inputs inside toolbars) for matching concentric corner radii.
- **Tabular numerals**: Check numeric columns, counters, timers, and prices for `tabular-nums` so digits do not jitter as values change.
- **Information density**: Flag screens that are either sparse and wasteful of viewport space or cramped without breathing room.

### 6. Copy

Audit every user-facing string — labels, buttons, empty states, tooltips, and errors:

- **Microcopy**: Check helper text, hints, placeholders, and status messages for clarity, specificity, and tone.
- **Verb-first labels**: Check buttons, menu items, and CTAs — replace vague nouns or generic "OK"/"Submit" with specific verb-first labels (e.g., "Save changes", "Export CSV").
- **One verb per action**: Flag inconsistent terminology where the same action is called different names across screens (e.g., "Remove", "Delete", "Archive", "Discard").
- **Let the layout explain**: Flag walls of explanatory prose or tooltips compensating for an unclear layout or missing affordance.
- **Front-loading**: Check headings, notifications, and error messages to ensure the key outcome or action comes first rather than buried at the end.

### 7. Product judgment

Step back and evaluate the product's overall coherence and value delivery:

- **Job to be done**: Identify the core job users hire this product to do and flag flows that add steps unrelated to that job.
- **Time to value / aha moment**: Trace first-time onboarding from entry to the first meaningful outcome — where is value delayed by setup walls or unnecessary gates?
- **Pit of success**: Check whether the default path naturally guides users toward good outcomes without needing documentation.
- **Sensible defaults**: Audit initial settings, filters, views, and configurations — do they work well out of the box for most users?
- **Escape hatch**: Check whether opinionated automation or guided flows still allow users to override, export, inspect raw state, or exit cleanly.
- **Low floor, high ceiling**: Check whether beginners can succeed immediately while advanced users can reach deeper power without cluttering the base experience.
- **Paper cuts**: Collect small, recurring annoyances (extra clicks, lost focus, truncated labels, awkward scrolling) that individually look minor but compound daily.
- **Friction log**: Walk through the top 2–3 core flows step by step and log every point of hesitation, confusion, or wasted effort.
- **Kano model (delighter)**: Distinguish missing table-stakes basics from high-leverage delighters worth investing in.
- **Peak-end rule**: Inspect the emotional peak of core workflows and how flows end (completion states, confirmations, redirects) — do they feel intentional and rewarding?
- **Dogfooding**: Note anything that would immediately frustrate a team member using the product daily for real work.

### 8. System words that leak into the UI

Audit backend, distributed-system, and async behaviors that surface as broken or confusing user experiences:

- **Race condition / last-write-wins**: Check search-as-you-type, tab switches, concurrent edits, and multi-tab state for out-of-order responses overwriting newer state.
- **Debounce / throttle**: Check rapid user inputs, resize/scroll handlers, and live filters for missing or poorly tuned debouncing/throttling.
- **Tail latency (p99)**: Identify endpoints, queries, or heavy client renders where occasional slow responses stall the UI without timeouts, fallbacks, or progressive loading.
- **Cold start**: Check serverless/worker wakeups, initial cache misses, or first-load bundle initialization that leave first-time or idle users staring at stalls.
- **Backpressure**: Check bulk uploads, streaming responses, queues, or rapid user triggers for missing queuing, rate limiting, or progress/cancellation controls.
- **Eventual consistency**: Check create/update/delete flows where an immediate redirect or refetch shows stale data (e.g., a newly created item missing from a list) without optimistic state or read-your-writes handling.

## Output format

Write a single markdown document named `product-experience-audit.md` at the repository root unless I say otherwise, containing:

1. **Executive summary** — overall product craft assessment, top systemic themes, and quick wins vs. deeper structural fixes.
2. **Core flow friction log** — step-by-step friction log for the primary user flows examined.
3. **Findings by category (Steps 1–8)** — grouped under the 8 categories above, listing for each finding: the concept name, severity (`High` / `Medium` / `Low`), concrete evidence (`file:line`, component, or flow), user impact, and recommended fix.
4. **Prioritized improvement roadmap** — ordered by user impact and effort (Quick wins, High-impact fixes, Structural improvements), distinguishing table-stakes fixes from delighters.
5. **Verification checklist** — concrete ways to test and verify each category of fixes once implemented.

## Guardrails

- This is a read-only audit — **do not modify application source code or existing configuration files**; only produce the audit report file.
- Every finding must cite concrete evidence observed in the repository or running app; mark anything that requires runtime measurement (such as p99 tail latency or measured CLS) as unverified if not directly measured.
- Do not invent missing product goals or redesign the brand aesthetic without evidence; focus on functional, interaction, and craft improvements within the existing product's identity.
- Do not pad findings just to check off all 57 terms — if a category or concept is already handled well or does not apply to this product, note that briefly and move on.
- If the product's primary user or core job-to-be-done is genuinely unclear from the repository and docs, stop and ask before guessing.
