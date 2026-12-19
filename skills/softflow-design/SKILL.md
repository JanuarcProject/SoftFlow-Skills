---
name: softflow-design
version: 1.0
language: auto
description: Practical, tool-agnostic UI/UX engineering skill supporting any connected MCP design tool (FigCraft, Figma, Canva, PhotoCraft, Penpot, etc.) plus automatic Chat-Only / HTML fallback when no MCP or terminal is available. Handles: (1) extending or revising existing apps without breaking their design system, (2) copying reference images with 4 fidelity levels + an 8-dimension AST-* asset generation protocol, and (3) designing new UI that is neither AI slop nor sterile wireframes. Enforces a single Design Bible across all screens, zero technical/PRD/DB/API leaks in UI copy, tight forms, context-based monospace rules, Node WCAG 2.1 contrast math, and actual PNG inspection (PASS/FAIL/NOT RUN/BLOCKED) before emitting DESIGN.md upon user approval.
---

# SoftFlow Design — Reference-Faithful, Tool-Agnostic MCP, & Verified UI/UX

**Language Rule:** Always discuss and write `DESIGN.md` and UI copy in the exact language the user writes in.

Built for **real software UI production**: keep one consistent, vivid, non-slop, non-sterile design system across every screen, free of technical leaks, and verified by actual PNG inspection and contrast math.

## 0. Authority Hierarchy & Random-Order Interop

- **Standalone & Any Order:** Auto-discover existing workspace files/canvases (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE.md`, `PLAN.md`, `AGENTS.md`, or existing repo). Works 100% without a PRD. Links across SoftFlow via `SCR-*`, `CMP-*`, `AST-*`. Follow the 5-Step Conflict Protocol in `softflow` if docs conflict.

When rules conflict, obey this strict priority order:
1. **Priority #1 — Existing Project Design Bible (Path 1) / Reference Image (Path 2) + User Intent:**
   - On an **existing project** (`DESIGN.md`, active design canvas, or live CSS/UI): **inherit and lock 100% of its existing visual DNA**. Generic anti-slop rules must **never** overwrite established brand colors, font weights, radii, or signatures unless the user explicitly asks for a **Full Redesign**.
   - On a **reference image**: lock its structure, proportions, palette, typography, radii, elevation, and mood as the project's Design Bible.
2. **Priority #2 — Hard Production Guards *(All Paths — except pure `1:1 Replica` when the user explicitly requests verbatim reference text)*:**
   - **Zero Technical Leaks** (no PRD/Architecture/DB/API/Security jargon in UI copy).
   - **Zero Nanny Callouts** & **Tight Form Copy** (labels 1–3 words, placeholders 0–4 words, buttons 1–3 words).
   - **100% Cross-Screen Consistency** (Login, Home, List, Form, Detail share one Design Bible).
   - **Context-Based Monospace Rule** (default Sans/Serif + `tabular-nums`; monospace only for code/terminals/dev-tools or existing design systems).
   - **Verified Proof** (Node contrast math + direct inspection of rendered PNGs, labeled `PASS` / `FAIL` / `NOT RUN` / `BLOCKED`).
3. **Priority #3 — Creative & Anti-Slop Standards *(Open Areas)*:**
   - Applied when designing from scratch (**Path 3**) or adapting a PRD screen that has no counterpart in the reference (**Path 2 Flexible**).

## 1. Three Working Paths

### Path 1 — Extend, Add Screens, or Revise an Existing Project
- Inspect `DESIGN.md`, active MCP design canvas, and/or existing CSS/components/pages first.
- Extract and lock the **Existing Design Bible** (palette, accent, fonts & weights, radii, shadows, navigation shell, card/input/button styles, spacing rhythm).
- **Surgical Refinement vs. Full Redesign:**
  - *Think Before Designing:* State brief assumptions; if a revision can be interpreted two ways (`A` or `B`), ask first.
  - *Local Revision:* Preserve **100% of the existing system** and touch **only** the requested screen/area. Never alter adjacent screens or turn an existing brand into a sterile gray wireframe.
  - *Full Redesign (only when explicitly requested):* Treat the old UI as an anti-reference and build a cohesive new Design Bible.

### Path 2 — Copy from Reference Image *(4 Fidelity Levels + 8D Asset Protocol)*
- **Macro-to-Micro Dissection:** Extract proportions, `.wrap`/grid, whitespace rhythm, palette & accent share, typography, concentric radii, elevation, and component grammar into the Design Bible. Strictly separate **Semantic UI Layers** (built as editable layers) from **Raster/Visual Assets** (`AST-*`; never crudely crop screenshots with UI text baked on top).
- **4 Fidelity Levels *(infer from prompt/PRD; if unclear, ask briefly)*:**
  1. **`1:1 Replica`:** Match layout, proportions, positions, colors, typography, radii, elevation, asset style, and content as closely as possible.
  2. **`Same Concept, Adapted`:** Same category; swap brand name, copy, numbers, and assets to the user's product.
  3. **`Style Lock, New Content`:** Lock 100% of the reference's visual look and structure; strip 100% of old brand/text/objects and populate from `PRD.md`/brief (zero technical leaks).
  4. **`Hybrid / Remix`:** Blend multiple references or modify specific elements per user instructions.
- **8-Dimension Asset Generation Protocol (`AST-*`):**
  - Before generating, propose per `AST-*`: **target `SCR-*`**, **mode (`Exact Reference Match` or `Modified Subject/Color/Style`)**, **aspect ratio + background**, and an **8-dimension prompt** *(subject, camera angle, lighting, hex palette, render style/material, composition, ratio, background — zero baked-in text/buttons/watermarks)*. Wait for approval.
  - **Inspect Before Placing:** View every generated PNG directly; iterate until accurate before placing on canvas.
- **Flexible Adaptation for Unmatched PRD Screens:** If a PRD screen has no counterpart in the reference or would break usability if forced, keep **100% of the same Design Bible** and design the best layout using Sections 3–4. Label each screen `Follow Reference Shape` vs. `Adapted Best Layout (Same Bible)`.

### Path 3 — Design from Scratch
- Read `PRD.md`/brief strictly for behind-the-scenes feature logic.
- **2-Pass Plan Before Drawing:** (1) Draft a compact **Design Bible** (4–6 named hexes, font roles, color strategy) + **ASCII wireframe & alignment**; (2) **Uniqueness Check** — if it reads like a generic template for any similar brief, revise it first and explain what changed. Confirm before drawing.

## 2. Design Bible Lock (8 Cross-Screen Invariants)

Apply identically across every screen (Login, Home, List, Form, Detail, Modal, Settings — Desktop & Mobile):
1. **Shell & Navigation** · 2. **Palette & Color Strategy** · 3. **Typography** (Sans/Serif default, monospace only where contextually justified) · 4. **Card & Surface Family** · 5. **Control Family** · 6. **Iconography** · 7. **Spacing Rhythm** (`4px` scale, aligned `.wrap`) · 8. **Vary Composition, Never Identity**.

## 3. Craft: Neither AI Slop Nor Sterile Wireframe

> **Sterile Default Warning:** Pale-gray background + plain white boxes + thin gray text + zero character is **not** professional design—it is a dead wireframe.

- **Color Strategy *(Path 3 / Open Areas)*:** Pick **`Restrained`**, **`Committed`**, **`Full Palette`**, or **`Drenched`**. Avoid default purple-blue/pink gradients, random violet, neon glows, floating radial orbs, gradient text, glassmorphism everywhere, or blindly defaulting (when not asked) to *warm cream `#F4F1EA` + serif + terracotta `#D97757`*, *near-black + acid-green/vermilion*, *0-radius hairline newspaper columns*, or *the SaaS-card kit* (identical rounded shadowed cards everywhere). Subtle single-hue tonal gradients or light textures are fine when palette-matched.
- **Surface Modes & Site-Kind:** **`Operate`** (task-first, 1 primary decision/screen, familiar controls, no huge dead voids) · **`Persuade`** (real product hero, <=1 primary + 1 secondary CTA, varied section rhythm) · **`Read`** (`60–75ch`) · **`Experience`** (work-first). Dark-tech/shaders for software/gaming/tech only; physical places/services/goods lead with real photography and clean flat surfaces. Max 2 container levels (**no `card > card`**); concentric radius `r_inner = max(4px, r_outer - padding)`.
- **Typography & Context-Based Monospace:**
  - *Business, consumer, & general apps (default):* **Sans or Serif** + `font-variant-numeric: tabular-nums` for numbers/prices/tables/timers/IDs. Never use monospace as a "tech costume" on headings, buttons, or regular labels.
  - *Developer tools, code editors, terminals, & log dashboards:* Monospace is **allowed** for actual code blocks, CLI commands, logs, diffs, and keycaps.
  - *Existing design system / explicit user request:* Preserve faithfully.
  - Avoid wide-tracked `ALL CAPS` labels and avoid highlighting 1–2 words inside an `H1` with a different color/italic as decoration. Body & mobile `<input>` **`>= 16px`**; dense desktop tables/sidebars **`13–14px`** (`tabular-nums`, `>= 4.5:1`); no functional text `< 12px`; no negative tracking on small text.
- **Icons, Visuals, & Responsive:** Zero emojis; 1 aligned icon set; zero captions under visuals; zero generic stock robots/fake terminals; responsive `1440 -> 768 -> 390px` (safe to `320px`, tap targets `>= 44px` / `48dp` spaced `>= 8px`, Safe Areas, `0` horizontal overflow).

## 4. Hard UI Copy & Form Guards

1. **Zero Technical Leaks:** Never expose `snake_case` DB tables/columns, `/api/...` paths, internal acronyms (`RLS`, `JWT`, `SHA-256`, `RBAC`, `Webhook`, `SSR`, `ORM`), default passwords, or document IDs (`SCR-*`, `FR-*`, `SECREQ-*`) in UI copy.
2. **Zero Nanny Callouts:** No explanatory banners on login/forms/dashboards stating obvious or automatic rules. Stick to **Heading**, **short subtext** (only if adding new meaning), **Label**, **Real Data**, and **Button**.
3. **Tight Forms:** Labels **1–3 words**; placeholders **0–4 words or empty** (never 1–3 line example sentences); buttons **1–3 words (Verb + Object)**; upload limits 1 short line (`Max 15 MB`).
4. **No Rogue Eyebrow Pills or Dot-Joined Meta:** No `ALL CAPS` eyebrow pills above `H1`, no decorative green dots (`● Saved`), avoid `A · B · C` metadata strings and `01/02/03` numbering unless truly sequential. *(Preserve badges officially in an existing Design Bible/reference).*
5. **Verb Consistency & Plain Tone:** Match button & toast verbs (`Publish` -> `Published`). Zero `!`/`!!`, zero agent em dashes (`—`), zero cliché greetings, zero AI buzzwords, zero fake stats/testimonials/names. Empty states invite action; errors state what failed and how to fix without apologizing.

## 5. Tool-Agnostic MCP Execution & Mandatory Proof

### 5.1 MCP Capability Matrix, Adapters, & Automatic Chat-Only Fallback
Detect connected MCP design tools at session start; state capability limits honestly (`BLOCKED` if unsupported):

| MCP Tool | Node Create/Edit | Vector/Raster Export | Screenshot / Preview | Primary Mode |
| :--- | :---: | :---: | :---: | :--- |
| **FigCraft MCP** | Yes (`batch`) | Yes (**1 ID/call**) | Yes | Full vector UI construction |
| **Figma MCP** | Yes (Plugin API/`figma-use`) | Yes | Yes | Full vector UI + Variables/Styles |
| **Canva MCP** | Template/Text/Layout | Yes | Preview/Export | Template editing, resize, marketing |
| **PhotoCraft / Other** | Check live schema | Check live schema | Check live schema | Follow official connected tool schema |
| **None (Chat-Only)** | `BLOCKED` | HTML/PNG concept | Browser / none | Automatic Chat-Only Mode -> `DESIGN.md` |

- **Universal Canonical Naming:** `SCR-XX / Screen Name / Viewport` · `CMP-XX / Name` · `AST-XX / Name`.
- **FigCraft Gotchas:** `sizingV: "fill"` inside `sizingV: "hug"` collapses to `0px`; long text needs `width` or `sizingH: "fill"`; `layout: null` for free placement; `export` strictly **1 `node_id` per file** with absolute path; `page.select` to switch pages; never overwrite `.figcraft` without permission.
- **Automatic Chat-Only / No-MCP Mode:** In a plain web chat with no MCP and no terminal, **never ask the user to install MCP or run terminal commands**. Directly dissect the image/brief, output a complete copy-pasteable `DESIGN.md` (and optional single-file HTML/CSS preview) right in chat, note visually sampled hex/font estimates, and label MCP/contrast checks `NOT RUN` (or compute contrast via built-in code execution if available).

### 5.2 Proof 1 — Node Contrast Math *(WCAG 2.1: `>= 4.5:1` body/dense, `>= 3.0:1` large/borders)*
```bash
node -e 'const hex=h=>{let s=h.replace("#","");if(s.length===3)s=[...s].map(c=>c+c).join("");return[0,2,4].map(i=>{const c=parseInt(s.slice(i,i+2),16)/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4})};const lum=h=>{const[r,g,b]=hex(h);return 0.2126*r+0.7152*g+0.0722*b};const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return((x+0.05)/(y+0.05)).toFixed(2)};for(const[n,f,g,m=4.5]of[["ink","#141413","#FFFFFF"],["muted","#575551","#FFFFFF"],["cta","#FFFFFF","#1D4ED8"],["border","#71717A","#FFFFFF",3.0]]){const r=ratio(f,g);console.log(`${+r>=m?"PASS":"FAIL"} ${n}: ${r}:1 (min ${m})`)}'
```
*(On Windows PowerShell 5.1, pipe via `@' ... '@ | node -`).*

### 5.3 Proof 2 — PNG Inspection & 5-Point Gate *(Label: `PASS` | `FAIL` | `NOT RUN` | `BLOCKED`)*
- [ ] **System Fidelity & Consistency** across all screens.
- [ ] **Alive & Restrained:** Distinct brand character, remove 1 unnecessary accessory before delivery, no 1–2 word `H1` highlight, no decorative monospace misuse.
- [ ] **Clean Copy & Forms:** Zero technical leaks, zero nanny callouts, tight labels/placeholders/buttons.
- [ ] **Geometry & Contrast:** Contrast `PASS` (or `NOT RUN` in Chat-Only), zero clipped text/`0px` layers, `4px` scale, mobile inputs `>= 16px`.
- [ ] **Handoff:** Canonical `SCR-*/CMP-*/AST-*`; emit/update `DESIGN.md` immediately upon user approval (for Path 1 local edits, preserve existing tokens).

## 6. `DESIGN.md` Contract
Frontmatter (`name`, `version`, `design_tool`, `design_document`, `source_path`, `prd_ref`, `mode`, `site_kind`, `colors`, `typography` [optional `font-mono` only for dev-tools/code/existing systems], `radius`, `spacing`, `screens`, `components`, `assets`) + 4 concise sections: **1. Locked Design Bible** · **2. Contrast Proof (`PASS`/`NOT RUN`)** · **3. Copy & Frontend Guards** · **4. Reflow, Derived States (`Empty`/`Loading`/`Error`/`:focus-visible`), Browser Surfaces, & Motion**.
