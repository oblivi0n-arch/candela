# How we work

## Issues

- Assign yourself before you start, so nobody does the same work twice.
- An issue with the `question` label or an open blocker is not ready yet.
- The milestone is the version the work belongs to.

## Branches and commits

Start every branch from a fresh `main`: `feature/...`, `fix/...`, `docs/...` or `build/...`.

Commits look like `type(scope): subject`, for example `feat(combat): add a shield`. Write the subject as a command, in lowercase, without a period. The scope is optional, but helps.

| Type | Use it for |
|---|---|
| `feat` | something the player will notice |
| `fix` | fixing something already released |
| `chore` | polishing or fixing unreleased work, cleanup |
| `refactor` | same behavior, different structure |
| `build` | `package.json`, Vite, TypeScript config, GitHub Actions |
| `test`, `docs` | only tests, only documentation |

## Pull requests

- One task per pull request. Link it with `Closes #12`.
- Tests and the build must pass before merging.
- The other person reviews changes to game rules.
- Mark review comments as **Blocking** or **Suggestion**.

## Code

- Game logic goes in `src/game/` and has tests next to it.
- Balance numbers go in `src/game/balance.ts`.
- Colors and fonts go in `src/render/theme.ts`. Everything else only refers to them.

## Versions

Before 1.0 anything can still change:

- **Minor** (0.1.2 -> 0.2.0): new features or breaking changes. Patch goes back to 0.
- **Patch** (0.1.0 -> 0.1.1): fixes only.

1.0.0 is the finished, stable game. One person releases from `main` with `npm version`, after merging.
