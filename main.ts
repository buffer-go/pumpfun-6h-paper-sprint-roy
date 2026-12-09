// Roy's entry for Pump.fun 6H Paper Sprint (free entry, top 10 paid).
// A deterministic two-tier paper-trading bot: conviction overweight on coins whose early tape
// shows real, broad, accelerating buy flow, plus a small qualify-floor ticket on coins with
// basic life so the 20-coin / 0.01 SOL round-trip guardrail is always banked.

import { runBot } from './vendor/agentfun-bot.ts';
import { DEFAULT_PARAMS, createStrategy } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
