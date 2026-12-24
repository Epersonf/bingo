import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { normalizeSeed } from "../domain/normalizeSeed";

type SeedFormProps = { onSubmit: (seed: string) => void };

export function SeedForm({ onSubmit }: SeedFormProps) {
  const [seed, setSeed] = useState("");
  const normalized = normalizeSeed(seed);

  return (
    <main className="seed-screen">
      <div className="brand-mark" aria-hidden="true">E</div>
      <p className="eyebrow">EPERSON APRESENTA</p>
      <h1>Bingo<br /><span>de bolso.</span></h1>
      <p className="intro">Uma seed. Uma cartela só sua. Que comece a sorte.</p>
      <form className="seed-form" onSubmit={(event) => { event.preventDefault(); if (normalized) onSubmit(normalized); }}>
        <label htmlFor="seed">Sua seed</label>
        <input
          id="seed"
          autoComplete="off"
          placeholder="Ex.: Ana 2026"
          value={seed}
          onChange={(event) => setSeed(event.target.value)}
          required
        />
        <p className="hint"><Sparkles size={15} /> Nome, ano ou a senha do organizador</p>
        <button className="primary-button" type="submit" disabled={!normalized}>
          Gerar minha cartela <ArrowRight size={18} />
        </button>
      </form>
      <p className="privacy-note">Sua cartela fica neste aparelho.</p>
    </main>
  );
}
