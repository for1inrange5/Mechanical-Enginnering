# Analisis Tegangan Gabungan
Analisis Tegangan Gabungan adalah cara menghitung dan mengevaluasi total tegangan yang bekerja di satu titik material saat komponen menerima beberapa jenis bahan sekaligus.
![[stress_engineering.webp]]
Bahan dasar tegangan pada gambar di atas:
- **Tension (Tarik):** ditarik memanjang.
- **Compression (Tekan):** didorong memendek.
- **Shear(Geser):** didorong menyamping seperti mau dipotong.
- **Torsion (Torsi/Puntir):** dipelintir memutar.

Bagaimana Cara Menggabungkanya?
Secara konsep, analisis tegangan gabungan dilakukan lewat 2 pendekatan utama:
1. **Dijumlahkan langsung (Prinsip Superposisi)**
Digunakan jika jenis tegangannya **searah** (sama-sama tegangan normal, yaitu tarik/tekan). Misalnya pada tiang yang ditekan beratnya sendiri _sekaligus_ dilenturkan angin
$$\sigma_{total}=\sigma_{aksial} + \sigma_{lentur}$$
Di sisi yang sama-sama tertekan, angka saling menumpuk (semakin bahaya).
2. Digabung menggunakan metode khusus (jika arahnya berbeda)
Jika tegangan tarik/lentur ($\sigma$) bertemu dengan tegangan geser/torsi ($\tau$), keduanya tidak bisa langsung dijumlahkan biasa karena arah kerjanya beda. Di buku teknik mesin, ini diselesaikan untuk mencari titik paling rawan—biasanya menggunakan Lingkaran Mohr (Mohr's Circle) untuk mencari tegangan utama maksimal, atau kriteria von Mises untuk cek apakah materialnya masih aman dari luluh/deformasi plastis.