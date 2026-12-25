---
name: obsidian-notes-svg
description: >-
  Beautifies Obsidian Markdown study notes into calm, readable technical notes
  with transparent, unslop-styled inline SVG schematics, clean tables, LaTeX,
  and automated XML plus headless visual verification. Use when the user asks
  to polish, beautify, reformat, or add transparent SVG diagrams to Obsidian
  or engineering Markdown notes.
---

# Obsidian Notes + Transparent SVG (Unslop)

Refines Markdown study notes (especially engineering/STEM vaults in Obsidian) so they read effortlessly on a dark canvas, pairing concise structured prose with **100% transparent, drafting-style inline SVGs**. Visual discipline adapts [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`), licensed under CC BY 4.0.

## Workflow

1. **Inventory first.** List every `.md` file in the target folder, check `.obsidian/` config (theme, links) and any embedded assets (`![[...]]`), and read all target notes completely before editing.
2. **Preserve everything factual.**
   - Never rename or delete existing `.md` files (Obsidian wikilinks depend on filenames).
   - Keep all concepts, equations, examples, conversions, and `![[image.webp]]` embeds intact.
   - Fix obvious typos or mistranslations gently; complete cut-off sentences only when grounded in neighboring notes.
3. **Define the visual direction (5 short lines).** Before drawing SVGs, settle on the note set's domain, calm technical character, neutral ramp (`Ink` transparent), one primary accent (`#60a5fa`), and signature drafting detail (dashed boundaries, `1px` hairlines, right-angle ticks). Read [svg-tokens.md](./references/svg-tokens.md).
4. **Format Markdown cleanly.**
   - Single `#` H1 in sentence case, followed by a calm plain opening summary paragraph (1–2 sentences).
   - **Never use Obsidian callout boxes** (`> [!tip]`, `> [!important]`, `> [!warning]`, `> [!note]`, etc.) **or bordered blockquote summaries** (`> **Inti singkat** — ...`)—both read as visual box clutter. Use plain paragraphs, bold inline lead-ins (e.g., `**Aturan pengukuran:** ...`), or clean subheadings instead. Never spam emojis, exclamation marks (`!`), or ALL-CAPS labels.
   - Use Markdown tables for comparisons, symbols, sign rules, and cheat sheets. Inside tables, escape wikilink alias pipes as `\|` (e.g., `[[Control Surface\|CS]]`).
   - Use clean LaTeX (`$...$` and `$$...$$`). Fix broken bold-around-math markers (e.g., `**(**$\perp$**)**` → `**($\perp$)**`) and replace raw HTML `<sub>` with LaTeX where practical.
   - **Keep notes free of internal wikilinks** (do not add `[[...]]` inside notes or at the bottom, and do not add navigation footers). The vault's hub page links *into* the notes instead. For mentions of other concepts/notes inline, use plain bold (`**...**`). (Keep image embeds `![[...]]` untouched.)
   - **Do not add bottom navigation footers** (`---` + `**Navigasi:** ...`) unless the user explicitly asks for them.
5. **Draw transparent inline SVGs.**
   - Pick a distinct layout archetype per note from [svg-patterns.md](./references/svg-patterns.md) so consecutive notes do not look like copies of one card grid. Copy structural baselines from [svg-snippets.md](./examples/svg-snippets.md) and rename every `id` prefix uniquely per note.
   - **Keep backgrounds 100% transparent:** no outer `<rect fill="#0f172a">`, no inner card boxes (`#1e293b`), and no background-colored masks (`#1e1e1e`) inside circles—break the connecting hairline instead and use `fill="none"`.
   - Put a blank line before `<svg ...>` and after `</svg>`, with **zero blank lines inside `<svg>...</svg>`** (CommonMark ends HTML blocks at the first blank line).
   - Give every `<marker>` / `<defs>` `id` a unique per-note prefix so IDs never collide when multiple notes render in one DOM.
   - Avoid `<foreignObject>`, external fonts, scripts, animations, and consecutive spaces for alignment (use explicit `<text x="...">` columns). Never route connector paths across text lines; leave vertical clearance beneath labels.
6. **Validate and visually inspect.**
   - Run the validator script from this skill folder (add `--render "<output-dir>"` to generate `#1e1e1e` contact-sheet PNGs via headless Edge on Windows):
     ```bash
     python .agents/skills/obsidian-notes-svg/scripts/validate_notes.py "<target-folder>" --vault "<vault-root>" --render "<output-dir>"
     ```
   - Open every rendered PNG to catch line-through-text overlaps, tight margins, or clipped rows. Fix any visual issue and re-verify.
7. **Report concisely.** Summarize each updated note, the SVG checks passed, and note that light-ink transparent SVGs are tuned for dark Obsidian themes (swap neutral ink or use `currentColor` if switching to a light theme).

## Quick Checklist

- [ ] Every SVG is 100% transparent (no opaque outer/inner card fills)
- [ ] No Obsidian callout boxes (`> [!tip]`, `> [!important]`, `> [!warning]`, `> [!note]`) or bordered blockquote callouts (`> **Label** — ...`); use plain prose with bold inline lead-ins
- [ ] One neutral ink ramp, one primary accent, semantic colors only where physically meaningful
- [ ] Weights `400`–`500` (`600` rarely), sentence case, no `!`, no trailing periods on short SVG labels
- [ ] Different schematic archetypes across notes (passes the template check)
- [ ] No internal `[[wikilinks]]` inside notes (the hub page links to them); inline concept mentions use `**bold**`
- [ ] `validate_notes.py` passes with 0 errors and contact-sheet PNGs look balanced

---

Visual discipline adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`), CC BY 4.0.
