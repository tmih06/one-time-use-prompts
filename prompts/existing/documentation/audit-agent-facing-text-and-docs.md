## Context

This repository is already built and running. Agent-facing prose has accumulated in instruction files, skills, editor rules, plans, archives, and markdown docs. Every rule in prose is dragged into future turns and can still be skipped mid-session, while the same rule expressed as a type, lint, AST rule, test, or CI check fails deterministically when broken. Dead plans and docs that restate code already live in git history; leaving them in the repository makes it more likely that an agent discovers obsolete guidance and builds from it.

The rules in **Guardrails** are binding throughout the entire audit.

## Goal

Audit all agent-facing text and docs in this repository (`AGENTS.md`, `CLAUDE.md`, skills, cursor/editor rules, plans, archives, and markdown docs). Replace as much prose as possible with executable code, types, lints, and tests, then prove empirically what text actually earns its context window.

## Inputs

This prompt is self-contained — inspect the repository, its agent-facing files, documentation, validation tooling, tests, and git history directly. If you only want the cleanup without the empirical ablation in step 3, explicitly say `skip step 3` when running this prompt.

## Instructions

1. Inventory and classify every markdown/rule/skill file (file count, LOC, bytes, last-modified date, and incoming references) into four buckets:
   - Dead plans, archives, and committed PR screenshots: verify no unshipped work is missing from the issue tracker, then delete (git history is the archive).
   - Restates code, types, schemas, or how a feature works: delete. Code and tests own feature behavior.
   - Mechanically enforceable: convert into a type, linter, AST rule (ESLint / ast-grep / Biome), or CI test first, then delete the prose.
   - Irreducible keep candidates: only (a) unlintable taste/design/copy rules, (b) non-obvious traps or "why" decisions (ADRs), and (c) external ops/infra boundaries outside the repo.

2. Enforce first, then prune and stop future bloat:
   - Ship the new lints/AST rules/tests first so rules stay enforced deterministically.
   - Delete dead plans, archives, and superseded prose.
   - Shrink the root instruction file into a thin router using concrete high-trigger pointers (name exact rules, helper names, and pitfalls; avoid vague generic labels, which waste tokens and lower accuracy). Ensure every surviving vocabulary/rule doc is actually linked.
   - Remove any agent instructions that tell models to write living plan files in git or append per-PR feature summaries to docs. Add a CI check blocking new tracked plan/archive folders.

3. Unless told to skip this step, run a blinded context ablation on the remaining instructions:
   - Pick 1 to 2 representative real tasks from this repo with automated checks and an objective rubric.
   - Pre-register a prune rule before running (for example, drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Export clean, zero-history snapshots (strip `.git`, branch names, and SHAs) that differ ONLY in the text under test:
     - A: full current instructions/docs
     - B: pruned/domain-only instructions
     - C: minimal root instructions only
   - Run 3 fresh isolated replicates per condition.
   - Grade using automated repo probes (lints, types, policy checks) plus a separate-family blinded judge that sees only neutrally labeled diffs/artifacts.
   - Audit transcripts to verify which files were actually opened versus sitting unused in context.
   - Time each session, because a rule that slows the agent down will not show up in the quality score.

4. Deliver a before/after report (LOC, files, bytes, scorecard, unopened docs, token impact). Delete anything that fails the pre-registered prune rule, and turn recurring failure modes into tests or lints, never new prose.

## Output format

Write a single markdown document named `agent-facing-text-audit.md` at the repository root unless I say otherwise, containing:

1. **Before/after metrics** — LOC, files, bytes, token impact, and unopened docs.
2. **Classification inventory** — every markdown/rule/skill file and which bucket it landed in, with file count, LOC, bytes, last-modified date, and incoming references.
3. **Enforcement changes** — each type, lint, AST rule, test, or CI check added, which prose rule it replaced, and proof that the check fails when tripped.
4. **Ablation results** — the pre-registered prune rule, scorecard, timing, replicate results, and judge outcome when step 3 runs; otherwise state that it was skipped.
5. **Remaining keep candidates** — the surviving text and why each piece is irreducible.

## Guardrails

- Before starting, commit all work, including untracked plans, and switch to a fresh branch.
- You may modify repository files within that branch, including adding enforcement checks and deleting obsolete prose; do not modify files outside the repository.
- Steps 1 and 2 delete files for real, including docs that only explain how a feature works; do not treat documentation as sacred when code and tests own the behavior.
- Trip each new lint or CI check once on purpose and watch it go red before deleting the prose rule it replaces.
- Do not add replacement prose for a rule that can be mechanically enforced; encode it as a type, lint, AST rule, test, or CI check.
- Do not leave unshipped work stranded when deleting plans or archives; verify first that anything still needed is tracked in the issue tracker.
- Do not write living plan files in git or append per-PR feature summaries to docs.
- If running step 3, keep the evaluation blinded: strip `.git`, branch names, and SHAs, use fresh isolated sessions, and do not let the judge see condition labels.
