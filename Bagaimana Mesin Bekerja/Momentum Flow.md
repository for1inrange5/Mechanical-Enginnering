# Momentum flow

> [!tip] Inti singkat
> **Momentum flow** (laju aliran momentum) adalah ukuran seberapa besar daya dobrak atau momentum yang dibawa oleh suatu fluida saat mengalir menembus [[Control Surface|Control Surface (CS)]] setiap detiknya ($\dot{P} = \dot{m}\,\vec{v}$), dengan kecepatan yang diukur terhadap *inertial frame*.

## Analogi gerobak dan roket

Momentum flow bukan dorongan karena gas atau air mentok ke lantai maupun udara luar, melainkan dorongan balik saat massa dilempar keluar menembus batas [[Control Surface]].

<svg viewBox="0 0 680 232" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="mf-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="mf-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="340" y1="16" x2="340" y2="216" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="164" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">01 · Analogi gerobak</text>
  <text x="164" y="42" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Lempar bola keluar ke kanan</text>
  <line x1="24" y1="160" x2="308" y2="160" stroke="#eef0f5" stroke-opacity="0.28" stroke-width="1.2"/>
  <rect x="88" y="80" width="112" height="76" rx="4" fill="#60a5fa" fill-opacity="0.05" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="144" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#60a5fa">Batas CV</text>
  <rect x="100" y="98" width="88" height="40" rx="4" fill="#eef0f5" fill-opacity="0.08" stroke="#eef0f5" stroke-opacity="0.7" stroke-width="1.2"/>
  <circle cx="120" cy="148" r="9" fill="none" stroke="#eef0f5" stroke-opacity="0.7" stroke-width="1.2"/>
  <circle cx="168" cy="148" r="9" fill="none" stroke="#eef0f5" stroke-opacity="0.7" stroke-width="1.2"/>
  <line x1="96" y1="118" x2="40" y2="118" stroke="#4cc38a" stroke-width="2" stroke-linecap="round" marker-end="url(#mf-in)"/>
  <text x="64" y="96" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" font-weight="500" fill="#4cc38a">Mundur</text>
  <line x1="188" y1="118" x2="218" y2="118" stroke="#e5a94c" stroke-width="1.9" stroke-linecap="round" marker-end="url(#mf-out)"/>
  <circle cx="236" cy="118" r="10" fill="#e5a94c" fill-opacity="0.22" stroke="#e5a94c" stroke-width="1.4"/>
  <line x1="250" y1="118" x2="292" y2="118" stroke="#e5a94c" stroke-width="1.9" stroke-linecap="round" marker-end="url(#mf-out)"/>
  <text x="252" y="142" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#e5a94c">Massa keluar</text>
  <text x="164" y="192" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Dorongan muncul saat melempar</text>
  <text x="164" y="210" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">tidak butuh tembok di kanan</text>
  <text x="516" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">02 · Prinsip sama pada roket</text>
  <text x="516" y="42" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Sembur gas keluar ke bawah</text>
  <rect x="444" y="64" width="72" height="80" rx="4" fill="#60a5fa" fill-opacity="0.05" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="432" y="96" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#60a5fa">Batas</text>
  <text x="432" y="112" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#60a5fa">CV</text>
  <polygon points="464,88 496,88 480,68" fill="#eef0f5" fill-opacity="0.12" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <rect x="464" y="88" width="32" height="40" fill="#eef0f5" fill-opacity="0.08" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <polygon points="470,128 490,128 496,140 464,140" fill="#eef0f5" fill-opacity="0.12" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <line x1="536" y1="128" x2="536" y2="76" stroke="#4cc38a" stroke-width="2" stroke-linecap="round" marker-end="url(#mf-in)"/>
  <text x="548" y="92" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" font-weight="500" fill="#4cc38a">Gaya dorong</text>
  <text x="548" y="109" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">naik ke atas</text>
  <line x1="473" y1="144" x2="473" y2="172" stroke="#e5a94c" stroke-width="1.9" stroke-linecap="round" marker-end="url(#mf-out)"/>
  <line x1="487" y1="144" x2="487" y2="172" stroke="#e5a94c" stroke-width="1.9" stroke-linecap="round" marker-end="url(#mf-out)"/>
  <text x="504" y="152" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" font-weight="500" fill="#e5a94c">Momentum flow</text>
  <text x="504" y="168" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#a3a9b8">ṁ · vₑ keluar</text>
  <text x="516" y="192" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Gas tidak butuh lantai di bawah</text>
  <text x="516" y="210" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">keluar menembus CS = dorong naik</text>
</svg>

- **Pada gerobak:** bola ditembak keluar ke kanan menembus batas CV, gerobak terdorong mundur ke kiri (tidak butuh tembok di kanan).
- **Pada roket:** gas buang ditembak keluar ke bawah menembus batas CS di mulut nosel, roket terdorong naik ke atas (tetap melaju di ruang hampa).

## Aliran pada nosel pipa

Saat aliran melewati nosel yang menyempit, laju aliran massa ($\dot{m}$) tetap sama, tetapi kecepatannya naik sehingga momentum flow meningkat:

<svg viewBox="0 0 680 176" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="noz-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="noz-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <path d="M 180 48 H 288 C 334 48 358 66 402 66 H 492 V 110 H 402 C 358 110 334 128 288 128 H 180 Z" fill="#60a5fa" fill-opacity="0.08" stroke="none"/>
  <path d="M 180 48 H 288 C 334 48 358 66 402 66 H 492" fill="none" stroke="#eef0f5" stroke-opacity="0.55" stroke-width="1.6"/>
  <path d="M 180 40 H 288 C 338 40 362 58 402 58 H 492" fill="none" stroke="#eef0f5" stroke-opacity="0.2" stroke-width="1"/>
  <path d="M 180 128 H 288 C 334 128 358 110 402 110 H 492" fill="none" stroke="#eef0f5" stroke-opacity="0.55" stroke-width="1.6"/>
  <path d="M 180 136 H 288 C 338 136 362 118 402 118 H 492" fill="none" stroke="#eef0f5" stroke-opacity="0.2" stroke-width="1"/>
  <line x1="216" y1="48" x2="216" y2="128" stroke="#4cc38a" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="456" y1="66" x2="456" y2="110" stroke="#e5a94c" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="140" y1="73" x2="236" y2="73" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" marker-end="url(#noz-in)"/>
  <line x1="140" y1="103" x2="236" y2="103" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" marker-end="url(#noz-in)"/>
  <line x1="420" y1="88" x2="532" y2="88" stroke="#e5a94c" stroke-width="2.2" stroke-linecap="round" marker-end="url(#noz-out)"/>
  <path d="M 332 48 L 352 24 H 368" fill="none" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="376" y="24" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Dinding nosel</text>
  <text x="128" y="78" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Masuk</text>
  <text x="128" y="98" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#4cc38a">ṁ · v₁ (lambat)</text>
  <text x="544" y="78" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Keluar</text>
  <text x="544" y="98" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#e5a94c">ṁ · v₂ (cepat)</text>
  <text x="216" y="152" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#4cc38a">CS masuk</text>
  <text x="456" y="152" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#e5a94c">CS keluar</text>
</svg>

## Perbandingan mass flow vs. momentum flow

| Konsep | Rumus | Satuan | Makna fisika |
| :--- | :---: | :---: | :--- |
| Mass flow | $\dot{m}$ | `kg/s` | Berapa kg massa yang menembus CS tiap detik |
| Momentum flow | $\dot{P} = \dot{m}\,\vec{v}$ | $\text{kg}\cdot\text{m/s}^2 = \text{N}$ | Seberapa besar daya dobrak (setara gaya) yang menembus CS tiap detik |

Karena momentum bergantung pada kecepatan $\vec{v}$ yang merupakan vektor, momentum flow punya besar dan arah:

- **Kecepatan berubah** (misal air dipercepat di nosel yang menyempit) memunculkan gaya.
- **Arah berubah** (misal air berbelok di tikungan pipa) memunculkan gaya pada dinding pipa.

> [!important] Aturan wajib: inertial frame
> Rumus standar momentum flow dan keseimbangan gaya Newton hanya valid jika kecepatan $\vec{v}$ diukur dari *inertial frame*, yaitu kerangka acuan yang:
> 1. Hukum I Newton berlaku normal (benda bebas gaya tetap diam atau bergerak lurus konstan).
> 2. Diam atau bergerak lurus dengan kecepatan konstan terhadap *inertial frame* lainnya (tidak sedang berakselerasi atau berbelok).

## Contoh efek di [[Control Volume]] bergerak (roket)

Pada roket yang sedang menyalakan mesin, gaya dorong (*thrust*) adalah:

$$F_{\text{thrust}} = \dot{m}\,v_e$$

*(dengan $v_e$ = kecepatan gas buang relatif terhadap roket)*

| Kerangka acuan | Jenis acuan | Yang terlihat | Rumus atau catatan |
| :--- | :---: | :--- | :--- |
| Acuan roket | Non-inersia | Gas buang selalu keluar lurus ke bawah dengan kecepatan $v_e$. | Massa berkurang ($m(t) = m_0 - \dot{m}t$), percepatan naik terus, bukan *inertial frame*. |
| Acuan tanah | Inersia | Kecepatan gas buang bergantung pada kelajuan roket. | $v_{\text{gas,tanah}} = v_{\text{roket}} - v_e$. Saat $v_{\text{roket}} > v_e$, gas buang tampak ikut naik terhadap tanah. |

<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="rf-up" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="rf-dn" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="rf-b" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="340" y1="16" x2="340" y2="112" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="28" y1="100" x2="108" y2="100" stroke="#eef0f5" stroke-opacity="0.28" stroke-width="1.1"/>
  <line x1="56" y1="56" x2="56" y2="28" stroke="#4cc38a" stroke-width="1.8" marker-end="url(#rf-up)"/>
  <line x1="80" y1="56" x2="80" y2="92" stroke="#e5a94c" stroke-width="1.8" marker-end="url(#rf-dn)"/>
  <text x="46" y="42" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#4cc38a">v<tspan dy="2" font-size="7.5">r</tspan></text>
  <text x="90" y="74" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#e5a94c">v<tspan dy="2" font-size="7.5">gas</tspan></text>
  <text x="132" y="38" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Saat v<tspan dy="2.5" font-size="9">roket</tspan><tspan dy="-2.5"> &lt; v</tspan><tspan dy="2.5" font-size="9">e</tspan></text>
  <text x="132" y="62" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Relatif terhadap tanah</text>
  <text x="132" y="80" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">gas buang bergerak ke bawah</text>
  <line x1="368" y1="100" x2="448" y2="100" stroke="#eef0f5" stroke-opacity="0.28" stroke-width="1.1"/>
  <line x1="396" y1="88" x2="396" y2="28" stroke="#4cc38a" stroke-width="1.8" marker-end="url(#rf-up)"/>
  <line x1="420" y1="88" x2="420" y2="56" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#rf-b)"/>
  <text x="386" y="58" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#4cc38a">v<tspan dy="2" font-size="7.5">r</tspan></text>
  <text x="430" y="72" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#60a5fa">v<tspan dy="2" font-size="7.5">gas</tspan></text>
  <text x="472" y="38" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Saat v<tspan dy="2.5" font-size="9">roket</tspan><tspan dy="-2.5"> &gt; v</tspan><tspan dy="2.5" font-size="9">e</tspan></text>
  <text x="472" y="62" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Relatif terhadap tanah</text>
  <text x="472" y="80" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">gas buang tampak ikut naik</text>
</svg>

## Hubungan ke transfer momentum lain

| Mekanisme | Penyebab | Keterangan |
| :--- | :--- | :--- |
| Momentum konvektif ($\dot{m}\,\vec{v}$) | Massa berpindah langsung menembus CS | Kontribusi utama yang paling mudah dihitung pada analisis volume atur sederhana (sisi masuk dan keluar). |
| Momentum viskos | Gesekan antar lapisan fluida | Terjadi pada fluida nyata, misalnya lapisan fluida yang melambat di dekat dinding pipa. |
