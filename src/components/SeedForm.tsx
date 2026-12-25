import { useState } from "react";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import { QrReader } from "./QrReader";
import { extractSeed } from "../domain/extractSeed";
import { normalizeSeed } from "../domain/normalizeSeed";
import { QuantitySelector } from "./QuantitySelector";

type SeedFormProps = {
  initialSeed: string;
  initialQuantity: number;
  onSubmit: (seed: string, quantity: number) => void;
  onOrganizer: () => void;
};

export function SeedForm({ initialSeed, initialQuantity, onSubmit, onOrganizer }: SeedFormProps) {
  const [seed, setSeed] = useState(initialSeed);
  const [scanning, setScanning] = useState(false);
  const [quantity, setQuantity] = useState(initialQuantity);
  const normalized = normalizeSeed(seed);

  return (
    <main className="seed-screen">
      <div className="brand-mark" aria-hidden="true">E</div>
      <p className="eyebrow">EPERSON APRESENTA</p>
      <h1>Bingo<br /><span>de bolso.</span></h1>
      <p className="intro">Uma seed. Uma cartela só sua. Que comece a sorte.</p>
      <form className="seed-form" onSubmit={(event) => { event.preventDefault(); if (normalized) onSubmit(normalized, quantity); }}>
        <label htmlFor="seed">Sua seed</label>
        <div className="seed-input-row">
          <input
            id="seed"
            autoComplete="off"
            placeholder="Ex.: Ana 2026"
            value={seed}
            onChange={(event) => setSeed(event.target.value)}
            required
          />
          <button className="scan-button" type="button" onClick={() => setScanning(true)} aria-label="Ler QR Code">
            <Camera size={17} /> <span>Ler QR</span>
          </button>
        </div>
        <p className="hint"><Sparkles size={15} /> Nome, ano ou a senha do organizador</p>
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <button className="primary-button" type="submit" disabled={!normalized}>
          Gerar minha cartela <ArrowRight size={18} />
        </button>
      </form>
      <p className="privacy-note">Sua cartela fica neste aparelho.</p>
      <button className="organizer-link" type="button" onClick={onOrganizer}>Sou organizador <ArrowRight size={15} /></button>
      {scanning && <QrReader onRead={(value) => onSubmit(extractSeed(value), quantity)} onClose={() => setScanning(false)} />}
    </main>
  );
}
