# Product Flows, Architecture/API, & Open-Source Audit *(Child of `softflow-research`)*

Read this file **only** when studying how a website, app, or system works functionally or architecturally—UX flows, state machines, frontend-backend interactions, public APIs/SDKs/webhooks, `.har`/code captures, or open-source building blocks feeding `PRD.md`, `ARCHITECTURE.md`, `DATABASE.md`, `SECURITY.md`, and `PLAN.md`.

## 1. Input Modes *(Auto-Selected & Combinable)*
- **Mode A — Live Website, App, or Product Name (`1–3` targets):** Autonomous exploration using `craft-anything` MCP, `dembrandt` MCP, built-in browser/DevTools, and web search.
- **Mode B — Idea / Category Discovery *(No Link Given)*:** Search and select `2–3` strong real-world reference products + `2–4` open-source equivalents automatically.
- **Mode C — User-Provided Artifacts:** Analyze pasted HTML/CSS/JS, video walkthroughs, screenshots, `.har` captures, docs, or local repos directly + optional public/OSS cross-check.
- **Hybrid User-Concept Support:** If the user wants to study how an existing site/app works on the frontend or UX while combining it with **their own custom backend, data model, or business logic**, separate `[OBSERVED]` reference mechanics cleanly from the user's custom requirements in `GAP-*` and `Downstream Handoff`.

## 2. Four Functional & Technical Research Layers
1. **Layer 1 — Product, UX Flow, & Page State Mechanics (`COMP-*`, `FLOW-REF-*`):**
   - Core job-to-be-done, page/screen inventory, onboarding -> primary action -> retention loop, state transitions (`Draft -> Active -> Completed`), offline/sync/real-time behavior, pricing/tier model (if relevant), and recurring user feedback from public reviews/forums/issues.
2. **Layer 2 — Technical, Architecture, API, & Ecosystem Teardown (`TECH-REF-*`):**
   - Frontend framework & rendering cues (SSR/CSR/islands, hydration, caching, routing), real-time channels (WebSocket/SSE/polling), auth/session patterns, official REST/GraphQL/OpenAPI contracts, webhook events, SDKs/plugins, PWA/manifest metadata (`manifest.json`, `sitemap.xml`, `/.well-known/*`), engineering blogs, and observed API patterns (pagination, idempotency, optimistic UI, error shapes).
   - Tag every claim strictly `[OBSERVED]`, `[DERIVED]`, `[INFERRED]`, or `[UNKNOWN]`—never pretend inferred backend internals were directly observed.
   - When reading user-provided `.har` captures or traces: extract route/payload/state shapes **only** and redact all tokens, cookies, API keys, and PII.
3. **Layer 3 — Open-Source Equivalents & Building Blocks (`OSS-*`):**
   - Identify credible open-source projects and libraries implementing the same underlying mechanics (e.g., canvas engine, rich editor, scroll/motion engine, auth, queues, sync, scraping, UI primitives).
   - For every candidate, record: **repo URL, verified license (`MIT`/`Apache-2.0`/`BSD` vs `GPL`/`AGPL` copyleft notice), maintenance health (recent commits/stars/issues), architecture takeaway, and fit/risk** (explicitly flag cross-OS build hazards such as native C++/CGO compilation on Windows or high RAM overhead). Never guess licenses—mark `[UNKNOWN]` if unverified.
4. **Layer 4 — Synthesis, Custom Ideas, & Non-Prescriptive Stack Options (`GAP-*`):**
   - Map side-by-side strengths, weaknesses, reusable patterns, and where the user's own backend/product ideas plug in cleanly.
   - Unless the user already locked a stack, present **2 concrete stack options with honest trade-offs** (never mirror the reference's tech stack blindly) so `PRD.md` and `ARCHITECTURE.md` stay 100% user-driven.
