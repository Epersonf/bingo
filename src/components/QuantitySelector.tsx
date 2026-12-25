import { useEffect, useState } from "react";
import { MAX_NUMBER_COUNT, MIN_NUMBER_COUNT } from "../domain/quantityBounds";

type QuantitySelectorProps = { value: number; onChange: (value: number) => void };

export function QuantitySelector({ value, onChange }: QuantitySelectorProps) {
  const [custom, setCustom] = useState(String(value));
  const preset = value === 75 || value === 90;

  useEffect(() => {
    if (!preset) setCustom(String(value));
  }, [preset, value]);

  return (
    <fieldset className="quantity-selector">
      <legend>Quantidade total de números</legend>
      <select
        value={preset ? String(value) : "custom"}
        onChange={(event) => {
          const next = event.target.value;
          if (next === "custom") { setCustom("25"); onChange(25); }
          else onChange(Number(next));
        }}
      >
        <option value="75">75 números</option>
        <option value="90">90 números</option>
        <option value="custom">Outro valor</option>
      </select>
      {!preset && (
        <input
          aria-label="Quantidade personalizada"
          type="number"
          min={MIN_NUMBER_COUNT}
          max={MAX_NUMBER_COUNT}
          step="1"
          required
          value={custom}
          onChange={(event) => {
            const next = event.target.value;
            setCustom(next);
            const number = Number(next);
            if (Number.isInteger(number) && number >= MIN_NUMBER_COUNT && number <= MAX_NUMBER_COUNT) onChange(number);
          }}
        />
      )}
      <p className="quantity-hint">A cartela tem 24 números e centro livre. Valor livre: 25 a 999.999.</p>
    </fieldset>
  );
}
