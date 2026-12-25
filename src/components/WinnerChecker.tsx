import { useState } from "react";
import { ArrowLeft, Camera } from "lucide-react";
import { BingoBoard } from "./BingoBoard";
import { QrReader } from "./QrReader";
import { QuantitySelector } from "./QuantitySelector";
import { checkWinner } from "../domain/checkWinner";
import { extractCardLink } from "../domain/extractCardLink";
import { generateBoard } from "../domain/generateBoard";
import { normalizeSeed } from "../domain/normalizeSeed";
import { parseCalledNumbers } from "../domain/parseCalledNumbers";
import { toggleMark } from "../domain/toggleMark";

type WinnerCheckerProps = { initialQuantity: number; onBack: () => void };

export function WinnerChecker({ initialQuantity, onBack }: WinnerCheckerProps) {
  const [seed, setSeed] = useState("");
  const [quantity, setQuantity] = useState(initialQuantity);
  const [calledText, setCalledText] = useState("");
  const [scanning, setScanning] = useState(false);
  const normalizedSeed = normalizeSeed(seed);
  const called = parseCalledNumbers(calledText, quantity);
  const board = normalizedSeed ? generateBoard(normalizedSeed, quantity) : null;
  const result = board ? checkWinner(board, called) : null;
  const toggleCalled = (number: number) => setCalledText(toggleMark(called, number).join(", "));
  const acceptQr = (value: string) => {
    const card = extractCardLink(value, quantity);
    setSeed(card.seed);
    setQuantity(card.quantity);
    setScanning(false);
  };

  return (
    <main className="organizer-screen winner-screen">
      <header className="topbar">
        <button className="text-button" onClick={onBack} type="button"><ArrowLeft size={16} /> Organizador</button>
        <a className="wordmark" href="." aria-label="Eperson Bingo">eperson<span>.</span></a>
      </header>
      <section className="organizer-intro">
        <p className="eyebrow">CONFERIR GANHADOR</p>
        <h1>Quem <span>ganhou?</span></h1>
        <p>Informe a seed e os números sorteados. Cole uma lista ou toque nos números da cartela.</p>
      </section>
      <form className="checker-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="winner-seed">Seed cadastrada</label>
        <input id="winner-seed" value={seed} onChange={(event) => setSeed(event.target.value)} placeholder="Ex.: Ana 2026" />
        <button className="checker-scan" type="button" onClick={() => setScanning(true)}><Camera size={16} /> Escanear QR do jogador</button>
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <label htmlFor="called-numbers">Números sorteados</label>
        <textarea id="called-numbers" value={calledText} onChange={(event) => setCalledText(event.target.value)} placeholder="2, 5, 18…" />
        <p>Separe por vírgula, espaço, ponto e vírgula ou quebra de linha.</p>
      </form>
      {scanning && <QrReader onRead={acceptQr} onClose={() => setScanning(false)} />}
      {board && result ? (
        <section className="winner-results">
          <div className={`winner-status${result.patterns.length ? " won" : ""}`} aria-live="polite">
            <strong>{result.patterns.length ? "Ganhou!" : "Ainda não ganhou"}</strong>
            <span>{result.hits.length} de 24 números da cartela já saíram.</span>
            {result.patterns.length > 0 && <p>{result.patterns.join(" · ")}</p>}
          </div>
          <BingoBoard board={board} marks={called} onToggle={toggleCalled} />
          <section className="missing-area">
            <h2>Faltam na cartela ({result.missing.length})</h2>
            {result.missing.length ? (
              <div className="missing-numbers">{result.missing.map((number) => <span key={number}>{number}</span>)}</div>
            ) : <p>Nenhum. A cartela está cheia.</p>}
          </section>
        </section>
      ) : <p className="checker-empty">Digite a seed cadastrada para gerar a cartela.</p>}
    </main>
  );
}
