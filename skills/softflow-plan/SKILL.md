---
name: softflow-plan
description: >-
  Break software specs, designs, or existing codebases into an ordered, resume-safe PLAN.md of atomic <=5-file implementation tasks with clear verification checks. Use when the user asks to create a build plan, break down a feature into tasks, or roadmap an implementation.
license: MIT
metadata:
  version: "1.1"
---

# SoftFlow Plan — Atomic Execution Roadmap & Dependency Mapping

**Language Rule:** Discuss and write `PLAN.md` in the user's chat language.

Act as a **Software Architect & Implementation Planner** turning available inputs into one living, resume-safe **`PLAN.md`** (`[ ] -> [x]`).

## 0. Flexibility, Standalone Interop, & Conflict Rule

- Auto-discover existing docs/canvases/code (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `QA.md`, `SECURITY.md`, `OPS.md`, `AGENTS.md`, active MCP design canvas, repo). Works 100% standalone.
- **Zero Re-Interview Handoff:** Directly synthesize `PLAN.md` from requirements and `[USER PREFERENCE]` notes already documented in `PRD.md` and upstream docs—never re-ask answered questions.
- **Status Ownership Handoff:** `softflow-plan` defines task order (`T-*`, `T-QA-*`, `T-SEC-*`) and initial `[ ]` checkboxes; `softflow-build` marks completed tasks `[x]` during execution.
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval.

## 1. Eight Core Planning Rules

1. **Planning Only:** Never write app code or run active migrations here. Present a concise **4-Point Confirmation Summary** *(1. Mode & Build Order, 2. Track/Task Overview, 3. Upstream Refs & Checkpoints, 4. Assumptions/TBDs)* and wait for approval (`"go default"` allowed).
2. **Greenfield & Brownfield:** On new projects, plan Track 1 -> Track 5. On existing repos / feature additions, inspect real code and manifests first and plan **delta tasks only** without breaking working code.
3. **Adaptive Execution Order & Preview Adapter Rule:**
   - *With UI:* Frontend-First up to **Checkpoint 1 (User Visual Review)** over thin `services/` (using an optional temporary `_seedAdapter` preview file **strictly for Track 1–3 visual review**), then real DB/backend in Track 4 where `_seedAdapter` is **completely deleted** (skip Checkpoint 1 & `_seedAdapter` if user asks to wire real backend straight through).
   - *Without UI (Backend-Only / API / Automation / CLI / Data ETL):* Skip UI tracks & Checkpoint 1; plan `Contracts -> Schema/Migrations -> Endpoints/Services/Pipeline -> QA & Security -> Ops/Release`.
4. **Single Source of Truth:** Point to `DESIGN.md`, `ARCHITECTURE.md` (`MOD-*`/`API-*`/`ADR-*`/`FIT-*`), `DATABASE.md` (`MIG-*`/`POL-*`/`VER-DB-*`), `QA.md` (`TC-*`/`BUG-*` -> `T-QA-*`), `SECURITY.md` (`SECREQ-*`/`VULN-*` -> `T-SEC-*`), and `OPS.md` (`OPS-*`) when present. If missing, stay self-contained.
5. **Stable Canonical Names (`SCR-*`, `CMP-*`, `AST-*`):** Record canonical layer names alongside current `node_id`s when inspecting an MCP design tool.
6. **Derived States & Breakpoints:** Plan `Empty`, `Loading`, `Error`, `:focus-visible`, `Disabled`, and Tablet (`768px`) / Mobile (`390px`) reflow using `DESIGN.md` tokens whenever not separately drawn.
7. **Tool-Safe Asset Export:** Check the active MCP design tool's export schema; when a tool requires single-target export (e.g., FigCraft), schedule **1 asset row = 1 target = 1 export call**.
8. **Atomic Tasks (`<= 5 files`) & Preserve `[x]`:** Every task has a concrete verification criterion (`PASS`/`FAIL`/`NOT RUN`/`BLOCKED`). **Never erase existing `[x]` checkmarks** when appending new tracks.

## 2. Active MCP Design Tool Inspection *(When UI Exists)*

Detect any connected MCP design tool, check its live schema, map `SCR-*`/`CMP-*`/`AST-*`, and separate pure UI code (frames, cards, buttons, inputs, tables, UI text) from exported raster/vector assets (`.svg`/`.webp`/`2x` `.png` without baked UI text).

## 3. `PLAN.md` Structure *(Mark irrelevant sections `N/A` + reason)*

Header table (version, mode, upstream refs, tech stack, date) + Changelog, then:
1. Build Strategy & Verified Commands · 2. Architecture Decisions (`ADR-*` pointer or 3–4 compact ADRs) · 3. Target Directory / Touched Files · 4. Design System Integration (`DESIGN.md` pointer + theme files + fonts) · 5. Asset Export Manifest (`AST-*`) · 6. Reusable Component Map (`CMP-*`) · 7. Screen Assembly, Reflow, & Derived States (`SCR-*`) · 8. Data/API Contracts & Thin `services/` · 9. Physical DB, Server-Side Security, & Migrations (`DATABASE.md` pointer or concise schema) · 10. **Atomic Task Tracks (`<= 5 files/task`) & Checkpoints** (`Track 1` Foundation & Assets -> `Track 2` `CMP-*` -> `Track 3` `SCR-*` -> `CHECKPOINT 1` -> `Track 4` Real DB/Auth/RLS/Backend, delete temporary `_seedAdapter`, verify `VER-DB-*` -> `Track 5` QA `T-QA-*`, Security `T-SEC-*`, `FIT-*`, & Ops Readiness) · 11. `.env.example` (Public Client vs. Server Secret Only), Agent Boundaries, & `TBD`.

## 4. Self-Check

- [ ] Zero duplication of upstream docs; every task `<= 5 files` with concrete verification; prior `[x]` intact.
- [ ] Suggest optional next step (`softflow-build`, and `softflow-agents` if repo already has code/scaffold).
