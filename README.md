# ⚙️ Mechanical Engineering — Catatan Obsidian

Kumpulan catatan belajar **Teknik Mesin** berbasis vault **Obsidian**, mencakup pengantar disiplin ilmu, perbedaan *engine* dan *machine*, mekanisme & kinematika, prinsip dasar perencanaan elemen mesin, hingga konsep dasar mekanika bahan.

Mulai jelajah dari [Halaman Utama.md](./Halaman%20Utama.md).

---

## Struktur Repositori

```text
.
├── Halaman Utama.md                         # Beranda utama vault (MOC)
├── Perbedaan Enjin dan Mesin/               # Modul 1 (6 catatan + panduan cepat)
├── Dasar Dasar Teknik Mesin/
│   ├── Pengantar Teknik Mesin/              # Chapter 1 (8 catatan + indeks)
│   └── Elemen Utama Teknik Mesin/           # Chapter 2 (1 catatan + indeks)
├── Image/                                   # Aset diagram & ilustrasi (.webp)
├── kompres-gambar.bat                       # Launcher kompresor gambar (Windows)
└── kompres-gambar.ps1                       # Script kompres gambar ke WebP
```

---

## Daftar Materi

### 1. Perbedaan Enjin dan Mesin
Indeks: [Panduan Cepat](./Perbedaan%20Enjin%20dan%20Mesin/Panduan%20Cepat.md)

1. [Pengertian Elemen Mesin](./Perbedaan%20Enjin%20dan%20Mesin/Pengertian%20Elemen%20Mesin.md)
2. [Perbedaan Engine dan Machine](./Perbedaan%20Enjin%20dan%20Mesin/Perbedaan%20Engine%20dan%20Machine.md)
3. [Mekanisme dan Mesin](./Perbedaan%20Enjin%20dan%20Mesin/Mekanisme%20dan%20Mesin.md)
4. [Rantai Kinematis dan Derajat Kebebasan](./Perbedaan%20Enjin%20dan%20Mesin/Rantai%20Kinematis%20dan%20Derajat%20Kebebasan.md)
5. [Mekanisasi](./Perbedaan%20Enjin%20dan%20Mesin/Mekanisasi.md)
6. [Prinsip-Prinsip Dasar Perencanaan Elemen Mesin](./Perbedaan%20Enjin%20dan%20Mesin/Prinsip-Prinsip%20Dasar%20Perencanaan%20Elemen%20Mesin.md)

### 2. Dasar-Dasar Teknik Mesin — Chapter 1: Pengantar Teknik Mesin
Indeks: [Halaman Utama, Chapter Satu](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Halaman%20Utama,%20Chapter%20Satu.md)

1. [Definisi Teknik Mesin](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Definisi%20Teknik%20Mesin.md)
2. [Elemen Utama Teknik Mesin](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Elemen%20Utama%20Teknik%20Mesin.md)
3. [Proses Desain dalam Teknik Mesin](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Proses%20Desain%20dalam%20Teknik%20Mesin.md)
4. [Pengaruh Teknik Mesin dalam Energi](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Pengaruh%20Teknik%20Mesin%20dalam%20Energi.md)
5. [Otomatisasi dan Manufaktur](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Otomatisaasi%20dan%20Manufaktur.md)
6. [Teknik Mesin di Industri Otomotif](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Teknik%20Mesin%20di%20Industri%20Otomotif.md)
7. [Peran Teknik Mesin dalam Kesehatan](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Peran%20Teknik%20Mesin%20dalam%20Kesehatan.md)
8. [Karir dan Peluang di Teknik Mesin](./Dasar%20Dasar%20Teknik%20Mesin/Pengantar%20Teknik%20Mesin/Karir%20dan%20Peluang%20di%20Teknik%20Mesin.md)

### 3. Dasar-Dasar Teknik Mesin — Chapter 2: Elemen Utama Teknik Mesin
Indeks: [Halaman Utama](./Dasar%20Dasar%20Teknik%20Mesin/Elemen%20Utama%20Teknik%20Mesin/Halaman%20Utama.md)

1. [Konsep Dasar Mekanika Bahan](./Dasar%20Dasar%20Teknik%20Mesin/Elemen%20Utama%20Teknik%20Mesin/Konsep%20Dasar%20Mekanika%20Bahan.md)

---

## Cara Membuka di Obsidian

1. Clone repositori ini:
   ```bash
   git clone https://github.com/for1inrange5/Mechanical-Enginnering.git
   ```
2. Buka **Obsidian** → pilih **Open folder as vault**.
3. Arahkan ke folder hasil clone.
4. Buka **`Halaman Utama.md`** untuk navigasi utama.

> **Catatan:** Tautan internal di dalam catatan menggunakan format wikilink Obsidian (`[[...]]`) dan fitur *callout* bawaan Obsidian, sehingga tampilan paling optimal saat dibuka langsung di Obsidian.

---

## Utilitas: Kompres Gambar

Repositori ini menyertakan script bantu untuk mengompres gambar di folder `Image/` (`PNG`/`JPG`/`BMP`/`TIFF`) menjadi **WebP** yang ringan sekaligus memperbarui tautannya di file `.md` secara otomatis.

- **Kebutuhan:** `ffmpeg` sudah terpasang di `PATH` (mis. `winget install Gyan.FFmpeg`).
- **Cara pakai (Windows):** jalankan `kompres-gambar.bat` untuk mode interaktif, atau jalankan lewat PowerShell:
  ```powershell
  .\kompres-gambar.ps1 -DryRun
  .\kompres-gambar.ps1 -Quality 40 -MaxWidth 960
  ```
