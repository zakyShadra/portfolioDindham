# DESIGN.md, Portfolio Dindha (Marvel Iron Man chibi)

Arah: poster komik Marvel versi chibi. Gelap, merah emas armor, aksen arc reactor cyan.
Bukan gradasi ungu kaca generik. Panel komik dengan border tegas, halftone dots halus,
tipografi display kondensasi besar.

## Token warna (sampling armor Iron Man)
- bg: #0B0D12 (hitam kebiruan)
- panel: #12161F
- panel-2: #171C28
- red: #B11313 (armor merah)
- red-bright: #E03131
- gold: #E8B33C (faceplate emas)
- gold-soft: #F2C14E
- arc: #7FE7FF (arc reactor)
- text: #F4F1EA (putih hangat)
- muted: #9AA3B2
- line: #262D3D

## Tipografi
- Display: Anton (kondensasi, poster), uppercase, tracking rapat
- Body: DM Sans 400/700
- Label kecil: DM Sans 700 uppercase tracking lebar, warna gold atau arc

## Bentuk dan material
- Radius kecil 8-14px, bukan pill penuh
- Border 1px line, panel komik dengan sudut potong (clip-path) di kartu misi
- Halftone dots radial-gradient sangat halus di hero dan section gelap
- Glow hanya untuk arc reactor dan repulsor, bukan semua elemen
- Bayangan keras offset merah/gold tipis di kartu (comic print), bukan blur lembut di mana-mana

## Gerak
- Chibi melayang pelan (translateY), miring mengikuti cursor halus
- Arc reactor berdenyut
- Reveal saat scroll, marquee strip merah miring -1deg
- Hormati prefers-reduced-motion

## Karakter
- Chibi armor merah emas, kepala helm raksasa sekitar 55 persen tinggi badan,
  badan mungil, satu tangan repulsor menyala, jet boot kecil.
- Digambar sebagai SVG vektor (assets/chibi.svg) supaya tajam di semua ukuran.
