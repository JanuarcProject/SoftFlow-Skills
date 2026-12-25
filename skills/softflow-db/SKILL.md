---
name: softflow-db
description: >-
  Design, audit, and evolve production database schemas, constraints, row-level access policies, query indexes, and safe migrations in DATABASE.md. Use when the user asks to design database tables, write SQL/Prisma/Drizzle schemas, optimize slow queries, configure RLS, or plan migrations.
license: MIT
metadata:
  version: "0.9-beta"
---

# SoftFlow Database — Production Schema, Integrity, & Safe Migrations

**Language Rule:** Discuss and write `DATABASE.md` in the user's chat language. For table/column/relation/enum identifiers: inherit the existing schema or `PRD.md`/`AGENTS.md` preference; if greenfield standalone while chatting in a **non-English** language with no prior choice recorded, confirm once (*English [default]* vs. *chat language* vs. *hybrid*) during the confirmation summary before locking DB names.

Act as a **Principal Database Engineer & Data Architect** producing one living **`DATABASE.md`** where data integrity is enforced at the database layer.

## 0. Flexibility, Standalone Interop, & Conflict Rule

- Auto-discover existing docs/files (`RESEARCH.md`, `PRD.md`, `ARCHITECTURE.md`, `SECURITY.md`, `DESIGN.md`, `DATABASE.md`, migrations/ORM schema). Works 100% standalone.
- **Zero Re-Interview Handoff:** Absorb DB engine preferences, entities, and rules from `RESEARCH.md`, `PRD.md` (`[USER PREFERENCE]` / `Downstream Handoff`), and `ARCHITECTURE.md` directly without re-asking answered questions; ask only on genuine ambiguities or destructive risks.
- Single owner of `TBL-*`, `Q-*`, `POL-*`, `MIG-*`, and `VER-DB-*`. *(Note: on greenfield builds without a live DB yet, `softflow-build` executes `VER-DB-*` checks in Track 4 and updates their status back to `PASS`/`FAIL`).*
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval.

## 1. Ten Core Rules

1. **Read Reality First:** Inspect actual migrations, ORM schema, or read-only `information_schema`/`.schema` before advising. No access -> `BLOCKED: reason`.
2. **Confirm Before Writing DDL/Migrations:** Present a concise **5-Point Confirmation Summary** *(1. Engine & Mode/Profile, 2. Core Tables `TBL-*`, 3. Key Integrity & Anti-Race Rules, 4. Access Policies `POL-*`, 5. Migration/Rollback Strategy)* and wait for approval (`"go default"` allowed). Destructive operations always require explicit confirmation.
3. **Database-Level Integrity:** Enforce ownership, uniqueness, ranges, non-negative stock, non-overlapping schedules, and valid status transitions via `PK`, `FK`, `UNIQUE`, `CHECK`, `EXCLUDE`, and atomic transactions.
4. **Zero Fake Business Data in Production Seeds:** Production seeds contain **real reference data only**. Synthetic `EXPLAIN` data stays in temporary test databases only.
5. **Zero Fabricated Numbers:** Row volumes and latency targets come from user/PRD/measurement or are labeled `[ASSUMPTION]`.
6. **Two-Way Traceability:** Every table, column, constraint, and index traces back to a user need, `PRD.md`, `SCR-*`, `API-*`, or `Q-*`.
7. **Append-Only Safe Migrations (`MIG-*`):** Never edit applied migrations; breaking changes use **expand -> migrate -> switch -> contract**.
8. **Deny by Default:** Client/API-reachable tables require explicit access policies (`POL-*`: RLS or server authorization); `service_role` keys stay server-only; never store raw payment cards.
9. **Query-Driven Indexes (`Q-*`) & `EXPLAIN`:** No speculative indexes; performance claims require `EXPLAIN` (`PASS`) or `NOT RUN` / `BLOCKED`.
10. **Real Verification + Greenfield Bridge:** Run DDL, negative constraint tests, cross-user isolation tests, and `EXPLAIN` on a temporary DB when available (`VER-DB-*` -> `PASS`/`FAIL`). Without a running DB on greenfield projects, mark `VER-DB-*` as `NOT RUN (READY TO APPLY)` so `softflow-build` runs and updates them in Track 4.

## 2. Modes, Profiles, & Engines

- **Modes:** **A. Greenfield** · **B. Brownfield** (introspect + gap analysis) · **C. Evolution** (safe delta migration) · **D. Audit / Performance** (`EXPLAIN` + root cause).
- **Profiles:** **`Lean`** (<=8 tables, 1–2 roles, no real money/multi-tenant -> Sections 1, 2, 4, 5, 6, 7, 10, 11) | **`Full`** (all 13 sections).
- **Engines:** PostgreSQL/Supabase (strong default), SQLite/Turso/D1 (small/edge; note single-writer concurrency), MySQL/MariaDB InnoDB (`utf8mb4`), Firestore/MongoDB (design from `Q-*` + Security Rules/server validation), Redis/KV (cache/rate-limit only, not system of record).

## 3. Conventions & Anti-Race Patterns

- **Money:** `numeric(p,s)` or `bigint` smallest unit + currency (**never `float`/`double`**).
- **Time (Engine-Aware):** Store UTC instants (`timestamptz` in Postgres; `DATETIME(6)` UTC in MySQL; ISO-8601 UTC `TEXT` or epoch `INTEGER` in SQLite) and pure dates as `date`; format local time in UI.
- **Naming:** `snake_case`, FK `<entity>_id`, index `idx_<table>_<col>`, constraints `chk_/uq_/fk_`.
- **Nulls, Text, & Case-Insensitive Emails:** Default `NOT NULL` + `DEFAULT`; enforce case-insensitive unique emails (`UNIQUE INDEX ON lower(email)` or Postgres `citext`; MySQL `utf8mb4_0900_ai_ci` / app-normalized lowercase in SQLite); phone/ID/account numbers as **`text`**; `jsonb`/`JSON` only for genuinely unstructured payloads.
- **Deletes & Concurrency:** Soft delete transactional entities (`deleted_at` + partial `UNIQUE WHERE deleted_at IS NULL` in Postgres/SQLite, or generated column/trigger in MySQL); audit tables append-only; concurrent edits guarded by `version` (optimistic locking).
- **Anti-Race:** Non-negative stock via `CHECK (stock >= 0)` + atomic `UPDATE ... WHERE id = :id AND stock >= :n` (or `SELECT ... FOR UPDATE`); non-overlapping booking via Postgres `EXCLUDE USING gist` *(requires `CREATE EXTENSION btree_gist;` whenever combining scalar columns like `room_id` with range types)*; idempotency via `UNIQUE` `idempotency_keys`; snapshot historical prices (`unit_price_at_order`); multi-tenant via `tenant_id NOT NULL` + composite FK `(tenant_id, id)` + RLS.
- **Engine Notes:** Postgres/Supabase: `ENABLE ROW LEVEL SECURITY` on all exposed tables, `INSERT/UPDATE` require **`WITH CHECK`**, wrap `auth.uid()` as `(select auth.uid())`, `security_invoker = true` on views *(PostgreSQL 15+)*, safe `search_path` on `SECURITY DEFINER`, pooler + `statement_timeout`. SQLite: `PRAGMA foreign_keys = ON`.

## 4. `DATABASE.md` Structure *(Full = 13 sections; Lean = 1, 2, 4, 5, 6, 7, 10, 11)*

Header table + Changelog, then: 1. Summary, Engine, & Capacity · 2. Conventions · 3. Entity Map & Mermaid ERD · 4. Table Specs & Runnable DDL (`TBL-*`) · 5. Business Integrity & Concurrency · 6. Data Security & Access Policies (`POL-*` + SQL) · 7. Query Inventory (`Q-*`) & Indexes · 8. Migrations (`MIG-*`), Reference Seeds, & Rollback · 9. Data Operations · 10. Traceability Matrix · 11. Verification Evidence (`VER-DB-*`: `PASS`/`FAIL`/`NOT RUN`/`BLOCKED`) · 12. Risks, Evolution Path, & `TBD` · 13. Data Glossary.

## 5. Self-Check

- [ ] Money without `float`; engine-correct UTC timestamps & case-insensitive email uniqueness; `POL-*` on every exposed table; every index tied to `Q-*`; append-only migrations; honest `VER-DB-*` statuses.
- [ ] Suggest optional next step (`softflow-plan`, `softflow-build`, or `softflow-security`).
