# Keseimbangan aliran (flow balances)

> [!tip] Inti singkat
> Jika perilaku suatu aliran ($B$) bersifat deterministik, kita dapat memodelkannya dengan persamaan neraca $\sum B_{\text{masuk}} = \sum B_{\text{keluar}} + \sum B_{\text{tersimpan}}$. Banyak analisis teknik bertumpu pada prinsip ini, dengan pola pikir utama: **setelah = sebelum + perubahan**.

<svg viewBox="0 0 680 224" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ka-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#4cc38a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="ka-out" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto">
      <path d="M 2.5 1.8 L 7.5 5 L 2.5 8.2" fill="none" stroke="#e5a94c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <line x1="36" y1="68" x2="196" y2="68" stroke="#4cc38a" stroke-width="2" stroke-linecap="round" marker-end="url(#ka-in)"/>
  <text x="112" y="46" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13.5" font-weight="500" fill="#4cc38a">Σ B<tspan dy="3.5" font-size="9.5">masuk</tspan></text>
  <text x="112" y="90" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Aliran masuk (in)</text>
  <rect x="208" y="20" width="264" height="96" rx="8" fill="#60a5fa" fill-opacity="0.06" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="340" y="42" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11.5" fill="#60a5fa">Control volume (CV)</text>
  <text x="340" y="68" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="16" font-weight="500" fill="#eef0f5">Σ B<tspan dy="4" font-size="10.5">tersimpan</tspan></text>
  <text x="340" y="96" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">d(B<tspan dy="3" font-size="8.5">tersimpan</tspan><tspan dy="-3">)/dt</tspan></text>
  <line x1="484" y1="68" x2="644" y2="68" stroke="#e5a94c" stroke-width="2" stroke-linecap="round" marker-end="url(#ka-out)"/>
  <text x="564" y="46" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="13.5" font-weight="500" fill="#e5a94c">Σ B<tspan dy="3.5" font-size="9.5">keluar</tspan></text>
  <text x="564" y="90" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Aliran keluar (out)</text>
  <line x1="16" y1="136" x2="664" y2="136" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="228" y1="152" x2="228" y2="208" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <line x1="452" y1="152" x2="452" y2="208" stroke="#eef0f5" stroke-opacity="0.12" stroke-width="1"/>
  <text x="16" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Massa (m)</text>
  <text x="212" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">kg/s</text>
  <text x="16" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">Σṁ<tspan dy="2.5" font-size="8.2">in</tspan><tspan dy="-2.5"> = Σṁ</tspan><tspan dy="2.5" font-size="8.2">out</tspan><tspan dy="-2.5"> + dm/dt</tspan></text>
  <text x="244" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Momentum (M)</text>
  <text x="436" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">N</text>
  <text x="244" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#a3a9b8">Σṁv<tspan dy="2.5" font-size="8">in</tspan><tspan dy="-2.5"> + ΣF = Σṁv</tspan><tspan dy="2.5" font-size="8">out</tspan><tspan dy="-2.5"> + d(mv)/dt</tspan></text>
  <text x="468" y="162" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#eef0f5">Energi (E)</text>
  <text x="664" y="162" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">W = J/s</text>
  <text x="468" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ΣP<tspan dy="2.5" font-size="8.2">in</tspan><tspan dy="-2.5"> = ΣP</tspan><tspan dy="2.5" font-size="8.2">out</tspan><tspan dy="-2.5"> + dE/dt</tspan></text>
  <text x="16" y="206" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">Skalar</text>
  <text x="244" y="206" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">Vektor (arah diperhitungkan)</text>
  <text x="468" y="206" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="10.5" fill="#7a8296">Skalar (laju = daya)</text>
</svg>

## Konsep dasar

$$\sum B_{\text{masuk}} = \sum B_{\text{keluar}} + \sum B_{\text{tersimpan}}$$

- **Contoh aliran ($B$):** massa, energi, dan momentum.
- Banyak analisis teknik didasarkan pada aliran.
- **Isu utama:** selalu berpikir dengan kerangka **setelah = sebelum + perubahan** (bentuk ekuivalen di [[Using Control Volume]]: $\text{Masuk} - \text{Keluar} = \text{Akumulasi}$).

> [!note] Definisi deterministik
> Deterministik adalah sifat suatu sistem, proses, atau pandangan yang hasilnya sudah ditentukan secara pasti oleh kondisi awal dan aturan sebab-akibat, tanpa ruang untuk kebetulan atau keacakan.

## Syarat menggunakan keseimbangan aliran

1. Memahami jenis aliran dan variabel turunannya (lihat [[Variabel dan Satuan]]).
2. Memahami fisika yang mengkarakterisasi aliran tersebut.
3. Menentukan sistem koordinat kerja (arah aliran penting, terutama untuk momentum).
4. Memahami [[Control Volume|control volume (CV)]] dan *mass volume* (MV).
5. Menentukan penempatan CV yang tepat agar analisis sederhana.

---

## Persamaan keseimbangan aliran dengan volume kontrol

### 1. Massa ($m$)

Bentuk total:
$$\sum m_{\text{masuk}} = \sum m_{\text{keluar}} + \sum m_{\text{tersimpan}}$$

Diturunkan terhadap waktu:
$$\frac{d}{dt}\left(\sum m_{\text{masuk}}\right) = \frac{d}{dt}\left(\sum m_{\text{keluar}} + \sum m_{\text{tersimpan}}\right)$$

Bentuk laju aliran (lihat contoh visual di [[Keseimbangan massa dalam mesin]]):
$$\sum \dot{m}_{\text{masuk}} = \sum \dot{m}_{\text{keluar}} + \frac{d}{dt} m_{\text{tersimpan}}$$

### 2. Momentum ($M$)

Bentuk dasar (vektor):
$$\vec{M}_{\text{masuk}} = \vec{M}_{\text{keluar}} + \vec{M}_{\text{tersimpan}}$$

Dijabarkan dengan massa dan kecepatan:
$$\sum\left(m_{\text{masuk}}\vec{v}_{\text{masuk}}\right) = \sum\left(m_{\text{keluar}}\vec{v}_{\text{keluar}}\right) + \sum\left(m_{\text{sistem}}\vec{v}_{\text{sistem}}\right)$$

Bentuk laju dengan gaya eksternal $\sum \vec{F}$ (terkait [[Momentum Flow]]):
$$\left[\frac{d\,\sum(m_{\text{masuk}})}{dt}\cdot\vec{v}_{\text{masuk}}\right] + \sum\vec{F} = \left[\frac{d\,\sum(m_{\text{keluar}})}{dt}\cdot\vec{v}_{\text{keluar}}\right] + \frac{d\left(m_{\text{sistem}}\cdot\vec{v}_{\text{sistem}}\right)}{dt}$$

### 3. Energi ($E$)

Bentuk total:
$$\sum E_{\text{masuk}} = \sum E_{\text{keluar}} + \sum E_{\text{tersimpan}}$$

Diturunkan terhadap waktu:
$$\frac{d}{dt}\left(\sum E_{\text{masuk}}\right) = \frac{d}{dt}\left(\sum E_{\text{keluar}} + \sum E_{\text{tersimpan}}\right)$$

Bentuk laju / daya ($P = dE/dt$):
$$\sum P_{\text{masuk}} = \sum P_{\text{keluar}} + \sum\left(\frac{dE_{\text{tersimpan}}}{dt}\right)$$

---

## Ringkasan perbandingan

| Jenis aliran | Bentuk total | Bentuk laju | Sifat | Satuan laju (SI) |
| :--- | :--- | :--- | :---: | :---: |
| Massa ($m$) | $\sum m_{\text{in}} = \sum m_{\text{out}} + m_{\text{stored}}$ | $\sum \dot{m}_{\text{in}} = \sum \dot{m}_{\text{out}} + \frac{dm_{\text{stored}}}{dt}$ | Skalar | `kg/s` |
| Momentum ($M$) | $\vec{M}_{\text{in}} = \vec{M}_{\text{out}} + \vec{M}_{\text{stored}}$ | $\sum \dot{m}_{\text{in}}\vec{v}_{\text{in}} + \sum\vec{F} = \sum \dot{m}_{\text{out}}\vec{v}_{\text{out}} + \frac{d(m\vec{v})_{\text{sys}}}{dt}$ | Vektor | `N` ($\text{kg}\cdot\text{m/s}^2$) |
| Energi ($E$) | $\sum E_{\text{in}} = \sum E_{\text{out}} + E_{\text{stored}}$ | $\sum P_{\text{in}} = \sum P_{\text{out}} + \sum\frac{dE_{\text{stored}}}{dt}$ | Skalar | `W` (`J/s`) |
