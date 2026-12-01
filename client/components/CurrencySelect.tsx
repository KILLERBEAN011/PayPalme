"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

const currencies = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "INR", name: "Indian Rupee" },
  { code: "ZAR", name: "South African Rand" },
  { code: "GHS", name: "Ghanaian Cedi" },
  { code: "KES", name: "Kenyan Shilling" },
  { code: "BRL", name: "Brazilian Real" },
];

export default function CurrencySelect({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (code: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const selected = currencies.find((c) => c.code === value) ?? currencies[0];

  return (
    <div className="relative">
      {open && !disabled && (
        <>
          <button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => setOpen(false)}
          />
          <ul className="absolute bottom-full z-20 mb-2 max-h-72 w-full overflow-y-auto rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-black/5">
            {currencies.map((c) => {
              const active = c.code === value;
              return (
                <li key={c.code}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(c.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base ${
                      active
                        ? "bg-[#2f6fe0] font-medium text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <span>
                      {c.code} — {c.name}
                    </span>
                    {active && <Check size={20} />}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-white px-5 py-4 text-base shadow-sm disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
      >
        <span>
          {selected.code} — {selected.name}
        </span>
        <ChevronDown size={20} className="text-gray-500" />
      </button>
    </div>
  );
}
