# Ready-to-Copy Transparent SVG Examples

Verified transparent SVG examples adapted from this vault. Always rename `<marker>` `id` prefixes uniquely per note so IDs never collide across files.

## 1. Hero System + Summary Row (with `<defs>` Markers and `<tspan>` Subscripts)

```xml
<svg viewBox="0 0 680 224" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ex1-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="ex1-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="36" y1="68" x2="196" y2="68" stroke="#4cc38a" stroke-width="2" stroke-linecap="round" marker-end="url(#ex1-in)"/>
  <text x="112" y="46" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13.5" font-weight="500" fill="#4cc38a">Σ B<tspan dy="3.5" font-size="9.5">masuk</tspan></text>
  <text x="112" y="90" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Aliran masuk (in)</text>
  <rect x="208" y="20" width="264" height="96" rx="8" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="340" y="42" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#60a5fa">Control volume (CV)</text>
  <text x="340" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="16" font-weight="500" fill="#eef0f5">Σ B<tspan dy="4" font-size="10.5">tersimpan</tspan></text>
  <text x="340" y="96" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">d(B<tspan dy="3" font-size="8.5">tersimpan</tspan><tspan dy="-3">)/dt</tspan></text>
  <line x1="484" y1="68" x2="644" y2="68" stroke="#e5a94c" stroke-width="2" stroke-linecap="round" marker-end="url(#ex1-out)"/>
  <text x="564" y="46" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13.5" font-weight="500" fill="#e5a94c">Σ B<tspan dy="3.5" font-size="9.5">keluar</tspan></text>
  <text x="564" y="90" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Aliran keluar (out)</text>
  <line x1="16" y1="136" x2="664" y2="136" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="228" y1="152" x2="228" y2="208" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="452" y1="152" x2="452" y2="208" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="16" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Massa (m)</text>
  <text x="212" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">kg/s</text>
  <text x="16" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">Σṁ<tspan dy="2.5" font-size="8.2">in</tspan><tspan dy="-2.5"> = Σṁ</tspan><tspan dy="2.5" font-size="8.2">out</tspan><tspan dy="-2.5"> + dm/dt</tspan></text>
  <text x="244" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Momentum (M)</text>
  <text x="436" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">N</text>
  <text x="244" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#a3a9b8">Σṁv<tspan dy="2.5" font-size="8">in</tspan><tspan dy="-2.5"> + ΣF = Σṁv</tspan><tspan dy="2.5" font-size="8">out</tspan><tspan dy="-2.5"> + d(mv)/dt</tspan></text>
  <text x="468" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Energi (E)</text>
  <text x="664" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">W = J/s</text>
  <text x="468" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ΣP<tspan dy="2.5" font-size="8.2">in</tspan><tspan dy="-2.5"> = ΣP</tspan><tspan dy="2.5" font-size="8.2">out</tspan><tspan dy="-2.5"> + dE/dt</tspan></text>
</svg>
```

## 2. Broken-Hairline Timeline (2×3, Transparent Circles)

Key detail: leave gaps in the horizontal hairline between `cx + r` and `next_cx - r` so every circle stays `fill="none"`, and route the dashed return connector cleanly beneath row 1's lowest label.

```xml
<svg viewBox="0 0 680 216" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ex2-step" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="38" y1="28" x2="246" y2="28" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="266" y1="28" x2="474" y2="28" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <path d="M 494 28 H 656 V 112 H 28 V 130" fill="none" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#ex2-step)"/>
  <line x1="38" y1="144" x2="246" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="266" y1="144" x2="474" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="494" y1="144" x2="656" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <circle cx="28" cy="28" r="10" fill="none" stroke="#60a5fa" stroke-width="1.4"/>
  <text x="28" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#60a5fa">1</text>
  <text x="16" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Langkah 1</text>
  <text x="16" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">Deskripsi singkat baris 1</text>
  <text x="16" y="88" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">Catatan tambahan</text>
  <circle cx="256" cy="28" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="256" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">2</text>
  <text x="244" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Langkah 2</text>
  <circle cx="484" cy="28" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="484" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">3</text>
  <text x="472" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Langkah 3</text>
  <circle cx="28" cy="144" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="28" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">4</text>
  <text x="16" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Langkah 4</text>
  <circle cx="256" cy="144" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="256" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">5</text>
  <text x="244" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Langkah 5</text>
  <circle cx="484" cy="144" r="10" fill="none" stroke="#4cc38a" stroke-width="1.4"/>
  <text x="484" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#4cc38a">6</text>
  <text x="472" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#4cc38a">Hasil akhir</text>
</svg>
```

## 3. Side-by-Side Comparison (`⊥` vs. `||`, with Right-Angle Tick)

```xml
<svg viewBox="0 0 680 104" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ex3-f" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="340" y1="16" x2="340" y2="88" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="24" y1="40" x2="120" y2="40" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ex3-f)"/>
  <line x1="24" y1="64" x2="120" y2="64" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ex3-f)"/>
  <line x1="72" y1="20" x2="72" y2="84" stroke="#4cc38a" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M 72 33 H 79 V 40" fill="none" stroke="#4cc38a" stroke-opacity="0.85" stroke-width="1.1"/>
  <text x="140" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#4cc38a">Tegak lurus (⊥)</text>
  <text x="140" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Aliran menembus 90°</text>
  <text x="140" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">tanpa proyeksi sin atau cos</text>
  <line x1="364" y1="40" x2="460" y2="40" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ex3-f)"/>
  <line x1="364" y1="64" x2="460" y2="64" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ex3-f)"/>
  <line x1="364" y1="24" x2="464" y2="24" stroke="#e5a94c" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="364" y1="80" x2="464" y2="80" stroke="#e5a94c" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="484" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#e5a94c">Sejajar (||)</text>
  <text x="484" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Tidak ada yang menembus batas</text>
  <text x="484" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">fluks = 0 sehingga suku hilang</text>
</svg>
```
