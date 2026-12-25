# Eperson Bingo

A small, client-only bingo card generator. The site runs on GitHub Pages and stores marked numbers in the browser.

## Product decisions

- Cards use 75 numbers in a 5×5 B-I-N-G-O grid. The center is free.
- The total range can be set with `?n=` or chosen as 75, 90, or a custom value from 25 to 999,999. The 1…n range is split across the five columns.
- A normalized seed always creates the same card on every device. The app hashes the seed and uses a deterministic generator; it does not use `Math.random`.
- The same seed and quantity always create the same card.
- Seed normalization trims edges, collapses repeated whitespace, and uppercases text.
- Marks are saved in `localStorage`, keyed by normalized seed and quantity.
- Players can switch seeds from the card screen.
- Players can type a seed or scan a QR code. Organizers can create one QR link per person or scan a player's QR in the winner checker.
- Organizers can keep a quantity-specific draw list in `localStorage`; the winner checker uses it by default or accepts a manual list.
- The seed can identify a player, for example a name and year. There is no account, backend, or shared storage.

## Development

```sh
npm install
npm test
npm run build
npm run dev
```

## Architecture

The domain modules normalize seeds, generate cards, toggle marks, and check winners. React components render the seed form, board, organizer guide, and checker. Tests cover deterministic generation, quantity handling, mark keys, and win patterns.

## Deployment

Every push to `main` runs the tests, builds `dist`, and publishes the site to GitHub Pages with the official Pages artifact and deployment actions.
