# SVG Layout Archetypes

Pick the archetype that matches the concept—avoid repeating the same layout across consecutive notes. Every archetype sits transparently on the editor canvas with `1px` hairlines (`#eef0f5`, `stroke-opacity="0.12"`).

## 1. Open Three-Column Flow
**Best for:** `A → B → C` frameworks (benefits, pitfalls, solution).
- Top & bottom horizontal hairlines (`x=16..664`), two vertical hairlines (`x=228`, `x=456`) with tiny chevron cues (`>`).
- Numbered mono index (`01`, `02`, `03`), sentence-case heading, 3–5 neutral rows separated evenly on a `4px` grid.
- Reserve the single `#60a5fa` accent for the destination column (e.g., column `03`).
- Optional calm takeaway line under the bottom hairline with a short `20px` cobalt lead dash.

## 2. Constellation / Hub-and-Spoke
**Best for:** 4–6 interrelated principles around one core system.
- Central soft circle (`r=36`, `#60a5fa` stroke + `0.08` fill).
- Dashed polygon connecting anchor dots (`stroke-dasharray="4 4"`, hairline opacity) + thin spoke lines to center.
- Anchor text floats openly beside each dot via short horizontal leader lines—no boxes around labels.
- Optional single hairline footer row showing context variations separated by explicit `x` anchors.

## 3. Crosshair 2×2 Matrix
**Best for:** Four grouped reference concepts, properties, or quantity families.
- One horizontal hairline (`y=mid`) and one vertical hairline (`x=340`).
- **Tabular variant:** Monospace symbol (`x=16`), name (`x=56`), right-aligned units (`x=316` / `x=664`, `text-anchor="end"`).
- **Schematic variant:** Minimal line-art icon on the left side of each quadrant, 2–3 crisp text lines on the right.

## 4. Open Four-Column State Comparison
**Best for:** 4 parallel physical scenarios (empty / accumulating / steady / draining, or input+output / input-only / output-only / sealed).
- Three thin vertical hairlines (`x=172, 340, 508`), optional horizontal hairline separating drawings from metrics.
- Uniform small dashed-boundary schematics at top; right-aligned tabular monospace values below.
- Apply semantic colors **only** to the decisive label or final row (`+` green, `0` cobalt, `−` coral).

## 5. Single Hero System + Summary Row
**Best for:** Universal conservation/balance diagrams (inputs → control volume → outputs).
- Centered dashed CV box (`rx="8"`, `fill="#60a5fa" fill-opacity="0.06"`, `stroke="#60a5fa" stroke-dasharray="6 4"`).
- Entry arrow (`#4cc38a`) from left, exit arrow (`#e5a94c`) to right.
- Hairline divider below leading into 3 open summary columns (e.g., Mass, Momentum, Energy) with monospace equations and muted SI units.

## 6. Side-by-Side Physical Schematic
**Best for:** Analogies, placements, or two-case vector comparisons (cart vs. rocket, nozzle vs. elbow, `v < vₑ` vs. `v > vₑ`, `⊥` vs. `||`).
- One vertical hairline (`x=324` or `x=340`) splitting left and right halves.
- Clean double-line engineering walls (`1.5px` inner wall at `0.45–0.55` opacity, `1px` outer casing line at `0.20` opacity).
- Highlight cut planes (`CS`) with crisp solid or dashed colored lines (`#4cc38a` inlet, `#e5a94c` outlet) and `∟` right-angle ticks for perpendicular crossings.

## 7. Open Broken-Hairline Timeline (2×3)
**Best for:** Ordered multi-step procedures (5–6 steps).
- **Never** fill numbered circles with a guessed background color (that breaks transparency). Break each horizontal track segment between `cx+10` and next `cx-10`, keeping `<circle fill="none">`.
- Leave generous vertical clearance between row 1's lowest label and the dashed return connector path routed down to row 2 (at least `20px` above and `14px` below the horizontal return segment).
- Accent only step `1` (`#60a5fa`) and the final result step (`#4cc38a`).
