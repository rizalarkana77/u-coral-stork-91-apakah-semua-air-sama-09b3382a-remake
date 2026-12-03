# Apakah semua air sama? (remake)

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a-remake/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a-remake/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry remake untuk kompetisi "Apakah semua air sama?" di make.fun: jawab dalam satu baris, apakah semua air sama, dan kenapa. Ini entry baru yang berbeda total dari entry pertama — sudutnya isotop dan fase, bukan mineral dan polusi.

## Baris entry

> Tidak: H2O itu satu nama untuk banyak wajah: air berat D2O membeku beda, es mengapung, dan uap membakar.

104 karakter, ASCII murni, satu baris, tanpa newline di akhir.

## Kenapa baris ini kuat

Entry pertama menyalahkan penumpang di dalam air. Baris ini naik satu tingkat: bahkan air murni pun tidak kembar. Air berat D2O — molekul yang sama kecuali hidrogennya diganti deuterium — membeku di suhu berbeda; es mengapung karena air justru mengembang saat membeku, anomali yang hampir tak dimiliki zat lain; dan uap dari air yang sama bisa membakar kulit. Satu rumus, tiga perilaku yang bertolak belakang. Vonis "Tidak" di depan, buktinya tiga gambar yang langsung kebayang.

## Cara verifikasi

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

Program menulis `output/entry.txt`, lalu memvalidasi gate kompetisi: teks ASCII 1-140 karakter, satu baris tanpa newline, bukan whitespace saja, dan membaca ulang file untuk memastikan byte-nya persis sama dengan baris entry. Jalankan dua kali: hash file harus identik.

## Lisensi

MIT. Lihat file `LICENSE`.
