# Visual Design, Video Scroll, & Web Token Discovery *(Child of `softflow-research`)*

Read this file **only** when the user wants to hunt for inspiring websites/apps by category, extract Design DNA from URLs/screenshots, or dissect scroll/interaction animations from live pages or screen-recording videos (Mode D / Layer 3).

## 1. Mode D — Category-Aware Curated Reference Hunting (`DES-REF-*`)
- Map the user's request to `softflow-design`'s **6 Category Profiles**: *Landing Page*, *Brand & E-Commerce*, *Mobile Consumer App*, *Web App/Dashboard/Dev-Tool*, *Place & Local Service*, or *Editorial/Portfolio/Media*.
- Hunt `3–6` standout, non-slop references from curated design galleries (*Godly, Awwwards, Siteinspire, Lapa Ninja, Land-book, Httpster, Mobbin, Refero, SaaSFrame, PageFlows*) and real flagship brand sites.
- **Anti-Slop & Variety Filter:** Reject generic SaaS templates, purple-neon AI gradients, cookie-cutter 3-column icon grids, and unrealistic art-only Dribbble shots. Select references with genuinely distinct visual angles.
- **Zero Fabricated URLs:** Include only live URLs directly observed in search/browser results (`[OBSERVED]`). If a gallery detail page sits behind login (e.g., Mobbin), mark `[BLOCKED: login]` and provide the public product URL instead.

## 2. Three-Tier Passive Design DNA Extraction *(Images, Web, & `dembrandt`)*
1. **Tier 1 — Live Browser / DevTools / Design-Token MCP *(Most Accurate)*:**
   - Use any active browser/DevTools/`dembrandt`/`design-extract` MCP to inspect computed styles and capture key section screenshots.
   - **`dembrandt` Guard:** Prefer selective tools (`check_robots`, `get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `get_page_structure`) to stay token-light. Treat output strictly as raw **`[OBSERVED]`** input; **never** overwrite SoftFlow's `DESIGN.md` with `generate_design_md` and never copy proprietary logos, images, code, or copy.
   - Stop and report honestly on CAPTCHA, login, or anti-bot walls—never bypass.
2. **Tier 2 — Public HTML / CSS / Manifest *(No Live Browser)*:** Read public font links, `:root` CSS variables, and `manifest.json` (`theme_color`, `background_color`); tag `[OBSERVED]` vs `[INFERRED]` / `[UNKNOWN]`.
3. **Tier 3 — User Screenshots or Reference Images:** Dissect composition, hero proportion, typography character, visually sampled color roles, card/nav patterns, and signature moment (`NOT RUN` for automated token extraction).

## 3. Video & Live-Scroll Choreography Teardown (`MOTION-REF-*`)
- Observe scroll & interaction motion via live browser scrolling (`0% -> 25% -> 50% -> 75% -> 100%`) **or** a user-provided 5–15s screen-recording video *(state honestly when static screenshots cannot reveal motion curves)*.
- Record each motion moment cleanly so `softflow-motion` can implement it directly:
  - `Trigger` (`on-load` / `viewport` / `scroll-scrub` / `sticky-pin` / `hover` / `click`)
  - `Target` & `GPU Properties` (`transform`/`opacity` only)
  - `Duration & Easing` + `Recommended Clean-Room Tech` (`CSS animation-timeline: view()` / `Motion` / `GSAP ScrollTrigger`)
  - `Reduced-Motion Fallback` + **Adapt vs. Drop** (flag heavy scroll-hijacking or decorative loops to drop).
