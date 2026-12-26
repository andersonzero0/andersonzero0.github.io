# DESIGN.md — Anderson Viana Portfolio (Direction A)

## 1. Purpose
High-craft, unmistakable backend engineering portfolio for Anderson Viana (Node.js, NestJS, TypeScript, AWS, PostgreSQL). Available in `pt-BR`, `en`, `zh-CN`, and `ja` with Light/Dark theme toggle and `⌘K` command palette.

## 2. Visual Direction & References
Direction A fuses poster-grade contrast bands with crisp white engineering surfaces:
- **Hermes Agent / Nous Research (`hermesagent.com`):** Full-bleed high-contrast obsidian poster hero (`#0F0F0E`), tall condensed `Oswald` display typography, golden-ochre classical halftone bust emerging cleanly from the dark ground, elevated product/architecture inspector bridging dark into white, and an oversized winged Pegasus reveal closing the footer.
- **GitHub:** `Mona Sans` UI typography, authentic contribution heatmap on the ochre scale, and real vector architecture flow diagrams instead of empty text summaries.
- **Apple / Airbnb:** Crisp pure-white reading canvas (`#FFFFFF` / dark `#111110`), restrained borders, clean spacing rhythm, and generous breathing room.

## 3. Strict Anti-AI-Slop Rules
- NO pulsing availability pill (`animate-ping`).
- NO italic colored serif word inside the headline.
- NO fake GPS coordinates, `FIG. 01` registration marks, or repeated `01 //`, `02 //` kickers.
- NO generic 5-KPI SaaS card strip under the hero — real engineering metrics (`~15m MTTR`, `15k+ users`, `~30 DBs`, `2h → min`, `-40% latency`) live inside the interactive Architecture Inspector, Case Studies, and Experience Timeline.
- NO beige-on-beige flat slop or stripped 2005 PDF layout — distinct visual depth through contrast bands (obsidian hero → white editorial canvas → deep crimson closing band).
- Allowed radii: `4px` (`sm`), `6px` (`DEFAULT`/`md`), `10px` (`lg`), `12px` (`xl`), plus `rounded-full` strictly for tiny decorative dots.

## 4. Tokens
- Light:
  - `--hero-bg: #0F0F0E`, `--hero-fg: #F5F4F0`, `--hero-muted: #A9A7A0`
  - `--paper: #FFFFFF`, `--surface: #F7F7F5`, `--surface-subtle: #F1F1EE`
  - `--ink: #0F0F0E`, `--ink-muted: #52514D`, `--ink-soft: #6F6D67`, `--hairline: #E4E3DF`
  - `--footer-bg: #7A1F1B`, `--footer-fg: #FAF5F3`, `--footer-muted: #E3C8C4`
  - Accents: `--ochre: #8F600B`, `--ochre-bright: #DFB354`, `--crimson: #8F2622`
- Dark:
  - `--hero-bg: #080807`, `--paper: #111110`, `--surface: #181816`, `--surface-subtle: #20201D`
  - `--ink: #F3F2EE`, `--ink-muted: #ADABA3`, `--ink-soft: #85827B`, `--hairline: #292924`
  - `--footer-bg: #531614`, `--ochre: #DFB354`, `--crimson: #DC6E68`

## 5. Layout Architecture
1. **Header (`h-14`):** Sticky crisp bar — `Anderson Viana`, nav links, `PT / EN / 中文 / 日本語`, `⌘K`, theme toggle, `CV ↗`.
2. **Hero (Full-Bleed Obsidian Band):** Monumental `ANDERSON VIANA` (`Oswald 300`), concise bio, light primary CTA + underlined links, golden-ochre halftone bust (`bust-ochre-dark.png`), and an **elevated native architecture inspector window** bridging obsidian into white with 4 interactive tabs (`audit-pipeline`, `wal-replication`, `tenant-propagation`, `realtime-chat`).
3. **Editorial Split Grid (White Canvas):**
   - Left (`lg:col-span-6`): **Selected Work** — 2 alternating horizontal editorial cards pairing `#F7F7F5` vector architecture diagrams (`<ArchitectureDiagram compact />`) with concise summaries + compact clickable index for the remaining 4 real projects (opening full Case Study Dialogs).
   - Right (`lg:col-span-6`): **Authentic GitHub** (ochre 52-week contribution heatmap with month labels, legend, live API fetch & fallback notice) + **Experience Timeline** (two-column vertical timeline for Teddy Open Finance II→I and StageTree).
4. **Stack, Education & Certifications:** Balanced two-column horizontal-rule grid directly on the canvas.
5. **Footer (Full-Bleed Crimson Band):** Deep crimson closing band (`#7A1F1B` / dark `#531614`) with a **split-color winged Pegasus** crossing the exact white→crimson boundary (`pegasus-crimson-light/dark.png` above, `pegasus-ivory.png` below via aligned CSS `clip-path`), contact copy button, and nav links.
