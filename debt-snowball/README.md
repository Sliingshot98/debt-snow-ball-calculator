 # Debt Snowball Calculator (JavaScript)

A practical, Ramsey‑aligned app that calculates a monthly payoff plan using the **debt snowball** (smallest balance first). Built with React + Chart.js. LocalStorage persistence and an algorithm tested with Vitest.

## Run locally
```bash
npm i
npm run dev
```

## Test
```bash
npm run test
```

## Notes
- Snowball rolls each paid‑off debt's minimum into next month's extra.
- If a minimum payment is lower than monthly interest, you'll see a warning.
