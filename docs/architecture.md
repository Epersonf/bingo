# Architecture and data

## Structure

The app is a Vite single-page app built with React and strict TypeScript. UI code calls small domain modules for card generation, number parsing, win rules, and storage. Domain functions do not depend on React.

| Path | Responsibility |
| --- | --- |
| `src/main.tsx` | Mounts the React app. |
| `src/App.tsx` | Reads URL parameters and coordinates player and organizer screens. |
| `src/components/` | Seed entry, card cells and board, QR reader, quantity selector, organizer tabs and tutorial modal, draw panel, and winner checker. |
| `src/styles.css` and `src/components/organizer-panels.css` | Global and organizer/checker presentation. |
| `src/domain/` | Seed normalization, URL parsing, card generation, draw and mark storage, and winner rules. |
| `src/domain/*.test.ts` | Vitest tests for domain behavior. |
| `.github/workflows/deploy.yml` | Tests, builds, and publishes GitHub Pages. |

The UI owns interaction state. Domain modules accept typed values and return results, which keeps deterministic rules testable without a browser. TypeScript is strict and uses no `any`. Code and docs are in English; files follow the project rule of one class, function, or enum per code file and a 150-line maximum. Shared behavior belongs in a reusable component or domain helper.

The TDD workflow adds domain tests with each rule. The Vitest suite covers card generation, seed and quantity handling, QR URL parsing, marks, saved draw lists, number parsing, and win patterns.

## Seed and card algorithm

1. Normalize a seed by trimming its edges, collapsing repeated whitespace to one space, and uppercasing it.
2. For each of the five columns, derive a 32-bit seed from the normalized text and column index. Non-default quantities are also part of the hash input.
3. Hash with an FNV-1a-style 32-bit loop, then use xorshift32 to generate candidate values. The generator retries candidates already chosen in that column until it has five distinct numbers, then sorts them.
4. Split the 1…n pool into five adjacent ranges using integer boundaries: `floor(column × n / 5) + 1` through `floor((column + 1) × n / 5)`. This gives B, I, N, G, and O non-overlapping ranges with similar sizes.
5. Place each column's five sorted values down the rows and replace the middle N cell with `FREE`.

This algorithm is deterministic and does not call `Math.random`. The same normalized seed and quantity produce the same card in copies running the same algorithm. It is a reproducible pseudo-random generator, not a cryptographic generator or security mechanism.

## Quantity and URL rules

The default total is 75. Valid totals are integers from 25 to 999,999. The selector offers 75, 90, and a custom value. A valid `?n=` sets the total; a missing or invalid value falls back to 75. `?seed=` supplies a seed for a card link. Organizer links include both parameters so the checker can reconstruct the right card.

## Browser storage

Values are serialized as JSON arrays. Read and write helpers catch storage or parse errors so the UI can still be used when browser storage is unavailable.

| Data | Local key | Scope |
| --- | --- | --- |
| Player marks | `eperson-bingo:<normalized-seed>:<quantity>` | One seed and one quantity. |
| Organizer draw list | `eperson-bingo:draws:<quantity>` | One quantity in that browser. |
| Generated organizer QR list | None | In-memory UI state; copy links before leaving. |

All data stays in the browser's `localStorage`; it is not uploaded. Different browser profiles and devices have separate data. For older 75-number cards, the mark reader also checks the prior key without a quantity and copies readable marks to the current key.

## Winner rules

`checkWinner` compares called numbers against the generated board. It reports every complete horizontal row, vertical column, and both diagonals, plus a full card when no numbered cell is missing. The free center counts as already complete. The result includes called card hits and sorted missing card numbers. The checker can read the saved draw list or parse a manually entered list and ignore invalid, duplicate, or out-of-range values.
