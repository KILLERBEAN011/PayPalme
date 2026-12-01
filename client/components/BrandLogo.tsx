"use client";

import { useState } from "react";
import { WalletCards } from "lucide-react";

export default function BrandLogo() {
  const [logoAvailable, setLogoAvailable] = useState(true);

  if (!logoAvailable) {
    return (
      <div className="flex items-center gap-2.5 text-navy">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white">
          <WalletCards size={21} strokeWidth={2} />
        </span>
        <span className="text-[22px] font-extrabold tracking-tight">
          Noble<span className="text-link">Pay</span>
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/noblepay-logo.svg"
      alt="NoblePay"
      className="h-11 max-w-[190px] object-contain"
      onError={() => setLogoAvailable(false)}
    />
  );
}
