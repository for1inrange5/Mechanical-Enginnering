# Sistem Penyelidikan Mesin

> [!tip] Inti singkat
> Catatan ini adalah titik awal yang terstruktur untuk mempelajari cara kerja sebuah mesin. Seiring bertambahnya pengalaman, kita belajar mengenali hal-hal terpenting dengan bantuan kerangka bantu ("penopang"), yaitu **Sistem 2.000** dan [[Lima kata yang perlu diketahui|lima kata "F"]].

<svg viewBox="0 0 680 220" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="16" y1="12" x2="664" y2="12" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="228" y1="28" x2="228" y2="164" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="456" y1="28" x2="456" y2="164" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="16" y1="180" x2="664" y2="180" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="16" y="36" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">01</text>
  <text x="16" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="14" font-weight="500" fill="#eef0f5">Manfaat</text>
  <line x1="16" y1="84" x2="26" y2="84" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="34" y="84" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Lepas hambatan pengalaman</text>
  <line x1="16" y1="112" x2="26" y2="112" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="34" y="112" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Kurangi celah informasi</text>
  <line x1="16" y1="140" x2="26" y2="140" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="34" y="140" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Cakup semua aspek penting</text>
  <path d="M 225 90 L 231 96 L 225 102" fill="none" stroke="#eef0f5" stroke-opacity="0.4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="244" y="36" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">02</text>
  <text x="244" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="14" font-weight="500" fill="#eef0f5">Perangkap</text>
  <line x1="244" y1="84" x2="254" y2="84" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="262" y="84" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Kaku seperti robot</text>
  <line x1="244" y1="112" x2="254" y2="112" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="262" y="112" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Terjebak pola inside the box</text>
  <line x1="244" y1="140" x2="254" y2="140" stroke="#eef0f5" stroke-opacity="0.3" stroke-width="1.2"/>
  <text x="262" y="140" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Buang elemen terlalu cepat</text>
  <path d="M 453 90 L 459 96 L 453 102" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="472" y="36" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#60a5fa">03</text>
  <text x="472" y="56" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="14" font-weight="500" fill="#60a5fa">Sistem 2.000</text>
  <text x="472" y="82" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Function</text>
  <text x="664" y="82" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Fungsi</text>
  <text x="472" y="102" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Form</text>
  <text x="664" y="102" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Bentuk</text>
  <text x="472" y="122" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Physics</text>
  <text x="664" y="122" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Fisika</text>
  <text x="472" y="142" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Flows</text>
  <text x="664" y="142" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Aliran</text>
  <text x="472" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Fabrication</text>
  <text x="664" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#7a8296">Pembuatan</text>
  <line x1="16" y1="200" x2="36" y2="200" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="44" y="200" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" fill="#a3a9b8">Tambahkan elemen dulu, validasi model, baru saring yang tidak relevan</text>
</svg>

## Tujuan

- Memberi titik awal yang terstruktur saat mempelajari sebuah mesin.
- Seiring bertambahnya pengalaman, kita belajar mengenali hal-hal yang paling penting dengan bantuan kerangka "penopang".

## Manfaat berpikir sistematis

| Manfaat | Penjelasan |
| :--- | :--- |
| Menghilangkan hambatan pengalaman | Kebiasaan, asumsi, atau pola pikir dari pengalaman lama bisa membuat kita melewatkan solusi lain. |
| Mengurangi kesalahan dan celah informasi | Memperkecil risiko melewatkan variabel atau hubungan penting saat menganalisis. |
| Menjaga cakupan tetap utuh | Membuat kita mempertimbangkan seluruh aspek penting dari suatu sistem. |

## Keterbatasan pemikiran sistematis

> [!warning] Hal yang perlu diwaspadai
> Pendekatan sistematis sangat membantu, tetapi tetap perlu diuji dengan penalaran.

1. **Berisiko menjadi seperti robot.** Jika terlalu kaku mengikuti langkah dan prosedur, kita bisa bekerja secara mekanis tanpa lagi mempertanyakan apakah langkahnya masih masuk akal.
2. **Berisiko berpikir "inside the box".** Karena pendekatan sistematis bekerja dengan kerangka dan komponen yang jelas, kita bisa terpaku pada daftar tersebut dan lupa mempertimbangkan kemungkinan di luarnya, misalnya komponen atau cara kerja baru yang belum ada di daftar.
3. **Jangan mengurangi elemen terlalu cepat.** Jangan ragu menambahkan elemen ke dalam model (misalnya komponen atau hubungan yang belum tercantum). Sebaliknya, hindari membuang elemen di tahap awal. Alasannya, jika sesuatu dibuang terlalu cepat, kita bisa kehilangan faktor penting tanpa sadar. Lebih aman memasukkan terlalu banyak dulu, lalu menyaringnya setelah model divalidasi.

## Sistem 2.000

Lima kata yang dimulai dengan huruf "F" akan membantu Anda mengenali hal-hal yang paling penting pada sebuah mesin: [[Lima kata yang perlu diketahui]].
