## Context

This repository is already built and running with API routes backed by a database.
You are doing a one-time performance pass across the API layer to trace every
database query it executes, uncover indexing and query-shape bottlenecks, and add
the right indexes so slow endpoints get faster.

## Goal

Trace every database query run by the API routes, identify tables missing indexes,
N+1 queries, and full table scans, and add the right indexes so slow endpoints run
faster without changing API behavior.

## Inputs

This prompt is self-contained: run it from the repository root. It discovers API
routes, query builders/ORMs or raw SQL, database schemas, and migration files from
the repository itself — there are no placeholders to fill in.

## Instructions

1. **Inventory API routes and trace queries** — go through every API route and trace
   every database query it runs (including helper functions, services, middleware,
   and ORM relations invoked during the request).
2. **Identify bottlenecks** — flag:
   - **Missing indexes** — tables queried by filters, joins, foreign keys, or sort
     orders without a matching index.
   - **N+1 queries** — loops or per-row lookups that issue repeated database queries
     instead of batched or joined queries.
   - **Full table scans** — queries whose predicates or scans force a full table
     scan.
3. **Add the right indexes** — create the appropriate index definitions and database
   migrations using the repository's existing schema/migration tooling (choosing
   column order and composite/partial indexes to match the traced query patterns).
4. **Verify** — run the repository's schema/migration checks and test suite to confirm
   migrations apply cleanly and endpoint behavior is unchanged.

## Output format

- The index definitions and migrations added through the repository's normal schema
  and migration flow.
- A summary report listing:
  1. **Traced API routes and queries** — endpoints audited and the database queries
     each runs.
  2. **Findings** — grouped into missing indexes, N+1 queries, and full table scans,
     citing the route, query, and table/columns involved.
  3. **Indexes added** — each index created, the migration/schema file updated, and
     which slow endpoint(s) it speeds up.
  4. **Follow-ups** — any N+1 queries or query rewrites that require code changes
     beyond adding indexes, with concrete recommendations.

## Guardrails

- You may modify repository files to add index definitions and database migrations;
  do not alter unrelated schema, data, or API behavior.
- Match the repository's existing migration tool and naming conventions, and prefer
  non-blocking index creation (e.g. `CONCURRENTLY` where supported) for production
  safety.
- Do not add redundant or speculative indexes that are not justified by a traced
  query — every index should balance read speed against write overhead.
- Verify with the repository's tests and migration checks before finishing.
