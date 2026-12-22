# Belajar Jepang N5–N4 (JLPT / JFT-Basic / Tokutei Ginou)

Aplikasi web statis untuk belajar mandiri — tanpa server, tanpa internet, tanpa langganan.

## Cara pakai
Buka file `index.html` dengan browser (klik dua kali). Selesai.

## Isi
- **Kanji** — 246 kanji N5+N4 dengan bacaan, arti, contoh kata, dan ceklis hafalan
- **Bunpou** — 129 pola tata bahasa N5+N4 dengan rumus, arti, dan contoh kalimat
- **Konjugasi** — tabel 14 bentuk perubahan kata kerja untuk 3 grup
- **Flashcard** — ulangan dengan mode "belum hafal" dan "sering salah"
- **Simulasi Ujian** — mode JFT-Basic (40 soal/40 menit, skor 0–250) dan JLPT N4 (30 soal/30 menit), dengan timer, navigasi soal ala CBT, dan pembahasan jawaban salah
- **Data** — ekspor/impor progres sebagai file JSON

## Backup
- **Aplikasi + bank data**: salin seluruh folder ini (mis. ke Google Drive/flashdisk).
- **Progres belajar**: tersimpan di browser (localStorage). Ekspor berkala lewat menu **Data → Ekspor progres**. Catatan: ganti browser/komputer = progres tidak ikut, impor dari file JSON hasil ekspor.

## Mengedit bank data
File di folder `data/` adalah JavaScript berisi array JSON biasa:
- `data/kanji.js` — tambah/ubah kanji
- `data/bunpou.js` — tambah/ubah pola tata bahasa
- `data/konjugasi.js` — tabel konjugasi

Ikuti format entri yang sudah ada (perhatikan koma antar entri). Soal simulasi dibuat otomatis dari data ini, jadi menambah data = menambah variasi soal.

## Keterbatasan
Seksi **mendengarkan (choukai)** tidak disimulasikan — latih dari sumber audio asli (mis. materi resmi Japan Foundation / Irodori, podcast, YouTube).
