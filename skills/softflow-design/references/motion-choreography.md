# Motion Choreography, Scroll Physics, & Element Transitions *(Child of `softflow-design`)*

Read this file **only** when designing or polishing UI animations, scroll choreography, smooth scroll, staggered reveals, or element transitions (`MOT-*`) inside `DESIGN.md` or directly on an existing frontend page.

## 1. Layout-First Rule & Category Restraint
- **Concept/Layout-First, Motion-Aligned Before Drawing *(Or Polish After)*:** Never improvise motion in a vacuum without knowing the layout. Use the agreed **design concept/section map** (from chat/`RESEARCH.md` before FigCraft) OR an already-built `DESIGN.md`/frontend layout as the stage—checking compatibility *before* drawing on FigCraft saves redrawing later!
- **Strict `Motion-Only Donor` Quarantine:** When borrowing animations/interactions from another sample (HTML/JS folder, URL, or motion dictionary) for a **different** layout/brand, **ignore 100% of the motion donor's HTML structure, grid, colors, fonts, borders, and visual styling**—extract ONLY its motion mechanics (engine, triggers, durations, easings, scroll/hover behavior) into `DESIGN.md` `MOT-*` and never carry its layout or CSS into the build.
- **Three Flexible Entry Points *(Auto-Selected)*:**
  - **Pre-Canvas Motion Alignment *(Recommended — Still in Chat, FigCraft Closed)*:** Analyze Video/URL/HTML/brief against the confirmed visual concept -> run Motion Compatibility Gate -> present Motion Storyboard for approval -> save `MOTION-REF-*`/`MOT-*` notes ready to merge into `DESIGN.md` when FigCraft executes.
  - **Unified Spec Mode *(Writing `DESIGN.md`)*:** Merge finalized FigCraft visual design (`DS`, `SCR-*`, `CMP-*`, `AST-*`) + confirmed motion specs (`MOT-*`) into **one unified `DESIGN.md`** (never split into a separate `MOTION.md`).
  - **Polish Mode *(On Existing Frontend Code / Canvas)*:** Inspect real DOM/CSS/components + `package.json`, run the **Motion Compatibility Gate**, and add/refine 60fps GPU motion without redrawing static UI.
- **Category Restraint:** On `#4 Web App, Dashboard, & Dev-Tool`, keep motion fast and tactile (`120–180ms`)—never add slow scroll theatrics to daily operational tools. Reserve rich scroll choreography for `#1 Landing Page`, `#2 Brand & E-Commerce`, `#5 Place`, and `#6 Editorial/Portfolio`.

## 1.5 Forensic Video & Static-Photo Motion Extraction *(Measure, Never Guess)*
Because `craft-anything` and `dembrandt` only measure live URLs, apply this strict protocol whenever the user provides a **video recording** or **static photo**:
- **Video Input (`.mp4`, `.mov`, `.webm`, `.gif`) — Frame-by-Frame Forensics *(Token-Efficient Contact Sheet Grid)*:**
  1. **Extract Chronological Frames Efficiently:** Read via native multi-frame video inspection at **`2–4 FPS`** (or **`4–8 FPS`** on fast micro-interactions). When using local **`ffmpeg`** into `.sf-video-frames/`, **stitch chronological frames into `4×3` or `4×4` Contact Sheet Grids (`tile=4x3` / `4x4`, scaled ~`480px` per tile with timestamp overlay — `1–3` sheets cover 12–48 full frames at 10× lower vision-token cost than opening dozens of loose PNGs!)**. Inspect single full-res frames **only** when zooming into tiny micro-details (e.g., per-letter split text). **Always delete `.sf-video-frames/` immediately after analysis.**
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

## 2.5 Layout-Aware Motion Storyboard *(Unconstrained & Flexible — Before FigCraft / Locking `MOT-*`)*
Read the confirmed **design concept/section map** (from chat/`RESEARCH.md`) OR existing `DESIGN.md`/FigCraft layout first so every animation uses the **actual design concept as its stage** (never generic theory). **Never lock the user into one animation style or a fixed checklist**—support any motion sourced from a Video, a URL, mixed references, **or designed freely without any reference** (whether text/clip reveals, scroll-scrub, pinned storytelling, parallax, shared-element morphing/FLIP, SVG path draw, image masks, 3D/Canvas/WebGL/Lottie, magnetic hover/cursor physics, or page transitions).

Before opening FigCraft or finalizing `MOT-*`, present a clear, plain-language **Section-by-Section Motion Storyboard** tailored to what this specific design actually needs:
- **What Moves & Why:** Map real design sections/elements to the exact motion ideas adapted from the reference (or proposed freely), noting which static elements deliberately stay calm.
- **Full Motion Behavior *(Any Relevant Dimension)*:** Explain clearly in human terms how each animated element behaves—**Enter**, **Scroll/Pinned/Scrub Flow** (including when a pinned stage advances and releases cleanly), **Exit / Scroll-Back**, **Continuous/Parallax/3D/SVG/Morph effects**, and **Hover/Click/Gesture interactions**.
Wait for user approval/tweaks on this storyboard—once confirmed alongside the visual concept, execute FigCraft and merge both into one unified `DESIGN.md`.

## 3. Unified Motion Language & Open Motion Palette (`MOT-*`)
Define **one** cohesive motion feel per product (absorb `MOTION-REF-*` from `RESEARCH.md` when present, or compose freely to fit the design's personality):
- **Easing & Duration Feel:** Commit to a coherent timing/physics family (crisp ease-out `cubic-bezier(0.22, 1, 0.36, 1)`, expressive editorial curves, or tuned spring physics) scaled by role (`Fast 120–180ms` controls · `Base 240–360ms` entrances/transitions · `Slow 450–800ms+` flagship storytelling/scrub). Rapid hover/click/toggle interactions must stay **interruptible**.
- **Flexible Motion Vocabulary *(Non-Exhaustive — Mix Freely, Never Locked to One Pattern)*:**
  1. **Typography & Staggered Reveals:** Split-letter/word/line clip masks, staggered element entrances (`once: true` or reverse scrub as intended; watch stagger fatigue on huge grids).
  2. **Smooth Scroll *(Optional)*:** Lightweight smoothing on **desktop pointer devices only** (`@media (pointer: fine)` + not reduced-motion); keep **native OS scrolling smooth on mobile/touch**.
  3. **Sticky Storytelling, Scroll-Scrub, & Parallax:** `overflow-x: clip` ancestors, `min-h-[100dvh]` stages, pinned step sequences, image mask/scale reveals, depth parallax, debounced `ScrollTrigger.refresh()`.
  4. **Shared-Element Morphing, SVG, & Rich Visuals:** Layout FLIP/shared-element transitions, tab/accordion/drawer morphs, SVG stroke/path draw, Lottie/Rive, or Canvas/WebGL/3D scenes when the design or reference calls for them.
  5. **Interactive & Tactile Physics:** Hover lifts/image zoom inside clipped frames, magnetic/pointer-follow micro-physics (`gsap.quickTo` / spring), `:active` press feedback, clear `:focus-visible`.

## 4. Progressive Tech Ladder, 60fps Performance, & Reduced-Motion Gates
Inspect `package.json` first and pick the simplest tier that delivers the chosen motion cleanly *(ask before installing new dependencies)*:
1. Native CSS transitions/`@keyframes` + `IntersectionObserver` -> 2. CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`) -> 3. `Motion` (`motion/react` / `motion`) -> 4. `GSAP` + `ScrollTrigger` / `gsap.quickTo()` / `Lenis` -> 5. `Lottie` / `Rive` / `Canvas` / `Three.js` *(when 3D, shader, or vector character motion is needed)*.

- **Hard Performance, Short-Viewport, & Fast-Scroll Safety Gates:**
  - Prefer compositor-only `transform`, `opacity`, and one-shot `clip-path` (avoid layout-thrashing `top`/`left`/`width`/`height`/`margin`/`padding`, `transition-all`, or looping `background-position`/`filter`/`mask`); keep `<= 3` blurred layers on screen; apply `will-change` selectively; batch DOM reads before writes.
  - **Boot & Fast-Scroll Safety:** Gate pre-states under a `.motion` class added only when reduced-motion is off, with a **`2.5s` safety fallback** removing `.motion` if GSAP fails to load (never leave hero/critical content stuck at `opacity: 0`); start fast-scroll reveals late enough (`top 90–98%`) and derive active pinned steps from scroll position; cap stagger indices (`min(i, 8)`); set `img { color: transparent }` and eager-load above-the-fold images (never `loading="lazy"` on visible hero imagery).
  - **Short-Viewport Pin Gate (`1290×532`):** Gate `pin: true` on **both width AND viewport height** (e.g., `gsap.matchMedia()` with `(min-height: 620px)` alongside width) so short laptops (`1290×532` / `1366×640`) never clip hero CTAs or overlap pinned sections over headings; always call `ScrollTrigger.refresh()` after accordion/filter height changes.
  - **Lifecycle Cleanup:** Pause idle/marquee loops off-screen via `IntersectionObserver` (`.is-still`), stop rAF springs once settled, disconnect `IntersectionObserver`, cancel `rAF`, dispose Canvas/WebGL, and revert `gsap.context()` / kill `ScrollTrigger` on unmount.
- **Zero Unrequested Motion Slop:** Ban cheap unrequested filler (`animate-pulse` on cards/status dots, jittery floating icons, laggy low-FPS custom cursors, or identical `fade-up` slapped onto every heading and card). Intentional flagship craft (e.g., smooth editorial marquee, pointer magnetic effect, 3D hero) is **allowed** whenever requested by the user or anchored in their motion reference, provided it maintains 60fps and clean reduced-motion fallback.
- **Mandatory `prefers-reduced-motion: reduce`:** Disable parallax, smooth-scroll inertia, slides, and scroll-scrub; collapse pinned stages to normal flow; fall back to instant state or minimal `<= 150ms` opacity dissolve.
- **Verification (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Verify `1920/1440/1290×532/768/390/320px` zero overflow, height-gated `position: sticky`/pins, zero elements stuck invisible on fast scroll, clean `prefers-reduced-motion`, native mobile touch scroll, unmount cleanup, and `0 console.error`.
