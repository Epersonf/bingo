import { useState, type FormEvent } from "react";
import { ArrowLeft, Copy, Plus, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { DrawPanel } from "./DrawPanel";
import { createSeedUrl } from "../domain/createSeedUrl";
import { normalizeSeed } from "../domain/normalizeSeed";
import { QuantitySelector } from "./QuantitySelector";
import { WinnerChecker } from "./WinnerChecker";

type OrganizerSeed = { seed: string; quantity: number };
type OrganizerGuideProps = { initialQuantity: number; onBack: () => void };

export function OrganizerGuide({ initialQuantity, onBack }: OrganizerGuideProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState(String(new Date().getFullYear()));
  const [quantity, setQuantity] = useState(initialQuantity);
  const [drawQuantity, setDrawQuantity] = useState(initialQuantity);
  const [seeds, setSeeds] = useState<OrganizerSeed[]>([]);
  const [copied, setCopied] = useState("");
  const [checking, setChecking] = useState(false);
  const seed = normalizeSeed(`${name} ${code}`);

  const addSeed = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || seeds.some((item) => item.seed === seed && item.quantity === quantity)) return;
    setSeeds((current) => [...current, { seed, quantity }]);
    setName("");
  };
  const copyLink = async (item: OrganizerSeed) => {
    await navigator.clipboard.writeText(createSeedUrl(item.seed, item.quantity, window.location.href));
    setCopied(`${item.seed}:${item.quantity}`);
  };

  if (checking) return <WinnerChecker initialQuantity={drawQuantity} onBack={() => setChecking(false)} />;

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
        <article><b>01</b><div><h2>Escolha seed e quantidade</h2><p>Use nome e ano, como “Ana 2026”. A mesma seed e quantidade sempre criam a mesma cartela.</p></div></article>
        <article><b>02</b><div><h2>Compartilhe do seu jeito</h2><p>Envie seed e quantidade para digitar ou crie um QR individual aqui. O QR leva os dois dados.</p></div></article>
        <article><b>03</b><div><h2>Comecem a marcar</h2><p>Cada aparelho guarda suas próprias marcações. Não há contas, sincronização ou backend.</p></div></article>
      </section>
      <DrawPanel quantity={drawQuantity} onQuantityChange={setDrawQuantity} />
      <button className="checker-open" type="button" onClick={() => setChecking(true)}>Conferir ganhador <span>→</span></button>
      <form className="organizer-form" onSubmit={addSeed}>
        <h2>Gerar QR por pessoa</h2>
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <label htmlFor="person-name">Nome</label>
        <input id="person-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ana" required />
        <label htmlFor="person-code">Ano ou código exclusivo</label>
        <input id="person-code" value={code} onChange={(event) => setCode(event.target.value)} required />
        <button className="primary-button" type="submit"><Plus size={17} /> Criar QR Code</button>
      </form>
      <p className="organizer-note">Copie cada link antes de sair. A lista de QR não é armazenada.</p>
      <section className="seed-cards" aria-live="polite">
        {seeds.map((item) => (
          <article className="seed-card" key={`${item.seed}:${item.quantity}`}>
            <QRCodeSVG value={createSeedUrl(item.seed, item.quantity, window.location.href)} size={116} title={`QR Code para ${item.seed}`} />
            <div><p>SEED · {item.quantity} NÚMEROS</p><strong>{item.seed}</strong><button type="button" onClick={() => void copyLink(item)}><Copy size={14} /> {copied === `${item.seed}:${item.quantity}` ? "Link copiado" : "Copiar link"}</button></div>
            <button className="remove-seed" type="button" onClick={() => setSeeds((current) => current.filter((entry) => entry !== item))} aria-label={`Remover ${item.seed}`}><X size={16} /></button>
          </article>
        ))}
      </section>
    </main>
  );
}
