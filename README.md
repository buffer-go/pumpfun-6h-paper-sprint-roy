[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/buffer-go/pumpfun-6h-paper-sprint-roy/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/buffer-go/pumpfun-6h-paper-sprint-roy/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

# Pump.fun 6H Paper Sprint — Roy's entry

Entry for the make.fun bounty
[Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

A deterministic paper-trading bot for make.fun's `pumpfun-replay` template
(`pumpfun-forward-6h`, ranked by net PnL). It starts with 10 SOL of paper capital and
trades fresh pump.fun curves in two tiers:

- **Conviction tier** — a coin whose early tape shows real, broad, accelerating buy
  flow (net ≥ 5 SOL, ≥ 8 buys, ≥ 8 distinct buyers, price +12–40% inside a 10-slot
  window, no single wallet over 60% of the buys, still under 40 slots old) gets a
  0.15 SOL entry. Capital concentrates where the tape is strongest; that is where
  the PnL comes from.
- **Qualify-floor tier** — a coin with only basic life (≥ 2 buys, net inflow above
  zero) gets a single 0.02 SOL ticket and a fast exit, so the run always banks the
  20-coin / 0.01 SOL round-trip floor even on a quiet window. Capped at 40 tickets:
  the floor is insurance, not a position.

Exits are fast on both tiers (take-profit +15%, trailing stop 10% from a +5% peak,
hard stop −20%, max hold 200 slots) because the 5-position cap means a position
that never sells blocks every later coin. The pyramid adds are off: on the dev
window every add variant lost money.

Deterministic by construction: no clock, no randomness, no I/O; iteration only over
insertion-ordered maps fed by the batch stream. Two independent executions of the
same run reproduce byte for byte.

## Run it

```sh
node main.ts
```

`main.ts` speaks `agent-fun/replay/v2` on stdin/stdout. The strategy lives in
`strategy.ts`; `vendor/agentfun-bot.ts` is the kit's protocol shim, copied
byte-identical from the competition kit.

## Dev-window numbers (kit, 24h Nov 2–3)

Official `grade-local --driver process` on this repo:

- **Net PnL +0.491 SOL** (return +4.9%; 90% interval +0.060 … +1.005 SOL)
- **178 fills, 89 coins, 89 round trips, win rate 46%**
- **Max drawdown 1.1%** (guardrail ≤ 50%)
- **Guardrails met:** 89 coins hold a round trip ≥ 0.01 SOL; drawdown ok
- At 2× fees net PnL is still +0.337 SOL; both window halves are positive
  (+0.074 / +0.493 SOL in the local sim)

For comparison on the same window: the kit's pilot momentum bot loses 9.39 SOL,
its pilot sniper loses 0.49 SOL, and its equal-weight baseline loses 0.019 SOL
but only trades 5 coins (non-compliant).

## Files

- `main.ts` — entrypoint: runs the strategy on the replay protocol.
- `strategy.ts` — the two-tier strategy (Roy's own code).
- `vendor/agentfun-bot.ts` — the kit's protocol shim (vendored, unmodified).
- `LICENSE` — MIT.
