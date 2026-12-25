# Visual Design, HTML/CSS, Photo, & Video Motion Discovery *(Child of `softflow-research`)*

Read this file **only** when studying how a website, app, HTML/CSS snippet, screenshot/photo, or video looks, lays out its pages, styles its components, or animates elements and scroll interactions (including hunting curated design references by category).

## 1. Category-Aware Curated Reference Hunting (`DES-REF-*`, Optional)
- When the user asks to find inspiring websites/apps without providing a URL, map the request to `softflow-design`'s **6 Category Profiles**: *Landing Page*, *Brand & E-Commerce*, *Mobile Consumer App*, *Web App/Dashboard/Dev-Tool*, *Place & Local Service*, or *Editorial/Portfolio/Media*.
- Hunt `3–6` standout, non-slop references from curated design galleries (*Godly, Awwwards, Siteinspire, Lapa Ninja, Land-book, Httpster, Mobbin, Refero, SaaSFrame, PageFlows*) and real flagship brand sites.
- **Anti-Slop & Variety Filter:** Reject generic SaaS templates, purple-neon AI gradients, cookie-cutter 3-column icon grids, and unrealistic concept-only shots. Select distinct visual angles.
- **Zero Fabricated URLs:** Include only live URLs directly observed in search/browser results (`[OBSERVED]`). If a gallery detail page requires login, mark `[BLOCKED: login]` and provide the public product URL instead.

## 2. Multi-Source Design, Layout, & CSS Extraction (`DES-REF-*`)
Extract exact visual and structural anatomy using the best available input & tool:

1. **Live Website / App — Mandatory Dual-MCP (`dembrandt` -> `craft-anything`) + Live Side-Pane Browser *(STRICT 1-by-1 Sequential — Never Parallel)*:**
   - **Step 1 — `dembrandt` / `design-extract` MCP *(MANDATORY, headless, run FIRST)*:** Run all 9 selective extractors (`get_page_structure`, `get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `get_brand_identity`, `check_contrast`) so **zero tokens are guessed**. Wait for completion and save `baselineJobId` in `RESEARCH.md` for `compute_drift`. Never overwrite SoftFlow's `DESIGN.md` with `generate_design_md`.
   - **Step 2 — `craft-anything` MCP *(MANDATORY, `headless: true`, run SECOND — NO Chrome popup)*:** Only after Step 1 finishes, call `web_site_open({ url, headless: true })` -> `web_site_capture({ widths: [1440, 768, 390], include_html: true, noise_pass: true })` -> `web_page_js_analyze` -> `web_page_states_capture` -> `web_walkthrough_record({ headless: true, ... })` -> **immediately call `web_site_close`** to free RAM before Step 3. Save baseline capture paths (`screenshot-1440.png`, `screenshot-390.png`, `noise-*.png`) in `RESEARCH.md` for `web_pixels_compare`.
   - **Step 3 — Live Built-In Side-Pane Browser Walkthrough *(Run THIRD — Only 1 Browser Alive at a Time)*:** After `craft-anything` closes, open the target URL in the host's built-in visible browser pane (Antigravity's `browser` subagent — never an external Chrome popup) and scroll/click autonomously (`0% -> 25% -> 50% -> 75% -> 100% -> 0%`) so the user sees the agent inspecting live hands-free without overloading RAM/CPU. *(Also serves as Tier 2 fallback if MCPs are offline).*
   - **Zero-Diff Detail & Local Asset Capture *(For 1:1 Replica / Local Sample Vault)*:** Record exact `@font-face`/Google Font URLs, breakpoints, sticky/scroll-lock zones, hover/active states, and—when the user opts for local asset capture (Option D)—download public images/SVGs into local `assets/` while flagging any protected/CORS/WebGL assets honestly.
2. **HTML / CSS Code Input *(Direct Source Dissection)*:**
   - Parse semantic layout structure (`header`, `nav`, `main`, grids, sticky containers, breakpoints), `:root` custom properties, color palette, typography scale/font imports, border/shadow/radius tokens, `@keyframes`, `transition`, and scroll-driven CSS (`animation-timeline`, `scroll-snap`, transform classes). Tag directly read code as `[OBSERVED]`.
3. **Photo / Screenshot Input *(Visual Dissection)*:**
   - Dissect page architecture, hero proportion, grid rhythm, typographic hierarchy & font personality, visually sampled color roles (canvas/surface/ink/accent/muted), card/nav/CTA anatomy, density level, and signature visual moments (`NOT RUN` for automated token extraction).

## 3. Per-Element Animation & Scroll Choreography Teardown (`MOTION-REF-*`)
Observe motion using the strongest real measurement method for the input type (**never guess motion curves**):
- **Live Website / URL:** Run active browser/`craft-anything` scroll passes (`0% -> 25% -> 50% -> 75% -> 100%`) and tab/state clicks paired with `dembrandt.get_motion` (never stop at static CSS `@keyframes` alone when live scrolling is possible).
- **Video Recording (`.mp4`/`.mov`/`.webm`/`.gif` — Frame-by-Frame Forensics *(Contact Sheet Grid)*):** Inspect chronologically at **`2–4 FPS`** (or **`4–8 FPS`** on fast micro-interactions) via native multi-frame video reading, OR use local **`ffmpeg`** into `.sf-video-frames/` stitched into **`4×3`/`4×4` timestamped Contact Sheet Grids (`tile=4x3`/`4x4`, ~`480px`/tile — 1–3 sheets cover 12–48 full frames cleanly while saving ~10× vision tokens; zoom single frames only for tiny micro-details; delete `.sf-video-frames/` immediately after analysis)**. Measure real `t_start -> t_end` (`Δframes / fps * 1000` ms), exact stagger offset (`ms`), per-frame displacement (`translate`/`scale`/`opacity`/`clip-path`/sticky pin), velocity decay -> derived easing (`ease-out` / `ease-in-out` / `linear` scroll-scrub / `spring` overshoot), and scrollbar movement to separate `on-load` vs `scroll-linked` triggers. Tag measured facts `[OBSERVED: video t=... @Nfps]`, easing `[DERIVED]`, and unseen states `[UNKNOWN]`.
- **HTML/CSS Code:** Parse real `@keyframes`, `transition`, `animation-timeline`, and JS motion hooks directly (`[OBSERVED]`).
- **Static Photo:** Never fabricate motion timings from a still image—state `Motion from static photo: NOT OBSERVABLE` honestly and defer motion proposals to `softflow-design`.
When handing off to `softflow-design`, clearly separate **reusable layout/UX/motion patterns** from **optional reference colors/fonts**, and keep Calm UI rules intact (active indicators appear only while busy, never as permanent healthy status dots).

Document every motion pattern cleanly so **`softflow-design`** (`DESIGN.md` `MOT-*`) can absorb and implement or adapt it directly:
- **`MOTION-REF-ID` & Element Target:** Exact section or component (e.g., Hero headline stagger, Sticky feature cards, Nav backdrop blur, CTA hover micro-interaction).
- **Trigger:** `on-load` | `viewport-enter` | `scroll-scrub` | `sticky-pin` | `hover` | `click` | `route/state-change`.
- **Visual Behavior & GPU Properties:** What visibly moves/fades/scales/clips (`transform`, `opacity`, `clip-path`, backdrop blur — flag any layout-thrashing properties like animating `height`/`top`/`width`).
- **Timing & Feel:** Observed/estimated duration (`ms`), stagger interval (`ms`), easing curve / spring feel (`cubic-bezier(...)` or spring physics), and scroll distance (`px`/`vh`).
- **Recommended Implementation Tech & Fallback:** CSS `@keyframes` / `animation-timeline: view()` / `Motion` / `GSAP ScrollTrigger` / `Lenis` + `prefers-reduced-motion` fallback and layout-compatibility caveats (e.g., sticky parent `overflow-x: clip`).
