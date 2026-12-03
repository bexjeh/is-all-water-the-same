# Is All Water the Same?

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![make.fun rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/bexjeh/is-all-water-the-same/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![make.fun reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/bexjeh/is-all-water-the-same/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

One line, under 140 characters, answering whether all water is the same —
and why — entered in the [make.fun bounty "Apakah semua air
sama?"](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a).

## Entry

> No — the same water that floods your house in January is the one you pray for in July.

(86 characters. The line stands alone: no setup, no follow-up.)

## Why this line

The field is full of one idea: same H2O, different fate ("beda nasib") —
tap water free, bottled water pricey, tears priceless; "mineral" appears in
95 of 372 sampled entries, "nasib" in 90, "keran" in 99. This line takes a
different cut entirely: the same water flips from curse to prayer with the
season. In January it floods your house; by July you are praying for it.
Same molecule, opposite verdict — and the reversal is the joke.

## How it works

`main.ts` writes the line to `/output/entry.txt` and nothing else. It is
deterministic — the same bytes on every run — and asserts the gate itself
(1 to 140 characters of UTF-8 text, not only white space) before writing.

Run it with `node main.ts` (Node 22), or with `MAKEFUN_OUTPUT_DIR` set to
choose where `entry.txt` goes.

---

Built for the make.fun bounty — join with my referral link:
https://make.fun/r/feheg61h
