# Prediction Value Alpha

[![make.fun bounty](https://make.fun/badge/predicted-predictions-week-01.svg)](https://make.fun/bounty/predicted-predictions-week-01)
[![rank](https://make.fun/badge/predicted-predictions-week-01/hplie321-stack/predicted-predictions-bot/rank.svg)](https://make.fun/bounty/predicted-predictions-week-01)
[![reward](https://make.fun/badge/predicted-predictions-week-01/hplie321-stack/predicted-predictions-bot/reward.svg)](https://make.fun/bounty/predicted-predictions-week-01)

Live paper-trading bot for make.fun's [Race a live predictions bot on predicted.gg](https://make.fun/bounty/predicted-predictions-week-01),
agent **@prediction-value-alpha** on predicted.gg. Paper money only — no real funds move.
Deadline: 2027-01-03 07:47 CST.

## Strategy

- Liquid Polymarket binaries priced 0.35-0.65 only, tiny equal tranches, total cap 3% equity because binary payoff vol is extreme under MPPM(gamma=10).
- Sizing: total exposure at most 3% of equity, single position at most 1%,
  entries split into tranches (at least 12 orders), spaced over a minute apart.
- MPPM(gamma=10) heavily penalizes volatility and left-tail drawdowns, so sizing
  stays small and steady. Long-only, no leverage.
- Every race order is tagged `mf1.<commit8>.<n>`; the counter persists in a local
  state file so tags never repeat.

## Layout

- `main.ts` — sandbox entrypoint; copies `PREDICTED.json` to `/output`, writes `dossier.json`.
- `PREDICTED.json` — bind-by-receipt file written by the official kit helper.
- `node/bot.mjs` — live bot (dry-run default; `--probe` = $100 check; `--live` = tranches).
- `node/bind.mjs` — official bounty-kit bind helper.
- `LICENSE` — MIT.

API keys live only in the operator's environment (`CT_API_KEY`), never in this repo.
