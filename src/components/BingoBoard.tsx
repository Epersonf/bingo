import { BingoCell } from "./BingoCell";
import type { BingoBoard as BoardValues } from "../domain/types";

type BingoBoardProps = {
  board: BoardValues;
  marks: number[];
  onToggle: (number: number) => void;
};

export function BingoBoard({ board, marks, onToggle }: BingoBoardProps) {
  return (
    <div className="bingo-board" role="group" aria-label="Cartela de bingo">
      {["B", "I", "N", "G", "O"].map((letter) => <div className="bingo-heading" key={letter}>{letter}</div>)}
      {board.flatMap((row, rowIndex) => row.map((value, columnIndex) => (
        <BingoCell
          key={`${rowIndex}-${columnIndex}`}
          value={value}
          marked={typeof value === "number" && marks.includes(value)}
          onToggle={onToggle}
        />
      )))}
    </div>
  );
}
