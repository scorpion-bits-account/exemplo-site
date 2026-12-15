"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { categorias, servicos, type CategoriaServico } from "@/data/servicos";
import { empresa } from "@/data/empresa";
import { IconeServico } from "@/components/ui/icone-servico";
import { MapaRotaBrasil } from "@/components/ui/mapa-rota-brasil";

export function CatalogoServicos() {
  const [filtro, setFiltro] = useState<CategoriaServico | "todos">("todos");
  const lista = filtro === "todos" ? servicos : servicos.filter((s) => s.categorias.includes(filtro));

  return (
    <>
      <div role="group" aria-label="Filtrar serviços" className="flex flex-wrap gap-2">
        {[{ id: "todos" as const, rotulo: "Todos" }, ...categorias].map((c) => {
          const on = filtro === c.id;
          const qtd = c.id === "todos" ? servicos.length : servicos.filter((s) => s.categorias.includes(c.id)).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFiltro(c.id)}
              className={`inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold transition-colors ${
                on ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : "border-asfalto-600 hover:border-osso-50"
              }`}
            >
              {c.rotulo}
              <span className={`font-mono text-xs ${on ? "text-asfalto-950/70" : "text-concreto-300"}`}>{qtd}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{lista.length} serviços exibidos</p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {lista.map((s, i) => (
          <li
            key={s.slug}
            className={`page-enter ${i === 0 && lista.length % 2 === 1 ? "md:col-span-2" : ""}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <article className="group relative grid h-full overflow-hidden border border-asfalto-700 bg-asfalto-900 transition-colors hover:border-asfalto-600 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="grain relative aspect-[16/10] overflow-hidden bg-asfalto-800 sm:aspect-auto sm:min-h-[19rem]">
                {s.imagem && empresa.exibirFotosVeiculos ? (
                  <Image
                    src={s.imagem.src}
                    alt={s.imagem.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover saturate-[.85] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <MapaRotaBrasil />
                )}
                <span className="label absolute left-4 top-4 bg-asfalto-950/80 px-2 py-1 text-sinal-400 backdrop-blur">{s.numero}</span>
              </div>
              <div className="flex flex-col p-6 sm:p-7">
                <IconeServico slug={s.slug} className="size-7 text-sinal-400" />
                <h2 className="display mt-4 text-[2.25rem] leading-none">
                  <Link href={`/servicos/${s.slug}`} className="after:absolute after:inset-0">
                    {s.nome}
                  </Link>
                </h2>
                <p className="mt-3 text-concreto-300">{s.resumo}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {s.idealPara.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-sinal-400" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
                <div className="relative z-10 mt-auto flex flex-wrap items-center gap-4 pt-7">
                  <Link href={`/orcamento?servico=${s.slug}`} className="btn btn-primary">
                    Orçamento <ArrowRight className="seta size-4" aria-hidden />
                  </Link>
                  <span className="text-sm font-semibold text-concreto-300 transition-colors group-hover:text-osso-50">Ver detalhes →</span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
