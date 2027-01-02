# Candela

> **Status: early prototype.**

A turn-based game in the browser, drawn as a grid of letters on a canvas. *Candela* is Latin for a candle.

**Play the current build:** [oblivi0n-arch.github.io/candela](https://oblivi0n-arch.github.io/candela/)

## Current build

- Find the key `F`, then reach the exit `>` to win. The key, the exit and the enemies start in different places each time.
- Move with the arrow keys or WASD, or with the on-screen buttons.
- Knights `K` chase you. Walk into one to attack it; an attack costs 2 stamina.
- Press `R` to rest and restore 2 stamina. Resting at full stamina does nothing.
- Every move, attack or rest counts as a turn.

Knights can't hurt you yet. That's the next step, together with game over and restart.

## How it was made

Made by two people: [oblivi0n-arch](https://github.com/oblivi0n-arch) and [m0rton45](https://github.com/M0rton45).

## Running it

```bash
npm install
npm run dev        # local server
npm run test:run   # tests (Vitest)
npm run build      # a single HTML file in dist/
```

Every pull request runs the tests and the build. Every push to `main` also deploys the game to GitHub Pages.

## Built with

TypeScript, Vite (bundled into one HTML file), Vitest, the Canvas API. No game engine and no runtime dependencies.

## License

All rights reserved. The code is public to read, not to reuse.
