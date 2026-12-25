# SVG Design Tokens (Transparent Dark Canvas)

Tokens for drafting-style technical schematics designed to float directly on Obsidian's dark editor background (`#1e1e1e`–`#202020`) with zero opaque card backgrounds.

Adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`), CC BY 4.0.

## Canvas & Geometry

- Standard viewport: `viewBox="0 0 680 H"` with `width="100%"` and `xmlns="http://www.w3.org/2000/svg"`.
- Margins: `16px` left/right outer ink bounds (`x=16` to `x=664`), `16px` top/bottom breathing room.
- Spacing scale: multiples of `4px` (`4, 8, 12, 16, 20, 24, 32`).
- Outer container: **none** (transparent).
- Dividers: crisp `1px` hairlines using `stroke="#eef0f5" stroke-opacity="0.12"`.

## Neutral Ramp (`Ink`)

| Role | Hex / Opacity | Usage |
| :--- | :--- | :--- |
| Primary text & key strokes | `#eef0f5` (`0.65–1.0`) | Titles, symbols, physical walls/silhouettes |
| Secondary text | `#a3a9b8` | Descriptions, equations, mid-tier labels |
| Muted text | `#7a8296` | Units, captions, step indexes, hints |
| Hairline rule | `#eef0f5` at `0.10–0.14` | Column/row dividers, timeline tracks |
| Structural secondary stroke | `#eef0f5` at `0.28–0.45` | Pipe outer walls, ground lines, leaders |
| Subtle interior tint | `#eef0f5` at `0.06–0.10` | Solid body fills (carts, rockets, elbows) |

## Accent & Restrained Semantics

Use **one** primary accent for the focal concept, and semantic colors **only** when distinguishing opposite physical directions or signs (`+` vs `−`):

| Role | Color | Tint Fill | Typical Meaning |
| :--- | :--- | :--- | :--- |
| Primary accent (blueprint cobalt) | `#60a5fa` | `0.05–0.08` (fluid `0.32`) | Control volume boundary, active focus, key equation |
| Positive / entry / reaction | `#4cc38a` | `0.06` | Flow in, `CS masuk`, accumulation (`+`), thrust/recoil |
| Outgoing / action / exhaust | `#e5a94c` | `0.06` | Flow out, `CS keluar`, momentum exhaust, applied force |
| Negative / depletion | `#e56b6f` | — | Depletion (`−`), loss, decreasing storage |

Never paint every column, card, or series a different bright color, and never use hue-to-hue gradients, glowing filters, or neon borders.

## Typography

- **Interface / labels:** `font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif"`
- **Symbols / numbers / formulas:** `font-family="'IBM Plex Mono', Consolas, monospace"`
- **Weights:** `400` (regular) and `500` (medium). Avoid `700`–`900`.
- **Sizes:** `10–11px` ticks/subscripts/units · `11.5–12.5px` body labels · `13–14px` section labels · `15–16px` focal equation.
- **Case & punctuation:** Sentence case everywhere; no exclamation marks; no trailing periods on short labels/captions.
- **Vertical centering:** Always include `dominant-baseline="central"` on `<text>` aligned to lines/shapes.

## Practical SVG Compatibility Rules

1. **No blank lines inside `<svg>...</svg>`** (CommonMark closes HTML blocks at blank lines).
2. **Subscripts with `<tspan>`:** `<tspan dy="2.5" font-size="8.5">in</tspan><tspan dy="-2.5"> = ...</tspan>` (always reset `dy` if more text follows on the same line). Avoid rare Unicode subscript letters that lack Windows glyph coverage.
3. **Parallel symbol:** Use ASCII `||` inside SVG `<text>` when Windows `Segoe UI` renders `∥` (`U+2225`) overly thick; `⊥` renders cleanly.
4. **No collapsed spaces:** SVG collapses consecutive whitespace—position tabular columns with explicit `x` coordinates and `text-anchor="end"` for right-aligned units/numbers.
5. **Marker IDs:** Prefix every `id` uniquely per note (e.g., `cv-in`, `cs-out`, `mf-in`, `noz-out`, `ucv-step`).

## Standard Arrowhead Marker

```xml
<defs>
  <marker id="pfx-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
    <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
</defs>
```

Adjust `stroke` to `#60a5fa`, `#e5a94c`, or `#eef0f5` as needed; keep line caps and joins `round`.
