# Motion Choreography, Scroll Physics, & Element Transitions *(Child of `softflow-design`)*

Read this file **only** when designing or polishing UI animations, scroll choreography, smooth scroll, staggered reveals, or element transitions (`MOT-*`) inside `DESIGN.md` or directly on an existing frontend page.

## 1. Static-First Rule & Category Restraint
- **Static-First, Motion-Second:** Never layer complex scroll or entrance choreography onto a broken or unverified layout. Lock static desktop & mobile layout first, then specify or inject motion cleanly on top.
- **Two Working Modes *(Auto-Selected)*:**
  - **Spec Mode *(Writing `DESIGN.md`)*:** Document per-screen and per-element `MOT-*` specs directly inside `DESIGN.md` Section 5 (unified with visual design—never split into a separate `MOTION.md`).
  - **Polish Mode *(On Existing Frontend Code)*:** Inspect real DOM/CSS/components + `package.json`, run the **Motion Compatibility Gate** below, and add/refine 60fps GPU motion without redrawing static UI.
- **Category Restraint:** On `#4 Web App, Dashboard, & Dev-Tool`, keep motion fast and tactile (`120–180ms`)—never add slow scroll theatrics to daily operational tools. Reserve rich scroll choreography for `#1 Landing Page`, `#2 Brand & E-Commerce`, `#5 Place`, and `#6 Editorial/Portfolio`.

## 1.5 Forensic Video & Static-Photo Motion Extraction *(Measure, Never Guess)*
Because `craft-anything` and `dembrandt` only measure live URLs, apply this strict protocol whenever the user provides a **video recording** or **static photo**:
- **Video Input (`.mp4`, `.mov`, `.webm`, `.gif`) — Frame-by-Frame Forensics:**
  1. **Extract Real Chronological Frames:** Read the video via native multi-frame video inspection at **`2–4 FPS`** (or **`4–8 FPS`** on short `<= 10s` fast micro-interactions). If native multi-frame video reading is unavailable or too coarse, use local **`ffmpeg`** (if installed) into a temporary scratch folder (e.g., `.sf-video-frames/` via `fps=4` or scene detection) and inspect the timestamped PNG sequence sequentially with Vision AI. **Always delete `.sf-video-frames/` immediately after analysis.**
  2. **Measure 5 Concrete Signals *(Zero Guessing)*:**
     - **Exact Timeline & Stagger:** Compute real duration from frame span (`Δframes / fps * 1000` ms) and exact stagger gap (`ms`) between consecutive elements.
     - **Transform Trajectory:** Track real per-frame changes in `translateX/Y` (% or px), `scale`, `rotate`, `opacity`, `clip-path`/mask wipe, blur, and sticky pin start/release points.
     - **Velocity -> Derived Easing Curve:** Compare step sizes (`Δpos`) across equal frame intervals: large initial jump decaying smoothly = `ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`); slow-fast-slow = `ease-in-out`; uniform steps = `linear` / scroll-scrub; slight pass-and-settle = `spring` overshoot.
     - **Trigger & Layer Sequence:** Detect whether motion is `on-load` vs `scroll-linked` (by observing viewport/scrollbar movement across frames) and record exact layer order (`Background -> Headline mask -> Cards -> CTA`).
     - **Honest Epistemic Tags:** Tag measured timings `[OBSERVED: video t=0.25s..0.75s @4fps]`, computed easing `[DERIVED]`, and unseen states (e.g. hover not shown) `[UNKNOWN]`.
- **Static Photo Input — Zero Fabrication Rule:** A still image has no time axis. Never invent "observed" durations/easings from a photo; state `Motion from static photo: NOT OBSERVABLE`, then propose a category-appropriate motion blueprint (Section 3) for user confirmation.

## 2. Mandatory Motion Compatibility Gate *(Solving Design A x Animation B Conflicts)*
Before implementing any scroll, sticky, or stagger animation, inspect the target design/code against the requested motion for **5 real compatibility hazards**:
1. **Sticky-Breaking Ancestors:** `overflow: hidden` or CSS `transform`/`filter` on an ancestor kills `position: sticky` and breaks pinned scroll scenes *(fix: use `overflow-x: clip` on outer wrappers instead)*.
2. **Vertical Runway Deficit:** Scroll-scrub, parallax, or sticky storytelling needs breathing room (`100dvh–200dvh`); cramming it into a short, dense section causes overlap or late triggers.
3. **Stagger Fatigue:** Sequential 1-by-1 reveals look crisp on 3–6 hero/highlight items, but feel sluggish on long catalogs, tables, or grids.
4. **Touch & Low-RAM Friction:** Aggressive smooth-scroll hijacking feels laggy on mobile touchscreens, trackpads, and 4 GB RAM machines; excessive pinned layers drop FPS.
5. **Category Mismatch:** Expressive campaign physics clash with dense utility dashboards/forms.

**When a conflict is detected -> STOP and present 3 clear options (`"go default"` allowed):**
- **Option A — Adapt the Motion *(Keep Design A 100% Intact — Default)*:** Scale heavy scroll-pinning down to crisp viewport reveals (`translateY(14px) + opacity`, `260–320ms`, short stagger `30–60ms` capped `<= 400ms`, `once: true`) + tactile hover/press feedback.
- **Option B — Adjust 1–2 Key Sections of Design A *(Make Stage for Animation B)*:** Expand only the Hero or 1 Showcase section to `min-h-[100dvh]` with `overflow-x: clip`, leaving all other sections untouched.
- **Option C — Hybrid Motion Zones *(Recommended for Flagship Sites)*:** Full scroll/stagger choreography in Hero & Story Showcase bands; instant tactile `120–180ms` in Catalog, Forms, Tables, and Footer.

## 2.5 Layout-Aware Motion Storyboard *(Explain Enter, Scroll, & Exit Before Locking `MOT-*`)*
Read the locked `DESIGN.md` / FigCraft layout first so every animation maps to **real sections and elements of this exact design** (never generic theory). Before finalizing `MOT-*` or writing code, present a plain-language **Section-by-Section Motion Storyboard** for user confirmation:
- **Target Element & Role:** Which real element moves (e.g., Hero H1, Device Mockup `AST-01`, Feature Cards `1..3`) and which static elements deliberately stay still.
- **Enter Choreography:** Exactly how it enters (e.g., per-letter/per-word masked reveal, stagger 1-by-1, scale/clip-path rise, exact timing & stagger).
- **Scroll Behavior & Flow:** Free scroll vs. scroll-scrub vs. pinned/staged showcase (explicitly stating when the section pins, how each step progresses with scroll, and when it releases to continue scrolling—keeping touch/mobile scroll safe and never trapping users).
- **Exit & Return Behavior:** How it exits on scroll-out or route leave (e.g., subtle parallax fade-out, reverse scrub, or stays settled with `once: true` when scrolling back up).
- **Hover / Click Micro-Interaction:** Exact tactile response on interactive controls.
Wait for user approval/tweaks on this storyboard before locking `MOT-*` into `DESIGN.md`.

## 3. Unified Motion Language & Core Patterns (`MOT-*`)
Define **one** cohesive motion grammar per product (absorb `MOTION-REF-*` from `RESEARCH.md` when present):
- **Easing & 3 Duration Tiers:** Crisp decelerating ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`) or one consistent spring profile. **`Fast` (`120–180ms`)** controls/hover/tooltips · **`Base` (`240–360ms`)** entrances/modals/tabs/swatches · **`Slow` (`450–700ms`)** flagship hero or scroll-linked storytelling. Rapid hover/click/toggle interactions must be **interruptible**.
- **5 Core Patterns:**
  1. **Staggered Entrance Reveals *(1-by-1)*:** `once: true`, step `30–60ms`, total group cap `<= 400ms`, small groups (`<= 6` items) or visible batches only.
  2. **Smooth Scroll *(Optional)*:** Lightweight smoothing on **desktop pointer devices only** (`@media (pointer: fine)` + not reduced-motion); keep **100% native OS scrolling on mobile/touch** and never hijack native wheel/trackpad velocity.
  3. **Sticky Storytelling & Scroll-Scrub:** `overflow-x: clip` ancestors, `min-h-[100dvh]` stages, GPU `transform`/`opacity` only, modest scrub (`0.5–1s`), debounced `ScrollTrigger.refresh()`.
  4. **State & Shared-Element Transitions:** Tab indicator slides, accordion clip reveals, drawer/sheet entry+exit, and swatch/image crossfades.
  5. **Tactile Micro-Interactions:** Subtle card/link hover step (`-2px` lift or `1.02` image zoom inside clipped frame), `:active` press (`scale(0.98)`), clear `:focus-visible`.

## 4. Progressive Tech Ladder, 60fps Performance, & Reduced-Motion Gates
Inspect `package.json` first and pick the simplest tier that fits *(ask before installing new dependencies)*:
1. Native CSS transitions/`@keyframes` + `IntersectionObserver` -> 2. CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`) -> 3. `Motion` (`motion/react` / `motion`) -> 4. `GSAP` + `ScrollTrigger` / `gsap.quickTo()`.

- **Hard Performance & Cleanup Gates:** Animate **only `transform` and `opacity`** (never `top`/`left`/`width`/`height`/`margin`/`padding`, never `transition-all`); apply `will-change` selectively only on actively animating elements; batch DOM reads before writes; never leave hero/critical content stuck at `opacity: 0` if JS fails; disconnect `IntersectionObserver`, cancel `rAF`, and revert `gsap.context()` / kill `ScrollTrigger` on unmount.
- **Zero Motion Slop:** Ban endless decorative loops (`animate-pulse` on cards/status dots, perpetual floating icons, auto-advancing carousels), noisy particle backgrounds, and lagging custom cursors.
- **Mandatory `prefers-reduced-motion: reduce`:** Disable parallax, smooth-scroll inertia, slides, and scroll-scrub; fall back to instant state or minimal `<= 150ms` opacity dissolve.
- **Verification (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Verify `1440/768/390/320px` zero overflow, working `position: sticky`, zero elements stuck invisible, clean `prefers-reduced-motion`, native mobile touch scroll, unmount cleanup, and `0 console.error`.
