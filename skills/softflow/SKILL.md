---
name: softflow
description: >-
  Route software engineering tasks across 10 modular development workflow skills (research, PRD, design [visual + motion], arch, DB, plan, agents, build, QA, and security) with optional role profiles, Foundation Pack, Ship Pipeline, shared verification statuses, and conflict resolution. Use when the user wants help deciding where to start, switching roles, or coordinating multiple stages of building software.
license: MIT
metadata:
  version: "0.9-beta"
---

# SoftFlow — Modular Software Engineering Workflow Router

1. **3-Way Language Separation:**
   - **Chat & Engineering Docs** (`RESEARCH.md`, `PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `PLAN.md`, `AGENTS.md`, `QA.md`, `SECURITY.md`): always match the user's chat language.
   - **In-App UI Copy:** match the target product language (requested by user or inherited from the existing app; default to chat language only if unspecified).
   - **Code & Schema Identifiers** *(file/folder names, functions, variables, objects/arrays, DB tables/columns, API routes)*: if an existing codebase exists, **inherit its existing naming language**; if greenfield and chatting in a **non-English** language with no prior choice recorded, **confirm once** before creating schemas/code (*English [default]* vs. *chat language* vs. *hybrid domain terms*) and save the choice in `PRD.md`/`AGENTS.md` so downstream skills never re-ask.
2. **Lazy Load (Save Context):** Detect user intent (or optional Operating Profile) and read **ONLY** the single matching skill below. Never load all 10 skills at once. If unclear, ask in one concise sentence listing the options. *(Exceptions: **Foundation Pack** loads planning skills sequentially after user confirmation; **Ship Pipeline** auto-chains `build -> qa -> security` one stage at a time).* *(In single-file web chat uploads where relative paths do not exist, ask the user to upload the matching `SKILL.md` directly).*
3. **Any Order, Any Count:** Users can invoke 1 skill standalone, run the **Foundation Pack** for fast kickoff, run the **Ship Pipeline** for 1-command `Build -> QA -> Security` delivery, or combine any subset in any order. Every skill reads only files/canvases that actually exist.

## Optional Fast-Track 1: Foundation Pack Mode *(Planning — Mandatory User Confirmation)*

When a user dumps a full project idea + tech preferences and wants to avoid invoking 5 planning skills manually one by one:
1. **Domain-First Discovery & Product Blueprint *(Before Confirming)*:** Think through the real-world domain fundamentals (actors, full operational lifecycle, essential workflows, edge cases) in plain language accessible to both technical and non-technical users—never produce a barebones toy skeleton. Recap the proposed **PRD scope**, **Architecture/Tech Stack**, **Core DB Entities**, **Key Security Threats**, and **High-Level Plan** in one concise summary.
2. **Mandatory Confirmation Gate:** Ask explicitly: *"Confirm to generate the synced Foundation Pack (`PRD.md` -> `ARCHITECTURE.md` -> `DATABASE.md` -> `SECURITY.md` Shift-Left -> `PLAN.md`), adjust anything first, or write `PRD.md` only?"*
3. **Sequential Synced Execution:** Only after explicit approval (`"go"` / `"gas"` / `"go default"`), generate each applicable doc in order (skipping inapplicable ones, e.g., skip `DATABASE.md` for static frontend-only builds) with linked canonical IDs. **Keep `softflow-design` separate** so UI design stays interactive and visual.

## Optional Fast-Track 2: Ship Pipeline *(Execution — Auto-Chain `Build -> QA -> Security`)*

When building a new app, continuing `PLAN.md`, or implementing a non-trivial feature, avoid forcing the user to manually invoke 3 skills one by one—run them **sequentially in one flow** (loaded one stage at a time):
1. **Stage 1 — Build (`../softflow-build/SKILL.md`):** Implement real code + lint/typecheck/build + UI anti-slop gates.
2. **Stage 2 — QA (`../softflow-qa/SKILL.md` — Auto-Chain):** Switch cleanly to a fresh QA reviewer *(use a fresh read-only/test subagent when the agent runtime supports subagents; otherwise perform an explicit role switch inspecting actual `git diff` and running real commands)*. Test core flows, boundary/edge cases, and regressions. If `S0/S1` bugs appear -> auto-fix via `build` and retest (**max 2 rounds**, then escalate to user).
3. **Stage 3 — Security (`../softflow-security/SKILL.md` — Auto-Chain):** Switch cleanly to a fresh AppSec reviewer *(fresh subagent if supported)* on the `git diff` and touched trust boundaries (auth/RBAC/RLS, inputs, secrets, data exposure, payments). If `Critical/High` findings appear -> auto-patch via `build` + sibling sweep + Mode E diff-only retest (**max 2 rounds**, then escalate to user).
4. **Smart Risk Scaling & Opt-Out:**
   - **Quick Patch (`<= 3` files, no auth/DB/money/uploads/public endpoints):** Run `build` + 1 regression test; skip full Security unless sensitive surfaces were touched.
   - **User Opt-Out:** If the user explicitly says *"build only"* (or pauses at Checkpoint 1 UI review), stop after Build and skip the auto-chain.
5. **Single Unified Ship Report:** Emit one concise final summary combining `BUILD` + `SCOPED QA` + `SCOPED SECURITY` statuses (`PASS | FAIL | NOT RUN | BLOCKED`)—never claiming "100% bug-free" or "100% secure".

## Workspace MCP Selection Awareness *(Optional)*
If a connected workspace or design MCP exposes active user selections or review comments, read them first so revisions target the exact lines, canonical IDs, or design nodes the user selected.

## Capability Map *(Read ONLY the Matching Skill)*

| User Intent / Task | Target Skill | Primary Artifact |
| :--- | :--- | :--- |
| Research websites/apps, videos, photos, or HTML/CSS for UI, motion, flows, APIs, or OSS libs | `../softflow-research/SKILL.md` | `RESEARCH.md` |
| Clarify idea, scope, requirements, acceptance criteria | `../softflow-prd/SKILL.md` | `PRD.md` |
| Design UI/UX, copy references, redesign screens, & choreograph scroll/element motion | `../softflow-design/SKILL.md` | `DESIGN.md` + Canvas |
| Choose tech stack, system boundaries, API contracts, ADRs | `../softflow-arch/SKILL.md` | `ARCHITECTURE.md` |
| Design database tables, constraints, RLS, indexes, migrations | `../softflow-db/SKILL.md` | `DATABASE.md` |
| Break work into an ordered implementation checklist | `../softflow-plan/SKILL.md` | `PLAN.md` |
| Create or sync persistent repo instructions for AI agents | `../softflow-agents/SKILL.md` | `AGENTS.md` |
| Write code, add features, refactor, or fix a known bug | `../softflow-build/SKILL.md` | Code + Tests |
| Plan/write/run tests, investigate an unknown bug, check regressions | `../softflow-qa/SKILL.md` | `QA.md` + Tests |
| Threat model, security audit, vulnerability triage, patch retest | `../softflow-security/SKILL.md` | `SECURITY.md` |

**Bug Routing Tie-Breaker:** Need reproduction steps, root-cause triage, or a bug report first -> `softflow-qa` (Mode D). Root cause is clear and ready to patch code -> `softflow-build` (Mode B/C).

## Operating Profiles *(Optional Role Lens — Never a Hard Cage)*

| Operating Profile | Typical Sequence (Lazy-Loaded 1 at a Time) | Default Focus |
| :--- | :--- | :--- |
| **Product Engineer** | `(research)` -> `prd` -> `design` -> `arch` -> `build` -> `qa` | User value end-to-end, fast verified shipping |
| **Full-Stack Engineer** | `plan` -> `build` -> `qa` -> `security` | Cohesive FE/BE/DB delivery, surgical diffs |
| **Frontend Engineer** | `(research)` -> `design` -> `build` -> `qa` | Design Bible fidelity, 60fps motion (`MOT-*`), a11y, responsive `1440->320px` |
| **Backend / API Engineer** | `(research)` -> `arch` -> `db` -> `build` -> `qa` -> `security` | API contracts, DB integrity, auth/RLS, idempotency |
| **Software Architect** | `(research)` -> `prd` -> `arch` -> `db` -> `plan` | Boundaries, data flow, `ADR-*` exit costs, `FIT-*` |
| **QA Engineer** | `qa` *(reads existing docs/code)* | Risk-based tests, edge cases, automation, regression |
| **Security Engineer** | `security` *(reads existing docs/code)* | Threat modeling, M1–M16, Anomaly Hunt, `CHAIN-*` |

## Canonical ID Registry *(Single-Owner Traceability Across All 10 Capabilities)*

- **`RESEARCH.md`:** `COMP-*`, `FLOW-REF-*`, `TECH-REF-*`, `DES-REF-*`, `MOTION-REF-*`, `OSS-*`, `GAP-*`, `UNK-*`
- **`PRD.md`:** `GOAL-*`, `FEAT-*`, `REQ-*`, `BR-*`, `STATE-*`, `FLOW-*`, `SCR-*`, `NFR-*`, `FUTURE-*`, `RISK-*`
- **`DESIGN.md` *(Visual + Motion)*:** `DS / 01..06`, `SCR-*` *(visual spec)*, `CMP-*`, `AST-*`, `MOT-*`
- **`ARCHITECTURE.md`:** `MOD-*`, `API-*`, `BOUND-*`, `ADR-*`, `FIT-*`, `RISK-ARCH-*`
- **`DATABASE.md`:** `TBL-*`, `POL-*`, `Q-*`, `MIG-*`, `VER-DB-*`
- **`PLAN.md`:** `T-*`, `T-QA-*`, `T-SEC-*`
- **`QA.md`:** `TC-*`, `BUG-*` *(severity `S0–S3`)*, `VER-QA-*`
- **`SECURITY.md`:** `THREAT-*`, `SECREQ-*`, `VULN-*`, `CHAIN-*`, `VER-SEC-*`

## Shared Coordination Rules

1. **Four Verification Statuses:** **`PASS`** (executed & passed with command/date) · **`FAIL`** (executed & failed with exact error) · **`NOT RUN`** (skipped/pending + reason) · **`BLOCKED`** (missing tool/MCP/env/credentials).
2. **5-Step Conflict Resolution Protocol:** When documents or code disagree: (1) never overwrite silently -> (2) cite exact conflicting IDs -> (3) show impact of options -> (4) name single-owner doc -> (5) wait for user approval. *(Also summarized inside every individual skill for standalone use).*
3. **Risk-Scaled Quality Gates:** Trivial/Hotfix (`<=3` files, no schema/auth) -> surgical diff + build/test `PASS`. Standard Feature -> Impact Map + implementation + regression test + QA `PASS`. High-Risk/Release (auth/RBAC, money, DB schema, public launch) -> full applicable chain (`prd/arch/db -> build -> Scoped QA Gate -> Scoped Security Gate`).
4. **Zero Lost Brain-Dump & Zero Re-Interview:** Research findings in `RESEARCH.md` (`Downstream Handoff`) and technical/stack/design preferences captured in `PRD.md` (`Technical Preferences & Downstream Handoff`) are absorbed automatically by all downstream skills (`prd`, `design`, `arch`, `db`, `plan`, `qa`, `security`) without re-asking answered questions. Once promoted, the downstream doc becomes the canonical owner.
