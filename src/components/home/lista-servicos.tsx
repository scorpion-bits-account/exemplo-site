"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { servicos } from "@/data/servicos";
import { empresa } from "@/data/empresa";
import { MapaRotaBrasil } from "@/components/ui/mapa-rota-brasil";

/** Índice editorial de serviços com pré-visualização de imagem (desktop). */
export function ListaServicos() {
  const [ativo, setAtivo] = useState(0);
  const atual = servicos[ativo];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ol className="border-t border-asfalto-950/15 lg:col-span-7">
        {servicos.map((s, i) => (
          <li key={s.slug} className="reveal border-b border-asfalto-950/15" style={{ ["--d" as string]: `${i * 60}ms` }}>
            <Link
              href={`/servicos/${s.slug}`}
              onMouseEnter={() => setAtivo(i)}
              onFocus={() => setAtivo(i)}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:py-7"
            >
              <span className={`label pt-2 transition-colors ${ativo === i ? "text-sinal-700" : "text-concreto-600"}`}>{s.numero}</span>
              <span>
                <span className="display block text-[2rem] leading-none text-asfalto-950 transition-transform duration-300 group-hover:translate-x-1 sm:text-[2.75rem]">
                  {s.nome}
                </span>
                <span className="mt-3 block max-w-[46ch] text-concreto-600">{s.resumo}</span>
              </span>
              <span
                className={`mt-1 grid size-11 place-items-center border transition-colors duration-200 ${
                  ativo === i ? "border-asfalto-950 bg-asfalto-950 text-sinal-400" : "border-asfalto-950/25 text-asfalto-950"
                } group-hover:border-asfalto-950 group-hover:bg-asfalto-950 group-hover:text-sinal-400`}
              >
                <ArrowUpRight className="size-5" aria-hidden />
                <span className="sr-only">Ver {s.nome}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div aria-hidden className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="grain chamfer-lg relative aspect-[4/5] overflow-hidden bg-asfalto-950">
            {servicos.map((s, i) =>
              s.imagem && empresa.exibirFotosVeiculos ? (
                <Image
                  key={s.slug}
                  src={s.imagem.src}
                  alt=""
                  fill
                  sizes="40vw"
                  className={`object-cover saturate-[.85] transition-[opacity,transform] duration-500 ${
                    ativo === i ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                  }`}
                />
              ) : (
                <div key={s.slug} className={`absolute inset-0 transition-opacity duration-500 ${ativo === i ? "opacity-100" : "opacity-0"}`}>
                  <MapaRotaBrasil vertical />
                </div>
              ),
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-asfalto-950 via-asfalto-950/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="label text-sinal-400">Serviço {atual.numero} / 0{servicos.length}</p>
              <p className="display mt-2 text-4xl">{atual.chamada}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
