# Reference Adaptation, Visual Extraction, & 8D Asset Protocol *(Child of `softflow-design`)*

Read this file **only** when the user provides reference screenshots, HTML/CSS, a website URL, or `RESEARCH.md` `DES-REF-*`/`MOTION-REF-*` entries (Path 2).

## 1. Absorbing `RESEARCH.md` or Direct Reference Input *(No Redundant Scraping)*
- **If `RESEARCH.md` already contains `DES-REF-*` / `MOTION-REF-*`:** Absorb those observed tokens, layouts, and motion specs directly into `DS / 01..06` and `DESIGN.md` Section 5 (`MOT-*`) without re-scraping the site.
- **If jumping straight to `/softflow-design` with a URL, HTML, or image:** Use active inspection MCPs (**`craft-anything`**, **`dembrandt`**, `playwright-mcp`, `chrome-devtools-mcp`, or built-in browser) if connected, or dissect the user's screenshots/HTML directly.
- **MCP Guard (`dembrandt`):** Treat extracted outputs as raw **`[OBSERVED]`** tokens; prefer selective tools (`get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `check_contrast`, `compute_drift`) and **never** let `generate_design_md` overwrite SoftFlow's `DESIGN.md` contract (`DS / 01..06`, `SCR-*`, `MOT-*`, Calm UI).
- **Blocked / Offline Fallback:** If live URL inspection is blocked or unavailable, ask for 1–2 screenshots (or a 5–10s scroll clip / HTML snippet) or note visually estimated tokens honestly (`NOT RUN` for automated extraction).

## 2. Step-by-Step Reference Dissection & Design-System-First Workflow
1. **Dissect & Build Master Design System First *(Mandatory Before Drawing Any Screen)*:**
   - Dissect **all** references + `PRD.md`/brief together to list the full menu/screen inventory (`SCR-01..NN`) and every needed component (`CMP-*`), including PRD components absent from the reference.
   - Separate **Semantic UI Layers** (editable components) from **Raster/Visual Assets** (`AST-*`; never crop screenshots with baked UI text).
   - Build the **Master Design System** separated by context (`DS / 01..06`) and verify contrast (`PASS`) + PNG preview before drawing any screen. *(For a single isolated screen/component, keep DS compact to only what is used).*
2. **Approval & Batch Gate (`"go default"` allowed):**
   - Present the Design System summary (+ PNG preview if MCP active) and wait for approval/tweaks.
   - If the inventory has **`> 4` screens**, offer 3 choices before drawing: **(A) Batched 3–5 screens/round *(Recommended)***, **(B) Generate all at once**, or **(C) Selected priority screens first**. If `<= 4` screens, proceed right after approval.
3. **Assemble Screens (`SCR-*`) + Wire Flows:** Build every screen strictly from locked tokens and `CMP-*`, run the **Distill Subtraction Pass**, then wire interactive flows (see `references/mcp-prototypes.md` if MCP active).
4. **Unmatched PRD Screens:** Keep 100% of the locked Design System and design the best usable layout. Label `Follow Reference Shape` vs. `Adapted Best Layout (Same DS)`.

## 3. Four Fidelity Levels *(Infer From Prompt; Ask Briefly if Unclear)*
1. **`1:1 Replica`:** Match layout, proportions, colors, type, radii, elevation, asset style, and content closely.
2. **`Same Concept, Adapted`:** Same domain; swap brand, copy, numbers, and assets to the user's product.
3. **`Style Lock, New Content`:** Lock 100% of reference look/structure; strip 100% of old content and populate from `PRD.md`/brief (zero technical leaks).
4. **`Hybrid / Remix`:** Blend references or alter specified elements per user direction.

## 4. Eight-Dimension Asset Protocol (`AST-*`)
Before generating raster/3D assets, propose per `AST-*`:
- Target `SCR-*`
- Mode (`Exact Reference Match` or `Modified Subject/Color/Style`)
- Aspect ratio + background
- 8-dimension prompt *(subject, camera angle, lighting, hex palette, material/style, composition, aspect ratio, background — zero baked UI text or watermarks)*

Inspect every generated PNG visually before placing it into `DS / 06` or screens.
