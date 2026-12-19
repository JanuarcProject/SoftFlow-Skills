---
name: softflow-design
description: >-
  Design consistent UI/UX systems, copy or adapt reference screenshots, extend existing app UIs, and wire interactive prototypes into a verified DESIGN.md (with or without MCP design tools). Use when the user asks to design screens, copy a reference UI, create a design system, or redesign an interface.
license: MIT
metadata:
  version: "1.1"
---

# SoftFlow Design — Design-System-First, Reference-Faithful, & Verified UI/UX

**Language Rule:** Discuss and write `DESIGN.md` notes in the user's chat language. Write **all in-UI copy** in the **target product language** (specified by user/`PRD.md`/existing app; default to chat language only if unspecified).

## 0. Authority Hierarchy, Standalone Interop, & Conflict Rule

- **Standalone, Any Order, & Zero Re-Interview:** Auto-discover existing `PRD.md`, `DESIGN.md`, `AGENTS.md`, active MCP design canvas, or live CSS/UI. Absorb `[USER PREFERENCE]` / `Downstream Handoff` notes from `PRD.md` directly without re-asking answered questions. Works 100% standalone.
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval.

When rules collide, follow this strict priority order:
1. **Priority #1 — Existing Design Bible (Path 1) / Reference Image (Path 2) + User Intent:** Inherit and lock 100% of an existing app's visual DNA (unless user explicitly requests a **Full Redesign**) or the reference image's structure, palette, typography, radii, elevation, and mood.
2. **Priority #2 — Hard Production Guards:**
   - **Zero Technical Leaks *(Consumer/Business UI)*:** Keep DB table names, raw `/api/...` routes, internal acronyms (`RLS`, `JWT`, `RBAC`), default passwords, and doc IDs (`SCR-*`, `REQ-*`, `SECREQ-*`) out of user-facing copy. **Exception:** Developer tools, API consoles, terminal UIs, and technical admin screens may display technical terms that are genuinely part of the product.
   - **100% Cross-Screen Consistency:** Login, Home, List, Form, Detail, and Modals share one locked Design System and identical Navigation Shell.
   - **Context-Based Monospace:** Default to Sans/Serif + `tabular-nums` for business/consumer UI; monospace is allowed for code, terminals, logs, dev-tools, or existing design systems.
   - **Honest Verification (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Prove contrast with Node math and inspect rendered PNGs directly when available.
3. **Priority #3 — Default Craft Standards *(Path 3 / Open Areas — Overrideable by Reference or Explicit User Choice)*:** Apply Section 3 craft defaults when designing from scratch or adapting unmatched PRD screens.

## 1. Three Working Paths

### Path 1 — Extend or Revise an Existing Project
- Inspect `DESIGN.md`, active MCP canvas, and/or existing CSS/components first. Lock the **Existing Design Bible**.
- **Local Revision:** State brief assumptions (ask if ambiguous); preserve 100% of existing tokens and edit **only** the requested screen/area. Never flatten an existing brand into a gray wireframe.
- **Full Redesign (only if explicitly requested):** Build a cohesive new Design System using Path 3.

### Path 2 — Copy / Adapt from Reference Image *(Design-System-First + 4 Fidelity Levels + 8D Assets)*
- **Step 1 — Dissect & Build Master Design System First *(Mandatory Before Drawing Any Screen)*:**
  - Dissect **all** references + `PRD.md`/brief together to produce the full menu/screen inventory (`SCR-01..NN`) and every required component (`CMP-*`), including PRD components absent from the reference.
  - Separate **Semantic UI Layers** (editable components) from **Raster/Visual Assets** (`AST-*`; never crop screenshots with baked UI text).
  - Build the **Master Design System** separated by context (`DS / 01..06`, Section 2.1) and verify contrast (`PASS`) + PNG preview before drawing screens. *(For a single isolated screen/component, keep DS compact to only what is used).*
- **Step 2 — Approval & Batch Gate (`"go default"` allowed):**
  - Present the Design System summary (+ PNG preview if MCP active) and wait for approval/tweaks.
  - If the inventory has **`> 4` screens**, offer 3 choices before drawing: **(A) Batched 3–5 screens/round *(Recommended)***, **(B) Generate all at once**, or **(C) Selected priority screens first**. If `<= 4` screens, proceed right after approval.
- **Step 3 — Assemble Screens (`SCR-*`) + Wire Flows:** Build every screen strictly from locked tokens and `CMP-*`, then wire interactive flows (Section 5.2).
- **4 Fidelity Levels *(infer from prompt; ask briefly if unclear)*:**
  1. **`1:1 Replica`:** Match layout, proportions, colors, type, radii, elevation, asset style, and content closely.
  2. **`Same Concept, Adapted`:** Same domain; swap brand, copy, numbers, and assets to the user's product.
  3. **`Style Lock, New Content`:** Lock 100% of reference look/structure; populate entirely from `PRD.md`/brief.
  4. **`Hybrid / Remix`:** Blend references or alter specified elements per user direction.
- **8-Dimension Asset Protocol (`AST-*`):** Before generating raster/3D assets, propose per `AST-*`: target `SCR-*`, mode (`Exact Reference Match` or `Modified Subject/Color/Style`), aspect ratio + background, and an 8-dim prompt *(subject, angle, lighting, hex palette, material/style, composition, ratio, background — zero baked text/watermarks)*. Inspect every generated PNG before placing.
- **Unmatched PRD Screens:** Keep 100% of the locked Design System and design the best usable layout (Sections 3–4). Label `Follow Reference Shape` vs. `Adapted Best Layout (Same DS)`.

### Path 3 — Design from Scratch
- Map the full menu/screen inventory (`SCR-01..NN`) from `PRD.md`/brief.
- **2-Pass Plan + Design-System-First:** (1) Draft `DS / 01..06` (4–6 named hexes, font roles, color strategy, core `CMP-*`) + ASCII layout; (2) **Uniqueness Check** — revise if it reads like a generic template. Wait for approval (`"go default"` allowed) + batch choice (`> 4` screens) before drawing screens.

## 2. Context-Separated Design System & Shared Shell Lock

### 2.1 Separate by Context *(Never Pile Into 1 Layer/Frame)*
Place on **`Page: 00 — Design System`** (or matching sections in `DESIGN.md` for Chat-Only), creating **only** needed frames:
- **`DS / 01 Foundations`** (Palette + contrast, Typography, `4px` spacing, concentric radii, borders/elevation)
- **`DS / 02 Actions & Inputs`** (Buttons + states, inputs, selects, toggles, form fields)
- **`DS / 03 Navigation & Shell`** (Desktop Sidebar/Topbar, Mobile Bottom Nav/Header/FAB, Tabs — **locked identically across all screens**)
- **`DS / 04 Data & Surfaces`** (Cards, table/list rows, stat tiles, official badges)
- **`DS / 05 Feedback & Overlays`** (Modals, bottom sheets/drawers, toasts, Empty/Loading/Error states)
- **`DS / 06 Visual Assets`** (Approved `AST-*` media, only if used)

### 2.2 Eight Cross-Screen Invariants
1. **Shared Shell Lock** (identical nav order, labels, icons, sizes, and active states across all pages) · 2. **Palette & Color Strategy** · 3. **Typography** · 4. **Card & Surface Family** · 5. **Control Family** · 6. **Iconography** (1 consistent set, no emojis) · 7. **Spacing Rhythm** (`4px` scale, aligned `.wrap`) · 8. **Vary Composition, Never Identity**.

## 3. Default Craft Standards *(Neither AI Slop Nor Sterile Wireframe)*

- **Avoid Sterile Defaults:** Pale-gray background + plain white boxes + thin gray text with zero character is a dead wireframe, not finished UI.
- **Color Strategy *(Path 3 / Open Areas)*:** Pick `Restrained`, `Committed`, `Full Palette`, or `Drenched`. Avoid unrequested purple-pink gradients, neon glows, floating radial orbs, gradient text, glassmorphism everywhere, or identical shadowed SaaS cards on every section.
- **Surface Modes:** `Operate` (task-first, 1 primary decision/screen) · `Persuade` (real product hero, <=1 primary + 1 secondary CTA) · `Read` (`60–75ch`) · `Experience` (work-first). Max 2 container levels (avoid `card > card`); concentric radius `r_inner = max(4px, r_outer - padding)`.
- **Typography & Responsive:** Body & mobile `<input>` `>= 16px`; dense desktop table/sidebar `13–14px` (`tabular-nums`, `>= 4.5:1`); no functional text `< 12px`. Responsive `1440 -> 768 -> 390px` (safe to `320px`, tap targets `>= 44px`/`48dp` spaced `>= 8px`, `0` horizontal overflow).
- **UI Copy & Form Hygiene:**
  - Keep form labels, placeholders, and action buttons **concise and scannable** (short noun/verb phrases appropriate to the target product language; avoid multi-sentence placeholders or explanatory "nanny" banners stating obvious rules).
  - Match action & confirmation verbs (`Publish` -> `Published`). Use plain, helpful tone (avoid cliché greetings, fake stats/testimonials, unnecessary `!`, or decorative em dashes/rogue eyebrow pills unless part of the reference/Design Bible).

## 4. Tool-Agnostic MCP Execution, Prototypes, & Automatic Chat-Only Fallback

### 4.1 Check Live MCP Schema First *(Never Assume Tool Capabilities)*
- **Live Schema Rule:** Detect connected MCP tools at session start and check their **live tool schema** for node creation, native prototype/interaction links, export, and screenshots. Report unsupported capabilities honestly as `BLOCKED`.
- **Canonical Naming:** `DS / 01..06` · `SCR-XX / Name / Viewport` · `CMP-XX / Name` · `AST-XX / Name`.
- **Tool-Specific Pitfalls *(Apply ONLY When That Tool Is Active)*:**
  - *FigCraft:* `sizingV: "fill"` inside `sizingV: "hug"` collapses to `0px`; long text needs explicit `width` or `sizingH: "fill"`; `layout: null` for free placement; export **1 `node_id` per call** with absolute path; never overwrite `.figcraft` without permission.
- **Automatic Chat-Only / No-MCP Mode:** If no MCP or terminal is available (e.g., plain web chat), **never ask the user to install MCP or run CLI commands**. Dissect the image/brief directly, output a complete `DESIGN.md` (`DS / 01..06`, Screen Flow Matrix, `AST-*` prompts, optional single-file HTML/CSS preview), note visually sampled hex/font estimates, and mark automated checks `NOT RUN`.

### 4.2 Native Prototype Wiring & Anti-Spaghetti Separation
- **Wire Real Flows *(When Connected MCP Supports Native Prototype Links, e.g., FigCraft / Figma)*:** Connect Navigation Shell items, primary CTAs, card drills, Back buttons, Modal/Bottom Sheet open + Close/Save returns, and form submit flows to their exact `SCR-*` targets.
- **Anti-Spaghetti Page Separation:** Keep `00 — Design System` free of prototype connectors. Separate **Desktop vs. Mobile**, **Theme Variants** (Dark vs. Light), and **large modules (`> 10` screens)** onto separate pages or distinct flow bands. Never cross-wire between different themes unless wiring a Theme Toggle.
- **Fallback *(No Prototype API / Chat-Only)*:** Never draw fake vector arrows across UI screens. Document a complete **Screen Flow Matrix** (`Source SCR-* | Trigger CMP-* | Condition | Target SCR-*`) in `DESIGN.md` (optional separate `99 — User Flow Map` page if requested) and report native wiring status (`PASS` | `NOT RUN` | `BLOCKED`).

## 5. Verification & `DESIGN.md` Contract

1. **Node Contrast Math *(WCAG 2.1: `>= 4.5:1` body/dense, `>= 3.0:1` large/borders)*:**
```bash
node -e 'const hex=h=>{let s=h.replace("#","");if(s.length===3)s=[...s].map(c=>c+c).join("");return[0,2,4].map(i=>{const c=parseInt(s.slice(i,i+2),16)/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4})};const lum=h=>{const[r,g,b]=hex(h);return 0.2126*r+0.7152*g+0.0722*b};const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return((x+0.05)/(y+0.05)).toFixed(2)};for(const[n,f,g,m=4.5]of[["ink","#141413","#FFFFFF"],["muted","#575551","#FFFFFF"],["cta","#FFFFFF","#1D4ED8"],["border","#71717A","#FFFFFF",3.0]]){const r=ratio(f,g);console.log(`${+r>=m?"PASS":"FAIL"} ${n}: ${r}:1 (min ${m})`)}'
```
*(PowerShell 5.1: pipe via `@' ... '@ | node -`).*
2. **PNG & Consistency Gate (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Verify `DS / 01..06` separation, identical Shared Shell across screens, clean prototype flows (zero cross-theme spaghetti), contrast `PASS` (or `NOT RUN` in Chat-Only), zero clipped/`0px` layers, zero technical leaks (outside dev-tools), and responsive safety `1440->320px`.
3. **`DESIGN.md` Structure:** Frontmatter (`name`, `version`, `target_ui_language`, `design_tool`, `source_path`, `prd_ref`, `mode`, `site_kind`, `colors`, `typography`, `radius`, `spacing`, `screens`, `components`, `assets`) + 5 sections: **1. Locked Design System (`DS / 01..06`)** · **2. Screen Inventory & Flow/Prototype Matrix (`SCR-*`)** · **3. Contrast Proof** · **4. Copy & Frontend Guards** · **5. Reflow, Derived States (`Empty`/`Loading`/`Error`/`:focus-visible`), Browser Surfaces, & Motion**.
