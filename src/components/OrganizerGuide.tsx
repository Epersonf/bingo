import { useState, type FormEvent } from "react";
import { ArrowLeft, Copy, Plus, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { DrawPanel } from "./DrawPanel";
import { OrganizerTutorial } from "./OrganizerTutorial";
import { createSeedUrl } from "../domain/createSeedUrl";
import { normalizeSeed } from "../domain/normalizeSeed";
import { QuantitySelector } from "./QuantitySelector";
import { WinnerChecker } from "./WinnerChecker";

type OrganizerTab = "players" | "draw" | "check";
type OrganizerSeed = { seed: string; quantity: number };
type OrganizerGuideProps = { initialQuantity: number; onBack: () => void };
const tabs: { id: OrganizerTab; label: string }[] = [
  { id: "players", label: "Jogadores / QR" },
  { id: "draw", label: "Sorteio" },
  { id: "check", label: "Conferir" },
];

export function OrganizerGuide({ initialQuantity, onBack }: OrganizerGuideProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState(String(new Date().getFullYear()));
  const [quantity, setQuantity] = useState(initialQuantity);
  const [drawQuantity, setDrawQuantity] = useState(initialQuantity);
  const [seeds, setSeeds] = useState<OrganizerSeed[]>([]);
  const [copied, setCopied] = useState("");
  const [activeTab, setActiveTab] = useState<OrganizerTab>("players");
  const [showTutorial, setShowTutorial] = useState(false);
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
  const activeTabId = `organizer-tab-${activeTab}`;

  return (
    <main className="organizer-screen organizer-workspace">
      <header className="topbar">
        <button className="text-button" onClick={onBack} type="button"><ArrowLeft size={16} /> Voltar</button>
        <a className="wordmark" href="." aria-label="Eperson Bingo">eperson<span>.</span></a>
      </header>
      <section className="organizer-heading">
        <div><p className="eyebrow">PAINEL DO ORGANIZADOR</p><h1>Organizador</h1></div>
        <button className="tutorial-button" type="button" onClick={() => setShowTutorial(true)}>Como funciona?</button>
      </section>
      <div
        className="organizer-tabs"
        role="tablist"
        aria-label="Seções do organizador"
        onKeyDown={(event) => {
          const index = tabs.findIndex((tab) => tab.id === activeTab);
          const nextIndex = event.key === "ArrowRight" ? (index + 1) % tabs.length
            : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length
            : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
          const next = tabs[nextIndex];
          if (next) {
            event.preventDefault();
            setActiveTab(next.id);
            document.getElementById(`organizer-tab-${next.id}`)?.focus();
          }
        }}
      >
        {tabs.map((tab) => (
          <button
            id={`organizer-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="organizer-panel"
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            key={tab.id}
          >{tab.label}</button>
        ))}
      </div>
      <section className="organizer-tabpanel" id="organizer-panel" role="tabpanel" aria-labelledby={activeTabId} tabIndex={0}>
        {activeTab === "players" && (
          <>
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
          </>
        )}
        {activeTab === "draw" && <DrawPanel quantity={drawQuantity} onQuantityChange={setDrawQuantity} />}
        {activeTab === "check" && <WinnerChecker initialQuantity={drawQuantity} />}
      </section>
      {showTutorial && <OrganizerTutorial onClose={() => setShowTutorial(false)} />}
    </main>
  );
}
