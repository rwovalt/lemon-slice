# Lemon Slice – Week 8: Multi-Page Architecture Planning

## Choice of Architecture
**Option C: Hybrid**
- Distinct top-level pages: `index.html` (cut), `compose.html` (write), `jar.html` (archive), `about.html` (info).
- Within `jar.html`, we could later add show/hide sub-sections (Fresh / Aging / Dried) using `:target`.

## Pages / Sections
- `index.html` – Lemon cutting interface and reveal.
- `compose.html` – Big slice + form to write a memory; saves to `localStorage`.
- `jar.html` – Memory grid; on first load after saving, the new slice animates in.
- `about.html` – Simple info page.

## Navigation
- Sticky `<nav>` across all pages with active state and accessible `aria-current="page"`.

## Data & State
- `localStorage` key `lemon.memories` stores an array of saved memories.
- One-shot flags: `lemon.pendingDrop` + `lemon.pendingPreview` for post-save drop animation.

## Anticipated Challenges
- Default visible content on `jar.html` without JS → solved by showing static grid + injecting newest on first load.
- Consistent styling across pages → using one shared `style.css`.

## Prototype Status
- 3+ pages implemented with working navigation.
- Compose → Save → Jar shows animated drop-in.
