# Eperson Bingo documentation

Eperson Bingo creates reproducible bingo cards from a seed and a number quantity. It runs entirely in the browser, has no accounts or backend, and is published with GitHub Pages.

## Guides

- [Game and organizer guide](game-and-organizers.md): playing, seeds, QR links, dynamic quantities, draws, winner checks, and trust limits.
- [Architecture and data](architecture.md): folders, deterministic generation, domain rules, and browser storage.
- [Development and deployment](development.md): local setup, tests, builds, and GitHub Pages publishing.

## Product facts

- Each card has a 5×5 B-I-N-G-O layout with 24 numbers and a free center.
- The default quantity is 75. Players and organizers can also choose 90 or a custom total from 25 through 999,999.
- The same normalized seed and quantity generate the same card in every copy of the app.
- Player marks and organizer draw lists are saved in browser `localStorage`, separately by seed and quantity as appropriate.
- Organizer tasks are split across **Jogadores / QR**, **Sorteio**, and **Conferir** tabs; the tutorial opens in a modal.
- The public site is [epersonf.github.io/bingo](https://epersonf.github.io/bingo/).
