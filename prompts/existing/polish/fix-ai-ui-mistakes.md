## Context

The app is already built and running, and its UI was largely generated or edited by AI. AI-generated UI makes the same mistakes again and again — across copy, density, layout, behavior, and consistency — and the fixes are concrete rather than a matter of taste.

This checklist comes from correcting AI-generated UI over 7,000 times in 12 months and reviewing 4,000+ Claude Code sessions to find what repeats most. Every rule in **Instructions** and **Guardrails** is binding for the entire pass.

## Goal

Audit the UI in `{{UI_SCOPE}}` against the recurring-mistake checklist, fix every violation found, and leave a concise report of what changed.

## Inputs

- `{{UI_SCOPE}}` — the screens, routes, or components to cover. If none are
  specified, cover every user-facing screen.
- `{{DESIGN_TOOL}}` — optional: the design tool used for a large redesign
  (for example Paper, Figma, or Subframe). Only needed when the pass includes
  a large redesign.

## Instructions

1. Audit `{{UI_SCOPE}}` against every rule below, checking both the rendered UI
   and the code where possible.
2. Fix every violation found. Reuse existing components, tokens, and themes
   rather than introducing a parallel design system.
3. For a large redesign, follow the process rules at the end before coding.
4. Verify the result and write the report described in **Output format**.

### Text

- Delete all text the user can act without. Don't over-explain, especially with
  sublabels.
- Use words customers understand, with one term per concept on every surface.
  Don't leak codebase details or tech jargon into the UI.
- Put helpful but secondary explanations in tooltips, not directly on the page
  as sublabels or walls of text.
- Show each fact once per page.
- HTML inputs only need 1 label. Don't add a sublabel except when displaying an
  error code.
- Write plain, literal copy. No slogans, cute headings, or "X, not Y" phrasing.
- Buttons name the exact action ("Create X", not "Submit").
- No eyebrow labels, zero-padded numbering ("01", "02"), or all caps.
- Never join words with separator characters (`word · word`, `a | b`). Use a
  layout that fits the content.

### Less UI

- Be as minimal as reasonably possible. A page shouldn't feel busy or overwhelm
  the user with text or busy UI.
- Delete low-value data: unnecessary counts or timestamps, KPI tiles, and share
  bars, unless the user can act on them.
- Use the fewest borders possible, and never nest them.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice, never for the default
  case or plain metadata.
- Use color only for meaning.
- No glows, gradients, pulsing dots, or decorative icons.
- Never use `IconSparkles`. Pick an icon that matches the meaning.
- Hide a section that doesn't apply. Show an empty state with a CTA only when
  the user can add the missing data.

### Layout

- Use the proximity principle in all designs: related items sit close together,
  and larger gaps between groups give the page visual breaks.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow
  widths.
- Give each view one dominant element.
- Use the shared page container. Inside it, use the available width before
  wrapping or truncating, and don't add extra max widths to text.
- Align items exactly, and give sibling controls the same size.
- No layout shift: reserve space for loading, hover, and selected states, and
  never change font weight on selection.

### Behavior

- Make the full row clickable, with a cue that is visible before hover.
- Show a summary first, and cap long lists with "Show more".
- Use one skeleton that matches the final layout. Never chain skeletons or flash
  an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views are shareable and survive a refresh.

### Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Keep pages simple but not bland, with one strong visual anchor.
- Show logos instead of words whenever possible for brands, dependencies, and
  integrations.
- Use monospace only for literal machine text (code, commands, IDs) and the
  existing button and badge themes. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

### Paper/Figma/Subframe and process

- For a large redesign, draw about 3 structurally different options in
  `{{DESIGN_TOOL}}`, then wait for a choice before coding.
- Study Mobbin or an alternative to find inspiration and best practices.
- Critique your own screen, then delete more, before showing it.
- When removing UI, clean up any obsolete plumbing and zombie code wherever
  necessary.

## Output format

Produce a single markdown report written to `fix-ai-ui-mistakes-report.md` at
the repository root, with these parts:

1. **Summary** — what was audited and the overall result.
2. **Findings and fixes** — grouped by Text, Less UI, Layout, Behavior,
   Consistency, and Process; list each violation, the fix applied, and its
   location.
3. **Not fixed** — anything found but left unchanged, with the reason.
4. **Verification** — how the fixed screens were checked.

Apply the fixes to the repository through its normal change flow.

## Guardrails

These rules are binding — apply them to your own output as well as the code you
change:

- Delete all text the user can act without; show each fact once per page.
- Plain, literal, customer-facing copy; one term per concept; buttons name the
  exact action; no slogans, cute headings, eyebrow labels, zero-padded
  numbering, all caps, or separator-joined words.
- Put secondary explanations in tooltips; HTML inputs have one label and a
  sublabel only for error codes.
- Be as minimal as reasonably possible; delete low-value data; hide sections
  that don't apply.
- Fewest borders possible, never nested; no colored left-border accents; badges
  only for exceptions; color only for meaning; no glows, gradients, pulsing
  dots, or decorative icons; never use `IconSparkles`.
- Follow the proximity principle, put controls next to what they change, keep
  main content above the fold on a 14-inch laptop, give each view one dominant
  element, align items exactly, and prevent layout shift.
- Full rows clickable with a pre-hover cue; summaries first; one skeleton that
  matches the final layout; one filled primary button per view; no nested
  modals; tabs and filters persisted in the URL.
- Reuse existing components across sibling pages; one strong visual anchor per
  page; logos over words; monospace only for literal machine text and the
  existing button and badge themes; straight-line charts with isolated points
  shown.
- For a large redesign, draw about 3 structurally different options in the
  design tool and wait for a choice before coding; study Mobbin or an
  alternative; critique and delete more before showing; clean up obsolete
  plumbing and zombie code when removing UI.
- Change only what falls inside `{{UI_SCOPE}}`; report the rest.
- If `{{UI_SCOPE}}` can't be determined and no user-facing screens are
  discoverable, stop and ask instead of guessing.
