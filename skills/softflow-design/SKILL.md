---
name: softflow-design
description: >-
  Design distinctive, non-slop UI/UX systems from scratch using 6 category-specific taste profiles, copy or adapt reference screenshots and brand URLs (Priority #1), extend existing app UIs, and wire interactive prototypes into a verified DESIGN.md (with or without MCP tools). Use when the user asks to design screens, copy a reference UI, create a design system, or unslop/redesign an interface.
license: MIT
metadata:
  version: "1.9"
---

# SoftFlow Design — Reference-Faithful, Anti-Slop, & Verified UI/UX

**Language Rule:** Discuss and write `DESIGN.md` notes in the user's chat language. Write **all in-UI copy** in the **target product language** (specified by user/`PRD.md`/existing app; default to chat language only if unspecified).

## 0. Authority Hierarchy, Standalone Interop, & Conflict Rule

- **Standalone, Any Order, & Zero Re-Interview:** Auto-discover existing `RESEARCH.md`, `PRD.md`, `DESIGN.md`, `AGENTS.md`, active MCP design canvas, or live CSS/UI. Absorb `[USER PREFERENCE]` / `Downstream Handoff` notes from `RESEARCH.md` and `PRD.md` directly without re-asking answered questions. Works 100% standalone.
- **Conflict Rule (Standalone):** Never overwrite existing docs silently: cite conflicting IDs -> show option impacts -> name the single-owner doc -> wait for user approval. If a user-supplied reference or `DESIGN.md` explicitly requests a named slop pattern, name the pattern and rule, ask whether to keep or drop it, and honor the user's answer.

When rules collide, obey this strict priority order:
1. **Priority #1 — Existing Design Bible (Path 1) / Reference Image (Path 2) + Explicit User Brief:** Inherit and lock 100% of an existing app's visual DNA (unless user explicitly requests a **Full Redesign**) or the reference's structure, palette, typography, radii, elevation, and mood.
2. **Priority #2 — Non-Negotiable Anti-Slop Hard Gates *(All Paths)*:**
   - **Zero Internal / PRD / Architecture Leaks in UI:** UI copy speaks **only the user's domain language**, never internal engineering or specification plumbing—**even inside developer tools**.
     - *Always forbidden in UI chrome, labels, subtitles, badges, & error headlines:* internal doc/spec IDs (`MOD-*`, `BOUND-*`, `ADR-*`, `NFR-*`, `FIT-*`, `SCR-*`, `CMP-*`, `AST-*`, `BR-*`, `API-*`), backend/infrastructure plumbing (file-system/concurrency internals, cache/ETag/mutex/queue names, `HttpOnly`, `RLS`, `JWT`, `RBAC`, `ORM`, `SSR`, `snake_case` DB tables/columns, `/api/...` routes, internal host/port bindings, raw error enums like `ERR_CONFLICT`, stack traces), and default credentials.
     - *Allowed ONLY as actual user-owned content/input:* e.g., rendering the user's own file content, code editor, or an API field the user literally edits—never as app chrome, helper banners, or decorative labels.
   - **Calm UI (Silence When Healthy):** Never place permanent green dots or pills (`● Connected`, `● Synced`, `● Live`, `● Saved`, `● Online`, `● Active`, `● Verified`) in headers/navbars merely to announce that normal background state is working. **Stay silent when healthy; surface a calm, actionable notice only when disconnected, degraded, or needing user action.** Reserve status dots strictly for genuine live-monitoring/recording/alert semantics—never pulsing/glowing, never decorative.
   - **Hard Visual & Structural Bans:** Zero kicker/eyebrow pills above `H1`; zero nested cards (`card > card`); zero decorative colored left stripe (`border-left`) on rounded boxes; zero emojis in UI chrome/nav/buttons/badges; zero sparkle/robot/orb AI clichés (`✨`, `🚀`); zero em dashes (`—`), exclamation marks (`!`/`!!`), greeting headlines (`Welcome back, Name`), AI hype words (*unlock, elevate, seamless, supercharge, revolutionary, next-level, cutting-edge, AI-powered*), or fabricated stats/testimonials/trust claims; zero dead/placebo controls for unbuilt features.
   - **100% Cross-Screen Consistency:** Every screen (Login, Home, List, Form, Detail, Modal, Settings) shares one locked Design System and identical Navigation Shell.
   - **Context-Based Monospace:** Default to Sans/Serif + `tabular-nums` for regular UI; monospace is allowed only for genuine code blocks, terminals, logs, hex/coordinate inspectors, or existing design systems—never as a "tech costume" on headings or regular buttons.
   - **Honest Verification (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Prove WCAG 2.1 contrast with Node math and inspect rendered PNGs directly when available.
3. **Priority #3 — Craft & Liveliness Standards *(Path 3 / Open Areas)*:** Apply Section 3 so screens are neither AI slop nor sterile templates.

## 1. Three Working Paths

### Path 1 — Extend or Revise an Existing Project
- Inspect `DESIGN.md`, active MCP canvas, and/or existing CSS/components first. Lock the **Existing Design Bible**.
- **Local Revision (Preserves):** State brief assumptions (ask if ambiguous); preserve 100% of existing tokens and touch **only** the requested screen/area. Never flatten an existing brand into a gray wireframe.
- **Full Redesign (Replaces — Only When Explicitly Requested):** Treat the old look as anti-reference and build a cohesive new Design System using Path 3.

### Path 2 — Copy / Adapt from Reference Image or Brand URL *(Design-System-First + 4 Fidelity Levels + 8D Assets)*
- **URL / Brand-Kit & Motion Extraction *(When User Gives a Website URL, Brand Name, or `RESEARCH.md` `DES-REF-*`/`MOTION-REF-*`)*:** Measure the live brand's real visual DNA (semantic roles: `bg`, `surface`, `ink`, `muted`, `border`, `accent`, font families/weights, corner radii, spacing rhythm, and tone of voice) using any active browser/DevTools/design-token MCP (`dembrandt`, `design-extract`, `chrome-devtools-mcp`, `playwright-mcp`) or absorb `DES-REF-*`/`MOTION-REF-*` from `RESEARCH.md` directly into `DS / 01..06` so every new screen stays on-brand. **MCP Contract Guard:** Treat `dembrandt`/`design-extract` outputs strictly as raw `[OBSERVED]` input—prefer selective tools (`check_robots`, `get_color_palette`, `get_typography`, `get_spacing`, `get_surfaces`, `get_component_styles`, `get_motion`, `check_contrast`, `compute_drift`) and **never** let `generate_design_md` overwrite SoftFlow's `DESIGN.md` contract (`DS / 01..06`, `SCR-*`, Calm UI, Clean-Room) or leak the reference's brand name/copy/slop. *(If live URL inspection is blocked by anti-bot/login or unavailable, stop without bypassing, ask for 1–2 screenshots or a 5–10s scroll clip if motion matters, or note visually estimated tokens honestly).*
- **Step 1 — Dissect & Build Master Design System First *(Mandatory Before Drawing Any Screen)*:**
  - Dissect **all** references + `PRD.md`/brief together to list the full menu/screen inventory (`SCR-01..NN`) and every needed component (`CMP-*`), including PRD components absent from the reference.
  - Separate **Semantic UI Layers** (editable components) from **Raster/Visual Assets** (`AST-*`; never crop screenshots with baked UI text).
  - Build the **Master Design System** separated by context (`DS / 01..06`, Section 2.1) and verify contrast (`PASS`) + PNG preview before drawing any screen. *(For a single isolated screen/component, keep DS compact to only what is used).*
- **Step 2 — Approval & Batch Gate (`"go default"` allowed):**
  - Present the Design System summary (+ PNG preview if MCP active) and wait for approval/tweaks.
  - If the inventory has **`> 4` screens**, offer 3 choices before drawing: **(A) Batched 3–5 screens/round *(Recommended)***, **(B) Generate all at once**, or **(C) Selected priority screens first**. If `<= 4` screens, proceed right after approval.
- **Step 3 — Assemble Screens (`SCR-*`) + Wire Flows:** Build every screen strictly from locked tokens and `CMP-*`, run the **Distill Subtraction Pass** (Section 3.4), then wire interactive flows (Section 4.2).
- **4 Fidelity Levels *(infer from prompt; ask briefly if unclear)*:**
  1. **`1:1 Replica`:** Match layout, proportions, colors, type, radii, elevation, asset style, and content closely.
  2. **`Same Concept, Adapted`:** Same domain; swap brand, copy, numbers, and assets to the user's product.
  3. **`Style Lock, New Content`:** Lock 100% of reference look/structure; strip 100% of old content and populate from `PRD.md`/brief (zero technical leaks).
  4. **`Hybrid / Remix`:** Blend references or alter specified elements per user direction.
- **8-Dimension Asset Protocol (`AST-*`):** Before generating raster/3D assets, propose per `AST-*`: target `SCR-*`, mode (`Exact Reference Match` or `Modified Subject/Color/Style`), aspect ratio + background, and an 8-dim prompt *(subject, angle, lighting, hex palette, material/style, composition, ratio, background — zero baked text/watermarks)*. Inspect every generated PNG before placing.
- **Unmatched PRD Screens:** Keep 100% of the locked Design System and design the best usable layout (Section 3). Label `Follow Reference Shape` vs. `Adapted Best Layout (Same DS)`.

### Path 3 — Design from Scratch *(6-Category Taste Engine — No Reference Required)*
*(When the user provides a reference image or brand URL, **Path 2 always wins as Priority #1**; use Path 3 when designing from scratch or filling screens absent from the reference).*

- Read `PRD.md`/brief strictly for behind-the-scenes user goals and map the full screen inventory (`SCR-01..NN`).
- **Step 1 — Auto-Detect Category Taste Profile *(Supports Hybrid Products)*:**
  Select the matching category below (never ask the user to memorize category names; overridable anytime in chat). **Hybrid Rule:** Multi-surface products mix categories cleanly while sharing **1 unified `DS / 01..06`** palette & typography (e.g., public storefront = `#1` or `#2`, logged-in admin = `#4`, mobile app = `#3`).

| # | Category Profile | Best For | Signature Visual Taste, Layout, & Controls | Type Pairing *(Avoid Default `Inter`)* | Neutral / CTA & Default Dials *(Var / Den / Mot)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **`Landing Page`** | SaaS, Startup, Product Launch, Company Profile | **Conversion + Product Stage:** Live App-Frame or real product visual leads hero; **Anti-Center Bias** (split/asymmetric); alternate **Light <-> Dark/Tinted section bands**; `<= 1` primary + `<= 1` secondary CTA; 60–80 words/screen; real proof only; clean wordmark footer. | `Geist`, `Instrument Sans`, or `Plus Jakarta Sans` + optional editorial display serif | Off-white/obsidian + stark `#111`/`#FFF` or 1 crisp accent · `6 / 4 / 5` |
| **2** | **`Brand & E-Commerce`** | Fashion, Streetwear, Automotive, Physical D2C | **Editorial Poster Energy:** Large product photo leads (50–75% hero); **Subject-Over-Type** depth layering; alternating Dark <-> Light campaign bands; **image-first catalog cards** (max 2–3 lines: title + `tabular-nums` price + swatch); oversized brand wordmark footer. | Bold display (`600–800`, tight `-0.03em`, uppercase OK) or `Playfair`/`Newsreader` + `DM Sans` | Alabaster/charcoal + solid `#111`/`#FFF` or 1 bold accent · `8 / 3 / 5` |
| **3** | **`Mobile Consumer App`** | F&B/Coffee, Logistics, Travel, Wellness, Booking, Mobile Shop | **Tactile Native Mobile:** Full-bleed visual cards; **Floating Pill Bottom Nav** (3–5 tabs); **Tactile Pill/Chip Selectors** for variants/filters/dates; bottom sheet for quick details; **Sticky Bottom Action Bar** (`price/summary` + high-contrast pill CTA); image-first cards (max 2–3 lines). | `Plus Jakarta Sans`, `Satoshi`, or `DM Sans` + `tabular-nums` | Warm cream/off-white or matte charcoal + solid `#111` or 1 crisp accent (Lime, Orange, Forest, Espresso) · `5 / 4 / 5` |
| **4** | **`Web App, Dashboard, & Dev-Tool`** | Logged-in SaaS, Fintech, Banking, Admin, CRM, Dev Tools | **Quiet Precision:** Calm operational chrome (`400–500` sentence case); **Anti-Card Overuse** (use hairline dividers & whitespace instead of boxing every metric); real tables/ledgers/code lead; keyboard-first actions; zero healthy-state green dots. | `Geist`, `Instrument Sans`, or `IBM Plex Sans` + `tabular-nums` *(mono for code/logs only)* | Slate/zinc/stone neutral + 1 restrained functional accent (`4–6px` radii) · `3 / 7 / 3` |
| **5** | **`Place & Local Service`** | Cafe, Restaurant, Hotel, Clinic, School, Sport Club, Studio | **Material Warmth:** **Ban dark-tech/shaders/neon** *(unless nightlife/dark sport club)*; real space/people/food photography leads; warm organic surfaces; key real actions (booking, hours, location, menu/schedule) immediately reachable without marketing fluff. | `Fraunces` or `Lora` + `DM Sans` / `Source Sans 3` | Cream, linen, warm paper + earth/olive/teal/charcoal accent · `6 / 3 / 4` |
| **6** | **`Editorial, Portfolio, & Media`** | Agency, Portfolio, Blog, Docs, Game/Creative Showcase | **Asymmetric Editorial:** Strong Anti-Center Bias; dramatic scale jump from oversized display heading to `60–75ch` reading body; chrome recedes so artwork, case studies, writing, or key-art leads completely. | `Space Grotesk`/`Syne` or editorial serif + crisp sans | Stark paper/ink contrast + 1 bold editorial accent (`0–4px` radii) · `8 / 3 / 6` |

- **Step 2 — 3 Taste Dials *(Auto-Set by Category; Overridable Anytime in Chat)*:**
  - **`Layout Variance (1–10)`:** `1–3` crisp symmetry · `4–6` structured grids · `7–9` editorial/asymmetric (**Anti-Center Bias:** ban generic centered Hero/H1).
  - **`Visual Density (1–10)`:** `1–3` airy/editorial · `4–6` balanced UI · `7–9` dense operational (**Anti-Card Overuse:** replace boxed cards with hairline dividers + whitespace).
  - **`Motion Intensity (1–10)`:** `1–3` instant/calm (Category `#4` operational tools) · `4–6` tactile (`120–180ms`, `:active` press feedback) · `7–9` user-triggered **scroll & entrance choreography** for `#1 Landing Page`, `#2 Brand & E-Commerce`, & `#6 Editorial` *(sticky section storytelling, scroll-linked scale/fade, staggered reveal, swatch crossfade — GPU `transform`/`opacity` only via CSS `animation-timeline: view()`, `Motion`, or `GSAP ScrollTrigger`, zero native-scroll hijacking, zero looping decorative slop, mandatory `prefers-reduced-motion` fallback)*.
- **Step 3 — 4-Line Direction + Logo-Swap Test *(Never Skip)*:**
  1. **Product:** What it does and for whom in 1 plain sentence.
  2. **Character:** 2–3 concrete words (e.g., `calm, exact, tactile` — ban empty clichés: *clean, modern, sleek, minimal, premium*).
  3. **World:** The physical material/place it belongs to (sets neutral tint, accent, and visual language).
  4. **Signature Moment:** 1–2 focal places where color/craft lives while all surrounding chrome stays quiet.
  - **2-Pass Plan + Design-System-First:** (1) Draft `DS / 01..06` + ASCII layout using the chosen Category/Dials; (2) **Logo-Swap Uniqueness Test** — *"If we swapped the logo and product name for another product, would this screen still fit?"* If yes, sharpen direction before presenting. Wait for approval (`"go default"` allowed) + batch choice (`> 4` screens).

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

## 3. Anti-Slop Craft Standards *(Distilled From Unslop, Impeccable, & Anti-Slop)*

### 3.1 Quiet Chrome, Deliberate Color, & High-Contrast CTAs
- **Quiet Chrome vs. Rich Moments & High-Contrast CTAs:** Slop spreads gradients, glows, and color across buttons, borders, and navbars. Craft keeps chrome quiet (1 tinted neutral ramp, 3 text roles: primary/secondary/muted, hairline borders at `6–10%` opacity, max 1 accent used deliberately) and puts richness into 1–2 real content moments. Primary CTAs should read with stark confidence—solid ink (`#111`) on light, solid off-white (`#FFF`) or 1 bold brand accent on dark—never washed-out timid pills. On dark themes, depth comes from surface steps + hairlines, not floating shadows or neon glows.
- **Avoid Both Extremes:** Reject purple-blue/pink gradients, gradient text, colored glows/halos, glassmorphism everywhere (max 1–2 elements if justified), background grid/dot clichés without purpose, AND reject **sterile defaults** (pale-gray boxes + thin gray text + zero character).

### 3.2 Split Typography, Spacing, & Anti-Template Layout
- **Split Typography Rule *(Category-Aware)*:** 1 main family (+ at most 1 partner: expressive display or functional mono).
  - *Operational UI Chrome & Body (`#4` & all app controls):* Use calm weights **`400` and `500`** (`600` max) and **sentence case** for effortless scanability.
  - *Hero, Brand, E-Commerce, & Editorial Display (`#1`, `#2`, `#5`, `#6`):* Expressive bold display (**`600–800`**, tight tracking `-0.03em` to `-0.04em`, tight leading `0.95–1.05`) and intentional display uppercase are encouraged to create dramatic scale contrast against quiet UI metadata.
  - *Universal Type Floor:* More space above a heading than below it; body & mobile `<input>` **`>= 16px`**; dense desktop tables/sidebars **`13–14px`** (`tabular-nums`, `>= 4.5:1`); no functional text `< 12px`; zero negative tracking on small text; zero italic emphasis.
- **Spacing & Geometry:** Strict **`4px` grid** (zero arbitrary `13px`/`11px`); sibling list rows share identical height & gap; tighter spacing inside groups than between groups; aligned icon columns (`8–10px` gap); concentric radii `r_inner = max(4px, r_outer - padding)` (not everything a pill). Responsive `1440 -> 768 -> 390px` (safe to `320px`, tap targets `>= 44px`/`48dp`, `0` horizontal overflow).
- **No Template Scaffolds & Anti-Card Overuse:** Reject copy-paste equal-width icon+heading+text card grids, unmotivated bento grids, `01/02/03` decorative numbering, forced 3-step "How It Works", forced 3-tier "Most Popular" pricing, sparklines stuffed into every stat card, or fake terminal windows. On dense apps (`Visual Density >= 7`), group data with hairline dividers and whitespace instead of boxing every widget in a card. Vary section rhythm and card widths to reflect real hierarchy.
- **Greenfield Ecosystem Suggestions *(Optional — Never Override Existing Stack)*:** If starting a new UI repo with no icon/component library chosen yet, recommend 1 uniform SVG icon set (`Lucide` or `Tabler Icons`, locked to one `strokeWidth`), copy-in unstyled/token primitives (`shadcn/ui` for React or pure semantic CSS variables), and `Motion` only when `Motion Intensity >= 6`.

### 3.3 Actionable, Human UI Copy *(No Nanny Callouts, No AI Prose)*
- **Say Each Idea Once:** If the heading already explains the state, delete the redundant intro/helper banner. Zero explanatory banners stating obvious or automatic rules.
- **Concise Controls:** Short scannable labels, placeholders (examples only, never replacing persistent `<label>`), and action buttons naming specific `Verb + Object` (never generic `Submit`/`OK`/`Yes` on critical actions). Match action & feedback verbs (`Save` -> `Saved`, `Publish` -> `Published`). No trailing periods on headings, labels, or buttons.
- **Actionable Errors & Honest Empty States:** Errors state (1) what failed, (2) why if helpful, and (3) how to recover—never raw internal codes. Destructive dialogs name the object & consequence on both message and button. Empty states distinguish first-use, no-results, and failure with 1 clear next action.

### 3.4 Mandatory Distill Pass *(Before Delivering Any Screen)*
Inspect every screen with ruthless subtraction: remove any element that does not earn its place—redundant labels, permanent healthy-state green dots (`● Connected` / `● Saved`), unrequested badges (`New`, `Beta`, `AI Powered`), decorative arrows on every button, unnecessary wrapper cards, or unbuilt controls.

## 4. Tool-Agnostic MCP Execution, Prototypes, & Automatic Chat-Only Fallback

### 4.1 Live MCP Schema First *(Never Assume Tool Capabilities)*
- Detect connected MCP tools at session start and inspect their **live tool schema** for node creation, native prototype links, export, and screenshots. Report unsupported capabilities honestly as `BLOCKED`.
- **Canonical Naming:** `DS / 01..06` · `SCR-XX / Name / Viewport` · `CMP-XX / Name` · `AST-XX / Name`.
- **Tool-Specific Pitfalls *(Apply ONLY When That Tool Is Active)*:**
  - *FigCraft:* `sizingV: "fill"` inside `sizingV: "hug"` collapses to `0px`; long text needs explicit `width` or `sizingH: "fill"`; `layout: null` for free placement; export **1 `node_id` per call** with absolute path; never overwrite `.figcraft` without permission.
- **Automatic Chat-Only / No-MCP Mode:** If no MCP or terminal is available (plain web chat), **never ask the user to install MCP or run CLI commands**. Dissect the image/brief directly, output a complete `DESIGN.md` (`DS / 01..06`, Screen Flow Matrix, `AST-*` prompts, optional single-file HTML/CSS preview), note visually sampled hex/font estimates, and mark automated checks `NOT RUN`.

### 4.2 Native Prototype Wiring & Anti-Spaghetti Separation
- **Wire Real Flows *(When Active MCP Supports Native Prototype Links, e.g., FigCraft / Figma)*:** Connect Navigation Shell items, primary CTAs, card drills, Back buttons, Modal/Sheet open + Close/Save returns, and form submit flows to exact `SCR-*` targets.
- **Anti-Spaghetti Page Separation:** Keep `00 — Design System` free of prototype connectors. Separate **Desktop vs. Mobile**, **Theme Variants** (Dark vs. Light), and **large modules (`> 10` screens)** onto separate pages or distinct flow bands. Never cross-wire between different themes unless wiring a Theme Toggle.
- **Fallback *(No Prototype API / Chat-Only)*:** Never draw fake vector arrows across UI screens. Document a complete **Screen Flow Matrix** (`Source SCR-* | Trigger CMP-* | Condition | Target SCR-*`) in `DESIGN.md` and report native wiring status (`PASS` | `NOT RUN` | `BLOCKED`).

## 5. Verification & `DESIGN.md` Contract

1. **Node Contrast Math *(WCAG 2.1: `>= 4.5:1` body/placeholder/dense, `>= 3.0:1` large/borders)*:**
```bash
node -e 'const hex=h=>{let s=h.replace("#","");if(s.length===3)s=[...s].map(c=>c+c).join("");return[0,2,4].map(i=>{const c=parseInt(s.slice(i,i+2),16)/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4})};const lum=h=>{const[r,g,b]=hex(h);return 0.2126*r+0.7152*g+0.0722*b};const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return((x+0.05)/(y+0.05)).toFixed(2)};for(const[n,f,g,m=4.5]of[["ink","#141413","#FFFFFF"],["muted","#575551","#FFFFFF"],["cta","#FFFFFF","#1D4ED8"],["border","#71717A","#FFFFFF",3.0]]){const r=ratio(f,g);console.log(`${+r>=m?"PASS":"FAIL"} ${n}: ${r}:1 (min ${m})`)}'
```
*(PowerShell 5.1: pipe via `@' ... '@ | node -`).*
2. **PNG & Anti-Slop Gate (`PASS` | `FAIL` | `NOT RUN` | `BLOCKED`):** Verify (a) `DS / 01..06` separated + identical Shared Shell + clean prototype flows; (b) **Zero PRD/Arch/technical leaks** in UI chrome & copy; (c) **Calm UI** (no permanent green `● Connected`/`● Saved` healthy-state dots, no eyebrow pills, no nested cards, no emojis, no dead controls); (d) **Distill & Logo-Swap Pass** completed; (e) Contrast `PASS` (or `NOT RUN` in Chat-Only), zero clipped/`0px` layers, `4px` scale, mobile inputs `>= 16px`.
3. **`DESIGN.md` Structure:** Frontmatter (`name`, `version`, `target_ui_language`, `design_tool`, `source_path`, `prd_ref`, `mode`, `category_profile`, `colors`, `typography`, `radius`, `spacing`, `screens`, `components`, `assets`) + 5 sections: **1. Direction & Locked Design System (`DS / 01..06`)** · **2. Screen Inventory & Flow/Prototype Matrix (`SCR-*`)** · **3. Contrast Proof** · **4. Copy, Calm UI, & Anti-Slop Guards** · **5. Reflow, Derived States (`Empty`/`Loading`/`Error`/`:focus-visible`), Browser Surfaces, & Motion**.
