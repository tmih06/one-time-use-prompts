## Context

This project already has a `package.json`. Unused dependencies still add to
installation and audit work, and dependencies that make it into the bundle add
to what ships.

## Goal

Remove unused dependencies, consolidate duplicate versions, and replace heavy
dependencies where a few lines of code suffice. Measure the impact on bundle
size and install time.

## Inputs

This prompt is self-contained. Use the repository's `package.json`, lockfile,
and existing install and build commands.

## Instructions

1. Record the current bundle size and install time before making changes.
2. Inspect the manifest, lockfile, and usage across the repository. Identify
   unused packages, packages installed at multiple versions, and heavy packages
   whose used functionality can be replaced by a few lines of code.
3. Remove unused packages, consolidate compatible duplicate versions, and
   replace the heavy packages identified in the audit. Update the manifest and
   lockfile through the project's package manager.
4. Run the project's checks, then measure bundle size and install time again
   using the same commands and conditions, including the install cache state.

## Output format

Deliver the updated codebase and a Markdown report listing what was removed,
consolidated, or replaced, with a before-and-after table for bundle size and
install time. Include the commands used to measure them.

## Guardrails

- You may modify the manifest, lockfile, and code needed for the cleanup.
- Check scripts and configuration as well as source imports before declaring a
  dependency unused. Keep versions that cannot be safely consolidated.
- Preserve existing behavior. If a metric cannot be measured, report why rather
  than estimating it.
