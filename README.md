# Apakah semua air sama? — remake entry

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a-remake/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rizalarkana77/u-coral-stork-91-apakah-semua-air-sama-09b3382a-remake/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Remake entry for the make.fun competition "Apakah semua air sama?" — answer in a single line whether all water is the same, and why. This is a brand-new entry, deliberately unlike the first attempt: instead of blaming minerals and pollution, it argues from isotopes and phases.

## The line

> Tidak: H2O itu satu nama untuk banyak wajah: air berat D2O membeku beda, es mengapung, dan uap membakar.

104 characters, pure ASCII, one line, no trailing newline.

## Why this line wins

The first entry blamed the passengers inside the water. This one goes a level deeper: even perfectly pure water is not identical to itself. Heavy water (D2O) — the same molecule with deuterium swapped in — freezes at a different temperature; ice floats because water expands as it freezes, an anomaly almost no other substance shares; and steam from the very same water can scald skin. One formula, three opposite behaviours. The verdict "Tidak" lands first, then three pictures the reader can see instantly.

## Verify it yourself

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

The program writes `output/entry.txt`, then audits the result against the contest gate: 1-140 ASCII characters, a single line with no newline, never whitespace-only, and a byte-for-byte match with the intended line. Run it twice — the file hash must be identical both times.

## License

MIT — see `LICENSE`.
