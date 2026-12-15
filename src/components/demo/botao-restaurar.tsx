"use client";

import { useState } from "react";
import { RotateCcw, Check } from "lucide-react";
import { restaurarDemo } from "@/lib/demo-store";

export function BotaoRestaurar({ className = "", rotulo = "Restaurar demonstração" }: { className?: string; rotulo?: string }) {
  const [feito, setFeito] = useState(false);
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 ${className}`}
      onClick={() => {
        restaurarDemo();
        setFeito(true);
        window.setTimeout(() => setFeito(false), 2400);
      }}
    >
      {feito ? <Check className="size-3.5 text-ok" aria-hidden /> : <RotateCcw className="size-3.5" aria-hidden />}
      <span aria-live="polite">{feito ? "Dados restaurados" : rotulo}</span>
    </button>
  );
}
