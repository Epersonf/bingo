import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import QrScanner from "qr-scanner";

type QrReaderProps = {
  onRead: (value: string) => void;
  onClose: () => void;
};

export function QrReader({ onRead, onClose }: QrReaderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const readRef = useRef(onRead);
  const [error, setError] = useState("");
  readRef.current = onRead;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const scanner = new QrScanner(video, (result) => readRef.current(result.data), {
      preferredCamera: "environment",
      onDecodeError: () => undefined,
    });
    void scanner.start().catch(() => setError("Não consegui abrir a câmera. Confira a permissão."));
    return () => scanner.destroy();
  }, []);

  return (
    <div className="scan-overlay" role="dialog" aria-modal="true" aria-label="Ler QR Code">
      <section className="scan-dialog">
        <header><strong>Aponte para o QR Code</strong><button onClick={onClose} aria-label="Fechar leitor" type="button"><X /></button></header>
        <video ref={videoRef} className="scan-video" />
        <p>{error || "A seed será preenchida quando o código for lido."}</p>
      </section>
    </div>
  );
}
