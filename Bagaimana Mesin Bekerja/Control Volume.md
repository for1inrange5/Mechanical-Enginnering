# Control Volume (CV)

> [!tip] Inti singkat
> **Control Volume (CV)** adalah ruang imajiner 3D yang kita pilih sendiri untuk menganalisis aliran fluida, massa, momentum, atau energi yang ada di dalamnya, dibungkus oleh [[Control Surface|Control Surface (CS)]].

<svg viewBox="0 0 680 232" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="cv-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="cv-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="cv-flow" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="172" y1="16" x2="172" y2="128" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <line x1="340" y1="16" x2="340" y2="128" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <line x1="508" y1="16" x2="508" y2="128" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <text x="88" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Input dan output</text>
  <rect x="56" y="48" width="64" height="40" rx="3" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="88" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">CV</text>
  <line x1="28" y1="68" x2="52" y2="68" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cv-in)"/>
  <line x1="124" y1="68" x2="148" y2="68" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cv-out)"/>
  <text x="88" y="108" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Pipa air, nosel</text>
  <text x="256" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Input saja</text>
  <rect x="232" y="48" width="64" height="40" rx="3" fill="#4cc38a" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="264" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">CV (+)</text>
  <line x1="200" y1="68" x2="228" y2="68" stroke="#4cc38a" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cv-in)"/>
  <text x="256" y="108" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#4cc38a">Akumulasi (+)</text>
  <text x="424" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Output saja</text>
  <rect x="384" y="48" width="64" height="40" rx="3" fill="#e5a94c" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="416" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">CV (−)</text>
  <line x1="452" y1="68" x2="480" y2="68" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" marker-end="url(#cv-out)"/>
  <text x="424" y="108" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#e5a94c">Deplesi (−)</text>
  <text x="592" y="24" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Tertutup rapat</text>
  <rect x="560" y="48" width="64" height="40" rx="3" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="592" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ṁ = 0</text>
  <text x="592" y="108" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Tabung tersegel</text>
  <line x1="16" y1="144" x2="664" y2="144" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="16" y="172" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Nembus CS vs. lewat CV</text>
  <text x="16" y="192" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">Nembus CS: tepat di garis batas (pintu in/out)</text>
  <text x="16" y="208" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Lewat CV: melintasi isi ruang di dalam CV</text>
  <line x1="340" y1="176" x2="648" y2="176" stroke="#eef0f5" stroke-opacity="0.35" stroke-width="1.4"/>
  <line x1="340" y1="208" x2="648" y2="208" stroke="#eef0f5" stroke-opacity="0.35" stroke-width="1.4"/>
  <rect x="424" y="176" width="140" height="32" fill="#60a5fa" fill-opacity="0.08" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="5 3"/>
  <line x1="424" y1="175" x2="424" y2="209" stroke="#4cc38a" stroke-width="2.2"/>
  <line x1="564" y1="175" x2="564" y2="209" stroke="#e5a94c" stroke-width="2.2"/>
  <line x1="348" y1="192" x2="640" y2="192" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" marker-end="url(#cv-flow)"/>
  <text x="424" y="162" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#4cc38a">CS masuk</text>
  <text x="494" y="162" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#a3a9b8">isi CV</text>
  <text x="564" y="162" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#e5a94c">CS keluar</text>
</svg>

## Analogi botol dan kamar

- **Control Volume (CV)** = ruang di dalam botol (tempat air berada) atau isi ruangan/kamar.
- **[[Control Surface]] (CS)** = dinding plastik, tutup, dan mulut botol atau tembok dan ambang pintu yang membatasi isi dengan dunia luar.

### Beda "lewat CV" dan "nembus CS"

- **Nembus CS** = melewati garis batasnya (tepat di pintu masuk atau pintu keluar).
- **Lewat CV** = masuk dari satu sisi, mengalir melintasi ruang di dalam CV, lalu keluar lagi di sisi lain.

## Jenis-jenis Control Volume

| Jenis | Ciri utama | Contoh | Catatan |
| :--- | :--- | :--- | :--- |
| Fixed CV (diam / statis) | Posisi dan bentuk tidak bergerak terhadap tanah. | Potongan pipa air, nosel diam, tangki penampungan. | Analisis paling sederhana (lihat [[Karakteristik Volume Kontrol]]). |
| Moving CV (bergerak) | Ikut bergerak bersama benda yang diamati. | Bodi roket yang sedang melesat, mesin jet pesawat. | Jika CV ikut berakselerasi (bukan *inertial frame*), perhitungan gaya butuh koreksi atau tetap diukur terhadap acuan inersia. |

## Sifat aliran di dalam CV

Tidak semua CV harus punya pintu masuk dan keluar sekaligus:

- **Input dan output:** pipa atau nosel yang mengalir terus.
- **Input saja:** mengisi ember (massa di dalam CV bertambah / *accumulation*).
- **Output saja:** roket atau tangki bocor (massa di dalam CV berkurang / *depletion*).
- **Tertutup rapat:** tabung tersegel (tidak ada aliran masuk/keluar menembus CS).

## Neraca massa di Control Volume

Hal yang paling sering dicek pertama kali adalah keseimbangan massa (*mass balance*, lihat contoh lengkap di [[Keseimbangan massa dalam mesin]]):

$$\sum \dot{m}_{\text{in}} = \sum \dot{m}_{\text{out}} + \frac{dm_{\text{stored}}}{dt}$$

- **$\sum \dot{m}_{\text{in}}$** = total massa yang masuk menembus CS tiap detik (`kg/s`).
- **$\sum \dot{m}_{\text{out}}$** = total massa yang keluar menembus CS tiap detik (`kg/s`).
- **$\frac{dm_{\text{stored}}}{dt}$** = seberapa cepat massa yang tersimpan di dalam CV bertambah (`+`) atau berkurang (`−`).

Jika kondisi sudah stabil (*steady state*), isi di dalam CV tidak berubah sehingga $\frac{dm_{\text{stored}}}{dt} = 0$, artinya massa masuk sama dengan massa keluar.

## Hubungan ke momentum flow

CV sendiri tidak menghasilkan dorongan karena ia hanyalah ruang imajiner. Gaya dorong muncul ketika massa/fluida mengalir menembus [[Control Surface|CS]] dengan [[Momentum Flow|momentum flow]] ($\dot{P} = \dot{m}\,\vec{v}$), misalnya gas buang yang keluar dari mulut nosel roket sehingga menimbulkan gaya dorong balik (*thrust*) pada bodi roket.
