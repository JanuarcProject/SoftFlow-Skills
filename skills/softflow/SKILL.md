---
name: softflow
description: >-
  Route software engineering tasks across 10 modular workflow skills with optional role profiles, shared verification statuses, and conflict resolution. Use when the user wants help deciding where to start, switching roles, or coordinating multiple stages of a software project.
license: MIT
metadata:
  version: "1.2"
---

# SoftFlow — Modular Software Engineering Workflow Router

1. **Language Separation:** Discuss and write engineering docs (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `PLAN.md`, `AGENTS.md`, `QA.md`, `SECURITY.md`, `OPS.md`) in the user's chat language. Write **user-facing UI copy** in the **target product language** (requested by user or inherited from the existing app; default to chat language only if unspecified).
2. **Lazy Load (Save Context):** Detect user intent (or optional Operating Profile) and read **ONLY** the single matching skill below. Never load all 10 skills at once. If unclear, ask in one concise sentence listing the options. *(Exception: **Foundation Pack Mode** below loads core planning skills sequentially **only after** explicit user confirmation).* *(In single-file web chat uploads where relative paths do not exist, ask the user to upload the matching `SKILL.md` directly).*
3. **Any Order, Any Count:** Users can invoke 1 skill standalone, run the **Foundation Pack** for fast greenfield/major-feature kickoff, or combine any subset in any order. Every skill reads only files/canvases that actually exist.

## Optional Fast-Track: Foundation Pack Mode *(Mandatory User Confirmation)*

When a user dumps a full project idea + tech preferences and wants to avoid invoking 5 planning skills manually one by one:
1. **Discovery & Unified Summary First (Never Auto-Dump Silently):** Recap the proposed **PRD scope**, **Architecture/Tech Stack**, **Core DB Entities**, **Key Security Threats**, and **High-Level Plan** in one concise summary.
2. **Mandatory Confirmation Gate:** Ask explicitly: *"Confirm to generate the synced Foundation Pack (`PRD.md` -> `ARCHITECTURE.md` -> `DATABASE.md` -> `SECURITY.md` Shift-Left -> `PLAN.md`), adjust anything first, or write `PRD.md` only?"*
3. **Sequential Synced Execution:** Only after explicit approval (`"go"` / `"gas"` / `"go default"`), generate each applicable doc in order (skipping inapplicable ones, e.g., skip `DATABASE.md` for static frontend-only builds) with linked canonical IDs. **Keep `softflow-design` separate** so UI design stays interactive and visual.

## Workspace MCP Selection Awareness *(Optional)*
If a connected workspace MCP exposes active user selections or review comments (e.g., `sf_get_selection` / `sf_get_pending_reviews` from SoftFlow Studio), read them first so revisions target the exact lines, canonical IDs, or design nodes the user sliced.

## Capability Map *(Read ONLY the Matching Skill)*

| User Intent / Task | Target Skill | Primary Artifact |
| :--- | :--- | :--- |
| Clarify idea, scope, requirements, acceptance criteria | `../softflow-prd/SKILL.md` | `PRD.md` |
| Design UI/UX, copy a reference screenshot, redesign screens | `../softflow-design/SKILL.md` | `DESIGN.md` + Canvas |
| Choose tech stack, system boundaries, API contracts, ADRs | `../softflow-arch/SKILL.md` | `ARCHITECTURE.md` |
| Design database tables, constraints, RLS, indexes, migrations | `../softflow-db/SKILL.md` | `DATABASE.md` |
| Break work into an ordered implementation checklist | `../softflow-plan/SKILL.md` | `PLAN.md` |
| Create or sync persistent repo instructions for AI agents | `../softflow-agents/SKILL.md` | `AGENTS.md` |
| Write code, add features, refactor, or fix a known bug | `../softflow-build/SKILL.md` | Code + Tests |
| Plan/write/run tests, investigate an unknown bug, check regressions | `../softflow-qa/SKILL.md` | `QA.md` + Tests |
| Threat model, security audit, vulnerability triage, patch retest | `../softflow-security/SKILL.md` | `SECURITY.md` |
| Set up CI/CD, deploy/rollback, env hygiene, healthchecks, runbooks | `../softflow-ops/SKILL.md` | `OPS.md` + CI/Deploy |

**Bug Routing Tie-Breaker:** Need reproduction steps, root-cause triage, or a bug report first -> `softflow-qa` (Mode D). Root cause is clear and ready to patch code -> `softflow-build` (Mode B/C).

## Operating Profiles *(Optional Role Lens — Never a Hard Cage)*

| Operating Profile | Typical Sequence (Lazy-Loaded 1 at a Time) | Default Focus |
| :--- | :--- | :--- |
| **Product Engineer** | `prd` -> `design` -> `arch` -> `build` -> `qa` | User value end-to-end, fast verified shipping |
| **Full-Stack Engineer** | `plan` -> `build` -> `qa` -> `security` | Cohesive FE/BE/DB delivery, surgical diffs |
| **Frontend Engineer** | `design` -> `build` -> `qa` | Design Bible fidelity, a11y, responsive `1440->320px` |
| **Backend / API Engineer** | `arch` -> `db` -> `build` -> `qa` -> `security` | API contracts, DB integrity, auth/RLS, idempotency |
| **Software Architect** | `prd` -> `arch` -> `db` -> `plan` | Boundaries, data flow, `ADR-*` exit costs, `FIT-*` |
| **QA Engineer** | `qa` *(reads existing docs/code)* | Risk-based tests, edge cases, automation, regression |
| **Security Engineer** | `security` *(reads existing docs/code)* | Threat modeling, M1–M16, Anomaly Hunt, `CHAIN-*` |
| **DevOps / SRE** | `ops` + `agents` + `security` | CI/CD, env hygiene, deploy/rollback, observability |

## Canonical ID Registry *(Single-Owner Traceability Across All 10 Skills)*

- **`PRD.md`:** `GOAL-*`, `FEAT-*`, `REQ-*`, `BR-*`, `STATE-*`, `FLOW-*`, `SCR-*`, `NFR-*`, `FUTURE-*`, `RISK-*`
- **`DESIGN.md`:** `DS / 01..06`, `SCR-*` *(visual spec)*, `CMP-*`, `AST-*`
- **`ARCHITECTURE.md`:** `MOD-*`, `API-*`, `BOUND-*`, `ADR-*`, `FIT-*`, `RISK-ARCH-*`
- **`DATABASE.md`:** `TBL-*`, `POL-*`, `Q-*`, `MIG-*`, `VER-DB-*`
- **`PLAN.md`:** `T-*`, `T-QA-*`, `T-SEC-*`
- **`QA.md`:** `TC-*`, `BUG-*` *(severity `S0–S3`)*, `VER-QA-*`
- **`SECURITY.md`:** `THREAT-*`, `SECREQ-*`, `VULN-*`, `CHAIN-*`, `VER-SEC-*`
- **`OPS.md`:** `OPS-*`, `OPS-ENV-*`, `OPS-CI-*`, `OPS-RB-*`, `OPS-OBS-*`, `OPS-INC-*`, `VER-OPS-*`

## Shared Coordination Rules

1. **Four Verification Statuses:** **`PASS`** (executed & passed with command/date) · **`FAIL`** (executed & failed with exact error) · **`NOT RUN`** (skipped/pending + reason) · **`BLOCKED`** (missing tool/MCP/env/credentials).
2. **5-Step Conflict Resolution Protocol:** When documents or code disagree: (1) never overwrite silently -> (2) cite exact conflicting IDs -> (3) show impact of options -> (4) name single-owner doc -> (5) wait for user approval. *(Also summarized inside every individual skill for standalone use).*
3. **Risk-Scaled Quality Gates:** Trivial/Hotfix (`<=3` files, no schema/auth) -> surgical diff + build/test `PASS`. Standard Feature -> Impact Map + implementation + regression test + QA `PASS`. High-Risk/Release (auth/RBAC, money, DB schema, public launch) -> full applicable chain (`prd/arch/db -> build -> Scoped QA Gate -> Scoped Security Gate -> ops`).
4. **Zero Lost Brain-Dump & Zero Re-Interview:** Technical/stack/hosting/design preferences captured in `PRD.md` (`Technical Preferences & Downstream Handoff`) are absorbed automatically by all downstream skills (`design`, `arch`, `db`, `plan`, `qa`, `security`, `ops`) without re-asking answered questions. Once promoted, the downstream doc becomes the canonical owner.
