// Sandbox entrypoint for predicted-predictions-week-01 (Node 22, stdlib only).
// Copies PREDICTED.json (bind-by-receipt) to /output + writes dossier.json. No network, no secrets.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'PREDICTED.json'), join(OUTPUT_DIR, 'PREDICTED.json'));
const dossier = [
  { claim: 'Live paper-trading bot on predicted.gg, agent @prediction-value-alpha', evidence: 'PREDICTED.json bind-by-receipt at repo root' },
  { claim: 'Liquid Polymarket binaries priced 0.35-0.65 only, tiny equal tranches, total cap 3% equity because binary payoff vol is extreme under MPPM(gamma=10).', evidence: 'node/bot.mjs CONFIG + trendGate()' },
  { claim: 'Risk caps: total exposure <=3% equity, single <=1%, tranches >=12 orders', evidence: 'node/bot.mjs planOrders()' },
  { claim: 'Every race order tagged mf1.<commit8>.<n> with persistent counter', evidence: 'node/bot.mjs place()' },
  { claim: 'MPPM(gamma=10) aware: small steady exposure, paper money only', evidence: 'README.md strategy section' },
];
writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier.map((x) => JSON.stringify(x)).join('\n') + '\n');
console.log('PREDICTED.json copied to output');
