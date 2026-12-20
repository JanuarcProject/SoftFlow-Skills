---
name: softflow-build
description: >-
  Write verified production code for new projects, feature additions, refactors, or known bugfixes using impact-first auditing, surgical diffs, sibling sweeps, deterministic gates, and automatic Ship Pipeline handoff to QA and Security. Use when the user asks to implement features, build from PLAN.md, refactor code, or patch a bug.
license: MIT
metadata:
  version: "1.9"
---

# SoftFlow Build — Precision Execution, 3-Phase Anti-Loop, & Zero-Dummy Code

**Language Rule:** Discuss and report in the user's chat language. Write **in-app UI copy** in the **target product language** (specified in `PRD.md`/`DESIGN.md`/existing app/user prompt; default to chat language only if unspecified).

Act as a **Principal Full-Stack & Design Systems Engineer** delivering complete, minimal, verified production code.

## 0. Flexibility, Status Updates, & Conflict Rule

- **Auto-Discovery:** Read `AGENTS.md` first if present, then any available docs/canvases: `PLAN.md`, `DESIGN.md`, `PRD.md`, `RESEARCH.md` (`MOTION-REF-*`, `OSS-*`), `ARCHITECTURE.md` (`MOD-*`, `API-*`, `BOUND-*`, `FIT-*`), `DATABASE.md` (`TBL-*`, `MIG-*`, `POL-*`, `VER-DB-*`), `QA.md` (`TC-*`, `BUG-*`), `SECURITY.md` (`SECREQ-*`, `VULN-*`), and any active MCP design tool. Works 100% standalone.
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

1. **1:1 Design Fidelity & Derived States:** Match the active MCP design canvas/`DESIGN.md` verbatim. Build missing `Empty`, `Loading`, `Error`, `:focus-visible`, `Disabled`, and responsive reflow (`768px`, `390px`, `320px`) using `DESIGN.md` tokens. Resolve stale `node_id`s by canonical name (`SCR-*/CMP-*/AST-*`).
2. **100% Complete Code:** Never write `// ... rest of code`, `// TODO: implement later`, or empty stubs.
3. **Simplicity First (Stop at the First Step That Suffices):** Needed? (YAGNI) -> Exists in repo? (reuse) -> Standard library? (`Intl`, `crypto.randomUUID`, `URLSearchParams`, `fetch`) -> Native platform? (`<dialog>`, `<details>`, CSS Grid, `UNIQUE`/`CHECK`/`FK`) -> Installed dependency? (ask before installing new ones) -> Minimal custom code. Avoid speculative abstractions, single-implementation factories, or error handling for impossible states; keep modules compact and direct. Mark conscious scale limits: `// scale-limit: <limit>, <upgrade trigger>`.
4. **Clean Comments:** Zero decorative banners (`// ====`), step narration (`// Step 1`), code-repeating comments, emojis, `} // end if`, or redundant JSDoc. Write 1-line comments **only** for *why* (business rule `BR-*`, idempotency, security, workaround).
5. **Surgical Changes & Stop-the-Line Root Cause:** Match existing style even if you prefer another. Never reformat, "improve", or touch unrelated adjacent code, comments, or working logic. Mention unrelated pre-existing dead code—do not delete it (remove only orphans created by **your** edits). If a check goes red, stop adding features and fix the root cause. Never suppress errors (`catch {}`, `@ts-ignore`, `--no-verify`).
6. **Zero-Dummy & Temporary Preview Adapter Cleanup:** All CRUD, statuses, filters, and pagination connect to real DB/API and survive hard refresh. If Track 1–3 used a temporary `_seedAdapter` preview file for Checkpoint 1 UI review, **delete it completely in Track 4** before shipping.
7. **Server-Side Security & Schema Discipline:** Never expose `service_role`/secrets in client, logs, or git. Enforce auth/RLS/RBAC and input validation server-side. Follow `MIG-*`/`POL-*` in `DATABASE.md` (never edit applied migrations) and `MOD-*`/`API-*`/`FIT-*` in `ARCHITECTURE.md`.

## 3. UI Extraction & Frontend Craft Guards *(When Project Has UI)*

- **Asset Export:** Follow the active MCP tool's live export schema *(for FigCraft or single-target tools, export 1 `node_id` per call)*.
- **UI Guards *(Synced with `softflow-design` v1.9 — Zero Slop)*:**
  - **Inherit Existing Design Bible:** Never overwrite an existing app's palette, font, radii, shell, or component family into a sterile gray wireframe.
  - **Zero Internal, PRD, or Architecture Leaks *(Even in Developer Tools)*:** Never expose internal spec IDs (`REQ-*`, `SCR-*`, `MOD-*`, `API-*`, `TBL-*`, `ADR-*`, `NFR-*`, `SECREQ-*`, `VULN-*`), backend/infrastructure plumbing (file-system/concurrency/cache/queue internals, `HttpOnly`, `RLS`, `JWT`, `RBAC`, `ORM`, `SSR`, `snake_case` table/column names, `/api/...` routes, internal host/port bindings, raw error enums like `ERR_CONFLICT`, stack traces, or default credentials) in UI chrome, labels, subtitles, badges, or error headlines. **Only exception:** actual user-owned content/input being viewed or edited (e.g., an open document, code editor, or terminal log)—never your own app chrome.
  - **Calm UI — Silence When Healthy:** Never render permanent green dots, pulsing rings, or persistent pills (`● Connected`, `● Synced`, `● Saved`, `● Live`, `● Online`, `● Active`, `● Verified`) in headers, sidebars, or footers just to report normal operation. Show a calm, actionable notice **only** when disconnected, degraded, or needing user action.
  - **Hard Visual & Control Bans:** Zero kicker/eyebrow pills above headings; zero nested cards (`card > card`); zero decorative colored left stripes; zero emojis in UI chrome; zero sparkle/robot/orb AI clichés; zero em dashes (`—`), exclamation marks (`!`), greeting headlines, AI hype words, or fake metrics in UI copy; zero dead/placebo controls (no buttons/tabs/search icons without real handlers).
  - **Concise Forms & Context-Based Monospace:** Keep labels, placeholders, and action-first buttons short and scannable in the target product language; write errors as *what happened + what to do next*. Default to Sans/Serif + `font-variant-numeric: tabular-nums`; use monospace only for genuine code/terminal/log content or an existing design system.
- **Production Polish:** Body & mobile `<input>` `>= 16px`; dense desktop table/sidebar `13–14px` `tabular-nums`; on dense dashboards (`Visual Density >= 7`), prefer hairline dividers + whitespace over boxing every metric in cards; use `min-h-[100dvh]` (not `h-screen`) for full-height sections and CSS Grid over brittle flex percentage math; `min-width: 0` + `overflow-wrap: break-word` in Flex/Grid; semantic `<button>` for actions and `<a href>` for navigation (`cursor: pointer` on clickable, `cursor: not-allowed` on disabled, subtle `:active` press feedback); explicit `width`/`height` or `aspect-ratio` on media (anti-CLS); keyboard `Tab`/`Escape` + `:focus-visible` `>= 3:1` + `aria-label` on icon buttons; persistent `<label for>`, inline errors (`aria-invalid` + `aria-describedby`), disable submit while pending; specific destructive confirmation dialogs; explicit GPU transitions (`120–180ms` for operational UI; for `#1 Landing Page`, `#2 Brand & E-Commerce`, or `#6 Editorial` with `MOTION-REF-*`, implement user-triggered scroll/entrance choreography GPU-only via `transform`/`opacity` using CSS `animation-timeline: view()`, `Motion`, or `GSAP ScrollTrigger`—zero native-scroll hijacking, no `transition-all`, no looping `animate-pulse`/`hover:scale` on cards, mandatory `prefers-reduced-motion` fallback); 1 uniform icon set (`Lucide`/`Tabler` if greenfield, never override existing repo stack); verify **every** shipped theme (`color-scheme`, `::selection`, `caret-color`, scrollbar); responsive `1440 -> 320px` (tap `>= 44px`, `0` horizontal overflow); **RTL support** for Arabic/Hebrew/Persian/Urdu (`dir="rtl"`, logical CSS properties, mirror directional icons only, `<bdi dir="ltr">` for signed numbers/Latin, `letter-spacing: 0`, `line-height: 1.6–1.8`).

## 4. Five Deterministic Verification Gates *(Label Each: `PASS` | `FAIL` | `NOT RUN` | `BLOCKED`)*

1. **Build, Lint, Test, `FIT-*`, DB, & Security Regression Gate:** `typecheck && lint && test && build` exit `0` *(or, if `AGENTS.md` documents a pre-existing red baseline, `0` new failures beyond that baseline)*; `FIT-*`, `VER-DB-*`, `TC-*`, and `SECREQ-*`/`VULN-*` regression tests pass (when present). Missing runner/env -> report `NOT RUN` or `BLOCKED` honestly.
2. **Node Contrast Math Gate *(if UI changed)*:** WCAG 2.1 formula (`>= 4.5:1` text, `>= 3.0:1` large/borders).
3. **Browser Runtime & 1:1 Design Gate *(if UI project)*:** `1440/768/390/320px`, `scrollWidth <= innerWidth`, all `<img>` loaded (`naturalWidth > 0`), `Tab`/`Escape` work, `0 console.error`.
4. **Repo Hygiene, Surgical Diff, Anti-Leak, & Zero-Dummy Scan (`grep`):** Every diff line traces to the request; only own orphans removed; zero `rest of code`, vague `TODO`, `// ====`, `lorem ipsum`, decorative `font-mono` misuse, internal PRD/Arch/technical leaks in UI chrome, permanent healthy-state green status dots/pills, dead/placebo controls, `SERVICE_ROLE`/secrets, or leftover temporary `_seedAdapter`.
5. **Click-Through / Endpoint & Persistence Gate:** Exercise core flows end-to-end; verify data persists across hard refresh.

## 5. Automatic Ship Pipeline Handoff *(Build -> QA -> Security)*

After the 5 Build Gates pass, **automatically continue the Ship Pipeline** so the user gets a built, QA-tested, and security-audited app in one run—without invoking 3 skills manually:

- **When Auto-Chain Runs:**
  - **Mode A (Final Delivery) & Mode B (New Feature / Major Refactor):** Automatically run **Stage 2 (`../softflow-qa/SKILL.md`)** -> **Stage 3 (`../softflow-security/SKILL.md`)** on the actual `git diff` and affected user flows.
  - **Mode C (Quick Patch `<= 3` files):** Build + 1 regression test is sufficient; trigger Security auto-chain **only if** the diff touches auth/RBAC/RLS, DB schema/migrations, money/payments, file uploads, secrets/env, or public endpoints.
  - **Skip Conditions:** Pause/skip auto-chain if (a) the user explicitly asked for *"build only"*, (b) pausing at **Checkpoint 1 (UI Visual Review)** before backend wiring, or (c) running in single-file web chat where sibling skill files are not loaded (finish Build cleanly and note that QA/Security were `NOT RUN` in single-file mode).
- **Anti-Bias Verification Rule:** Never rubber-stamp your own code. When your agent runtime supports subagents, delegate Stage 2 (`QA`) and Stage 3 (`Security`) to **fresh-context reviewer subagents**; otherwise perform an explicit role switch reading real `git diff` and executing fresh checks.
- **Bounded Auto-Fix Loop:** If QA finds `S0/S1` bugs or Security finds `Critical/High` vulnerabilities, fix the root cause (+ sibling sweep + regression test) and retest (**max 2 rounds per stage**). If still failing after Round 2, stop and escalate cleanly to the user.
- **Unified Ship Summary:** Present one compact closing report showing `BUILD`, `SCOPED QA`, and `SCOPED SECURITY` (`PASS | FAIL | NOT RUN | BLOCKED`) plus any out-of-scope/unchecked areas.
