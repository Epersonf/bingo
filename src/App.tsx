import { useState } from "react";
import { Check, RotateCcw, Shuffle } from "lucide-react";
import { BingoBoard } from "./components/BingoBoard";
import { OrganizerGuide } from "./components/OrganizerGuide";
import { SeedForm } from "./components/SeedForm";
import { createSeedUrl } from "./domain/createSeedUrl";
import { extractSeed } from "./domain/extractSeed";
import { generateBoard } from "./domain/generateBoard";
import { readQuantity } from "./domain/readQuantity";
import { MAX_NUMBER_COUNT, MIN_NUMBER_COUNT } from "./domain/quantityBounds";
import { normalizeSeed } from "./domain/normalizeSeed";
import { readMarks } from "./domain/readMarks";
import { toggleMark } from "./domain/toggleMark";
import { writeMarks } from "./domain/writeMarks";

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const quantityParam = params.get("n");
  const parsedQuantity = Number(quantityParam);
  const explicitQuantity = quantityParam !== null && Number.isInteger(parsedQuantity)
    && parsedQuantity >= MIN_NUMBER_COUNT && parsedQuantity <= MAX_NUMBER_COUNT;
  const [seed, setSeed] = useState(() => extractSeed(params.get("seed") ?? ""));
  const [quantity, setQuantity] = useState(() => readQuantity(params.get("n")));
  const [hasQuantityQuery, setHasQuantityQuery] = useState(explicitQuantity);
  const [marks, setMarks] = useState<number[]>(() => {
    const initialSeed = extractSeed(params.get("seed") ?? "");
    return initialSeed ? readMarks(initialSeed, readQuantity(params.get("n"))) : [];
  });
  const [confirmClear, setConfirmClear] = useState(false);
  const [changeSeed, setChangeSeed] = useState(false);
  const [organizer, setOrganizer] = useState(false);

  if (organizer) return <OrganizerGuide initialQuantity={quantity} onBack={() => setOrganizer(false)} />;
  if (!seed || changeSeed || !hasQuantityQuery) {
    return <SeedForm initialSeed={seed} initialQuantity={quantity} onOrganizer={() => setOrganizer(true)} onSubmit={(value, nextQuantity) => {
      const normalized = normalizeSeed(value);
      setSeed(normalized);
      setQuantity(nextQuantity);
      setHasQuantityQuery(true);
      setMarks(readMarks(normalized, nextQuantity));
      window.history.replaceState({}, "", createSeedUrl(normalized, nextQuantity, window.location.href));
      setConfirmClear(false);
      setChangeSeed(false);
    }} />;
  }

  const board = generateBoard(seed, quantity);
  const handleToggle = (number: number) => {
    const nextMarks = toggleMark(marks, number);
    setMarks(nextMarks);
    writeMarks(seed, quantity, nextMarks);
  };
  const clearMarks = () => {
    setMarks([]);
    writeMarks(seed, quantity, []);
    setConfirmClear(false);
  };

  return (
    <main className="card-screen">
      <header className="topbar">
        <a className="wordmark" href="." aria-label="Eperson Bingo">eperson<span>.</span></a>
        <div className="topbar-actions">
          <button className="text-button" onClick={() => setChangeSeed(true)} type="button"><Shuffle size={16} /> Trocar seed</button>
          <button className="text-button" onClick={() => setOrganizer(true)} type="button">Organizador</button>
        </div>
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
      <footer className="card-footer">{quantity} números <span>·</span> Centro livre <span>·</span> Seed e quantidade</footer>
    </main>
  );
}
