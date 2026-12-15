"use client";

import { useId, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { categoriasDuvida, duvidas, type CategoriaDuvida } from "@/data/duvidas";
import { normalizar } from "@/data/regioes";

export function ListaDuvidas() {
  const uid = useId();
  const [busca, setBusca] = useState("");
  const [cat, setCat] = useState<CategoriaDuvida | "todas">("todas");

  const lista = useMemo(() => {
    const q = normalizar(busca);
    return duvidas.filter(
      (d) => (cat === "todas" || d.categoria === cat) && (!q || normalizar(d.pergunta + " " + d.resposta).includes(q)),
    );
  }, [busca, cat]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <label htmlFor={`${uid}-q`} className="label text-concreto-300">Buscar</label>
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-concreto-300" aria-hidden />
            <input id={`${uid}-q`} type="search" className="field pl-11" placeholder="Ex.: guincho, preço, estado" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
          <p className="label mt-8 text-concreto-300">Categorias</p>
          <div role="group" aria-label="Filtrar por categoria" className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
            {[{ id: "todas" as const, rotulo: "Todas" }, ...categoriasDuvida].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`min-h-11 border px-4 text-left text-sm font-semibold transition-colors ${cat === c.id ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : "border-asfalto-700 hover:border-osso-50"}`}
              >
                {c.rotulo}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <p className="label text-concreto-300" aria-live="polite">{lista.length} {lista.length === 1 ? "resposta" : "respostas"}</p>
        {lista.length ? (
          <div className="mt-4 border-t border-asfalto-700">
            {lista.map((d) => (
              <details key={d.pergunta} className="group border-b border-asfalto-700">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {d.pergunta}
                  <Plus className="size-5 shrink-0 text-sinal-400 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-[62ch] pb-6 text-concreto-300">{d.resposta}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="mt-4 border border-asfalto-700 p-8 text-center">
            <p className="font-semibold">Nenhuma dúvida encontrada para “{busca}”.</p>
            <button type="button" onClick={() => { setBusca(""); setCat("todas"); }} className="btn btn-secondary mt-5">
              <X className="size-4" aria-hidden /> Limpar busca
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
