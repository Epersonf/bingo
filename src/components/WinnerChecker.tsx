import { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import { BingoBoard } from "./BingoBoard";
import { QrReader } from "./QrReader";
import { QuantitySelector } from "./QuantitySelector";
import { checkWinner } from "../domain/checkWinner";
import { extractCardLink } from "../domain/extractCardLink";
import { generateBoard } from "../domain/generateBoard";
import { normalizeSeed } from "../domain/normalizeSeed";
import { parseCalledNumbers } from "../domain/parseCalledNumbers";
import { readDraws } from "../domain/readDraws";
import { toggleMark } from "../domain/toggleMark";

type WinnerCheckerProps = { initialQuantity: number };

export function WinnerChecker({ initialQuantity }: WinnerCheckerProps) {
  const [seed, setSeed] = useState("");
  const [quantity, setQuantity] = useState(initialQuantity);
  const [drawn, setDrawn] = useState(() => readDraws(initialQuantity));
  const [manualText, setManualText] = useState("");
  const [manualMode, setManualMode] = useState(false);
  const [scanning, setScanning] = useState(false);
  const normalizedSeed = normalizeSeed(seed);
  useEffect(() => setDrawn(readDraws(quantity)), [quantity]);
  const called = manualMode ? parseCalledNumbers(manualText, quantity) : drawn.filter((number) => number <= quantity);
  const board = normalizedSeed ? generateBoard(normalizedSeed, quantity) : null;
  const result = board ? checkWinner(board, called) : null;
  const toggleCalled = (number: number) => {
    setManualText(toggleMark(called, number).join(", "));
    setManualMode(true);
  };
  const acceptQr = (value: string) => {
    const card = extractCardLink(value, quantity);
    setSeed(card.seed);
    setQuantity(card.quantity);
    setManualMode(false);
    setScanning(false);
  };
  const startManual = () => {
    setManualText(called.join(", "));
    setManualMode(true);
  };

  return (
    <section className="winner-checker">
      <header className="checker-heading"><h2>Conferir ganhador</h2><p>Digite a seed cadastrada ou escaneie o QR do jogador.</p></header>
      <form className="checker-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="winner-seed">Seed cadastrada</label>
        <input id="winner-seed" value={seed} onChange={(event) => setSeed(event.target.value)} placeholder="Ex.: Ana 2026" />
        <button className="checker-scan" type="button" onClick={() => setScanning(true)}><Camera size={16} /> Escanear QR do jogador</button>
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <section className="checker-source">
          {manualMode ? (
            <>
              <p>Lista informada nesta conferência. Separe por vírgula, espaço ou quebra de linha.</p>
              <textarea id="called-numbers" value={manualText} onChange={(event) => setManualText(event.target.value)} placeholder="2, 5, 18…" />
              <button type="button" onClick={() => setManualMode(false)}>Usar lista do painel Sorteio</button>
            </>
          ) : (
            <>
              <p>Lista do painel Sorteio: {called.length} número(s){called.length > 0 ? ` — ${called.join(" · ")}` : " — nenhum registrado"}.</p>
              <button type="button" onClick={startManual}>Informar números na hora</button>
            </>
          )}
        </section>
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
    </section>
  );
}
