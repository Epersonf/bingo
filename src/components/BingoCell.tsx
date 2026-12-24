import { Check } from "lucide-react";
import type { BingoCell as CellValue } from "../domain/types";

type BingoCellProps = {
  value: CellValue;
  marked: boolean;
  onToggle: (number: number) => void;
};

export function BingoCell({ value, marked, onToggle }: BingoCellProps) {
  const isFree = value === "FREE";
  return (
    <button
      className={`bingo-cell${marked ? " marked" : ""}${isFree ? " free" : ""}`}
      type="button"
      aria-label={isFree ? "Centro livre" : `${value}${marked ? ", marcado" : ", não marcado"}`}
      aria-pressed={isFree ? true : marked}
      onClick={() => { if (!isFree && typeof value === "number") onToggle(value); }}
      disabled={isFree}
    >
      {isFree ? <span>LIVRE</span> : value}
      {marked && <Check className="mark-check" size={15} strokeWidth={3} />}
    </button>
  );
}
