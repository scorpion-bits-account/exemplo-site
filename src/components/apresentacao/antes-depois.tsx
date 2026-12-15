"use client";

import Image from "next/image";
import { useId, useState } from "react";

/** Comparador arrastável antes × depois (input range acessível por teclado). */
export function AntesDepois({ antes, depois, largura, altura, rotulo }: { antes: string; depois: string; largura: number; altura: number; rotulo: string }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure>
      <div className="relative overflow-hidden border border-asfalto-700 bg-asfalto-900 select-none" style={{ aspectRatio: `${largura}/${altura}` }}>
        <Image src={depois} alt={`Redesign proposto — ${rotulo}`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={antes} alt={`Site atual — ${rotulo}`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-sinal-400" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center bg-sinal-400 font-mono text-xs font-bold text-asfalto-950 chamfer-sm">⇆</span>
        </div>
        <span className="label pointer-events-none absolute left-3 top-3 bg-asfalto-950/85 px-2 py-1">Antes</span>
        <span className="label pointer-events-none absolute right-3 top-3 bg-sinal-400 px-2 py-1 text-asfalto-950">Depois</span>
        <label htmlFor={id} className="sr-only">Arraste para comparar o site atual e o redesign ({rotulo})</label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-sm text-concreto-300">{rotulo} — arraste para comparar.</figcaption>
    </figure>
  );
}
