# Reference Adaptation, Forensic Visual Copy, & Asset Triage Protocol *(Child of `softflow-design`)*

Read this file **only** when the user provides reference screenshots, HTML/CSS, a website URL, or `RESEARCH.md` `DES-REF-*`/`MOTION-REF-*` entries (Path 2).

## 1. Absorbing `RESEARCH.md` or Direct Reference Input *(No Redundant Scraping)*
- **If `RESEARCH.md` already contains `DES-REF-*` / `MOTION-REF-*`:** Absorb those observed tokens, layouts, and motion specs directly into `DS / 01..06` and `DESIGN.md` Section 5 (`MOT-*`) without re-scraping the site.
- **If jumping straight to `/softflow-design` with a URL, HTML, or image:** Use active inspection MCPs (**`craft-anything`**, **`dembrandt`**, `playwright-mcp`, `chrome-devtools-mcp`, or built-in browser) if connected, or dissect the user's screenshots/HTML directly.
- **MCP Guard (`dembrandt`):** Treat extracted outputs as raw **`[OBSERVED]`** tokens; prefer selective tools (`get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `check_contrast`, `compute_drift`) and **never** let `generate_design_md` overwrite SoftFlow's `DESIGN.md` contract (`DS / 01..06`, `SCR-*`, `MOT-*`, Calm UI).
- **Blocked / Offline Fallback:** If live URL inspection is blocked or unavailable, ask for 1–2 screenshots (or a 5–15s video clip / HTML snippet) and note visually sampled tokens honestly (`NOT RUN` for automated extraction).

## 2. How 1:1 Reference Copying Works *(Chat Concept First -> Motion Align -> FigCraft Build -> Visual Diff)*
Never glance at a reference and jump straight into drawing on canvas. Follow this 4-stage precision pipeline:
1. **Stage 1 — Chat-First Forensic Blueprint & Asset Triage *(DO NOT Open/Draw on FigCraft Yet)*:**
   - Measure/map every section top-to-bottom in chat first: viewport width/height, grid column ratios (e.g., `55% / 45%`, 3-col bento), exact visual alignment, section heights, negative space rhythm, background layers (solid/gradient/grid/lighting), typography anatomy (font character, weight, size ratio, tracking, line-height, case), border/radius/shadow depth, and overlapping/floating details.
   - Present the full screen inventory (`SCR-01..NN`), component list (`CMP-*`), and **Asset Triage Table (`AST-*`, Section 4 below)** in chat for confirmation (plus allow a separate **Motion Concept & Storyboard** turn before opening FigCraft so any layout adjustments needed for scroll/pinned motion happen *before* drawing!).
2. **Stage 2 — Open FigCraft: Design-System-First (`DS / 01..06`) + Batch Gate (`"go default"` allowed):**
   - Only after concept, assets (`AST-*`), and optional motion storyboard are confirmed -> open MCP canvas (`FigCraft`), build the separated **Master Design System** (`DS / 01..06`) first, verify WCAG contrast (`PASS`) + PNG preview, and confirm before drawing screens. *(For a single isolated screen/component, keep DS compact to only what is used).*
   - If the inventory has **`> 4` screens**, offer 3 choices before drawing: **(A) Batched 3–5 screens/round *(Recommended)***, **(B) Generate all at once**, or **(C) Selected priority screens first**. If `<= 4` screens, proceed right after approval.
3. **Stage 3 — Assemble Screens (`SCR-*`) + Wire Flows + Unified `DESIGN.md`:** Build every screen strictly from locked tokens, `CMP-*`, and approved `AST-*` assets; run the **Distill Subtraction Pass**; wire interactive flows (`references/mcp-prototypes.md` if MCP active); and write **one unified `DESIGN.md`** merging the finalized FigCraft visual design (`DS`, `SCR-*`, `CMP-*`, `AST-*`) with the confirmed motion research/storyboard (`MOT-*`).
4. **Stage 4 — Mandatory Side-by-Side Visual Self-Critique Loop *(Before Delivering)*:**
   - Render a PNG screenshot of every completed screen and compare it **side-by-side against the reference photo**.
   - Inspect proportions, spacing, typography weight/size, alignment, asset framing, overlap/clipping, and contrast. Fix visible gaps (up to 2 surgical polish passes) before presenting the result.
   - For unmatched PRD screens, keep 100% of the locked Design System and label `Follow Reference Shape` vs. `Adapted Best Layout (Same DS)`.

## 3. Four Fidelity Levels *(Infer From Prompt; Ask Briefly if Unclear)*
1. **`1:1 Replica`:** Match layout, proportions, colors, type, radii, elevation, asset style, and visual composition as closely as technically possible.
2. **`Same Concept, Adapted`:** Same domain; lock visual structure while swapping brand, copy, numbers, and assets to the user's product.
3. **`Style Lock, New Content`:** Lock 100% of reference look/structure; strip 100% of old content and populate from `PRD.md`/brief (zero technical leaks).
4. **`Hybrid / Remix`:** Blend references (e.g., visual from photo + motion from URL/video) or alter specified elements per user direction.

## 4. Mandatory 4-Class Asset Triage & Dual-Path Generation Gate (`AST-*`)
**Hard Anti-Crude-Shapes Rule:** Never approximate realistic hardware, 3D renders, product photos, or intricate illustrations using crude primitive rectangles/circles/ellipses in FigCraft or CSS.

Before drawing any screen containing visual media, classify every non-text visual element into **4 explicit classes**:
1. **`CLASS-1 — Pure UI Vector / Auto-Layout` (`DRAW DIRECTLY`):** Buttons, cards, inputs, tables, navbars, pills, simple geometric dividers, and standard `16–24px` line icons -> build natively with Auto-Layout / CSS / crisp SVG.
2. **`CLASS-2 — Realistic / 3D / Hardware / Photo / Complex Illustration` (`MANDATORY AST-* — NEVER PRIMITIVE SHAPES`):** Realistic phone/laptop hardware, 3D objects/glass/abstract renders, product/food/people photography, complex characters/editorial art -> must be generated as real raster/transparent visual assets (`AST-*`), never faked with primitive shapes.
3. **`CLASS-3 — Hybrid Device Mockup With Live UI Inside` (`SPLIT SHELL + REAL UI`):** E.g., a smartphone/laptop displaying an app screen. **Never** fake the phone hardware with crude rectangles **and never** let AI image gen hallucinate garbled UI text inside the screen. Split into: **(a)** clean hardware frame/shell (`AST-*` or precision vector bezel with an empty/transparent screen slot) + **(b)** real editable UI frame (`SCR-*` / live HTML) mounted cleanly inside the screen mask.
4. **`CLASS-4 — Unreplicable / Bespoke Brand Asset` (`FLAG & CONFIRM FIRST`):** Real product photos, official logos, or bespoke scenes that neither primitive shapes nor AI generation can reproduce 100% identically -> flag explicitly as **`NEEDS USER ASSET / CONFIRMATION`** before drawing.

### Mandatory Pre-Generation Asset Confirmation Gate *(Auto vs. Manual User Prompt)*
Present the **`Asset Triage Table`** (`AST-ID | Target SCR-* | Class (2/3/4) | Why Shapes Cannot Replicate | Aspect Ratio & Background | Exact Match vs. Style-Matched`) and ask the user how to supply `AST-*`:
- **Option A — Auto-Generate via Agent:** Agent generates approved `AST-*` using the active image tool (`image-generator` / Nano Banana / `assets_image_generate`), inspects every PNG visually, and regenerates any deformed output before placing into `DS / 06` & screens.
- **Option B — Manual User Generation *(Save Agent Quota — Gemini Nano Banana Ready)*:** Agent writes a **copy-paste prompt pack** for each `AST-*` optimized for **Gemini Nano Banana** (and Flux/Midjourney), detailing: *(1) exact subject & pose/angle, (2) lighting & reflections, (3) material/style, (4) exact hex color harmony & clean solid/matching background for seamless cutout/blending, (5) composition & safe margins, (6) aspect ratio, (7) strict negative constraints: zero baked UI text, zero garbled letters, zero watermarks, zero extra artifacts, and (8) clear note on what must match the reference silhouette/mood vs. what does NOT need pixel-for-pixel cloning*. Place cleanly sized `AST-*` slot placeholders until the user provides the generated file paths, then mount them.
- **Option C — Hybrid / User-Supplied Assets:** User provides real photos or generates selected `AST-*` manually while the agent generates the rest.
- **Automatic Quota-Exhaustion Fallback:** If the agent's image generation tool fails, is unavailable, or hits quota limits -> **NEVER silently downgrade to crude primitive shapes!** Immediately switch to **Option B** and hand the user ready-to-paste Gemini Nano Banana prompts for the remaining `AST-*` items.
