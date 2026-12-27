# Tool-Agnostic MCP Canvas Execution, Native Prototypes, & Chat-Only Fallback *(Child of `softflow-design`)*

Read this file **only** when working with an active MCP design canvas (FigCraft, Figma, Canva, etc.), wiring interactive prototype links, or verifying Chat-Only fallback output.

## 1. Live MCP Schema First & Chat-First Gate *(Never Assume Tool Capabilities)*
- **Wait for Concept Confirmation Before Canvas Drawing:** Do not open or draw on FigCraft/MCP canvas during early concept/motion discovery in chat. Begin canvas execution only after the user confirms the visual blueprint, Asset Triage (`AST-*`), and optional motion storyboard—then merge the finalized canvas spec + motion into one unified `DESIGN.md`.
- Detect connected MCP tools at session start and inspect their **live tool schema** for node creation, native prototype links, export, and screenshots. Report unsupported capabilities honestly as `BLOCKED`.
- **Canonical Naming:** `DS / 01..06` · `SCR-XX / Name / Viewport` · `CMP-XX / Name` · `AST-XX / Name`.
- **Fast Live FigCraft Turbo Path (`figcraft-fast` Skill — Preferred When Available):** If the `figcraft-fast` skill (`scripts/fc.py`) is installed AND FigCraft desktop is running with `--control 7979` + *Preferences > AI agents* enabled, **prefer drawing via `fc.py` in small visible parts (`10–40` lines = 1 header/card/section per run)** instead of slow layer-by-layer MCP calls: run `--reset` -> `--new` (or `--use "Tab"`) -> `--doctor` (4 gates) -> send parts using `fresh()` for safe retries, automatic camera auto-follow (`follow()`), and **1-tab in-place revisions** (never spawn duplicate tabs on reruns). If port `7979` or Python 3 is unavailable, fall back cleanly to standard FigCraft MCP tools.
- **Tool-Specific Pitfalls *(Apply ONLY When That Tool Is Active)*:**
  - *FigCraft:* `sizingV: "fill"` inside `sizingV: "hug"` collapses to `0px` (use hug heights + `equalize_heights()`); long text needs explicit `width` or `sizingH: "fill"`; `layout: null` for free placement (omit `gap`/`padding`/`sizing` in same call); set `clip: false` on shadow wrappers so shadows are not clipped; draw SVG circles as **two half-arcs** (a single near-closed arc vanishes when scaled); bind fills to **Semantic variables** (`{"$var": "color/..."}`) so `variable.setMode` generates Light/Dark twins cleanly; use `file.import` (base64 `.svg`) to import complex vector art as editable layers; export **1 `node_id` per call** with absolute path; when exporting experimental `.fig` (`format: "fig"`), draw repeating motifs as clipped vector lines (not pattern fills) and verify with `figcraft-cli info/render`; never save or overwrite `.figcraft` without user permission.

## 2. Automatic Chat-Only / No-MCP Mode
If no MCP or terminal is available (plain web chat):
- **Never ask the user to install MCP or run CLI commands.**
- Dissect the image/brief directly, output a complete `DESIGN.md` (`DS / 01..06`, Screen Flow Matrix, `AST-*` prompts, optional single-file HTML/CSS preview), note visually sampled hex/font estimates, and mark automated checks `NOT RUN`.

## 3. Native Prototype Wiring & Anti-Spaghetti Separation
- **Wire Real Flows *(When Active MCP Supports Native Prototype Links, e.g., FigCraft / Figma)*:** Connect Navigation Shell items, primary CTAs, card drills, Back buttons, Modal/Sheet open + Close/Save returns, and form submit flows to exact `SCR-*` targets.
- **Anti-Spaghetti Page Separation:** Keep `00 — Design System` free of prototype connectors. Separate **Desktop vs. Mobile**, **Theme Variants** (Dark vs. Light), and **large modules (`> 10` screens)** onto separate pages or distinct flow bands. Never cross-wire between different themes unless wiring a Theme Toggle.
- **Fallback *(No Prototype API / Chat-Only)*:** Never draw fake vector arrows across UI screens. Document a complete **Screen Flow Matrix** (`Source SCR-* | Trigger CMP-* | Condition | Target SCR-*`) in `DESIGN.md` and report native wiring status (`PASS` | `NOT RUN` | `BLOCKED`).
