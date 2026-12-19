# SoftFlow Skills

> **Modular AI Software Engineering Workflow Skills:** structured, lightweight, single-file agent skills covering the software engineering lifecycle from product discovery and UI/UX design to architecture, database engineering, planning, implementation, QA testing, defensive security auditing, and DevOps/SRE.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Skills: 1 Router + 10 Capabilities](https://img.shields.io/badge/Skills-1_Router_%2B_10_Capabilities-10b981.svg)](#the-11-skills)
[![Agents: Universal SKILL.md](https://img.shields.io/badge/Agents-Antigravity_%7C_Claude_Code_%7C_Cursor_%7C_Codex_%7C_Web_Chat-6366f1.svg)](#installation)

SoftFlow keeps **vibe coding and AI-assisted software engineering** fast, disciplined, and verifiable without forcing a heavy runtime framework or locking you into one coding agent.

- **1 Lightweight Router + 10 Self-Contained Skills:** Each skill is a single concise `SKILL.md` file with zero subfolder bloat, lazy-loaded on demand to save context tokens.
- **Any Order, Any Count:** Use 1 skill standalone (e.g., just `softflow-qa` or `softflow-design`), combine 2-3, or run the full software lifecycle on greenfield or brownfield repos.
- **Operating Profiles:** Work as a Product Engineer, Full-Stack Engineer, Frontend Engineer, Backend/API Engineer, Software Architect, QA Engineer, Security Engineer, or DevOps/SRE as a flexible lens, never a hard cage.
- **Any Language (`language: auto`):** Core instructions are in English, while every skill automatically responds and writes deliverables in whatever language you write in (English, Indonesian, Japanese, Spanish, Arabic/RTL, etc.).
- **Tool- & MCP-Agnostic:** Works with MCP design tools (FigCraft, Figma, Canva, etc.), CLI coding agents, **or plain web chats** (Gemini, ChatGPT, Claude Web) with automatic zero-MCP fallbacks.

---

## The 11 Skills

| Skill | Role in SDLC | Primary Output | Highlights |
| :--- | :--- | :--- | :--- |
| **`softflow`** | Workflow Router & Shared Rules | Lazy-loads 1 skill | Operating Profiles, 4 verification statuses (`PASS/FAIL/NOT RUN/BLOCKED`), 5-Step Conflict Resolution, Risk-Scaled Quality Gates |
| **`softflow-prd`** | Product Discovery & Requirements | `PRD.md` | Software/tech scopes (Web, Mobile, API/Backend-Only, CLI/Bot, Data/ETL), `Micro`/`Lean`/`Full`, QA-testable Positive+Negative AC, **Zero Lost Brain-Dump** handoff (`[USER PREFERENCE]`) |
| **`softflow-design`** | UI/UX Engineering & Reference Copy | `DESIGN.md` + Canvas | Design-System-First (`DS / 01..06`), 4-level reference copy + `AST-*`, batch approval for `>4` screens, native prototype wiring (FigCraft/Figma) + anti-spaghetti rules, Chat-Only fallback |
| **`softflow-arch`** | System Architecture & API Contracts | `ARCHITECTURE.md` | `MOD-*`, `API-*`, `BOUND-*`, `ADR-*` with exit costs, `FIT-*` fitness checks, zero premature microservices |
| **`softflow-db`** | Database Engineering & Integrity | `DATABASE.md` | `TBL-*`, anti-race SQL constraints, RLS `POL-*`, `Q-*` + `EXPLAIN ANALYZE`, expand-and-contract `MIG-*` |
| **`softflow-plan`** | Atomic Implementation Planning | `PLAN.md` | Atomic `<= 5`-file tasks (`[ ] -> [x]`), resume-safe, adapts cleanly to UI or Backend-Only repos |
| **`softflow-agents`** | Persistent Repo Contract | `AGENTS.md` | Verified manifest commands (`PASS/FAIL/NOT RUN/BLOCKED`), 16-item senior protocol, mandatory pre-save sensitivity self-audit |
| **`softflow-build`** | Production Implementation | Real Code + Tests | Mode A (`PLAN.md`), Mode B (Direct Feature/Refactor/Bugfix), Mode C (`<= 3`-file Hotfix), 3-Phase Anti-Loop + Sibling Sweep + 5 deterministic gates |
| **`softflow-qa`** | Quality Engineering & Testing | `QA.md` + Test Suite | 5 modes, **7 test design techniques** (BVA, EP, Decision Table, State Transition, Pairwise, Error Guessing, Risk-Based), runner auto-detect (`Vitest`/`Jest`/`Playwright`/`Pytest`/`go test -race`/`k6`), `SCOPED QA GATE PASSED` |
| **`softflow-security`** | Defensive AppSec Auditing | `SECURITY.md` | Shift-Left `THREAT-*`/`SECREQ-*`, M1–M16 cross-stack checks, 7-point Anomaly Hunt, `CHAIN-*`, 3-Gate Triage, Mode E Diff-Only Retest, `SCOPED AUDIT GATE PASSED` |
| **`softflow-ops`** | DevOps, CI/CD, & Reliability | `OPS.md` + CI/Deploy | CI/CD hygiene, env parity (zero leaked secrets), rehearsed rollback plans, `/health` & structured logs, incident runbooks, read-only prod by default |

---

## Operating Profiles

Tell the router (`softflow`) which role you want, or just describe your task directly:

| Operating Profile | Typical Skill Sequence | Default Focus |
| :--- | :--- | :--- |
| **Product Engineer** | `prd` -> `design` -> `arch` -> `build` -> `qa` | End-to-end user value, fast verified shipping |
| **Full-Stack Engineer** | `plan` -> `build` -> `qa` -> `security` | Cohesive FE/BE/DB delivery, surgical diffs |
| **Frontend Engineer** | `design` -> `build` -> `qa` | 1:1 Design Bible fidelity, a11y, responsive `1440->320px` |
| **Backend / API Engineer** | `arch` -> `db` -> `build` -> `qa` -> `security` | API contracts, DB integrity, auth/RLS, idempotency |
| **Software Architect** | `prd` -> `arch` -> `db` -> `plan` | Boundaries, data flow, `ADR-*` exit costs, `FIT-*` |
| **QA Engineer** | `qa` *(reads existing docs/code)* | Risk-based `TC-*`, edge cases, automation, regression |
| **Security Engineer** | `security` *(reads existing docs/code)* | Threat modeling, M1–M16, Anomaly Hunt, `CHAIN-*` |
| **DevOps / SRE** | `ops` + `agents` + `security` | CI/CD, env hygiene, deploy/rollback, observability |

---

## Core Engineering Principles

1. **Four Honest Verification Statuses (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):**
   Agents must never confuse a missing test runner or unreachable environment with a pass or failure. Every check reports real evidence.
2. **5-Step Conflict Resolution Protocol:**
   When two documents or code disagree (e.g., `PRD.md` vs. `ARCHITECTURE.md`), the agent stops, cites exact conflicting IDs, explains option impacts, names the single-owner document, and waits for your approval instead of overwriting silently.
3. **Risk-Scaled Quality Gates:**
   A 1-line typo fix does not go through 7 gates; an auth/payment/schema release does.
4. **Strict Separation Between QA and Security:**
   `softflow-qa` verifies *"Does it work accurately and without regressions?"* while `softflow-security` verifies *"Can an attacker exploit or bypass it?"* Both use bounded **Diff-Only Retests** and explicit 4-line scoped stop gates (`SCOPED QA GATE PASSED` / `SCOPED AUDIT GATE PASSED`) so agents never trap you in endless nitpick loops or claim unqualified "100% secure / bug-free".
5. **Context-Based Rules (Not Dogma):**
   Rules adapt to context (for example, monospace fonts are avoided as decorative styling in business/consumer UIs, but allowed naturally in code blocks, terminals, logs, developer tools, or existing design systems).
6. **Zero Lost Brain-Dump & Zero Re-Interview Handoff:**
   Dump all your ideas, tech stack preferences, hosting, DB hints, and constraints once in `PRD.md` (`Technical Preferences & Downstream Handoff`). Downstream skills (`arch`, `db`, `design`, `plan`, `qa`, `security`, `ops`) absorb and sync those decisions directly into their canonical docs without asking you the same questions twice.

---

## Installation

### Option 1: Universal Skills CLI (Recommended)
```bash
npx skills add JanuarcProject/SoftFlow-Skills
```

### Option 2: Google Antigravity
Copy the `skills/softflow*` folders into your global skills directory:
- **macOS / Linux:** `~/.gemini/config/skills/`
- **Windows (PowerShell):**
```powershell
git clone https://github.com/JanuarcProject/SoftFlow-Skills.git
Copy-Item -Recurse -Force .\SoftFlow-Skills\skills\softflow* "$env:USERPROFILE\.gemini\config\skills\"
```
Invoke directly via `/softflow`, `/softflow-prd`, `/softflow-design`, `/softflow-qa`, `/softflow-build`, etc.

### Option 3: Claude Code
Install as a plugin or copy `skills/softflow*` into `.claude/skills/` (project) or `~/.claude/skills/` (global). Manifest included at `.claude-plugin/plugin.json`.

### Option 4: Cursor, Codex CLI, Windsurf, or Other Agents
Copy the `skills/` folders into your agent's skills/rules directory (e.g., `.cursor/skills/` or `.agents/skills/`).

### Option 5: Plain Web Chat (Gemini, ChatGPT, Claude Web, No MCP Required)
No CLI or MCP setup needed:
1. Upload **1** `SKILL.md` file directly into chat (e.g., `skills/softflow-design/SKILL.md` or `skills/softflow-qa/SKILL.md`).
2. Attach your reference image, screenshot, or code snippet if relevant.
3. Paste a starter prompt from [`prompts/en/`](prompts/en/) and write in your preferred language.

---

## Quick Examples

### 1. Add a Feature to an Existing Repo (No Full Planning Needed)
```text
/softflow-build
Add a monthly statistics summary card on the dashboard using our existing design system.
Follow the 3-Phase Anti-Loop Protocol and run verification checks when done.
```

### 2. Design From a Reference Screenshot (With or Without MCP)
```text
/softflow-design
Match the attached reference layout and visual feel closely, but adapt all content to my invoice tracker app.
Produce DESIGN.md and list any assets to generate with AST-* IDs.
```

### 3. Real QA Testing (Not Just Clicking Buttons)
```text
/softflow-qa
Design risk-based test cases using BVA and state transitions for our checkout and coupon flow,
run existing automated tests, and write the report into QA.md.
```

### 4. Bounded Security Audit -> Fix -> Diff-Only Retest
1. Run `/softflow-security` (Mode B or C) -> writes `SECURITY.md` with root-cause sibling sweep.
2. Run `/softflow-build` -> fixes `VULN-*` + adds regression tests.
3. Run `/softflow-security` (Mode E Diff-Only Retest) -> verifies patches and stops at `SCOPED AUDIT GATE PASSED`.

More ready-to-use prompts are in [`prompts/en/`](prompts/en/).

---

## Repository Structure

```text
SoftFlow-Skills/
├── .claude-plugin/
│   └── plugin.json
├── prompts/
│   └── en/
│       ├── 00-router-quick-start.txt
│       ├── 01-prd-discovery.txt
│       ├── 02-design-from-reference.txt
│       ├── 02-design-existing-project.txt
│       ├── 04-build-feature.txt
│       ├── 05-qa-testing.txt
│       ├── 06-security-audit.txt
│       ├── 06-security-retest.txt
│       └── 07-ops-cicd-deploy.txt
├── skills/
│   ├── softflow/SKILL.md
│   ├── softflow-prd/SKILL.md
│   ├── softflow-design/SKILL.md
│   ├── softflow-arch/SKILL.md
│   ├── softflow-db/SKILL.md
│   ├── softflow-plan/SKILL.md
│   ├── softflow-agents/SKILL.md
│   ├── softflow-build/SKILL.md
│   ├── softflow-qa/SKILL.md
│   ├── softflow-security/SKILL.md
│   └── softflow-ops/SKILL.md
├── LICENSE
└── README.md
```

---

## Troubleshooting & FAQ

- **Do I need to install MCP servers to use `softflow-design`?**
  No. If an MCP design tool (FigCraft, Figma, Canva, etc.) is active, `softflow-design` uses it automatically. If not (such as in Gemini, ChatGPT, or Claude web chats), it switches seamlessly to Chat-Only mode and still delivers a full `DESIGN.md` + `AST-*` asset specs.
- **Do I have to use all 10 skills in order?**
  No. Start anywhere. Every skill inspects only the files that actually exist in your repo and never blocks you over missing optional docs.
- **My repo has no test runner yet. Will `softflow-qa` or `softflow-build` fail?**
  No. They auto-detect your stack, run lightweight native checks when possible (e.g., `node --test`, `tsc`, `go test`), ask before installing new devDependencies, and honestly label missing suites `NOT RUN` or `BLOCKED`.
- **How do I use SoftFlow in Indonesian or another language?**
  Just write your prompt in Indonesian (or any language). Every skill enforces `language: auto` and will discuss and produce all artifacts in your language.

---

## Contributing

Contributions, issue reports, and benchmark test cases are welcome! Please keep every skill concise, single-file (`SKILL.md`), tool-agnostic, and grounded in real verifiable engineering workflows.

---

## License

MIT License. Copyright (c) 2026 [JanuarcProject](https://github.com/JanuarcProject). See [LICENSE](LICENSE).

## Acknowledgments

SoftFlow's methodology is original work authored under the MIT License, informed by ideas and public engineering discussions from the open-source AI agent community, including:
- `unslop` (Damir Sokolovsky, CC BY 4.0): deterministic UI craft and anti-slop guardrails
- `andrej-karpathy-skills`: Think Before Coding, Simplicity First, Surgical Changes, and Goal-Driven Execution
- Anthropic `frontend-design`, `impeccable`, `design-taste-frontend`, `antislop-ui`: anti-generic visual design standards
- `Claude-BugHunter`: developer-psychology anomaly hunting and attack-chaining inspiration
