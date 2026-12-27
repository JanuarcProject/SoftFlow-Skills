# 6-Category Taste Engine, 3 Dials, & Greenfield Direction *(Child of `softflow-design`)*

Read this file **only** when designing from scratch without a visual reference (Path 3) or when filling screens absent from a reference. *(When the user provides a reference image or brand URL, **Path 2 always wins as Priority #1**).*

## 1. Auto-Detect Category Taste Profile *(Supports Hybrid Products)*
Select the matching category below (never ask the user to memorize category names; overridable anytime in chat). **Hybrid Rule:** Multi-surface products mix categories cleanly while sharing **1 unified `DS / 01..06`** palette & typography (e.g., public storefront = `#1` or `#2`, logged-in admin = `#4`, mobile app = `#3`).

| # | Category Profile | Best For | Signature Visual Taste, Layout, & Controls | Type Pairing *(Avoid Default `Inter`)* | Neutral / CTA & Default Dials *(Var / Den / Mot)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **`Landing Page`** | SaaS, Startup, Product Launch, Company Profile | **Conversion + Product Stage:** Live App-Frame or real product visual leads hero; **Anti-Center Bias** (split/asymmetric); alternate **Light <-> Dark/Tinted section bands**; `<= 1` primary + `<= 1` secondary CTA; 60–80 words/screen; real proof only; clean wordmark footer. | `Geist`, `Instrument Sans`, or `Plus Jakarta Sans` + optional editorial display serif | Off-white/obsidian + stark `#111`/`#FFF` or 1 crisp accent · `6 / 4 / 5` |
| **2** | **`Brand & E-Commerce`** | Fashion, Streetwear, Automotive, Physical D2C | **Editorial Poster Energy:** Large product photo leads (50–75% hero); **Subject-Over-Type** depth layering; alternating Dark <-> Light campaign bands; **image-first catalog cards** (max 2–3 lines: title + `tabular-nums` price + swatch); oversized brand wordmark footer. | Bold display (`600–800`, tight `-0.03em`, uppercase OK) or `Playfair`/`Newsreader` + `DM Sans` | Alabaster/charcoal + solid `#111`/`#FFF` or 1 bold accent · `8 / 3 / 5` |
| **3** | **`Mobile Consumer App`** | F&B/Coffee, Logistics, Travel, Wellness, Booking, Mobile Shop | **Tactile Native Mobile:** Full-bleed visual cards; **Floating Pill Bottom Nav** (3–5 tabs); **Tactile Pill/Chip Selectors** for variants/filters/dates; bottom sheet for quick details; **Sticky Bottom Action Bar** (`price/summary` + high-contrast pill CTA); image-first cards (max 2–3 lines). | `Plus Jakarta Sans`, `Satoshi`, or `DM Sans` + `tabular-nums` | Warm cream/off-white or matte charcoal + solid `#111` or 1 crisp accent (Lime, Orange, Forest, Espresso) · `5 / 4 / 5` |
| **4** | **`Web App, Dashboard, & Dev-Tool`** | Logged-in SaaS, Fintech, Banking, Admin, CRM, Dev Tools | **Quiet Precision:** Calm operational chrome (`400–500` sentence case); **Anti-Card Overuse** (use hairline dividers & whitespace instead of boxing every metric); real tables/ledgers/code lead; keyboard-first actions; zero healthy-state green dots. | `Geist`, `Instrument Sans`, or `IBM Plex Sans` + `tabular-nums` *(mono for code/logs only)* | Slate/zinc/stone neutral + 1 restrained functional accent (`4–6px` radii) · `3 / 7 / 3` |
| **5** | **`Place & Local Service`** | Cafe, Restaurant, Hotel, Clinic, School, Sport Club, Studio | **Material Warmth:** **Ban dark-tech/shaders/neon** *(unless nightlife/dark sport club)*; real space/people/food photography leads; warm organic surfaces; key real actions (booking, hours, location, menu/schedule) immediately reachable without marketing fluff. | `Fraunces` or `Lora` + `DM Sans` / `Source Sans 3` | Cream, linen, warm paper + earth/olive/teal/charcoal accent · `6 / 3 / 4` |
| **6** | **`Editorial, Portfolio, & Media`** | Agency, Portfolio, Blog, Docs, Game/Creative Showcase | **Asymmetric Editorial:** Strong Anti-Center Bias; dramatic scale jump from oversized display heading to `60–75ch` reading body; chrome recedes so artwork, case studies, writing, or key-art leads completely. | `Space Grotesk`/`Syne` or editorial serif + crisp sans | Stark paper/ink contrast + 1 bold editorial accent (`0–4px` radii) · `8 / 3 / 6` |

## 2. Three Taste Calibration Dials *(Auto-Set by Category; Overridable Anytime in Chat)*
- **`Layout Variance (1–10)`:** `1–3` crisp symmetry · `4–6` structured grids · `7–9` editorial/asymmetric (**Anti-Center Bias:** ban generic centered Hero/H1).
- **`Visual Density (1–10)`:** `1–3` airy/editorial · `4–6` balanced UI · `7–9` dense operational (**Anti-Card Overuse:** replace boxed cards with hairline dividers + whitespace).
- **`Motion Intensity (1–10)`:** `1–3` instant/calm (Category `#4` operational tools) · `4–6` tactile (`120–180ms`, `:active` press feedback) · `7–9` user-triggered **scroll & entrance choreography** for `#1 Landing Page`, `#2 Brand & E-Commerce`, & `#6 Editorial` *(read [`references/motion-choreography.md`](motion-choreography.md) for full `MOT-*` specs and the Motion Compatibility Gate)*.

## 2.5 Card Variety Anti-Monotony Rule & Niche Motif Palette *(Non-Hatch Default)*
- **Never Repeat Identical Cards Across Adjacent Sections:** Lock the design system's `radius`, `padding`, `shadow family`, and `border weight`, while ensuring **no two consecutive sections share the same card shape/surface/grid**. Inside multi-card sections, vary:
  - **Spans & Rhythm:** Use asymmetric spans (`12/6/4`, `2×2 + 2×1 + 1×1`, wide-lead + 3-small) rather than endless equal-height 3-column icon rows.
  - **Content Types (`>= 3` per bento/grid):** Mix photo, big `tabular-nums` stat (or numbers on top rules without card boxes), editorial quote, mini-UI preview, chart, and inline SVG.
  - **Surface Fills & Section Heads:** Vary colour-block, hairline outline, image-veil, and 1 highlighted tone-flip tile; alternate section-head layouts (`8:4` asymmetric, sticky side column, centered only for single-focus moments).
- **Niche Motif Palette *(Never Default to Diagonal Hatching)*:** Pick **1 quiet decorative motif family** per page (`6–14%` ink contrast via CSS or inline SVG only; never behind low-contrast text) suited to the niche: *dot grid, halftone fade, graph paper, notebook rule, plus grid, waves, topographic lines, concentric rings, checker tiles, squiggle line, dashed stitch, circuit traces, niche icon tile, subtle `feTurbulence` grain, or soft radial mesh*. Use diagonal hatching **only** when it is the reference's signature and requested by the user.

## 3. Four-Line Direction & Logo-Swap Uniqueness Test *(Never Skip)*
1. **Product:** What it does and for whom in 1 plain sentence.
2. **Character:** 2–3 concrete words (e.g., `calm, exact, tactile` — ban empty clichés: *clean, modern, sleek, minimal, premium*).
3. **World:** The physical material/place it belongs to (sets neutral tint, accent, and visual language).
4. **Signature Moment:** 1–2 focal places where color/craft lives while all surrounding chrome stays quiet.

**2-Pass Plan + Design-System-First:**
1. Draft `DS / 01..06` + ASCII layout using the chosen Category/Dials.
2. **Logo-Swap Uniqueness Test:** *"If we swapped the logo and product name for another product, would this screen still fit?"* If yes, sharpen direction before presenting. Wait for approval (`"go default"` allowed) + batch choice (`> 4` screens).

## 4. Greenfield Ecosystem Suggestions *(Optional — Never Override Existing Stack)*
If starting a new UI repo with no icon/component library chosen yet, recommend 1 uniform SVG icon set (`Lucide` or `Tabler Icons`, locked to one `strokeWidth`), copy-in unstyled/token primitives (`shadcn/ui` for React or pure semantic CSS variables), and `Motion` or `GSAP` only when `Motion Intensity >= 6`.
