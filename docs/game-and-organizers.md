# Game and organizer guide

## What the project is

Eperson Bingo is a small web app for issuing individual bingo cards and marking called numbers. A seed identifies a card. The organizer can use a player's name plus a year or code, and the total number range is chosen separately. A player's card is reproducible from those two values, so it can be recreated on another device without an account or server.

The app uses 1 through the chosen quantity as the number pool. It lays out five sorted numbers in each B-I-N-G-O column and leaves the middle cell free. The default is 75; 90 and custom totals are also supported.

## How to play

1. Open the site. Type the seed given by the organizer, or use the organizer's QR link. If the link does not set a quantity, choose 75, 90, or a custom total.
2. Generate the card. Keep the seed and quantity exactly as issued; their normalized values determine the card.
3. Tap each number on the card after it is called. Markings are saved on that browser and device.
4. Use **Limpar marcações** and confirm to clear that card's marks. Use **Trocar seed** to open another card.

The center cell is free and does not need to be marked. A line, column, or diagonal includes that free center automatically.

## Organizer guide

The organizer workspace has three tabs: **Jogadores / QR**, **Sorteio**, and **Conferir**. Use **Como funciona?** to open the short tutorial in a modal; the app stays on the current tab underneath it.

### Issue a seed or QR code

1. Select **Sou organizador**, then open **Jogadores / QR**.
2. Choose the total number quantity. Presets are 75 and 90; **Outro valor** accepts an integer from 25 to 999,999.
3. Enter the person's name and a year or unique code. For example, `Ana` and `2026` produce the seed `ANA 2026` after normalization.
4. Select **Criar QR Code**. The QR encodes a link containing both `seed` and `n`, and the card appears on the same screen. Copy the link or let the player open the QR with their phone camera. The organizer's checker can scan this QR to import the seed and quantity.
5. Share the exact seed and quantity if the player will enter them by hand. The organizer's temporary QR list is not saved; copy each link before leaving the screen.

Links can also set the quantity directly. For example, `https://epersonf.github.io/bingo/?n=90` opens the entry screen with 90 selected. A complete card link looks like `https://epersonf.github.io/bingo/?seed=ANA%202026&n=90`. A valid `n` is an integer from 25 through 999,999; missing or invalid values fall back to 75.

### Record the draw

The **Sorteio** tab keeps the organizer's called-number list. Select its quantity, then either enter a number and choose **Registrar**, or tap the number in the grid. The grid is shown for totals up to 300; larger totals can still be recorded in the number field. Duplicate and out-of-range entries are ignored.

The panel shows the numbers in draw order. **Desfazer último** removes the latest entry. **Limpar sorteio** asks for a second confirmation before removing the whole list. Lists are saved locally by quantity, so the 75-number and 90-number draws are separate.

### Check a winner

Open the **Conferir** tab, then enter the player's registered seed or scan their QR code. A QR link fills the seed and quantity. The checker immediately regenerates the card and uses the **Sorteio** list for that quantity. It highlights called numbers, reports any completed row, column, diagonal, or full card, and lists the card numbers still missing.

If the organizer did not record the draw in the panel, choose **Informar números na hora**. Paste numbers separated by commas, spaces, semicolons, or line breaks, or tap the card to toggle called numbers. Choose **Usar lista do painel Sorteio** to return to the saved draw.

## Trust and security limits

The organizer verifies a claim by entering or scanning the seed they registered for that person. The app checks whether that seed's deterministic card matches the recorded draw; it does not authenticate the person's identity or prove who owns a seed. The organizer must compare the seed with their own roster. Use a unique code with the name when names can repeat.

Seeds appear in the page URL and QR code, so they are identifiers, not passwords. Do not put confidential information in a seed. A player can change a seed or edit browser storage, and locally saved marks or draw lists can be cleared or altered. There is no server-side record, shared draw, account, anti-cheat protection, or cross-device synchronization.
