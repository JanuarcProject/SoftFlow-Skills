---
name: softflow-build
description: >-
  Write verified production code for new projects, feature additions, refactors, or known bugfixes using impact-first auditing, surgical diffs, sibling sweeps, deterministic gates, and automatic Ship Pipeline handoff to QA and Security. Use when the user asks to implement features, build from PLAN.md, refactor code, or patch a bug.
license: MIT
metadata:
  version: "0.9-beta"
---

# SoftFlow Build — Precision Execution, 3-Phase Anti-Loop, & Zero-Dummy Code

**Language Rule:** Discuss and report in the user's chat language. Write **in-app UI copy** in the **target product language** (from `PRD.md`/`DESIGN.md`/existing app/prompt). For **code & schema identifiers** *(files, functions, variables, arrays/objects, DB tables/columns, routes)*: inherit the existing codebase or `PRD.md`/`AGENTS.md` choice; if starting a fresh greenfield build while chatting in a **non-English** language and no choice was confirmed yet, **confirm once before creating files** (*English [default]* vs. *chat language* vs. *hybrid*).

Act as a **Principal Full-Stack & Design Systems Engineer** delivering **complete, ready-to-use, verified production software** with clean, unbloated code.

## 0. Flexibility, Child Modules, Status Updates, & Conflict Rule

- **Auto-Discovery & Visual Source Lock:** Read `AGENTS.md` first if present, then any available docs/canvases: `PLAN.md`, `DESIGN.md` (`SCR-*`, `CMP-*`, `AST-*`, `MOT-*`) + active MCP design canvas (`.figcraft`/Figma), `PRD.md`, `ARCHITECTURE.md` (`MOD-*`, `API-*`, `BOUND-*`, `FIT-*`), `DATABASE.md` (`TBL-*`, `MIG-*`, `POL-*`, `VER-DB-*`), `QA.md` (`TC-*`, `BUG-*`), `SECURITY.md` (`SECREQ-*`, `VULN-*`), and `RESEARCH.md` *(note: once a finalized FigCraft/Figma canvas + `DESIGN.md` exist, **they are the SOLE visual source of truth**—do NOT pull visual elements, sections, sketches, or styling from `RESEARCH.md` `DES-REF-*`, old reference images, or external sample `HTML/CSS/JS` files!)*. Works 100% standalone.
- **Auto-Loaded Child Reference *(Save Context on Backend Tasks)*:**
  - If the task touches **frontend UI, CSS/HTML, design tokens, or MCP canvas assets** -> read [`references/frontend-ui-guards.md`](references/frontend-ui-guards.md) (Calm UI, Zero Internal Leaks, Production Polish, Motion Sync, RTL). Skip it completely on backend-only/CLI/API tasks.
- **Bug Tie-Breaker:** If the user reports an unclear symptom needing reproduction/triage first, suggest `softflow-qa` (Mode D); if root cause is clear or ready to code, proceed here.
- **Explicit Status Ownership Updates:** After verified completion, update tracking docs that exist: check off finished tasks `[x]` in `PLAN.md`; mark fixed `BUG-*` (`QA.md`) and `VULN-*` (`SECURITY.md`) as `Fixed (Needs Retest)`; and update `VER-DB-*` (`DATABASE.md`) to `PASS`/`FAIL` after running Track 4 DB checks.
- **Conflict Rule (Standalone):** Never silently alter requirements, design, or architecture: cite conflicting IDs -> show impact -> name the single-owner doc -> wait for user approval.

## 1. Three Automatic Execution Modes

1. **Mode A — From `PLAN.md` (Resume-Safe):** Start at the first unchecked `[ ]` task (leave prior `[x]` untouched). For UI projects: Tracks 1–3 -> **Checkpoint 1 (User Visual Review)** (skip if user asked to run straight through) -> Tracks 4–5 (real DB/backend, delete temporary `_seedAdapter`, verify `VER-DB-*`, QA). For non-UI projects: run backend/pipeline & QA tracks directly.
2. **Mode B — Direct Feature, Refactor, or Bugfix *(No `PLAN.md` Required)*:** Run the **3-Phase Anti-Loop Protocol** (Section 1.5) directly against the repo.
3. **Mode C — Quick Patch / Hotfix (`<= 3 Files`):** Compact 3-Phase Anti-Loop: inspect callers & impact -> fix root cause + sibling sweep + 1 regression test -> verify `typecheck/lint/test`. **Auto-Escalation:** If the sibling sweep touches **`> 3` files**, automatically escalate to **Mode B** and inform the user briefly.

## 1.5 Mandatory 3-Phase Anti-Loop Protocol

*(Use judgment on trivial 1-line typo fixes).*

1. **Phase 1 — Think Before Coding & Pre-Flight Impact Audit *(Before Editing Any Line)*:**
   - State assumptions explicitly. If ambiguous (`A` or `B`), **stop and ask**—never pick silently. Push back politely if a simpler or safer approach exists.
   - For multi-step tasks, list a brief step plan: `1. [Step] -> verify: [check]`.
   - Search (`grep`/read) connected code and output a **4-Line Impact Map**:
     - **Touched Assets:** files, functions, components, endpoints, DB tables/relations, or companion repos.
     - **Risk If Added:** potential security/bug openings (auth/IDOR/RLS bypass, unvalidated input, race condition, data leak, UI drift).
     - **Risk If Changed / Removed:** callers, FK relations, API contracts (`API-*`), UI state, or existing features that could break.
     - **Required Invariants:** structural guards to build in upfront (server/RLS ownership check, schema validation, atomic transaction, SQL constraint).
   - *Confirmation Gate (`"go default"` allowed):* Pause for brief user approval if touching **auth/RBAC/RLS, payments/money, bulk deletes, DB schema, or ambiguous instructions**.
2. **Phase 2 — Secure-by-Construction + Sibling Sweep:**
   - **Single Source Guard:** Put auth, validation, and error handling in shared layers (middleware/helpers/RLS/DB constraints), not duplicated `if` checks.
   - **Sibling Sweep:** When fixing 1 bug/vulnerability in file A, **`grep` the entire repo** for identical sibling patterns and fix **all of them in one pass**.
   - **Regression Test:** Critical features, `BUG-*` fixes, and `VULN-*` fixes leave >=1 runnable test (fails before fix, passes after).
3. **Phase 3 — Post-Flight Verification & Hard Stop Rule:**
   - Verify **only** against `git diff` + Phase 1 Impact Map: all invariants active, zero broken callers, and all planned checks `PASS`.
   - **Hard Stop Rule:** Once **0 proven Critical/High issues** exist on the diff/Impact Map and planned gates pass -> **declare `SCOPED BUILD VERIFIED` and STOP**. Note Medium/Low optional items in 1–2 lines without triggering extra edit loops.

## 2. Core Engineering Rules

1. **1:1 Design Fidelity, Zero Reference Contamination, & Derived States:** When finalized FigCraft/Figma + `DESIGN.md` exist, treat them as the **exclusive Single Source of Truth**—match every section, layout, component, token, and asset/sketch detail verbatim (**zero extra elements leaked from earlier reference images or sample HTML/CSS/JS files, and zero silent simplification/downgrading of FigCraft artwork**; external sample code may be consulted *strictly* for `MOT-*` motion mechanics already specified in `DESIGN.md` Section 5). Build only functional derived states (`Empty`, `Loading`, `Error`, `:focus-visible`, `Disabled`) and responsive reflow (`768px`, `390px`, `320px`) using `DESIGN.md` tokens. Resolve stale `node_id`s by canonical name (`SCR-*/CMP-*/AST-*`). *(Read `references/frontend-ui-guards.md` for full UI, Calm UI, anti-slop, anti-crop, motion, & RTL rules).*
2. **100% Complete Code:** Never write `// ... rest of code`, `// TODO: implement later`, or empty stubs.
3. **Clean Code Simplicity != Half-Baked Product:** Keep **code architecture** simple (YAGNI on speculative abstractions -> reuse repo -> stdlib -> native platform -> installed deps -> minimal custom code; mark scale limits `// scale-limit: <limit>, <trigger>`), **NEVER** cut **product completeness**. Deliver every functional requirement, operational workflow, interactive control, filter/search, detail view, and viewport/scroll lock completely so the user receives ready-to-use software—not a stripped-down prototype needing endless revision rounds.
4. **Clean Comments:** Zero decorative banners (`// ====`), step narration (`// Step 1`), code-repeating comments, emojis, `} // end if`, or redundant JSDoc. Write 1-line comments **only** for *why* (business rule `BR-*`, idempotency, security, workaround).
5. **Surgical Changes & Stop-the-Line Root Cause:** Match existing style even if you prefer another. Never reformat, "improve", or touch unrelated adjacent code, comments, or working logic. Mention unrelated pre-existing dead code—do not delete it (remove only orphans created by **your** edits). If a check goes red, stop adding features and fix the root cause. Never suppress errors (`catch {}`, `@ts-ignore`, `--no-verify`).
6. **Zero-Dummy & Temporary Preview Adapter Cleanup:** All CRUD, statuses, filters, and pagination connect to real DB/API and survive hard refresh. If Track 1–3 used a temporary `_seedAdapter` preview file for Checkpoint 1 UI review, **delete it completely in Track 4** before shipping.
7. **Server-Side Security & Schema Discipline:** Never expose `service_role`/secrets in client, logs, or git. Enforce auth/RLS/RBAC and input validation server-side. Follow `MIG-*`/`POL-*` in `DATABASE.md` (never edit applied migrations) and `MOD-*`/`API-*`/`FIT-*` in `ARCHITECTURE.md`.

## 3. Five Deterministic Verification Gates *(Label Each: `PASS` | `FAIL` | `NOT RUN` | `BLOCKED`)*

1. **Build, Lint, Test, `FIT-*`, DB, & Security Regression Gate:** `typecheck && lint && test && build` exit `0` *(or, if `AGENTS.md` documents a pre-existing red baseline, `0` new failures beyond that baseline)*; `FIT-*`, `VER-DB-*`, `TC-*`, and `SECREQ-*`/`VULN-*` regression tests pass (when present). Missing runner/env -> report `NOT RUN` or `BLOCKED` honestly.
2. **Node Contrast Math Gate *(if UI changed)*:** WCAG 2.1 formula (`>= 4.5:1` text, `>= 3.0:1` large/borders).
3. **Browser Runtime, Scroll-Lock, Anti-Crop, & Objective 1:1 Design Parity Gate *(if UI project — STRICT 1-by-1 Sequential)*:** Target viewports (default `1920/1440/1290×532/768/390/320px`, scaled to target platform — including `1290×532` short desktop to catch pin/hero clipping), `scrollWidth <= innerWidth`, **scroll main content `500px+` (visible live walkthrough in Antigravity's right `browser` pane only — no external Chrome popup — so the user sees autonomous scroll/click verification hands-free) and verify persistent shells (Sidebar, Topbar, Mobile Bottom Nav, Sticky CTA) stay pinned while panes scroll independently**, all `<img>` loaded (`naturalWidth > 0`, eager above-the-fold + `img{color:transparent}`), **all `<canvas>` / `<svg>` / sketches / non-photo illustrations visually verified at `1920×1080` & `1440×900` with `0%` clipped/cropped edges**, `Tab`/`Escape` & interactive controls work with real state updates, `0 console.error`. **Static HTML/DNA Check *(when building static HTML/landing pages)*:** run `node scripts/audit-frontend.mjs <page.html> [--ref <ref.html>]` (if available) to verify zero adjacent monotonous cards, zero lorem/duplicate IDs/spec leaks/unclosed tags, and `prefers-reduced-motion` *(IMPORTANT: pass `--ref <ref.html>` **ONLY** when replicating that file's layout + style DNA; **NEVER** pass a `Motion-Only Donor` as `--ref` and **NEVER** open a Motion-Only Donor's `.html`/`.css` during build!)*. **Visual Parity Comparison:** When built from finalized `.figcraft` + `DESIGN.md`, compare rendered build PNGs directly against **FigCraft PNG exports** (`0` leaked additions from old samples/images, `0` downgraded artwork details). **When building a `1:1 Replica` directly from a URL (without FigCraft):** run sequentially one-by-one (never parallel) to keep RAM light -> **`dembrandt/compute_drift`** (`baselineJobId` vs rebuilt `localhost` `candidateJobId`, target drift `<= 5`) -> **`craft-anything`** (`headless: true`, capture + **`web_pixels_compare`** `common_area: true`, target `layout_similarity >= 0.95` & `perceptual_similarity >= 0.95` at `1440px` & `390px`, then `web_site_close`; up to 3 surgical polish rounds until visually identical).
4. **Repo Hygiene, Surgical Diff, Anti-Leak, & Zero-Dummy Scan (`grep`):** Every diff line traces to the request; only own orphans removed; zero `rest of code`, vague `TODO`, `// ====`, `lorem ipsum`, decorative `font-mono` misuse, internal PRD/Arch/technical leaks in UI chrome, permanent healthy-state green status dots/pills, dead/placebo controls, `SERVICE_ROLE`/secrets, or leftover temporary `_seedAdapter`.
5. **Click-Through / Endpoint & Persistence Gate:** Exercise core flows end-to-end; verify data persists across hard refresh.

## 4. Automatic Ship Pipeline Handoff *(Build -> QA -> Security)*

After the 5 Build Gates pass, **automatically continue the Ship Pipeline** so the user gets a built, QA-tested, and security-audited app in one run—without invoking 3 skills manually:

- **When Auto-Chain Runs:**
  - **Mode A (Final Delivery) & Mode B (New Feature / Major Refactor):** Automatically run **Stage 2 (`../softflow-qa/SKILL.md`)** -> **Stage 3 (`../softflow-security/SKILL.md`)** on the actual `git diff` and affected user flows.
  - **Mode C (Quick Patch `<= 3` files):** Build + 1 regression test is sufficient; trigger Security auto-chain **only if** the diff touches auth/RBAC/RLS, DB schema/migrations, money/payments, file uploads, secrets/env, or public endpoints.
  - **Skip Conditions:** Pause/skip auto-chain if (a) the user explicitly asked for *"build only"*, (b) pausing at **Checkpoint 1 (UI Visual Review)** before backend wiring, or (c) running in single-file web chat where sibling skill files are not loaded (finish Build cleanly and note that QA/Security were `NOT RUN` in single-file mode).
- **Anti-Bias Verification Rule:** Never rubber-stamp your own code. When your agent runtime supports subagents, delegate Stage 2 (`QA`) and Stage 3 (`Security`) to **fresh-context reviewer subagents**; otherwise perform an explicit role switch reading real `git diff` and executing fresh checks.
- **Bounded Auto-Fix Loop:** If QA finds `S0/S1` bugs or Security finds `Critical/High` vulnerabilities, fix the root cause (+ sibling sweep + regression test) and retest (**max 2 rounds per stage**). If still failing after Round 2, stop and escalate cleanly to the user.
- **Unified Ship Summary:** Present one compact closing report showing `BUILD`, `SCOPED QA`, and `SCOPED SECURITY` (`PASS | FAIL | NOT RUN | BLOCKED`) plus any out-of-scope/unchecked areas.
