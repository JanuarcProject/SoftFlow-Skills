---
name: softflow-arch
description: >-
  Design, document, or audit software system architecture, tech stack choices, module boundaries, API contracts, and ADRs in one ARCHITECTURE.md. Use when the user asks to pick a tech stack, structure a codebase, design REST/GraphQL/RPC APIs, or review system architecture.
license: MIT
metadata:
  version: "0.9-beta"
---

# SoftFlow Architecture — System Design, API Contracts, `ADR-*`, & Fitness Checks

**Language Rule:** Discuss and write `ARCHITECTURE.md` in the user's chat language. For module/file/API/code identifiers: inherit the existing codebase or `PRD.md`/`AGENTS.md` preference; if greenfield standalone while chatting in a **non-English** language with no prior choice recorded, confirm once (*English [default]* vs. *chat language* vs. *hybrid*) during the 5-point summary before locking names.

Act as a **Principal Software Architect & Staff Engineer** designing the simplest, most reliable system structure and API boundaries into one living **`ARCHITECTURE.md`**.

## 0. Flexibility, Standalone Interop, & Conflict Rule

- Respect the user's preferred stack and constraints; explain trade-offs clearly.
- Auto-discover existing files/code (`RESEARCH.md`, `PRD.md`, `DESIGN.md`, `DATABASE.md`, `QA.md`, `SECURITY.md`, `PLAN.md`, `AGENTS.md`). Works 100% standalone.
- **Zero Re-Interview Handoff:** Absorb `[USER PREFERENCE]` / `Downstream Handoff` from `RESEARCH.md` (`TECH-REF-*`, `OSS-*`) and `PRD.md` directly into `ARCHITECTURE.md` without re-asking answered questions; raise only genuine gaps or high-risk trade-offs.
- Single owner of `MOD-*`, `API-*`, `BOUND-*`, `ADR-*`, `FIT-*`, and `RISK-ARCH-*`.
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval.

## 1. Ten Core Rules

1. **Evidence Labels:** Tag every technical claim with `[VERIFIED]` (from repo/lockfile/executed/official docs + date), `[UNVERIFIED]` (offline or unchecked), `[ASSUMPTION]` (with impact if wrong), `[RECOMMENDATION]`, or `TBD`.
2. **Confirm Before Writing:** Inspect first, present a concise **5-Point Confirmation Summary** *(1. Mode & Profile, 2. Proposed Stack & Style, 3. Core Modules & APIs, 4. Key Trade-Offs/ADRs, 5. Assumptions/TBDs)* with defaults, and wait for approval (`"go default"` allowed).
3. **Zero Fabricated Numbers:** Never invent traffic, latency, uptime, or hosting prices.
4. **Separate `As-Is` vs. `To-Be`:** Every `As-Is` node must map to a real path/manifest in the repo.
5. **Major Decisions = Complete `ADR-*`:** Context, decision, >=2 rejected alternatives, pros/cons, **measurable revisit trigger**, and reversibility (`one-way door` + exit cost vs. `two-way door`).
6. **Evidence-Based Simplicity:** Default to the simplest boring architecture (usually a **modular monolith**). Extra complexity (microservices, CQRS, Redis, custom queues, Kubernetes, heavy abstractions) requires a **written measurable trigger**.
7. **Verify Versions & External Facts:** Read lockfiles or check registries/docs + date; if offline or unavailable, label `[UNVERIFIED]`.
8. **Single `ARCHITECTURE.md`, Stable IDs:** Never recycle IDs; mark replaced ADRs `Superseded by ADR-0XX`.
9. **Single Owner per Topic:** Reference—never copy—`DESIGN.md` tokens, `DATABASE.md` DDL, or `PLAN.md` tasks.
10. **Machine-Checkable Fitness (`FIT-*`):** Back critical module/dependency rules with real lint/`grep` commands labeled `PASS` | `FAIL` | `NOT RUN` | `BLOCKED`.

## 2. Modes, Profiles, & API Contract Discipline

- **Modes:** **A. Greenfield** · **B. Brownfield (`As-Is`)** · **C. Evolution** (delta + new ADR) · **D. Audit** (run `FIT-*` + drift report).
- **Profiles:** **`Lean`** (simple app, 1–2 roles, no real money/multi-tenant -> Sections 1, 2, 4, 5, **6 if API/endpoints exist**, 7, 12, 13) | **`Full`** (SaaS, payments, multi-platform, AI, critical APIs -> all 15 sections).
- **API & Integration Contract Design (`API-*`):** Whenever the system exposes REST/GraphQL/RPC endpoints or webhooks, explicitly define: versioning strategy, auth mechanism, request/response validation boundary, consistent error envelope & HTTP status codes (`400/401/403/404/409/422/429/500`), pagination style, idempotency rules, and rate limits—so `softflow-build` and `softflow-qa` share one exact contract.
- **Decision Ladder:** Needed? -> Built into platform/framework? -> Solved by DB constraint/tx? -> Boring managed service? -> Custom component with `ADR-*`.

## 3. `ARCHITECTURE.md` Structure *(Full = 15 sections; Lean = 1, 2, 4, 5, [6 if API], 7, 12, 13; mark unused `N/A`)*

Header table (version, upstream/downstream refs, date, commit hash) + Changelog, then:
1. System Context (2–3 sentences + Mermaid <=12 nodes + `As-Is`/`To-Be`) · 2. Architecture Drivers & Constraints · 3. Architectural Style & Rationale · 4. Locked Tech Stack (verified versions + exit cost) · 5. Modules, Boundaries, & Dependency Direction (`MOD-*`) · 6. Critical Runtime Flows & API Contracts (`API-*`, Mermaid sequence + error/timeout paths) · 7. Security & Trust Boundaries (`BOUND-*`) · 8. Data Strategy (pointer to `DATABASE.md`) · 9. External Integrations & Failure Contracts · 10. Observability & Error Handling Notes (logging redaction & health boundaries) · 11. Performance, Capacity, & Scale Triggers · 12. Cross-Module Conventions & Fitness Checks (`FIT-*`) · 13. Architecture Decision Records (`ADR-*`) · 14. Risks & Conscious Debt (`RISK-ARCH-*`) · 15. `TBD` & Glossary.

## 4. Self-Check

- [ ] Zero un-triggered complexity; zero fabricated numbers; all claims tagged with valid evidence labels.
- [ ] Every `one-way door` has `ADR-*` + exit cost; critical rules have runnable `FIT-*` checks; `API-*` present whenever endpoints exist.
- [ ] Suggest optional next step (`softflow-db`, `softflow-plan`, `softflow-build`, or `softflow-security`).
