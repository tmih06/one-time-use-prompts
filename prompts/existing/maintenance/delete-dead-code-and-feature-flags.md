## Context

This repository is already built and running. Coding agents read every dead line on
every task — unused exports, unimported files, and permanent feature flags add noise
and token cost across every future session. Delete all of it once.

## Goal

Find and delete every exported function, component, and file that nothing imports
anymore, plus feature flags that are always on and the code paths behind feature
flags that are always off, verify everything with the test suite, and report how many
lines went away.

## Inputs

This prompt is self-contained: run it from the repository root. It discovers exports,
imports, files, feature flags, and test commands from the repository itself — there
are no placeholders to fill in.

## Instructions

1. **Find unused exports, components, and files** — identify every exported function,
   component, and file that nothing in the repository imports anymore.
2. **Find stale feature flags** — identify:
   - feature flags that are always on (inline the enabled path and remove the flag
     check and dead fallback), and
   - feature flags that are always off (delete the flag check and the dead code paths
     behind it).
3. **Delete all of it** — remove the unused exports, components, files, stale flags,
   and unreachable code paths.
4. **Run the tests** — execute the repository's test suite (and typecheck/build if
   configured) to confirm nothing broke.
5. **Measure the reduction** — calculate how many lines went away (e.g., via
   `git diff --stat`).

## Output format

- The cleaned codebase with all dead code and stale feature flags removed, passing
  the test suite.
- A summary report listing:
  1. **Deleted files, components, and exported functions** — grouped by category.
  2. **Removed feature flags** — split into always-on (inlined) and always-off
     (deleted code paths).
  3. **Verification** — the test commands run and their results.
  4. **Lines removed** — total lines deleted (and net line diff).

## Guardrails

- You may modify and delete repository files; this is a cleanup pass, not a
  read-only audit.
- Verify that a symbol or file is truly unused before deleting it — do not remove
  framework entry points, routes, public package exports, CLI entry points, or
  dynamically imported modules.
- Only remove a feature flag when you have confirmed from config/code that it is
  unconditionally always on or always off; if a flag's state is controlled externally
  and cannot be confirmed from the repository, leave it and note it in the summary.
- Intended behavior must remain unchanged — all tests must pass before finishing.
