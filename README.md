[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/kunala23/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/kunala23/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

# The Daily Solana Research Formula

A practical AI workflow formula for automating daily Solana market research
and alerting. `main.ts` writes the formula as a single text to
`<output>/entry.txt` (576 characters, inside the 1–600 gate).

## The formula

> DAILY SOLANA RESEARCH FORMULA — 06:00 UTC. 1) PULL: Birdeye price+volume,
> Helius on-chain (new pairs, whale wallets), DexScreener trending, LunarCrush
> sentiment, CoinGecko SOL dominance. 2) SCORE 0-100: momentum 30, liquidity
> 25, holder growth 20, sentiment 15, risk 10. 3) ACT if score >=70, 24h volume
> >=$500k, liquidity >=$200k, top-10 holders <40%. 4) ALERT via Telegram: one
> card/token, max 3/day, dedupe by mint + 24h cooldown, mute below 55.
> 5) FAIL-SAFE: retry API 3x with backoff, use cached snapshot, log gaps, never
> alert on stale data; Sundays: weekly rollup only.

## How it runs

```sh
node main.ts            # honors $MAKEFUN_OUTPUT_DIR when set (default /output)
```

The program validates the formula length (1–600 characters) before writing
and fails loudly instead of producing an invalid entry. It only writes the
`entry.txt` file (mode 0644) inside the output directory.

## Entry

- Competition: [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
- License: MIT
