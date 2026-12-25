# Karakteristik volume kontrol

> [!tip] Inti singkat
> **Volume kontrol (CV)** adalah batas buatan untuk menyederhanakan analisis. Hukum fisika dasar paling mudah diterapkan pada satu kumpulan benda yang diam dan jelas; padahal pada mesin jet, pompa, pipa, atau AC, zatnya terus mengalir dan berubah-ubah. Jadi yang merepotkan adalah zat yang mengalir, bukan benda fisiknya.

<svg viewBox="0 0 680 212" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="kvk-b" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="kvk-a" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="kvk-n" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#eef0f5" stroke-opacity="0.7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="16" y1="108" x2="664" y2="108" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="340" y1="16" x2="340" y2="196" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <rect x="32" y="36" width="64" height="44" rx="4" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5 3"/>
  <line x1="16" y1="58" x2="58" y2="58" stroke="#60a5fa" stroke-width="1.7" stroke-linecap="round" marker-end="url(#kvk-b)"/>
  <line x1="70" y1="58" x2="112" y2="58" stroke="#60a5fa" stroke-width="1.7" stroke-linecap="round" marker-end="url(#kvk-b)"/>
  <text x="132" y="38" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Permukaan "berpori" (CS)</text>
  <text x="132" y="59" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Massa, momentum, dan energi</text>
  <text x="132" y="76" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">dapat menembus batas CS</text>
  <rect x="388" y="36" width="56" height="44" rx="4" fill="none" stroke="#eef0f5" stroke-opacity="0.7" stroke-width="1.4"/>
  <line x1="364" y1="58" x2="384" y2="58" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" marker-end="url(#kvk-a)"/>
  <line x1="448" y1="58" x2="468" y2="58" stroke="#e5a94c" stroke-width="1.8" stroke-linecap="round" marker-end="url(#kvk-a)"/>
  <text x="484" y="38" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Karakteristik "kokoh"</text>
  <text x="484" y="59" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Gaya bekerja pada atau</text>
  <text x="484" y="76" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">ditimbulkan oleh batas CV</text>
  <line x1="28" y1="176" x2="104" y2="176" stroke="#eef0f5" stroke-opacity="0.32" stroke-width="1.1"/>
  <line x1="28" y1="176" x2="28" y2="128" stroke="#eef0f5" stroke-opacity="0.32" stroke-width="1.1"/>
  <rect x="40" y="136" width="52" height="30" rx="3" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="66" y="151" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#60a5fa">CV</text>
  <text x="132" y="136" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Volume kontrol tetap</text>
  <text x="132" y="157" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Posisi dan bentuk konstan</text>
  <text x="132" y="174" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Umum untuk jalur aliran statis</text>
  <rect x="364" y="140" width="32" height="28" rx="3" fill="none" stroke="#eef0f5" stroke-opacity="0.32" stroke-width="1.1" stroke-dasharray="3 3"/>
  <line x1="400" y1="154" x2="418" y2="154" stroke="#eef0f5" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round" marker-end="url(#kvk-n)"/>
  <rect x="424" y="132" width="44" height="44" rx="3" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="446" y="154" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#60a5fa">CV</text>
  <text x="484" y="136" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13" font-weight="500" fill="#eef0f5">Volume kontrol bergerak</text>
  <text x="484" y="157" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Posisi atau bentuk berubah</text>
  <text x="484" y="174" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Saat jalur aliran berubah bentuk</text>
</svg>

## Dua sifat utama volume kontrol

- **Permukaan "berpori" ([[Control Surface|control surface / CS]]):** aliran zat (massa, energi, momentum) dapat keluar-masuk melewati batas CV.
- **Karakteristik "kokoh":**
  - Gaya dapat bekerja pada batas volume kontrol.
  - Gaya dapat ditimbulkan oleh batas-batas volume kontrol.

## Bentuk volume kontrol: tetap vs. bergerak

| Jenis CV | Posisi dan bentuk (terhadap sistem koordinat kerja) | Kapan sering digunakan |
| :--- | :--- | :--- |
| Volume kontrol tetap (*fixed CV*) | Tidak berubah posisi maupun bentuknya seiring berjalannya waktu. | Seringkali (namun tidak selalu) saat jalur aliran bersifat statis. |
| Volume kontrol bergerak (*moving CV*) | Dapat berubah posisi maupun bentuknya seiring berjalannya waktu. | Seringkali (namun tidak selalu) saat jalur aliran mengalami perubahan bentuk. |
