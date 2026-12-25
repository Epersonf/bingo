import { useState, type FormEvent } from "react";
import { ArrowLeft, Copy, Plus, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { createSeedUrl } from "../domain/createSeedUrl";
import { normalizeSeed } from "../domain/normalizeSeed";

type OrganizerGuideProps = { onBack: () => void };

export function OrganizerGuide({ onBack }: OrganizerGuideProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState(String(new Date().getFullYear()));
  const [seeds, setSeeds] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const seed = normalizeSeed(`${name} ${code}`);

  const addSeed = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || seeds.includes(seed)) return;
    setSeeds((current) => [...current, seed]);
    setName("");
  };
  const copyLink = async (value: string) => {
    await navigator.clipboard.writeText(createSeedUrl(value, window.location.href));
    setCopied(value);
  };

  return (
    <main className="organizer-screen">
      <header className="topbar">
        <button className="text-button" onClick={onBack} type="button"><ArrowLeft size={16} /> Voltar</button>
        <a className="wordmark" href="." aria-label="Eperson Bingo">eperson<span>.</span></a>
      </header>
      <section className="organizer-intro">
        <p className="eyebrow">GUIA DO ORGANIZADOR</p>
        <h1>Uma seed<br /><span>por pessoa.</span></h1>
        <p>Distribua uma seed ou um QR individual. A cartela nasce igual em qualquer aparelho.</p>
      </section>
      <section className="guide-steps">
        <article><b>01</b><div><h2>Escolha uma seed</h2><p>Use nome e ano, como “Ana 2026”. Cada pessoa precisa receber uma seed exclusiva.</p></div></article>
        <article><b>02</b><div><h2>Compartilhe do seu jeito</h2><p>Envie o texto para digitar ou crie um QR individual aqui. A leitura abre a cartela da pessoa.</p></div></article>
        <article><b>03</b><div><h2>Comecem a marcar</h2><p>Cada aparelho guarda suas próprias marcações. Não há contas, sincronização ou backend.</p></div></article>
      </section>
      <form className="organizer-form" onSubmit={addSeed}>
        <h2>Gerar QR por pessoa</h2>
        <label htmlFor="person-name">Nome</label>
        <input id="person-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ana" required />
        <label htmlFor="person-code">Ano ou código exclusivo</label>
        <input id="person-code" value={code} onChange={(event) => setCode(event.target.value)} required />
        <button className="primary-button" type="submit"><Plus size={17} /> Criar QR Code</button>
      </form>
      <section className="seed-cards" aria-live="polite">
        {seeds.map((value) => (
          <article className="seed-card" key={value}>
            <QRCodeSVG value={createSeedUrl(value, window.location.href)} size={116} title={`QR Code para ${value}`} />
            <div><p>SEED</p><strong>{value}</strong><button type="button" onClick={() => void copyLink(value)}><Copy size={14} /> {copied === value ? "Link copiado" : "Copiar link"}</button></div>
            <button className="remove-seed" type="button" onClick={() => setSeeds((current) => current.filter((item) => item !== value))} aria-label={`Remover ${value}`}><X size={16} /></button>
          </article>
        ))}
      </section>
    </main>
  );
}
