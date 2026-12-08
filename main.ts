// The Daily Solana Research Formula — entry program (v2).
// Writes the research-formula text to <output>/entry.txt.
// The scorer requires UTF-8 text of 1-600 characters, not only whitespace,
// so the program validates the length and fails loudly instead of
// silently writing an invalid entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "DAILY SOLANA RESEARCH FORMULA — 06:00 UTC. " +
  "1) PULL: Birdeye price+volume, Helius on-chain (new pairs, whale wallets), " +
  "DexScreener trending, LunarCrush sentiment, CoinGecko SOL dominance. " +
  "2) SCORE 0-100: momentum 30, liquidity 25, holder growth 20, sentiment 15, risk 10. " +
  "3) ACT if score >=70, 24h volume >=$500k, liquidity >=$200k, top-10 holders <40%. " +
  "4) ALERT via Telegram: one card/token, max 3/day, dedupe by mint + 24h cooldown, " +
  "mute below 55. " +
  "5) FAIL-SAFE: retry API 3x with backoff, use cached snapshot, log gaps, " +
  "never alert on stale data; Sundays: weekly rollup only.";

// Gate check: the sealed scorer only accepts 1-600 characters.
const charCount = [...FORMULA].length;
if (charCount < 1 || charCount > 600 || FORMULA.trim().length === 0) {
  console.error(`entry.txt would be ${charCount} chars (must be 1-600); refusing to write`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, FORMULA, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${Buffer.byteLength(FORMULA, "utf8")} bytes)`);
