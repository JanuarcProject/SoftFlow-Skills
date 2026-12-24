# Tool-Agnostic MCP Canvas Execution, Native Prototypes, & Chat-Only Fallback *(Child of `softflow-design`)*

Read this file **only** when working with an active MCP design canvas (FigCraft, Figma, Canva, etc.), wiring interactive prototype links, or verifying Chat-Only fallback output.

## 1. Live MCP Schema First & Chat-First Gate *(Never Assume Tool Capabilities)*
- **Wait for Concept Confirmation Before Canvas Drawing:** Do not open or draw on FigCraft/MCP canvas during early concept/motion discovery in chat. Begin canvas execution only after the user confirms the visual blueprint, Asset Triage (`AST-*`), and optional motion storyboard—then merge the finalized canvas spec + motion into one unified `DESIGN.md`.
- Detect connected MCP tools at session start and inspect their **live tool schema** for node creation, native prototype links, export, and screenshots. Report unsupported capabilities honestly as `BLOCKED`.
- **Canonical Naming:** `DS / 01..06` · `SCR-XX / Name / Viewport` · `CMP-XX / Name` · `AST-XX / Name`.
- **Tool-Specific Pitfalls *(Apply ONLY When That Tool Is Active)*:**
  - *FigCraft:* `sizingV: "fill"` inside `sizingV: "hug"` collapses to `0px`; long text needs explicit `width` or `sizingH: "fill"`; `layout: null` for free placement; export **1 `node_id` per call** with absolute path; never overwrite `.figcraft` without permission.

## 2. Automatic Chat-Only / No-MCP Mode
If no MCP or terminal is available (plain web chat):
- **Never ask the user to install MCP or run CLI commands.**
- Dissect the image/brief directly, output a complete `DESIGN.md` (`DS / 01..06`, Screen Flow Matrix, `AST-*` prompts, optional single-file HTML/CSS preview), note visually sampled hex/font estimates, and mark automated checks `NOT RUN`.

## 3. Native Prototype Wiring & Anti-Spaghetti Separation
- **Wire Real Flows *(When Active MCP Supports Native Prototype Links, e.g., FigCraft / Figma)*:** Connect Navigation Shell items, primary CTAs, card drills, Back buttons, Modal/Sheet open + Close/Save returns, and form submit flows to exact `SCR-*` targets.
- **Anti-Spaghetti Page Separation:** Keep `00 — Design System` free of prototype connectors. Separate **Desktop vs. Mobile**, **Theme Variants** (Dark vs. Light), and **large modules (`> 10` screens)** onto separate pages or distinct flow bands. Never cross-wire between different themes unless wiring a Theme Toggle.
- **Fallback *(No Prototype API / Chat-Only)*:** Never draw fake vector arrows across UI screens. Document a complete **Screen Flow Matrix** (`Source SCR-* | Trigger CMP-* | Condition | Target SCR-*`) in `DESIGN.md` and report native wiring status (`PASS` | `NOT RUN` | `BLOCKED`).
