# Menggunakan volume kontrol
**6 langkah praktis** untuk menganalisis sistem menggunakan **control volume** (volume atur)—yaitu "kotak" atau ruang khayal yang kamu gambar di sekeliling suatu area untuk menghitung aliran yang masuk dan keluar

**Pick reference coordinate system to simplify analysis** (Pilih sistem koordinat acuan) Tentukan dulu arah sumbu $x, y, z$ agar hitunganmu sesederhana mungkin.
- Biasanya sumbu dibuat **sejajar atau tegak lurus** dengan arah aliran supaya kamu nggak perlu repot menguraikan vektor pakai sinus/cosinus.
- Khusus untuk analisis **momentum**, kamu wajib pakai **kerangka acuan inersia** (_inertial reference frame_)—artinya titik acuanmu harus diam atau bergerak dengan kecepatan konstan (tidak mengalami percepatan), karena hukum Newton ($F = ma$) berlaku langsung di kerangka tersebut.

**Place boundaries to your advantage (may cut through anything)** (Letakkan batas sesuai keuntunganmu) Garis batas _control volume_ itu imajiner, jadi bebas memotong benda padat, fluida, dinding pipa, atau apa saja. Kunci penempatannya ada dua:
- Taruh di tempat yang **variabelnya sudah kamu ketahui** (misalnya tekanan, kecepatan, atau suhu di ujung masuk pipa).
- Taruh di tempat yang **variabelnya ingin kamu cari** (misalnya gaya tumpuan pipa atau kecepatan keluar).

**Orient boundaries (**$\parallel$ **and** **$\perp$** **to flows) to simplify analysis** (Arahkan batas sejajar dan tegak lurus aliran) Atur orientasi permukaan batas supaya:
- Jika batas **tegak lurus (****$\perp$****)** dengan aliran, laju aliran yang menembus permukaan lebih mudah dihitung (tanpa sudut miring).
- Jika batas **sejajar (****$\parallel$****)** dengan aliran, tidak ada aliran yang menembus permukaan itu (fluks = 0), jadi suku di persamaan otomatis hilang.

**Draft flow balance equations for rough equations** (Susun persamaan kesetimbangan aliran secara kasar) Tulis kerangka dasar hukum kekekalannya dulu sebelum masuk ke rumus detail. Bentuk umumnya:

$$\text{Masuk} - \text{Keluar} + \text{Dibangkitkan} = \text{Akumulasi (perubahan di dalam)}$$

Misalnya untuk _steady state_ (tunak), bagian akumulasinya nol.

**Use physics to fill in details of balance equation** (Masukkan rumus fisika ke dalam kerangka tadi) Ganti istilah umum di langkah 4 dengan persamaan fisika yang sesuai, seperti rumus laju aliran massa ($\rho A v$), gaya tekanan ($P \cdot A$), laju momentum ($\dot{m}v$), atau hukum kekekalan energi/termodinamika.

**Solve equations** (Selesaikan persamaannya) Tinggal lakukan aljabar untuk mencari variabel yang tidak diketahui (misalnya mencari gaya reaksi pada belokan pipa atau kecepatan fluida di ujung keluar).