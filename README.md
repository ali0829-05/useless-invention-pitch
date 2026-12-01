# Waterproof Towel 3000 — The Useless Invention Pitch Tank

![Bounty](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)
![Rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/ali0829-05/useless-invention-pitch/rank.svg)
![Reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/ali0829-05/useless-invention-pitch/reward.svg)

[Bounty page](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

## The pitch (the entry text, verbatim)

> Investors, meet the Waterproof Towel 3000: it repels water so completely it never gets wet — and never dries a single thing. It even comes with a five-year dryness guarantee.

The pitch is 176 UTF-8 bytes, within the 1–200 character gate.

## Why it works

A towel has exactly one everyday job: absorbing water and drying things.
The Waterproof Towel 3000 does that job in reverse — it repels water so
completely that it never gets wet, which also means it never dries a
single thing. The failure is the product's core function, not a side
effect. The pitch keeps a straight face throughout: it never says the
towel is useless, it just presents the defect as a feature, and closes
on the deadpan payoff of a five-year dryness guarantee for a towel that
cannot dry anything.

## How the entry is built

`main.ts` (Node 22, standard library only) writes the pitch to
`/output/entry.txt`, checks the UTF-8 byte length is within 1–200,
rejects a whitespace-only pitch, and reads the file back to verify it
matches the pitch exactly. Run it with `node main.ts [output-dir]`
(default `/output`).

## Files

- `main.ts` — the program that writes `entry.txt`
- `README.md` — this file, describing the entry
- `LICENSE` — MIT license
- `.makefun/owner.json` — the entrant's wallet address
