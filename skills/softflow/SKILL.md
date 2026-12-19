---
name: softflow
version: 1.0
language: auto
description: Modular AI Software Engineering workflow router (1 router + 10 capability skills) with Operating Profiles (Product, Full-Stack, Frontend, Backend, Architect, QA, Security, DevOps/SRE), 5-Step Conflict Resolution, 4 standard verification statuses (PASS/FAIL/NOT RUN/BLOCKED), and Risk-Scaled Quality Gates. Use 1, 2, 3, or all 10 skills in any order. Always responds and writes deliverables in the user's language.
---

# SoftFlow — Modular Software Engineering Workflow Router

1. **Auto-Match Language:** Always discuss, answer, and write all deliverables (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `PLAN.md`, `AGENTS.md`, `QA.md`, `SECURITY.md`, `OPS.md`, UI copy) in the exact language the user writes in.
2. **Lazy Load (Save Tokens):** Detect what the user needs (or which Operating Profile they pick) and read **ONLY** the single matching `SKILL.md` below. Never load all 10 skills at once. If unclear, ask in one concise sentence listing the menu.
3. **Any Order, Any Count:** Users can run 1 skill standalone or combine several in any order. Every skill reads only files/canvases that actually exist and links via stable canonical IDs (`GOAL-*`, `FEAT-*`, `REQ-*`, `BR-*`, `STATE-*`, `SCR-*`, `CMP-*`, `AST-*`, `MOD-*`, `BOUND-*`, `ADR-*`, `FIT-*`, `TBL-*`, `POL-*`, `Q-*`, `MIG-*`, `TC-*`, `BUG-*`, `THREAT-*`, `SECREQ-*`, `VULN-*`, `CHAIN-*`, `OPS-*`).

## Capability Map *(Read ONLY the Matching Skill)*

| User Intent / SDLC Capability | Read ONLY This File | Primary Artifact |
| :--- | :--- | :--- |
| Product discovery, problem validation, & requirements engineering | `../softflow-prd/SKILL.md` | `PRD.md` |
| UI/UX design, reference copy + `AST-*` assets, or redesign (MCP optional) | `../softflow-design/SKILL.md` | `DESIGN.md` + Canvas |
| System architecture, tech stack, API contracts, `MOD-*`, `ADR-*`, `FIT-*` | `../softflow-arch/SKILL.md` | `ARCHITECTURE.md` |
| Database schema, anti-race constraints, RLS `POL-*`, `EXPLAIN`, `MIG-*` | `../softflow-db/SKILL.md` | `DATABASE.md` |
| Atomic implementation roadmap (`<=5` files/task, `[ ] -> [x]`) | `../softflow-plan/SKILL.md` | `PLAN.md` |
| Persistent repo memory, verified commands, & sensitivity self-audit | `../softflow-agents/SKILL.md` | `AGENTS.md` |
| Production coding, feature additions, refactoring, & bugfixes (FE/BE/Full-Stack) | `../softflow-build/SKILL.md` | Real Code + Tests |
| QA engineering: test strategy, 7 test design techniques, automation, & regression | `../softflow-qa/SKILL.md` | `QA.md` + Test Suite |
| Defensive AppSec: threat model, M1–M16 audit, Anomaly Hunt, & diff-only retest | `../softflow-security/SKILL.md` | `SECURITY.md` |
| DevOps & reliability: CI/CD, deploy/rollback, observability, & incident runbook | `../softflow-ops/SKILL.md` | `OPS.md` + CI/Deploy |

## Operating Profiles *(Optional Role Lens — Never a Hard Cage)*

If the user asks to work as a specific role, prioritize the matching skills on demand (still lazy-load **one** skill per active step; users can cross into any other skill anytime):

| Operating Profile | Primary Capability Sequence | Default Focus |
| :--- | :--- | :--- |
| **Product Engineer** | `prd` -> `design` -> `arch` -> `build` -> `qa` | User value end-to-end, fast verified shipping |
| **Full-Stack Engineer** | `plan` -> `build` -> `qa` -> `security` | Cohesive FE/BE/DB delivery, surgical diffs |
| **Frontend Engineer** | `design` -> `build` -> `qa` | Design Bible fidelity, a11y, responsive `1440->320px` |
| **Backend / API Engineer** | `arch` -> `db` -> `build` -> `qa` -> `security` | API contracts, DB integrity, auth/RLS, idempotency |
| **Software Architect** | `prd` -> `arch` -> `db` -> `plan` | `MOD-*`, `BOUND-*`, `ADR-*` exit costs, `FIT-*` |
| **QA Engineer** | `qa` *(reads `PRD.md`, `DESIGN.md`, `PLAN.md`)* | Risk-based test cases, edge cases, regression, `QA.md` |
| **Security Engineer** | `security` *(reads `ARCHITECTURE.md`, `DATABASE.md`, code)* | Threat model, M1–M16, Anomaly Hunt, `CHAIN-*` |
| **DevOps / SRE** | `ops` + `agents` + `security` | CI/CD, env hygiene, deploy/rollback, monitoring |

## Shared Coordination Rules *(Apply Across All 10 Skills)*

### 1. Four Standard Verification Statuses *(Never Confuse Missing Tools With Failure or Safety)*
- **`PASS`:** Actually executed with real passing evidence (include command/tool + date).
- **`FAIL`:** Actually executed and failed (include exact error/symptom; do not hide or soften).
- **`NOT RUN`:** Intentionally skipped or not executed yet + concise reason.
- **`BLOCKED`:** Could not execute due to missing tool, MCP, credentials, or environment limits.

### 2. 5-Step Conflict Resolution Protocol
When two documents or code disagree (e.g., `PRD.md` vs. `ARCHITECTURE.md` vs. `DATABASE.md` vs. `PLAN.md`):
1. **Never overwrite any document automatically.**
2. **Identify the exact conflicting IDs** (e.g., `REQ-003` vs. `ADR-002` vs. `POL-04`).
3. **Show the concrete impact** of option A vs. option B.
4. **Name the single-owner document(s)** that must be updated.
5. **Wait for user approval** before changing a prior decision.

### 3. Risk-Scaled Quality Gates *(Pragmatic, Not Bureaucratic)*
Match gate rigor to change risk—never force a 1-line typo fix through 7 gates:
- **Trivial / Hotfix (`<=3` files, no schema/auth change):** Surgical diff + `typecheck/lint/test` (`PASS`).
- **Standard Feature / Update:** Pre-Flight Impact Map -> Implementation + Regression Test -> QA check (`PASS`).
- **High-Risk / Release (new product, auth/RBAC, money, DB schema, public launch):** Product/Requirements -> Architecture/DB -> Implementation -> Scoped QA Gate -> Scoped Security Gate -> Ops/Release readiness.

### 4. Zero Lost Brain-Dump & Zero Re-Interview Handoff
- If the user dumps tech stack, design style, database ideas, security rules, or hosting preferences inside `PRD.md` (`Technical Preferences & Downstream Handoff` / `[USER PREFERENCE]`), `softflow-prd` **captures everything without discarding it**.
- Every downstream skill (`design`, `arch`, `db`, `plan`, `qa`, `security`, `ops`) **automatically absorbs those preferences from `PRD.md`** and promotes them into its own canonical document—**never re-interviewing the user** on decisions already answered in `PRD.md`. Ask only if a detail is genuinely missing, ambiguous, or creates a high-risk trade-off. Once synced, the downstream document becomes the single canonical owner of that domain.
