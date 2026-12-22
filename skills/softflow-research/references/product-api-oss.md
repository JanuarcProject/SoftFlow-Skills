# Product Flows, API/Ecosystem, & Open-Source Audit *(Child of `softflow-research`)*

Read this file **only** when researching how a product/web/app works functionally, inspecting API/SDK/webhook ecosystems or `.har` captures, or evaluating open-source equivalents and licenses (Modes A/B/C — Layers 1, 2, 4, 5).

## 1. Input Modes *(Auto-Selected)*
- **Mode A — Reference URL, App, or Product Name (`1–3` targets):** Autonomous full-agent teardown using available web search, browser, `craft-anything` MCP, or `dembrandt` MCP.
- **Mode B — Idea / Feature Discovery *(No Link Given)*:** Search and select `2–3` strong real-world reference products + `2–4` open-source equivalents automatically.
- **Mode C — User-Provided Local Repo, App, Docs, Screenshots, or `.har`:** Passive/authorized teardown of provided artifacts + optional public/OSS cross-check.

## 2. Four Functional & Technical Research Layers
1. **Layer 1 — Product, UX Flow, & User Pain Teardown (`COMP-*`, `FLOW-REF-*`):**
   - Core job-to-be-done, onboarding -> primary action -> retention loop, state transitions (`Draft -> Active -> Completed`), offline/sync behavior, pricing/tier model, and recurring user feedback from public reviews/forums (App Store, Play Store, Reddit, GitHub Issues).
2. **Layer 2 — Technical, API, & Ecosystem Teardown (`TECH-REF-*`):**
   - Official REST/GraphQL/OpenAPI contracts, webhook events, OAuth/auth model, SDKs/plugins/extensions, rendering/caching/real-time cues, manifest/PWA metadata (`manifest.json`, `sitemap.xml`, `/.well-known/*`), engineering blogs, status pages, changelogs, and observed API design patterns (cursor vs offset pagination, idempotency keys, optimistic UI updates, error shapes).
   - Tag every claim strictly `[OBSERVED]`, `[DERIVED]`, `[INFERRED]`, or `[UNKNOWN]`.
   - When reading user-provided `.har` captures: extract route/payload/state shapes **only** and redact all tokens, cookies, API keys, and PII.
3. **Layer 4 — Open-Source Equivalents & Building Blocks (`OSS-*`):**
   - Identify credible open-source projects and libraries implementing the same underlying mechanics (e.g., collaborative editing, canvas engine, motion/scroll, job queue, auth, sync).
   - For every candidate, record: **repo URL, verified license (`MIT`/`Apache-2.0`/`BSD` vs `GPL`/`AGPL` copyleft warning), maintenance health (recent commits/stars/issues), architecture takeaway, and fit/risk**. Never guess licenses—mark `[UNKNOWN]` if unverified.
4. **Layer 5 — Comparison, Gaps, & Adaptation Notes (`GAP-*`, *Optional — Tailored to User Goal*):**
   - Summarize side-by-side strengths, weaknesses, and trade-offs matched to whatever the user actually wants (parity, learning, adaptation, or differentiation).
