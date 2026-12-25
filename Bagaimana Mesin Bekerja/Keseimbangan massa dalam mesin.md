# Keseimbangan massa dalam mesin

> [!tip] Inti singkat
> Berdasarkan hukum kekekalan massa (massa tidak dapat diciptakan maupun dimusnahkan), seluruh massa yang masuk ke sebuah sistem harus sama dengan massa yang keluar ditambah perubahan massa yang tersimpan di dalamnya. Neraca massa penting karena **massa membawa momentum dan energi**.

![[mass_balance.webp]]

## Persamaan neraca massa

$$\sum \dot{m}_{\text{in}} = \sum \dot{m}_{\text{out}} + \frac{d(m_{\text{stored}})}{dt}$$

| Simbol | Nama | Satuan (SI) | Arti fisik |
| :---: | :--- | :---: | :--- |
| $\sum \dot{m}_{\text{in}}$ | Laju massa masuk | `kg/s` | Jumlah seluruh massa per detik yang masuk menembus [[Control Surface\|CS]]. Tanda titik ($\dot{m}$) menunjukkan laju aliran; tanda $\sum$ menjumlahkan jika ada lebih dari satu saluran masuk. |
| $\sum \dot{m}_{\text{out}}$ | Laju massa keluar | `kg/s` | Jumlah seluruh massa per detik yang meninggalkan sistem menembus [[Control Surface\|CS]]. |
| $\dfrac{d(m_{\text{stored}})}{dt}$ | Laju perubahan massa tersimpan | `kg/s` | Seberapa cepat massa di dalam [[Control Volume\|CV]] bertambah atau berkurang seiring waktu. |

## Membaca tanda $\dfrac{d(m_{\text{stored}})}{dt}$

| Nilai | Kondisi | Makna |
| :---: | :--- | :--- |
| Positif ($> 0$) | Akumulasi (*accumulation*) | Massa di dalam sistem bertambah ($\dot{m}_{\text{in}} > \dot{m}_{\text{out}}$). |
| Nol ($= 0$) | Tunak (*steady state*) | Massa masuk persis sama dengan massa keluar ($\dot{m}_{\text{in}} = \dot{m}_{\text{out}}$). |
| Negatif ($< 0$) | Deplesi (*depletion*) | Massa di dalam sistem berkurang ($\dot{m}_{\text{in}} < \dot{m}_{\text{out}}$). |

## Empat skenario pengisian ember

<svg viewBox="0 0 680 232" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="172" y1="16" x2="172" y2="196" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <line x1="340" y1="16" x2="340" y2="196" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <line x1="508" y1="16" x2="508" y2="196" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <line x1="16" y1="124" x2="664" y2="124" stroke="#eef0f5" stroke-opacity="0.1" stroke-width="1"/>
  <text x="16" y="24" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">01</text>
  <text x="36" y="24" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#eef0f5">Kosong</text>
  <path d="M 60 48 H 92 V 56 H 86 V 53 H 60 Z" fill="#a3a9b8" fill-opacity="0.6"/>
  <rect x="56" y="60" width="66" height="48" rx="2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="65,66 113,66 107,103 71,103" fill="none" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.3"/>
  <text x="16" y="144" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">in</tspan></text>
  <text x="156" y="144" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">0</text>
  <text x="16" y="164" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">out</tspan></text>
  <text x="156" y="164" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">0</text>
  <text x="16" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ṁ<tspan dy="2.5" font-size="8.5">stored</tspan></text>
  <text x="156" y="186" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" font-weight="500" fill="#eef0f5">0</text>
  <text x="188" y="24" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">02</text>
  <text x="208" y="24" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#4cc38a">Akumulasi</text>
  <path d="M 228 48 H 260 V 56 H 254 V 53 H 228 Z" fill="#a3a9b8" fill-opacity="0.6"/>
  <rect x="254" y="56" width="5" height="26" fill="#60a5fa" fill-opacity="0.7"/>
  <rect x="224" y="60" width="66" height="48" rx="2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="236,82 278,82 275,102 239,102" fill="#60a5fa" fill-opacity="0.32"/>
  <polygon points="233,66 281,66 275,103 239,103" fill="none" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.3"/>
  <text x="188" y="144" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">in</tspan></text>
  <text x="324" y="144" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">1 kg/s</text>
  <text x="188" y="164" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">out</tspan></text>
  <text x="324" y="164" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">0</text>
  <text x="188" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ṁ<tspan dy="2.5" font-size="8.5">stored</tspan></text>
  <text x="324" y="186" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" font-weight="500" fill="#4cc38a">+1 kg/s</text>
  <text x="356" y="24" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">03</text>
  <text x="376" y="24" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#60a5fa">Steady state</text>
  <path d="M 396 48 H 428 V 56 H 422 V 53 H 396 Z" fill="#a3a9b8" fill-opacity="0.6"/>
  <rect x="422" y="56" width="5" height="12" fill="#60a5fa" fill-opacity="0.7"/>
  <rect x="392" y="60" width="66" height="48" rx="2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="401,66 449,66 443,103 407,103" fill="#60a5fa" fill-opacity="0.32" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.3"/>
  <path d="M 401 67 C 395 70 396 88 388 103" fill="none" stroke="#60a5fa" stroke-opacity="0.8" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 449 67 C 455 70 454 88 462 103" fill="none" stroke="#60a5fa" stroke-opacity="0.8" stroke-width="2.5" stroke-linecap="round"/>
  <text x="356" y="144" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">in</tspan></text>
  <text x="492" y="144" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">1 kg/s</text>
  <text x="356" y="164" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">out</tspan></text>
  <text x="492" y="164" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">1 kg/s</text>
  <text x="356" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ṁ<tspan dy="2.5" font-size="8.5">stored</tspan></text>
  <text x="492" y="186" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" font-weight="500" fill="#60a5fa">0</text>
  <text x="524" y="24" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="10.5" fill="#7a8296">04</text>
  <text x="544" y="24" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="12" font-weight="500" fill="#e56b6f">Deplesi</text>
  <path d="M 564 48 H 596 V 56 H 590 V 53 H 564 Z" fill="#a3a9b8" fill-opacity="0.6"/>
  <rect x="560" y="60" width="66" height="48" rx="2" fill="none" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="571,74 615,74 611,102 575,102" fill="#60a5fa" fill-opacity="0.32"/>
  <polygon points="569,66 617,66 611,103 575,103" fill="none" stroke="#eef0f5" stroke-opacity="0.75" stroke-width="1.3"/>
  <path d="M 611 93 H 626 C 632 93 632 98 637 101" fill="none" stroke="#60a5fa" stroke-opacity="0.8" stroke-width="2.8" stroke-linecap="round"/>
  <text x="524" y="144" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">in</tspan></text>
  <text x="664" y="144" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">0 kg/s</text>
  <text x="524" y="164" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#7a8296">ṁ<tspan dy="2.5" font-size="8.5">out</tspan></text>
  <text x="664" y="164" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#eef0f5">1 kg/s</text>
  <text x="524" y="186" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" fill="#a3a9b8">ṁ<tspan dy="2.5" font-size="8.5">stored</tspan></text>
  <text x="664" y="186" text-anchor="end" dominant-baseline="central" font-family="'IBM Plex Mono', Consolas, monospace" font-size="11" font-weight="500" fill="#e56b6f">−1 kg/s</text>
  <text x="340" y="216" text-anchor="middle" dominant-baseline="central" font-family="'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif" font-size="11" fill="#7a8296">Garis putus-putus = batas CV · ṁ<tspan dy="2.5" font-size="8.5">stored</tspan><tspan dy="-2.5"> = d(m</tspan><tspan dy="2.5" font-size="8.5">stored</tspan><tspan dy="-2.5">)/dt</tspan></text>
</svg>

## Contoh asli (slide)

![[mass_balance_example.webp]]
