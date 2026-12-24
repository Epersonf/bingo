import { useState } from "react";
import { Check, RotateCcw, Shuffle } from "lucide-react";
import { BingoBoard } from "./components/BingoBoard";
import { SeedForm } from "./components/SeedForm";
import { generateBoard } from "./domain/generateBoard";
import { normalizeSeed } from "./domain/normalizeSeed";
import { readMarks } from "./domain/readMarks";
import { toggleMark } from "./domain/toggleMark";
import { writeMarks } from "./domain/writeMarks";

export default function App() {
  const [seed, setSeed] = useState("");
  const [marks, setMarks] = useState<number[]>([]);
  const [confirmClear, setConfirmClear] = useState(false);
  const [changeSeed, setChangeSeed] = useState(false);

  if (!seed || changeSeed) {
    return <SeedForm onSubmit={(value) => {
      const normalized = normalizeSeed(value);
      setSeed(normalized);
      setMarks(readMarks(normalized));
      setConfirmClear(false);
      setChangeSeed(false);
    }} />;
  }

  const board = generateBoard(seed);
  const handleToggle = (number: number) => {
    const nextMarks = toggleMark(marks, number);
    setMarks(nextMarks);
    writeMarks(seed, nextMarks);
  };
  const clearMarks = () => {
    setMarks([]);
    writeMarks(seed, []);
    setConfirmClear(false);
  };

  return (
    <main className="card-screen">
      <header className="topbar">
        <a className="wordmark" href="." aria-label="Eperson Bingo">eperson<span>.</span></a>
        <button className="text-button" onClick={() => setChangeSeed(true)} type="button">
          <Shuffle size={16} /> Trocar seed
        </button>
      </header>
      <section className="card-intro">
        <p className="eyebrow">SUA CARTELA</p>
        <h1>Boa sorte<span>!</span></h1>
        <p className="seed-label">Seed <strong>{seed}</strong></p>
      </section>
      <BingoBoard board={board} marks={marks} onToggle={handleToggle} />
      <p className="mark-hint"><Check size={15} /> Toque nos números que já saíram</p>
      <section className="clear-area">
        {confirmClear ? (
          <div className="confirm-box">
            <span>Limpar todas as marcações?</span>
            <button type="button" onClick={clearMarks}>Sim, limpar</button>
            <button type="button" onClick={() => setConfirmClear(false)}>Cancelar</button>
          </div>
        ) : (
          <button className="clear-button" type="button" onClick={() => setConfirmClear(true)}>
            <RotateCcw size={15} /> Limpar marcações
          </button>
        )}
      </section>
      <footer className="card-footer">75 números <span>·</span> Centro livre <span>·</span> Só sua seed</footer>
    </main>
  );
}
