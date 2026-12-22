# SoftFlow Skills

> **Modular AI Software Development Workflow Skills:** structured, lightweight, single-file agent skills covering the software development lifecycle from product discovery and UI/UX design to architecture, database engineering, planning, implementation, QA testing, and defensive security auditing.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Skills: 1 Router + 11 Capabilities](https://img.shields.io/badge/Skills-1_Router_%2B_11_Capabilities-10b981.svg)](#the-12-skills)
[![Agents: Universal SKILL.md](https://img.shields.io/badge/Agents-Antigravity_%7C_Claude_Code_%7C_Cursor_%7C_Codex_%7C_Web_Chat-6366f1.svg)](#installation)

SoftFlow keeps **vibe coding and AI-assisted software development** fast, disciplined, and verifiable without forcing a heavy runtime framework or locking you into one coding agent.

- **1 Lightweight Router + 11 Progressive-Disclosure Skills:** Conforms to the open `agentskills.io` spec. Every skill stays lean at ~700-1,600 words in `SKILL.md`; the 4 deepest skills (`research`, `design`, `build`, `security`) split specialized modules into auto-loaded `references/*.md` child files to save 40-55% tokens per session.
- **Any Order, Any Count:** Use 1 skill standalone (e.g., just `softflow-qa` or `softflow-design`), run the confirm-first **Foundation Pack** for planning, run the **Ship Pipeline** for 1-command `Build -> QA -> Security` delivery, or combine any subset on greenfield or brownfield repos.
- **Operating Profiles:** Work as a Product Engineer, Full-Stack Engineer, Frontend Engineer, Backend/API Engineer, Software Architect, QA Engineer, or Security Engineer as a flexible lens, never a hard cage.
- **Multi-Language Aware:** Discuss and write engineering docs in whatever language you chat in (English, Indonesian, Japanese, Spanish, Arabic, etc.), while keeping **in-app UI copy** locked to your target product language.
- **Tool- & MCP-Agnostic:** Works with MCP design tools (FigCraft, Figma, Canva, etc.), CLI coding agents, **or plain web chats** (Gemini, ChatGPT, Claude Web) with automatic zero-MCP fallbacks.

---

## The 12 Skills

| Skill | Role in SDLC | Primary Output | Highlights |
| :--- | :--- | :--- | :--- |
| **`softflow`** | Workflow Router & Shared Rules | Lazy-loads 1 skill *(or Fast-Tracks)* | 8 Operating Profiles, **Foundation Pack** (planning fast-track), **Ship Pipeline** (auto-chained `Build -> QA -> Security`), Canonical ID Registry, `PASS/FAIL/NOT RUN/BLOCKED`, 5-Step Conflict Resolution, Risk-Scaled Gates |
| **`softflow-research`** | Flexible Product, Design, API, & OSS Discovery | `RESEARCH.md` | Autonomous full-agent or Chat-Only research across UX flows (`FLOW-REF-*`), category design & scroll/motion references (`DES-REF-*`, `MOTION-REF-*`), API/SDK/ecosystems (`TECH-REF-*`), OSS equivalents & licenses (`OSS-*`); auto-uses `craft-anything`, `dembrandt`, browser, or search MCPs when connected; strict `[OBSERVED]/[DERIVED]/[INFERRED]/[UNKNOWN]` labels, redacted captures, anti-prompt-injection |
| **`softflow-prd`** | Product Discovery & Requirements | `PRD.md` | Software/tech tracks (Web, Mobile, API/Backend-Only, CLI/Bot, Data/ETL), `Micro`/`Lean`/`Full`, QA-testable Positive+Negative AC, Zero Lost Brain-Dump handoff |
| **`softflow-design`** | UI/UX Engineering *(Design Suite)* | `DESIGN.md` + Canvas | Design-System-First (`DS / 01..06`), **6-Category Taste Engine** (Landing Page, Brand/E-Commerce, Mobile App, Web App/Dashboard, Place/Service, Editorial/Media + hybrid support + 3 taste dials), Priority #1 reference/URL copy + `AST-*`, **Calm UI** (silence when healthy, zero PRD/Arch leaks), Distill pass, native prototype wiring + Chat-Only fallback |
| **`softflow-motion`** | Motion & Scroll Craft *(Design Suite)* | `MOTION.md` / Motion Layer | Static-First -> Motion-Second companion; **Motion Compatibility Gate** (Options A/B/C when a layout conflicts with requested motion), unified motion language, smooth desktop scroll, staggered reveals (`once: true`, cap `<=400ms`), sticky scroll-scrub (`overflow-x: clip`), GPU `transform`/`opacity` only, cleanup, mandatory `prefers-reduced-motion` |
| **`softflow-arch`** | System Architecture & API Contracts | `ARCHITECTURE.md` | `MOD-*`, `API-*` (included in Lean when endpoints exist), `BOUND-*`, `ADR-*` with exit costs, `FIT-*` fitness checks |
| **`softflow-db`** | Database Engineering & Integrity | `DATABASE.md` | `TBL-*`, anti-race SQL (`btree_gist` noted), engine-aware timestamps/email uniqueness, RLS `POL-*`, `EXPLAIN`, expand-and-contract `MIG-*` |
| **`softflow-plan`** | Atomic Implementation Planning | `PLAN.md` | Atomic `<= 5`-file tasks (`[ ] -> [x]`), resume-safe, adapts cleanly to UI (with temporary `_seedAdapter` preview rule) or Backend-Only repos |
| **`softflow-agents`** | Persistent Repo Contract | `AGENTS.md` | Verified manifest commands (`PASS/FAIL/NOT RUN/BLOCKED`), compact 8-point guardrails (`Lean ~60-80` lines), mandatory pre-save sensitivity self-audit |
| **`softflow-build`** | Production Implementation | Real Code + Tests | Mode A (`PLAN.md`), Mode B (Direct Feature/Refactor/Bugfix), Mode C (`<= 3`-file Hotfix with auto-escalation), 3-Phase Anti-Loop, 5 gates, **automatic Ship Pipeline handoff** to QA & Security |
| **`softflow-qa`** | Quality Engineering & Testing | `QA.md` + Test Suite | 5 modes, 7 test design techniques (BVA, EP, Decision Table, State Transition, Pairwise, Error Guessing, Risk-Based), `S0-S3` bug severity, `SCOPED QA GATE PASSED` |
| **`softflow-security`** | Defensive AppSec Auditing | `SECURITY.md` | Shift-Left `THREAT-*`/`SECREQ-*`, M1-M16 checks, Anomaly Hunt, `CHAIN-*`, severity rubric, 3-Gate Triage, Mode E Diff-Only Retest + failure escalation, `SCOPED AUDIT GATE PASSED` |

---

## Operating Profiles

Tell the router (`softflow`) which role you want, or just describe your task directly:

| Operating Profile | Typical Skill Sequence | Default Focus |
| :--- | :--- | :--- |
| **Product Engineer** | `(research)` -> `prd` -> `design` -> `arch` -> `build` -> `qa` | End-to-end user value, fast verified shipping |
| **Full-Stack Engineer** | `plan` -> `build` -> `qa` -> `security` | Cohesive FE/BE/DB delivery, surgical diffs |
| **Frontend Engineer** | `design` -> `build` -> `(motion)` -> `qa` | 1:1 Design Bible fidelity, 60fps motion, a11y, responsive `1440->320px` |
| **Backend / API Engineer** | `(research)` -> `arch` -> `db` -> `build` -> `qa` -> `security` | API contracts, DB integrity, auth/RLS, idempotency |
| **Software Architect** | `(research)` -> `prd` -> `arch` -> `db` -> `plan` | Boundaries, data flow, `ADR-*` exit costs, `FIT-*` |
| **QA Engineer** | `qa` *(reads existing docs/code)* | Risk-based `TC-*`, edge cases, automation, regression |
| **Security Engineer** | `security` *(reads existing docs/code)* | Threat modeling, M1-M16, Anomaly Hunt, `CHAIN-*` |

---

## Core Engineering Principles

1. **Four Honest Verification Statuses (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):**
   Agents must never confuse a missing test runner or unreachable environment with a pass or failure. Every check reports real evidence.
2. **Standalone Conflict Resolution:**
   When two documents or code disagree (e.g., `PRD.md` vs. `ARCHITECTURE.md`), every skill stops, cites exact conflicting IDs, explains option impacts, names the single-owner document, and waits for your approval instead of overwriting silently.
3. **Risk-Scaled Quality Gates:**
   A 1-line typo fix does not go through 7 gates; an auth/payment/schema release does.
4. **Strict Separation Between QA and Security:**
   `softflow-qa` verifies *"Does it work accurately and without regressions?"* (`BUG-*`, `S0-S3`) while `softflow-security` verifies *"Can an attacker exploit or bypass it?"* (`VULN-*`, `Critical/High/Medium/Low`). Both use bounded Diff-Only Retests and explicit 4-line scoped stop gates (`SCOPED QA GATE PASSED` / `SCOPED AUDIT GATE PASSED`).
5. **Calm, Anti-Slop, Category-Aware UI Taste:**
   User references always remain Priority #1, while greenfield screens auto-select from **6 Category Taste Profiles** (Landing Page, Brand/E-Commerce, Mobile Consumer App, Web App/Dashboard/Dev-Tool, Place/Local Service, Editorial/Portfolio/Media; with hybrid multi-surface support, Split Typography, 3 taste dials, and URL brand extraction). UI chrome speaks only the user's domain language (zero internal PRD/Architecture leaks), stays silent when healthy (no permanent green `Connected`/`Saved` dots), and enforces hard anti-slop craft gates.
6. **Zero Lost Brain-Dump & Zero Re-Interview Handoff:**
   Research findings in `RESEARCH.md` (`Downstream Handoff`) and ideas/tech preferences dumped once in `PRD.md` (`Technical Preferences & Downstream Handoff`) are absorbed automatically by downstream skills (`prd`, `design`, `arch`, `db`, `plan`, `qa`, `security`) without asking you the same questions twice.
7. **Two Optional Fast-Tracks (Zero Manual Tedium):**
   - **Foundation Pack (Planning, Confirm-First):** Dump your idea once in `/softflow`, review one unified summary, confirm once, and generate synced `PRD.md -> ARCHITECTURE.md -> DATABASE.md -> SECURITY.md (Shift-Left) -> PLAN.md` while keeping `softflow-design` interactive and separate.
   - **Ship Pipeline (Execution, Auto-Chain `Build -> QA -> Security`):** Invoke `/softflow-build` once on a feature or `PLAN.md`; once Build gates pass, the agent automatically chains into `softflow-qa` (fresh reviewer/subagent, max 2 auto-fix rounds) and `softflow-security` (diff & trust-boundary audit, max 2 auto-fix rounds) and returns one unified Ship Report. Tiny non-critical hotfixes (`<= 3` files) skip full Security automatically, and saying *"build only"* opts out anytime.

### Scope & Boundaries
SoftFlow intentionally stays focused on **software development** (**1 router + 11 core skills**) to keep context light. Lawful pre-PRD/ecosystem discovery lives in `softflow-research`, UI & scroll choreography lives in the **Design Suite** (`softflow-design` + `softflow-motion`), general bug investigation in `softflow-qa` (Mode D), patching & refactoring in `softflow-build` (Modes B/C), DB query tuning in `softflow-db` (Mode D), and web/API performance testing in `softflow-qa` (Mode C). Deployment, hosting, and cloud operations are intentionally left to each developer's own platform workflow and AI setup.

---

## Installation

### Option 1: Universal Skills CLI (Recommended)
```bash
npx skills add JanuarcProject/SoftFlow-Skills
```

### Option 2: Google Antigravity
Copy `skills/softflow*` into either your **global** or **workspace** skills directory:
- **Global (macOS / Linux):** `~/.gemini/config/skills/`
- **Workspace (project-scoped):** `.agents/skills/`
- **Global (Windows PowerShell):**
```powershell
git clone https://github.com/JanuarcProject/SoftFlow-Skills.git
Copy-Item -Recurse -Force .\SoftFlow-Skills\skills\softflow* "$env:USERPROFILE\.gemini\config\skills\"
```
Invoke directly via `/softflow`, `/softflow-prd`, `/softflow-design`, `/softflow-qa`, `/softflow-build`, etc.

### Option 3: Claude Code
- **As a Plugin:** Manifest included at `.claude-plugin/plugin.json`. Note that Claude Code plugin skills are typically namespaced (e.g., `/softflow-skills:softflow-prd`).
- **Manual Copy (No Namespace):** Copy `skills/softflow*` into `.claude/skills/` (project) or `~/.claude/skills/` (global) to invoke directly as `/softflow-prd`, `/softflow-qa`, etc.

### Option 4: Cursor, Codex CLI, Windsurf, or Other Agents
Copy the `skills/` folders into your agent's skills directory (e.g., `.cursor/skills/` or `.agents/skills/`).

### Option 5: Plain Web Chat (Gemini, ChatGPT, Claude Web, No MCP Required)
No CLI or MCP setup needed:
1. Upload the `SKILL.md` file directly into chat (e.g., `skills/softflow-design/SKILL.md` or `skills/softflow-qa/SKILL.md`). Core rules always work standalone. For `research`, `design`, `build`, or `security`, optionally also attach the 1 matching file from its `references/` folder when you need that specific deep track (e.g., `references/reference-copy.md` when copying a screenshot).
2. Attach your reference image, screenshot, scroll video, or code snippet if relevant.
3. Paste a starter prompt from [`prompts/en/`](prompts/en/) (works in both CLI agents and plain web chats) and write in your preferred language.

---

## Quick Examples

### 1. Build, QA, & Security in One Command (Ship Pipeline Auto-Chain)
```text
/softflow-build
Add a monthly statistics summary card on the dashboard using our existing design system.
Follow the 3-Phase Anti-Loop Protocol and run the full Ship Pipeline (Build -> QA -> Security) when done.
```

### 2. Design From a Reference Screenshot (With or Without MCP)
```text
/softflow-design
Match the attached reference layout and visual feel closely, but adapt all content to my invoice tracker app.
Build the context-separated Design System (DS / 01..06) first and wait for my approval before drawing screens.
```

### 3. Real QA Testing (Not Just Clicking Buttons)
```text
/softflow-qa
Design risk-based test cases using BVA and state transitions for our checkout and coupon flow,
run existing automated tests, and write the report into QA.md.
```

### 4. Bounded Security Audit -> Fix -> Diff-Only Retest
1. Run `/softflow-security` (Mode B or C) -> writes `SECURITY.md` with root-cause sibling sweep.
2. Run `/softflow-build` -> fixes `VULN-*` (marks `Fixed (Needs Retest)`) + adds regression tests.
3. Run `/softflow-security` (Mode E Diff-Only Retest) -> verifies patches and stops at `SCOPED AUDIT GATE PASSED` (or escalates cleanly if a patch fails).

All 13 starter prompts are in [`prompts/en/`](prompts/en/), and validation/trigger test scenarios are in [`evals/scenarios.md`](evals/scenarios.md).

---

## Repository Structure

```text
SoftFlow-Skills/
├── .claude-plugin/
│   └── plugin.json
├── .github/
│   └── workflows/
│       └── validate.yml
├── evals/
│   └── scenarios.md
├── prompts/
│   └── en/
│       ├── 00-router-quick-start.txt
│       ├── 01-prd-discovery.txt
│       ├── 02-design-from-reference.txt
│       ├── 03-design-existing-project.txt
│       ├── 04-architecture-api.txt
│       ├── 05-database-schema.txt
│       ├── 06-implementation-plan.txt
│       ├── 07-agents-contract.txt
│       ├── 08-build-feature.txt
│       ├── 09-qa-testing.txt
│       ├── 10-security-audit-retest.txt
│       ├── 11-research-discovery.txt
│       └── 12-motion-choreography.txt
├── scripts/
│   └── validate.mjs
├── skills/
│   ├── softflow/SKILL.md
│   ├── softflow-research/             # SKILL.md + references/{visual-motion-discovery,product-api-oss}.md
│   ├── softflow-prd/SKILL.md
│   ├── softflow-design/               # SKILL.md + references/{reference-copy,taste-categories,mcp-prototypes}.md
│   ├── softflow-motion/SKILL.md
│   ├── softflow-arch/SKILL.md
│   ├── softflow-db/SKILL.md
│   ├── softflow-plan/SKILL.md
│   ├── softflow-agents/SKILL.md
│   ├── softflow-build/                # SKILL.md + references/frontend-ui-guards.md
│   ├── softflow-qa/SKILL.md
│   └── softflow-security/             # SKILL.md + references/{audit-catalog-m1-m16,dynamic-chaining}.md
├── LICENSE
├── NOTICE.md
└── README.md
```

---

## Validation & Local Checks

Run the built-in validator locally (requires Node.js 18+):
```bash
node scripts/validate.mjs
```
It checks YAML frontmatter syntax, allowed `agentskills.io` keys, `description` length (`<= 1024` chars), folder-to-`name` match, `references/*.md` link integrity (zero broken or orphan child files), `plugin.json` schema (`author` object + valid paths), router targets, and zero em dashes in `README.md`. The same check runs automatically on every push/PR via `.github/workflows/validate.yml`.

---

## Troubleshooting & FAQ

- **Do I need to install MCP servers to use `softflow-design` or `softflow-research`?**
  No. Both skills work out of the box with built-in web search/browser tools or in plain offline web chats (Chat-Only mode, marking live checks `NOT RUN`). If you want automated live inspection or exact token extraction, optional open-source MCPs such as `craft-anything` (Apache 2.0, multi-viewport study/capture), `dembrandt` (MIT, design tokens & motion), `playwright-mcp` (Apache 2.0), `chrome-devtools-mcp`, FigCraft, Figma, or Search MCPs (Brave, Tavily, Exa, Context7) are detected and used automatically.
- **Do I have to use all 11 skills in order?**
  No. Start anywhere. Every skill inspects only the files that actually exist in your repo and never blocks you over missing optional docs.
- **My repo has no test runner yet. Will `softflow-qa` or `softflow-build` fail?**
  No. They auto-detect your stack, run lightweight native checks when possible (e.g., `node --test`, `tsc`, `go test`), ask before installing new devDependencies, and honestly label missing suites `NOT RUN` or `BLOCKED`.
- **How do I use SoftFlow in Indonesian or another language, or build an English app while chatting in Indonesian?**
  Each skill's instructions tell the agent to discuss and write engineering docs in your chat language, while keeping **UI copy** in the **target product language** you specify (or inherit from the existing codebase).

---

## Contributing

Contributions, issue reports, and benchmark test cases in `evals/scenarios.md` are welcome. Please keep every `SKILL.md` concise (splitting heavy optional modules into `references/*.md` when justified), compliant with `node scripts/validate.mjs`, and grounded in verifiable engineering workflows.

---

## License & Third-Party Notices

MIT License. Copyright (c) 2026 [JanuarcProject](https://github.com/JanuarcProject). See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for third-party community attributions and license references.
