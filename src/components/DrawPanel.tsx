import { useEffect, useRef, useState, type FormEvent } from "react";
import { RotateCcw } from "lucide-react";
import { QuantitySelector } from "./QuantitySelector";
import { readDraws } from "../domain/readDraws";
import { writeDraws } from "../domain/writeDraws";
import "./organizer-panels.css";

type DrawPanelProps = { quantity: number; onQuantityChange: (quantity: number) => void };

export function DrawPanel({ quantity, onQuantityChange }: DrawPanelProps) {
  const [draws, setDraws] = useState(() => readDraws(quantity));
  const drawsRef = useRef(draws);
  const [entry, setEntry] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const grid = quantity <= 300 ? Array.from({ length: quantity }, (_, index) => index + 1) : [];

  useEffect(() => {
    const stored = readDraws(quantity);
    drawsRef.current = stored;
    setDraws(stored);
  }, [quantity]);

  const saveDraws = (next: number[]) => {
    drawsRef.current = next;
    setDraws(next);
    writeDraws(quantity, next);
  };
  const toggleDraw = (number: number) => {
    const current = drawsRef.current;
    saveDraws(current.includes(number) ? current.filter((draw) => draw !== number) : [...current, number]);
  };
  const addEntry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const number = Number(entry);
    const current = drawsRef.current;
    if (Number.isInteger(number) && number >= 1 && number <= quantity && !current.includes(number)) {
      saveDraws([...current, number]);
    }
    setEntry("");
  };

  return (
    <section className="draw-panel">
      <header><div><p className="eyebrow">PAINEL DO ORGANIZADOR</p><h2>Sorteio</h2></div><strong>{draws.length}/{quantity}</strong></header>
      <QuantitySelector value={quantity} onChange={onQuantityChange} />
      <form className="draw-entry" onSubmit={addEntry}>
        <label htmlFor="draw-entry">Número sorteado</label>
        <div><input id="draw-entry" type="number" min="1" max={quantity} step="1" value={entry} onChange={(event) => setEntry(event.target.value)} required /><button className="primary-button" type="submit">Registrar</button></div>
      </form>
      {grid.length > 0 ? (
        <div className="draw-grid" role="group" aria-label="Marcar números sorteados">
          {grid.map((number) => <button className={`draw-number${draws.includes(number) ? " is-drawn" : ""}`} type="button" aria-pressed={draws.includes(number)} onClick={() => toggleDraw(number)} key={number}>{number}</button>)}
        </div>
      ) : <p className="draw-hint">Com mais de 300 números, use o campo acima para registrar o sorteio.</p>}
      <p className="draw-summary">Sorteados em ordem: {draws.length ? draws.join(" · ") : "nenhum"}</p>
      <div className="draw-actions">
        <button type="button" onClick={() => saveDraws(drawsRef.current.slice(0, -1))} disabled={!draws.length}><RotateCcw size={14} /> Desfazer último</button>
        {confirmClear ? (
          <div className="draw-confirm"><span>Limpar todos?</span><button type="button" onClick={() => { saveDraws([]); setConfirmClear(false); }}>Confirmar</button><button type="button" onClick={() => setConfirmClear(false)}>Cancelar</button></div>
        ) : <button type="button" onClick={() => setConfirmClear(true)} disabled={!draws.length}>Limpar sorteio</button>}
      </div>
    </section>
  );
}
