# Visual Design, HTML/CSS, Photo, & Video Motion Discovery *(Child of `softflow-research`)*

Read this file **only** when studying how a website, app, HTML/CSS snippet, screenshot/photo, or video looks, lays out its pages, styles its components, or animates elements and scroll interactions (including hunting curated design references by category).

## 1. Category-Aware Curated Reference Hunting (`DES-REF-*`, Optional)
- When the user asks to find inspiring websites/apps without providing a URL, map the request to `softflow-design`'s **6 Category Profiles**: *Landing Page*, *Brand & E-Commerce*, *Mobile Consumer App*, *Web App/Dashboard/Dev-Tool*, *Place & Local Service*, or *Editorial/Portfolio/Media*.
- Hunt `3–6` standout, non-slop references from curated design galleries (*Godly, Awwwards, Siteinspire, Lapa Ninja, Land-book, Httpster, Mobbin, Refero, SaaSFrame, PageFlows*) and real flagship brand sites.
- **Anti-Slop & Variety Filter:** Reject generic SaaS templates, purple-neon AI gradients, cookie-cutter 3-column icon grids, and unrealistic concept-only shots. Select distinct visual angles.
- **Zero Fabricated URLs:** Include only live URLs directly observed in search/browser results (`[OBSERVED]`). If a gallery detail page requires login, mark `[BLOCKED: login]` and provide the public product URL instead.

## 2. Multi-Source Design, Layout, & CSS Extraction (`DES-REF-*`)
Extract exact visual and structural anatomy using the best available input & tool:

1. **Live Website / App — Active MCPs First *(Automatic)*:**
   - **`craft-anything` MCP:** Explore pages, capture multi-viewport states (desktop + mobile), inspect real DOM/UI behavior, and **actively click open public tabs, drawers, or share/demo views** (not just the initial load) so interactive screens are directly `[OBSERVED]`.
   - **`dembrandt` / `design-extract` MCP:** Call selective tools (`get_page_structure`, `get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `get_brand_identity`) to pull exact computed CSS tokens, radii, elevation, and motion curves without token bloat. Record outputs as `[OBSERVED]` evidence—**never** overwrite SoftFlow's `DESIGN.md` with `generate_design_md`.
   - **Built-In Browser / Playwright / Chrome DevTools *(Fallback)*:** Open the URL, click public tabs/states, inspect section hierarchy, read computed CSS/fonts/colors/spacing, and capture screenshots if specialist MCPs are unavailable.
2. **HTML / CSS Code Input *(Direct Source Dissection)*:**
   - Parse semantic layout structure (`header`, `nav`, `main`, grids, sticky containers, breakpoints), `:root` custom properties, color palette, typography scale/font imports, border/shadow/radius tokens, `@keyframes`, `transition`, and scroll-driven CSS (`animation-timeline`, `scroll-snap`, transform classes). Tag directly read code as `[OBSERVED]`.
3. **Photo / Screenshot Input *(Visual Dissection)*:**
   - Dissect page architecture, hero proportion, grid rhythm, typographic hierarchy & font personality, visually sampled color roles (canvas/surface/ink/accent/muted), card/nav/CTA anatomy, density level, and signature visual moments (`NOT RUN` for automated token extraction).

## 3. Per-Element Animation & Scroll Choreography Teardown (`MOTION-REF-*`)
Observe motion from **active** live browser/`craft-anything` scroll passes (`0% -> 25% -> 50% -> 75% -> 100%`) and tab/state clicks (never stop at static CSS `@keyframes` alone when live scrolling is possible), paired with `dembrandt.get_motion`, **HTML/CSS `@keyframes`/JS motion code**, **or** a user-provided **video recording** *(note honestly when static photos cannot reveal motion curves)*.
When handing off to `softflow-design`, clearly separate **reusable layout/UX/motion patterns** from **optional reference colors/fonts**, and keep Calm UI rules intact (active indicators appear only while busy, never as permanent healthy status dots).

Document every motion pattern cleanly so **`softflow-design`** (`DESIGN.md` `MOT-*`) can absorb and implement or adapt it directly:
- **`MOTION-REF-ID` & Element Target:** Exact section or component (e.g., Hero headline stagger, Sticky feature cards, Nav backdrop blur, CTA hover micro-interaction).
- **Trigger:** `on-load` | `viewport-enter` | `scroll-scrub` | `sticky-pin` | `hover` | `click` | `route/state-change`.
- **Visual Behavior & GPU Properties:** What visibly moves/fades/scales/clips (`transform`, `opacity`, `clip-path`, backdrop blur — flag any layout-thrashing properties like animating `height`/`top`/`width`).
- **Timing & Feel:** Observed/estimated duration (`ms`), stagger interval (`ms`), easing curve / spring feel (`cubic-bezier(...)` or spring physics), and scroll distance (`px`/`vh`).
- **Recommended Implementation Tech & Fallback:** CSS `@keyframes` / `animation-timeline: view()` / `Motion` / `GSAP ScrollTrigger` / `Lenis` + `prefers-reduced-motion` fallback and layout-compatibility caveats (e.g., sticky parent `overflow-x: clip`).
