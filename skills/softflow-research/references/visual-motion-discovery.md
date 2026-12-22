# Visual Design, Video Scroll, & Web Token Discovery *(Child of `softflow-research`)*

Read this file **only** when the user wants to hunt for inspiring websites/apps by category, inspect UI/UX from live URLs/apps/screenshots, or dissect scroll/interaction animations from live pages or videos (Mode D / Layer 3).

## 1. Mode D — Category-Aware Curated Reference Hunting (`DES-REF-*`)
- Map the user's request to `softflow-design`'s **6 Category Profiles**: *Landing Page*, *Brand & E-Commerce*, *Mobile Consumer App*, *Web App/Dashboard/Dev-Tool*, *Place & Local Service*, or *Editorial/Portfolio/Media*.
- Hunt `3–6` standout, non-slop references from curated design galleries (*Godly, Awwwards, Siteinspire, Lapa Ninja, Land-book, Httpster, Mobbin, Refero, SaaSFrame, PageFlows*) and real flagship brand sites.
- **Anti-Slop & Variety Filter:** Reject generic SaaS templates, purple-neon AI gradients, cookie-cutter 3-column icon grids, and unrealistic art-only Dribbble shots. Select references with genuinely distinct visual angles.
- **Zero Fabricated URLs:** Include only live URLs directly observed in search/browser results (`[OBSERVED]`). If a gallery detail page sits behind login (e.g., Mobbin), mark `[BLOCKED: login]` and provide the public product URL instead.

## 2. Three-Tier Design DNA Extraction *(Auto `craft-anything` + `dembrandt` -> Browser -> Screenshots)*
1. **Tier 1 — Active Inspection MCPs *(Automatic When Connected)*:**
   - **`craft-anything` MCP:** Inspect its live tool schema and use it automatically for multi-viewport captures, page state inspection, and structured evidence gathering (following the user's active Clean-Room/Deep mode).
   - **`dembrandt` / `design-extract` MCP:** Pair selective tools (`check_robots`, `get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `get_page_structure`) to pull exact computed colors, type scale, radii, spacing, and CSS motion tokens without token bloat. Treat outputs as raw **`[OBSERVED]`** data—**never** overwrite SoftFlow's `DESIGN.md` with `generate_design_md`.
   - **Browser / DevTools MCP (`playwright-mcp`, `chrome-devtools-mcp`, built-in browser):** Open public URLs, capture section screenshots, and read computed styles directly.
   - Stop and report honestly on CAPTCHA, login, or anti-bot walls—never bypass.
2. **Tier 2 — Public HTML / CSS / Manifest *(No Live Browser/MCP)*:** Read public font links, `:root` CSS variables, and `manifest.json` (`theme_color`, `background_color`); tag `[OBSERVED]` vs `[INFERRED]` / `[UNKNOWN]`.
3. **Tier 3 — User Screenshots or Reference Images:** Dissect composition, hero proportion, typography character, visually sampled color roles, card/nav patterns, and signature moment (`NOT RUN` for automated token extraction).

## 3. Video & Live-Scroll Choreography Teardown (`MOTION-REF-*`)
- Observe scroll & interaction motion via live browser/`craft-anything` captures (`0% -> 25% -> 50% -> 75% -> 100%`), `dembrandt.get_motion`, **or** a user-provided 5–15s screen-recording video *(state honestly when static screenshots cannot reveal motion curves)*.
- Record each motion moment cleanly so `softflow-motion` can implement it directly:
  - `Trigger` (`on-load` / `viewport` / `scroll-scrub` / `sticky-pin` / `hover` / `click`)
  - `Target` & `GPU Properties` (`transform`/`opacity` only)
  - `Duration & Easing` + `Recommended Tech` (`CSS animation-timeline: view()` / `Motion` / `GSAP ScrollTrigger`)
  - `Reduced-Motion Fallback` + performance notes (flag scroll-hijacking or heavy loops that hurt UX/FPS).
