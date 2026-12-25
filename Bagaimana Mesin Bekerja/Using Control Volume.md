# Using Control Volume

> [!tip] Inti singkat
> Enam langkah praktis untuk menganalisis sistem teknik menggunakan [[Control Volume|control volume (CV)]], yaitu ruang khayal yang digambar di sekeliling suatu area untuk menghitung aliran yang masuk dan keluar.

<svg viewBox="0 0 680 216" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ucv-step" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="38" y1="28" x2="246" y2="28" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="266" y1="28" x2="474" y2="28" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <path d="M 494 28 H 656 V 112 H 28 V 130" fill="none" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#ucv-step)"/>
  <line x1="38" y1="144" x2="246" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="266" y1="144" x2="474" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <line x1="494" y1="144" x2="656" y2="144" stroke="#eef0f5" stroke-opacity="0.14" stroke-width="1"/>
  <circle cx="28" cy="28" r="10" fill="none" stroke="#60a5fa" stroke-width="1.4"/>
  <text x="28" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#60a5fa">1</text>
  <text x="16" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Koordinat acuan</text>
  <text x="16" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">Sumbu x, y, z searah aliran</text>
  <text x="16" y="88" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">inersia untuk momentum</text>
  <circle cx="256" cy="28" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="256" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">2</text>
  <text x="244" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Letakkan batas</text>
  <text x="244" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">Bebas potong benda apa saja</text>
  <text x="244" y="88" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">di titik diketahui atau dicari</text>
  <circle cx="484" cy="28" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="484" y="28" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">3</text>
  <text x="472" y="54" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Orientasi || dan ⊥</text>
  <text x="472" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">⊥ mudah dihitung</text>
  <text x="472" y="88" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">|| menghasilkan fluks = 0</text>
  <circle cx="28" cy="144" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="28" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">4</text>
  <text x="16" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Draft neraca</text>
  <text x="16" y="188" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#a3a9b8">Masuk − keluar + bangkit</text>
  <text x="16" y="204" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">= akumulasi di dalam</text>
  <circle cx="256" cy="144" r="10" fill="none" stroke="#eef0f5" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="256" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#eef0f5">5</text>
  <text x="244" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Isi rumus fisika</text>
  <text x="244" y="188" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#a3a9b8">ρAv · P·A · ṁv</text>
  <text x="244" y="204" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">energi / termodinamika</text>
  <circle cx="484" cy="144" r="10" fill="none" stroke="#4cc38a" stroke-width="1.4"/>
  <text x="484" y="144" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10" fill="#4cc38a">6</text>
  <text x="472" y="170" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#4cc38a">Selesaikan</text>
  <text x="472" y="188" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#a3a9b8">Aljabar untuk mencari</text>
  <text x="472" y="204" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">variabel tak diketahui</text>
</svg>

### 1. Pick reference coordinate system to simplify analysis
*(Pilih sistem koordinat acuan)*

Tentukan dulu arah sumbu $x, y, z$ agar hitunganmu sesederhana mungkin:
- Biasanya sumbu dibuat sejajar atau tegak lurus dengan arah aliran supaya tidak perlu menguraikan vektor dengan sinus atau cosinus.
- Khusus untuk analisis [[Momentum Flow|momentum]], wajib memakai kerangka acuan inersia (*inertial reference frame*), artinya titik acuan harus diam atau bergerak dengan kecepatan konstan (tidak mengalami percepatan), karena hukum Newton ($F = ma$) berlaku langsung di kerangka tersebut.

### 2. Place boundaries to your advantage *(may cut through anything)*
*(Letakkan batas sesuai keuntunganmu)*

Garis batas [[Control Surface|control surface (CS)]] itu imajiner, jadi bebas memotong benda padat, fluida, dinding pipa, atau apa saja. Kunci penempatannya ada dua:
- Taruh di tempat yang variabelnya sudah diketahui (misalnya tekanan, kecepatan, atau suhu di ujung masuk pipa).
- Taruh di tempat yang variabelnya ingin dicari (misalnya gaya tumpuan pipa atau kecepatan keluar).

### 3. Orient boundaries ($\parallel$ and $\perp$ to flows) to simplify analysis
*(Arahkan batas sejajar dan tegak lurus aliran)*

<svg viewBox="0 0 680 104" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ori-f" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="7.5" markerHeight="7.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="340" y1="16" x2="340" y2="88" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="24" y1="40" x2="120" y2="40" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ori-f)"/>
  <line x1="24" y1="64" x2="120" y2="64" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ori-f)"/>
  <line x1="72" y1="20" x2="72" y2="84" stroke="#4cc38a" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M 72 33 H 79 V 40" fill="none" stroke="#4cc38a" stroke-opacity="0.85" stroke-width="1.1"/>
  <text x="140" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#4cc38a">Tegak lurus (⊥)</text>
  <text x="140" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Aliran menembus 90°</text>
  <text x="140" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">tanpa proyeksi sin atau cos</text>
  <line x1="364" y1="40" x2="460" y2="40" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ori-f)"/>
  <line x1="364" y1="64" x2="460" y2="64" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#ori-f)"/>
  <line x1="364" y1="24" x2="464" y2="24" stroke="#e5a94c" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="364" y1="80" x2="464" y2="80" stroke="#e5a94c" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="484" y="34" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#e5a94c">Sejajar (||)</text>
  <text x="484" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#a3a9b8">Tidak ada yang menembus batas</text>
  <text x="484" y="72" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">fluks = 0 sehingga suku hilang</text>
</svg>

- Jika batas tegak lurus ($\perp$) dengan aliran, laju aliran yang menembus permukaan lebih mudah dihitung (tanpa sudut miring).
- Jika batas sejajar ($\parallel$) dengan aliran, tidak ada aliran yang menembus permukaan itu (fluks = 0), sehingga suku di persamaan otomatis hilang.

### 4. Draft flow balance equations *(for rough equations)*
*(Susun persamaan kesetimbangan aliran secara kasar)*

Tulis kerangka dasar hukum kekekalannya dulu sebelum masuk ke rumus detail (lihat [[Keseimbangan Aliran]]):

$$\text{Masuk} - \text{Keluar} + \text{Dibangkitkan} = \text{Akumulasi (perubahan di dalam)}$$

Misalnya untuk kondisi *steady state* (tunak), bagian akumulasi = 0.

### 5. Use physics to fill in details of balance equation
*(Masukkan rumus fisika ke dalam kerangka tadi)*

Ganti istilah umum di langkah 4 dengan persamaan fisika yang sesuai:
- Laju aliran massa: $\dot{m} = \rho A v$ (cek satuan di [[Variabel dan Satuan]])
- Gaya tekanan: $F = P \cdot A$
- Laju momentum: $\dot{P} = \dot{m}\,v$ (lihat [[Momentum Flow]])
- Hukum kekekalan energi / termodinamika

### 6. Solve equations
*(Selesaikan persamaannya)*

Lakukan aljabar untuk mencari variabel yang tidak diketahui, misalnya gaya reaksi pada belokan pipa atau kecepatan fluida di ujung keluar.

---

## Ringkasan cepat

| # | Langkah | Kunci utama |
| :---: | :--- | :--- |
| 1 | Sistem koordinat | Searah aliran; wajib inersia untuk momentum |
| 2 | Penempatan batas | Potong di titik data diketahui dan dicari |
| 3 | Orientasi batas | $\perp$ agar mudah · $\parallel$ agar fluks = `0` |
| 4 | Draft neraca | $\text{Masuk} - \text{Keluar} + \text{Dibangkitkan} = \text{Akumulasi}$ |
| 5 | Isi rumus fisika | $\rho A v$, $P \cdot A$, $\dot{m}v$, energi |
| 6 | Selesaikan | Aljabar untuk variabel yang dicari |
