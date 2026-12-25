import { useEffect, useRef } from "react";

type OrganizerTutorialProps = { onClose: () => void };

export function OrganizerTutorial({ onClose }: OrganizerTutorialProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      className="organizer-tutorial"
      aria-labelledby="organizer-tutorial-title"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      ref={dialogRef}
    >
      <header><div><p className="eyebrow">GUIA RÁPIDO</p><h2 id="organizer-tutorial-title">Como organizar</h2></div>
        <button type="button" onClick={() => dialogRef.current?.close()}>Fechar</button></header>
      <ol>
        <li>Em <strong>Jogadores / QR</strong>, cadastre um nome e ano ou código exclusivo. Compartilhe o QR ou link com seed e quantidade.</li>
        <li>Em <strong>Sorteio</strong>, digite ou toque cada número chamado. A lista fica salva neste aparelho por quantidade.</li>
        <li>Em <strong>Conferir</strong>, digite a seed cadastrada ou escaneie o QR. O resultado usa a lista do sorteio e destaca os acertos.</li>
      </ol>
      <p>Use um código único quando houver nomes repetidos. A seed identifica a cartela, mas não confirma a identidade da pessoa.</p>
    </dialog>
  );
}
