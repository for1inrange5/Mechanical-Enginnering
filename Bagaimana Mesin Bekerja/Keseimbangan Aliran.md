# Keseimbangan Aliran (Flow Balances)

## Jika perilaku aliran (B) bersifat deterministik, kita dapat memodelkan aliran tersebut:

- Σ B<sub>masuk</sub> = Σ B<sub>keluar</sub> + Σ B<sub>tersimpan</sub>
- Banyak analisis teknik didasarkan pada aliran
- Isu utamanya: Anda harus berpikir – setelah = sebelum + perubahan

## Contoh aliran "B"

- Massa
- Energi
- Momentum

## Untuk menggunakan keseimbangan aliran, kita perlu:

- Memahami aliran dan variabel turunannya
- Fisika yang mengkarakterisasi aliran tersebut
- Sistem koordinat kerja (arah aliran itu penting)
- Memahami control volume (CV) dan mass volume (MV)
- Penempatan control volume (CV) yang tepat, yang menyederhanakan analisis

**Deterministik** adalah ==🔴sifat suatu sistem, proses, atau pandangan yang hasilnya sudah ditentukan secara pasti oleh kondisi awal dan aturan sebab-akibat—tanpa ruang untuk kebetulan atau keacakan==

# Keseimbangan Aliran yang Akan Digunakan dengan Volume Kontrol

## Massa (m)

$$\Sigma m_{masuk} = \Sigma m_{keluar} + \Sigma m_{tersimpan}$$

$$\frac{d}{dt}\left(\Sigma m_{masuk}\right) = \frac{d}{dt}\left(\Sigma m_{keluar} + \Sigma m_{tersimpan}\right)$$

$$\Sigma \dot{m}_{masuk} = \Sigma \dot{m}_{keluar} + \frac{d}{dt} m_{tersimpan}$$

## Momentum (M)

$$\vec{M}_{masuk} = \vec{M}_{keluar} + \vec{M}_{tersimpan}$$

$$\Sigma(m_{masuk}\vec{v}_{masuk}) = \Sigma(m_{keluar}\vec{v}_{keluar}) + \Sigma(m_{sistem}\vec{v}_{sistem})$$

$$\left[\frac{d\,\Sigma(m_{masuk})}{dt}\cdot\vec{v}_{masuk}\right] + \Sigma\vec{F} = \left[\frac{d\,\Sigma(m_{keluar})}{dt}\cdot\vec{v}_{keluar}\right] + \frac{d\,(m_{sistem}\cdot\vec{v}_{sistem})}{dt}$$

## Energi (E)

$$\Sigma E_{masuk} = \Sigma E_{keluar} + \Sigma E_{tersimpan}$$

$$\frac{d}{dt}\left(\Sigma E_{masuk}\right) = \frac{d}{dt}\left(\Sigma E_{keluar} + \Sigma E_{tersimpan}\right)$$

$$\Sigma P_{masuk} = \Sigma P_{keluar} + \Sigma\left(\frac{d\,E_{tersimpan}}{dt}\right)$$
