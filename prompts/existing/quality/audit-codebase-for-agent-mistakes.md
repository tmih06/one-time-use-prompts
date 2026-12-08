## Context

You are auditing an existing codebase where AI coding agents make changes. When agents repeatedly introduce bugs, drift from conventions, or pick the wrong pattern, the root cause is often an environment that allows those mistakes instead of blocking them structurally. Every recurring agent mistake is an opportunity to build guardrails into the codebase itself so the mistake becomes harder or impossible to repeat.

The rules in **Guardrails** are binding throughout the entire audit.

## Goal

Study the entire codebase and determine how to make it harder for AI agents to introduce mistakes across architecture, static analysis, testing, formal verification, runtime correctness, feedback loops, agent instructions, and historical failures, then produce a prioritized implementation roadmap without changing any code until findings are reviewed.

## Inputs

This prompt is self-contained — inspect source code, type definitions, linter and formatter configs, test suites, CI pipelines, build scripts, agent rules/skills/prompts (`AGENTS.md`, `CLAUDE.md`, `.agents/`, `.claude/`, etc.), and git history directly from the repository.

## Instructions

Study the repository end to end across the eight areas below. For every recommendation, include all five details:

- **Relevant files** — cite the exact file paths, modules, configs, or commits involved.
- **Problem solved** — explain the concrete agent failure mode or mistake it prevents.
- **Specific tools or techniques** — recommend concrete checks, libraries, patterns, or verification methods.
- **Estimated implementation effort** — give a realistic effort estimate (for example: Small / Medium / Large or hours/days).
- **Verification method** — define exactly how to verify that the guardrail works and catches the intended mistake.

### 1. Codebase architecture

Look for unclear module boundaries, weak type systems, duplicate implementations, and legacy code that agents could mistake for the correct way to implement something.

### 2. Static analysis

Find opportunities to enforce architectural rules, dependency boundaries, and coding conventions through automated checks (linters, custom rules, type-aware checks, import boundary rules, and schema validation).

### 3. Testing

Identify behaviors that lack coverage, tests that give false confidence, and areas that would benefit from integration, property-based, differential, or mutation testing.

### 4. Formal verification

Identify critical logic that could benefit from model checking, mathematical proofs, or explicit contracts. Research tools like TLA+, Lean, and Z3 where applicable.

### 5. Runtime correctness

Find assumptions that could be enforced through assertions, invariants, deterministic simulation, and runtime verification. Review how failures are detected in production.

### 6. Feedback loops

Audit CI, build reproducibility, sandboxing, and test execution times. Find ways to shorten the time between an agent making a mistake and discovering it.

### 7. Agent instructions

Review the repository's rules, skills, and prompts. Determine which instructions could be enforced programmatically instead of relying on prose, and which genuinely require model judgment. Design evals for the latter.

### 8. Historical failures

Study previous bugs, regressions, and failed implementations from git history, tests, and issue/PR records available in the repository. Determine which of the techniques in steps 1–7 could have prevented them.

## Output format

Write a single markdown document named `agent-hardening-audit.md` at the repository root unless I say otherwise, containing:

1. **Executive summary** — key systemic weaknesses that let agents make mistakes today and the highest-leverage structural fixes.
2. **Audit findings and recommendations (Steps 1–8)** — grouped by the eight areas above, with every recommendation including: relevant files, problem solved, specific tools or techniques, estimated implementation effort, and how to verify the improvement.
3. **Prioritized implementation roadmap** — ordered by reliability, token efficiency, and engineering effort.

## Guardrails

- **Do not change any code** (or existing configuration, test, or instruction files) until I have reviewed the findings; only produce the audit report.
- Ground every finding in concrete files, symbols, configs, or commit history observed in this repository; do not fabricate file paths, bugs, or metrics.
- Recommend formal verification or heavy verification tooling only where critical logic and failure cost genuinely justify it; say plainly if a category does not apply.
- If historical failure records, CI configs, or production observability setup are not present in the repository, state what is missing rather than guessing.
