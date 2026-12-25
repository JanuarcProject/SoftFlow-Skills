---
name: softflow-design
description: >-
  Design distinctive, non-slop UI/UX systems and per-element scroll/interaction motion into one unified DESIGN.md: absorb RESEARCH.md findings, copy or adapt reference screenshots/URLs/HTML (Priority #1), design from scratch with 6 category taste profiles, wire prototypes, or polish motion on existing UIs. Use when the user asks to design screens, copy a reference UI, create a design system, unslop a UI, or add scroll/stagger/micro-interaction animations.
license: MIT
metadata:
  version: "0.9-beta"
---

# SoftFlow Design — Unified UI/UX, Reference Adaptation, & Motion Engine

**Language Rule:** Discuss and write `DESIGN.md` notes in the user's chat language. Write **all in-UI copy** in the **target product language** (specified by user/`PRD.md`/existing app; default to chat language only if unspecified).

## 0. Authority Hierarchy, Child Modules, & Conflict Rule

- **Standalone, Any Order, & Zero Re-Interview:** Auto-discover existing `RESEARCH.md` (`DES-REF-*`, `MOTION-REF-*`), `PRD.md`, `DESIGN.md`, `AGENTS.md`, active MCP design canvas, or live CSS/UI. Absorb findings from `RESEARCH.md` and `PRD.md` directly without re-asking answered questions. Works 100% standalone.
- **Auto-Loaded Child References *(Read ONLY What Matches This Task — Save Context)*:**
  - User gives **reference screenshot(s), URL, HTML, or `RESEARCH.md` `DES-REF-*`** (Path 2) -> read [`references/reference-copy.md`](references/reference-copy.md).
  - Designing **from scratch without a visual reference** (Path 3) or adding unmatched screens -> read [`references/taste-categories.md`](references/taste-categories.md).
  - Task involves **scroll choreography, smooth scroll, staggered reveals, element motion `MOT-*`, or motion polish on an existing UI** -> read [`references/motion-choreography.md`](references/motion-choreography.md).
  - **MCP design canvas is active** (FigCraft/Figma/etc.) or wiring interactive prototypes -> read [`references/mcp-prototypes.md`](references/mcp-prototypes.md).
- **Chat-First Staged Flow *(Concept -> Motion -> FigCraft Canvas -> Unified `DESIGN.md`)*:** Never rush into opening or drawing on FigCraft/MCP canvas before concepts are confirmed. Follow a clean staged order whenever starting fresh or adapting references: **(1) Concept & Visual Blueprint in Chat** (agree on layout, sections, visual direction, and 4-Class Asset Triage `AST-*` without opening FigCraft yet) -> **(2) Motion Concept & Storyboard in Chat** (analyze Video/URL/HTML/freeform motion against the agreed layout + run Motion Compatibility Gate *before* drawing) -> **(3) Open FigCraft & Build Final Design** (draw `DS / 01..06` -> ACC -> draw `SCR-*` + Side-by-Side Visual Self-Critique, then output **one unified `DESIGN.md`** combining the finalized FigCraft design + confirmed motion specs `MOT-*`). *(Also supports standalone motion polish on an already-finished UI/canvas anytime).*
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval. If a user-supplied reference or `DESIGN.md` explicitly requests a named slop pattern, name the pattern and rule, ask whether to keep or drop it, and honor the user's answer.

When rules collide, obey this strict priority order:
1. **Priority #1 — Existing Design Bible (Path 1) / Reference Image or Brand URL (Path 2) + Explicit User Brief:** Inherit and lock 100% of an existing app's visual DNA (unless user explicitly requests a **Full Redesign**) or the reference's structure, palette, typography, radii, elevation, assets, motion, and mood. **Strict `1:1 Replica` Rule:** When the user requests an exact `1:1 Replica` from a URL/reference, **BOTH `craft-anything` MCP + `dembrandt` MCP + live visible browser walkthrough are MANDATORY**, and **NEVER silently drop, simplify, or alter any reference element** (colors, badges, fonts, borders, shadows, animations, or proportions) due to generic Calm UI/anti-slop rules—note any conflict briefly, but preserve 100% exact fidelity unless the user explicitly asks to change it.
2. **Priority #2 — Non-Negotiable Anti-Slop Hard Gates *(All Paths)*:**
   - **Zero Internal / PRD / Architecture Leaks in UI:** UI copy speaks **only the user's domain language**, never internal engineering or specification plumbing—**even inside developer tools**.
     - *Always forbidden in UI chrome, labels, subtitles, badges, & error headlines:* internal doc/spec IDs (`MOD-*`, `BOUND-*`, `ADR-*`, `NFR-*`, `FIT-*`, `SCR-*`, `CMP-*`, `AST-*`, `BR-*`, `API-*`), backend/infrastructure plumbing (file-system/concurrency internals, cache/ETag/mutex/queue names, `HttpOnly`, `RLS`, `JWT`, `RBAC`, `ORM`, `SSR`, `snake_case` DB tables/columns, `/api/...` routes, internal host/port bindings, raw error enums like `ERR_CONFLICT`, stack traces), and default credentials.
     - *Allowed ONLY as actual user-owned content/input:* e.g., rendering the user's own file content, code editor, or an API field the user literally edits—never as app chrome, helper banners, or decorative labels.
   - **Calm UI (Silence When Healthy):** Never place permanent green dots or pills (`● Connected`, `● Synced`, `● Live`, `● Saved`, `● Online`, `● Active`, `● Verified`) in headers/navbars merely to announce that normal background state is working. **Stay silent when healthy; surface a calm, actionable notice only when disconnected, degraded, or needing user action.** Reserve status dots strictly for genuine live-monitoring/recording/alert semantics—never pulsing/glowing, never decorative.
   - **Hard Visual & Structural Bans:** Zero kicker/eyebrow pills above `H1`; zero nested cards (`card > card`); zero decorative colored left stripe (`border-left`) on rounded boxes; zero emojis in UI chrome/nav/buttons/badges; zero sparkle/robot/orb AI clichés (`✨`, `🚀`); zero em dashes (`—`), exclamation marks (`!`/`!!`), greeting headlines (`Welcome back, Name`), AI hype words (*unlock, elevate, seamless, supercharge, revolutionary, next-level, cutting-edge, AI-powered*), or fabricated stats/testimonials/trust claims; zero dead/placebo controls for unbuilt features.
   - **100% Cross-Screen Consistency:** Every screen (Login, Home, List, Form, Detail, Modal, Settings) shares one locked Design System and identical Navigation Shell.
   - **Context-Based Monospace:** Default to Sans/Serif + `tabular-nums` for regular UI; monospace is allowed only for genuine code blocks, terminals, logs, hex/coordinate inspectors, or existing design systems—never as a "tech costume" on headings or regular buttons.
   - **Honest Verification (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Prove WCAG 2.1 contrast with Node math and inspect rendered PNGs directly when available.
3. **Priority #3 — Craft & Liveliness Standards *(Path 3 / Open Areas)*:** Apply Section 3 + `references/taste-categories.md` so screens are neither AI slop nor sterile templates.

## 1. Three Working Paths *(Route Immediately)*

- **Path 1 — Extend or Revise an Existing Project:** Inspect `DESIGN.md`, active MCP canvas, and/or existing CSS/components first. Lock the **Existing Design Bible**. *Local Revision:* preserve 100% of existing tokens and touch only the requested screen/area (never flatten an existing brand into a gray wireframe). *Full Redesign (only when explicitly requested):* treat old look as anti-reference and follow Path 3.
- **Path 2 — Copy / Adapt from Reference Image or Brand URL *(Priority #1)*:** Read [`references/reference-copy.md`](references/reference-copy.md) (Forensic visual blueprint, Design-System-First `DS / 01..06`, `dembrandt` selective MCP guard, 4 Fidelity Levels, **4-Class Asset Triage & Pre-Gen Confirmation Gate** [Auto vs. Manual Gemini Nano Banana prompts — never fake realistic hardware/3D with crude shapes], approval + batch gate for `> 4` screens, side-by-side PNG self-critique loop).
- **Path 3 — Design from Scratch *(No Reference Required)*:** Read [`references/taste-categories.md`](references/taste-categories.md) (6-Category Taste Engine, hybrid support, 3 Taste Dials, 4-Line Direction, Logo-Swap Uniqueness Test, approval + batch gate).

## 2. Context-Separated Design System & Shared Shell Lock

### 2.1 Separate by Context *(Never Pile Into 1 Layer/Frame)*
Place on **`Page: 00 — Design System`** (or matching sections in `DESIGN.md` for Chat-Only), creating **only** needed frames:
- **`DS / 01 Foundations`** (1 tinted neutral ramp + 3 text roles + 1 accent + WCAG contrast, Typography scale, `4px` spacing, concentric radii, hairline borders)
- **`DS / 02 Actions & Inputs`** (Primary/secondary/ghost/destructive buttons + hover/disabled, inputs, selects, toggles, form fields)
- **`DS / 03 Navigation & Shell`** (Desktop Sidebar/Topbar, Mobile Bottom Nav/Header/FAB, Tabs — **locked identically across all screens**)
- **`DS / 04 Data & Surfaces`** (Cards, table/list rows, stat tiles, functional badges only)
- **`DS / 05 Feedback & Overlays`** (Modals, drawers/sheets, toasts, Empty/Loading/Error states — plus offline/disconnected notice only when needed)
- **`DS / 06 Visual Assets`** (Approved `AST-*` media, only if used)

### 2.2 Eight Cross-Screen Invariants
1. **Shared Shell Lock** (identical nav order, labels, icons, sizes, active states across all pages) · 2. **1 Neutral Ramp + 1 Accent** · 3. **Typography** · 4. **Surface & Elevation Family** · 5. **Control Family** · 6. **1 Consistent Icon Set** (1 size `16–18px`, 1 stroke, text-role color) · 7. **4px Spacing Rhythm** · 8. **Vary Composition, Never Identity**.

## 3. Core Craft Standards, Copy, & Mandatory Distill Pass

- **Quiet Chrome & High-Contrast CTAs:** Keep chrome quiet (1 tinted neutral ramp, 3 text roles, hairline borders `6–10%` opacity, max 1 accent used deliberately); put richness into 1–2 real content moments. Primary CTAs read with stark confidence—solid ink (`#111`) on light, solid off-white (`#FFF`) or 1 bold brand accent on dark. Reject purple-blue/pink gradients, gradient text, neon glows, pervasive glassmorphism, AND sterile gray-box defaults.
- **Split Typography & Geometry:** 1 main family (+ at most 1 partner). Operational UI chrome/body (`#4` & app controls) uses calm weights **`400`/`500`** (`600` max) and **sentence case**; Hero/Brand/E-Commerce/Editorial display (`#1`, `#2`, `#5`, `#6`) may use expressive bold display (**`600–800`**, tight tracking `-0.03em`, tight leading `0.95–1.05`, intentional uppercase). Universal floor: body & mobile `<input>` `>= 16px`, dense tables `13–14px` `tabular-nums`, no functional text `< 12px`, `4px` grid, concentric radii `r_inner = max(4px, r_outer - padding)`, responsive `1440 -> 768 -> 390px` (safe to `320px`, tap `>= 44px`, `0` horizontal overflow). Reject copy-paste 3-column icon grids; on dense apps (`Visual Density >= 7`), use hairline dividers + whitespace instead of boxing every widget in a card.
- **Actionable Human Copy:** Say each idea once; zero nanny banners; specific `Verb + Object` buttons; errors state *what failed + why + how to recover*; destructive dialogs name object & consequence; empty states distinguish first-use, no-results, and failure.
- **Mandatory Distill Pass *(Before Delivering Any Screen)*:** Ruthlessly subtract redundant labels, permanent healthy-state green dots, unrequested badges (`New`, `Beta`, `AI Powered`), decorative arrows on every button, wrapper cards, or unbuilt controls.

## 4. Verification & `DESIGN.md` Contract

1. **Node Contrast Math *(WCAG 2.1: `>= 4.5:1` body/placeholder/dense, `>= 3.0:1` large/borders)*:**
```bash
node -e 'const hex=h=>{let s=h.replace("#","");if(s.length===3)s=[...s].map(c=>c+c).join("");return[0,2,4].map(i=>{const c=parseInt(s.slice(i,i+2),16)/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4})};const lum=h=>{const[r,g,b]=hex(h);return 0.2126*r+0.7152*g+0.0722*b};const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return((x+0.05)/(y+0.05)).toFixed(2)};for(const[n,f,g,m=4.5]of[["ink","#141413","#FFFFFF"],["muted","#575551","#FFFFFF"],["cta","#FFFFFF","#1D4ED8"],["border","#71717A","#FFFFFF",3.0]]){const r=ratio(f,g);console.log(`${+r>=m?"PASS":"FAIL"} ${n}: ${r}:1 (min ${m})`)}'
```
*(PowerShell 5.1: pipe via `@' ... '@ | node -`).*
2. **PNG & Anti-Slop Gate (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Verify (a) `DS / 01..06` separated + identical Shared Shell + clean prototype flows (`references/mcp-prototypes.md` if MCP active); (b) **Zero PRD/Arch/technical leaks**; (c) **Calm UI** (no permanent green healthy dots, no eyebrow pills, no nested cards, no emojis, no dead controls); (d) **Distill & Logo-Swap Pass** done; (e) Contrast `PASS` (or `NOT RUN` in Chat-Only), zero clipped/`0px` layers, `4px` scale, mobile inputs `>= 16px`.
3. **`DESIGN.md` Structure *(Single Unified Visual + Motion Spec)*:** Frontmatter (`name`, `version`, `target_ui_language`, `design_tool`, `source_path`, `prd_ref`, `research_ref`, `mode`, `category_profile`, `colors`, `typography`, `radius`, `spacing`, `screens`, `components`, `assets`) + 5 sections: **1. Direction & Locked Design System (`DS / 01..06`)** · **2. Screen Inventory & Flow/Prototype Matrix (`SCR-*`)** · **3. Contrast Proof** · **4. Copy, Calm UI, & Anti-Slop Guards** · **5. Viewport & Scroll Lock Behavior *(explicitly declaring Fixed/Sticky regions like Sidebar/Topbar/Bottom-Nav vs. Independently Scrollable panes — never leave static artboards ambiguous)*, Reflow, Derived States (`Empty`/`Loading`/`Error`/`:focus-visible`), Browser Surfaces, & Element/Scroll Motion (`MOT-*`)**.
