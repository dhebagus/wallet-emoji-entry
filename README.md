# One Emoji for Your Wallet Today

Entry: **🥶** (cold face, U+1F976) — exactly one emoji, nothing else.

## Why 🥶

"Frozen in fear" is one of the wallet moods named directly in the bounty
description, and on 3 December 2026 it is the most painfully accurate one:
Bitcoin crashed roughly 11% in a single day, so every trader's wallet is
sitting frozen, watching the red. The face is blue, teeth chattering, eyes
wide — the picture of a wallet that cannot move, cannot sell, cannot look
away. It needs no explanation: any trader instantly reads it as a wallet
mood, which is exactly what the judge rewards first after validity.

## Candidates rejected

- **🫠 (melting face)** — strong, but it reads more as "awkward /
  embarrassed" than as a wallet state; the joke lands on the person, not
  the money.
- **🪫 (low battery)** — clear, but it reads as a phone battery first and
  is not funny; a wallet is not a device running out of charge.
- **💸 (money with wings)** — the most obvious pick, which is the problem:
  the judge has already seen it hundreds of times, so it cannot hit
  hardest. A winner needs a fresh image, not the first one everyone
  reaches for.

## Technical notes

- `main.ts` (Node 22, no network) writes the single emoji plus a trailing
  newline to `/output/entry.txt` — 1 character, 5 bytes total, inside the
  1–280 character gate.
- Deterministic: one fixed string literal, no clock reads; stale
  `entry.txt`/`dossier.json` and `game/`/`screenshots/` subfolders are
  removed before writing, never the `/output` directory itself.
