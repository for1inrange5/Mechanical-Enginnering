# Control Surface (CS)

> [!tip] Inti singkat
> **Control Surface (CS)** adalah kulit atau garis batas imajiner yang kita gambar sendiri untuk membungkus [[Control Volume|Control Volume (CV)]]. Di ambang batas inilah kita menghitung massa dan momentum yang keluar-masuk.

## Analogi botol dan kamar

<svg viewBox="0 0 680 200" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="cs-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="cs-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="324" y1="16" x2="324" y2="184" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="160" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Analogi kotak</text>
  <rect x="64" y="56" width="136" height="92" rx="4" fill="#60a5fa" fill-opacity="0.08" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="132" y="94" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="15" font-weight="500" fill="#eef0f5">CV</text>
  <text x="132" y="114" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">isi ruang (3D)</text>
  <line x1="204" y1="96" x2="228" y2="96" stroke="#eef0f5" stroke-opacity="0.35" stroke-width="1"/>
  <text x="236" y="88" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="14" font-weight="500" fill="#60a5fa">CS</text>
  <text x="236" y="108" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">kulit luar (2D)</text>
  <text x="160" y="176" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Volume (3D) vs. permukaan batas (2D)</text>
  <text x="504" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Contoh pada pipa</text>
  <line x1="372" y1="72" x2="636" y2="72" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.5"/>
  <line x1="372" y1="64" x2="636" y2="64" stroke="#eef0f5" stroke-opacity="0.2" stroke-width="1"/>
  <line x1="372" y1="136" x2="636" y2="136" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.5"/>
  <line x1="372" y1="144" x2="636" y2="144" stroke="#eef0f5" stroke-opacity="0.2" stroke-width="1"/>
  <rect x="440" y="72" width="128" height="64" fill="#60a5fa" fill-opacity="0.08" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="6 4"/>
  <line x1="440" y1="71" x2="440" y2="137" stroke="#4cc38a" stroke-width="2.4"/>
  <line x1="568" y1="71" x2="568" y2="137" stroke="#e5a94c" stroke-width="2.4"/>
  <line x1="360" y1="104" x2="428" y2="104" stroke="#4cc38a" stroke-width="1.9" stroke-linecap="round" marker-end="url(#cs-in)"/>
  <line x1="580" y1="104" x2="648" y2="104" stroke="#e5a94c" stroke-width="1.9" stroke-linecap="round" marker-end="url(#cs-out)"/>
  <text x="504" y="96" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="14" font-weight="500" fill="#eef0f5">CV</text>
  <text x="504" y="114" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">area fluida</text>
  <text x="440" y="52" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#4cc38a">CS masuk</text>
  <text x="568" y="52" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#e5a94c">CS keluar</text>
  <text x="504" y="176" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Momentum flow dihitung saat menembus CS</text>
</svg>

- **[[Control Volume]] (CV)** = ruang di dalam botol (tempat air berada) atau isi kamar.
- **Control Surface (CS)** = dinding plastik, tutup, dan mulut botol (yang memisahkan bagian dalam dari dunia luar) atau tembok dan ambang pintu.

### Apa maksudnya "nembus CS"

**Nembus CS** artinya berpindah dari luar ke dalam atau dari dalam ke luar, tepat saat melewati garis batas imajiner yang kita gambar, persis seperti air yang melintas di mulut botol atau kaki yang melewati ambang pintu.

## Perbandingan CV vs. CS

| Aspek | Control Volume (CV) | Control Surface (CS) |
| :--- | :--- | :--- |
| Analogi | Isi ruangan / dalam botol | Tembok, kulit, dan ambang pintu |
| Dimensi | 3D (ruang/volume) | 2D (permukaan/batas) |
| Sifat | Kita sendiri yang menentukan | Otomatis membungkus CV yang kita pilih |
| Yang dihitung | Massa/energi yang *tersimpan* di dalam | Aliran yang *keluar-masuk* menembus batas |

## Apakah CS selalu punya pintu keluar (*output*)?

Tidak selalu. Bentuk CS mengikuti kasus yang sedang dianalisis:

| Pola CS | Contoh nyata | Efek pada isi CV |
| :--- | :--- | :--- |
| Input dan output | Pipa air, nosel, turbin | Aliran lewat masuk lalu keluar |
| Input saja | Mengisi ember atau memompa ban | Isi di dalam CV bertambah (*accumulation*) |
| Output saja | Roket atau tangki bocor | Isi di dalam CV berkurang (*depletion*) |
| Tertutup rapat | Tabung tersegel | Aliran massa dan momentum menembus CS = `0` |

## Hubungan ke momentum flow

Saat fluida mengalir menembus **CS** dengan laju aliran massa $\dot{m}$ (`kg/s`) dan kecepatan $\vec{v}$ (`m/s`), kita menghitung **[[Momentum Flow]]**:

$$\dot{P} = \dot{m}\,\vec{v}$$

- **Satuan:** $\text{kg}\cdot\text{m/s}^2 = \text{N}$ (sama dengan gaya).
- **Contoh pada roket:** gas buang ditembak keluar menembus CS di mulut nosel ke arah bawah, sehingga otomatis muncul gaya dorong balik (*thrust*) ke atas pada roket tanpa perlu lantai atau udara luar sebagai tumpuan.

> [!important] Aturan pengukuran (*inertial frame*)
> Kecepatan $\vec{v}$ yang dipakai saat menghitung *momentum flow* menembus CS harus diukur dari *inertial frame* (kerangka acuan yang diam atau bergerak lurus dengan kecepatan konstan, tidak sedang berakselerasi atau berbelok).

## Tips memilih CS saat mengerjakan soal

<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="cst-g" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="cst-a" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="cst-b" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="340" y1="16" x2="340" y2="116" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <rect x="28" y="16" width="68" height="68" rx="4" fill="#60a5fa" fill-opacity="0.05" stroke="#60a5fa" stroke-width="1.3" stroke-dasharray="4 3"/>
  <polygon points="50,42 74,42 62,24" fill="none" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <rect x="50" y="42" width="24" height="30" fill="#eef0f5" fill-opacity="0.06" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <polygon points="54,72 70,72 74,82 50,82" fill="none" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.2"/>
  <line x1="38" y1="84" x2="86" y2="84" stroke="#e5a94c" stroke-width="2.2"/>
  <line x1="62" y1="86" x2="62" y2="112" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cst-a)"/>
  <line x1="108" y1="76" x2="108" y2="32" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cst-g)"/>
  <text x="132" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Mulut nosel / roket</text>
  <text x="132" y="58" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">CS memotong tepat di mulut nosel</text>
  <text x="132" y="76" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Data ṁ dan vₑ diketahui, dorongan terbaca</text>
  <path d="M 368 40 H 416 Q 436 40 436 60 V 96 H 416 V 62 Q 416 58 412 58 H 368 Z" fill="#eef0f5" fill-opacity="0.06" stroke="#eef0f5" stroke-opacity="0.65" stroke-width="1.2"/>
  <rect x="386" y="32" width="58" height="52" rx="4" fill="#60a5fa" fill-opacity="0.05" stroke="#60a5fa" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="386" y1="38" x2="386" y2="60" stroke="#4cc38a" stroke-width="2.2"/>
  <line x1="414" y1="84" x2="438" y2="84" stroke="#e5a94c" stroke-width="2.2"/>
  <line x1="358" y1="49" x2="380" y2="49" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#cst-b)"/>
  <line x1="426" y1="88" x2="426" y2="112" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#cst-b)"/>
  <text x="464" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Belokan pipa (elbow)</text>
  <text x="464" y="58" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">CS membungkus masuk &amp; keluar</text>
  <text x="464" y="76" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Gaya reaksi tumpuan terhitung</text>
</svg>

1. Taruh garis **CS** tepat di titik yang gaya atau alirannya ingin dicari (misalnya memotong mulut nosel atau belokan pipa).
2. Buat **CS** memotong aliran di lokasi yang data kecepatan atau laju massanya sudah diketahui.
3. Ingat: yang menembus CS bukan *control volume*-nya, melainkan massa atau fluida yang melewati batas tersebut.
