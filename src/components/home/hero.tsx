import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { empresa } from "@/data/empresa";
import { servicos } from "@/data/servicos";
import { IconeServico } from "@/components/ui/icone-servico";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { arquivo } from "@/lib/caminho";

export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="relative overflow-hidden">
      {/* Malha técnica de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_75%)]"
      />

      <div className="container-bl relative grid gap-12 pb-16 pt-8 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-12">
        {/* Texto */}
        <div className="lg:col-span-7 lg:pr-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="label text-sinal-400">■ Brasília · DF — Interestadual</p>
            <p className="inline-flex items-center gap-2 border border-asfalto-700 px-3 py-1.5 text-[0.8125rem] font-semibold">
              <span className="pulso size-2 rounded-full bg-ok" aria-hidden />
              Atendimento {empresa.horario.resumo}
            </p>
          </div>

          <h1 id="hero-titulo" className="display t-display-xl mt-6">
            <span className="block overflow-hidden pb-1 linha-titulo"><span>Fretes,</span></span>
            <span className="block overflow-hidden pb-1 linha-titulo"><span style={{ animationDelay: "80ms" }}>mudanças e</span></span>
            <span className="block overflow-hidden pb-1 linha-titulo">
              <span style={{ animationDelay: "160ms" }}>
                guincho <span className="text-sinal-400">24h</span>
              </span>
            </span>
          </h1>

          <p className="t-lead mt-6 max-w-[34rem] text-concreto-300">
            Transporte com agilidade e cuidado em <strong className="font-semibold text-osso-50">Brasília e todo o DF</strong>, e para qualquer
            lugar do Brasil — de dia, à noite e nos fins de semana.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/orcamento" className="btn btn-primary px-7">
              Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
            </Link>
            <BotaoWhatsApp mensagem="Olá, vim pelo site da Bob Log e quero um orçamento.">
              {empresa.contato.telefoneExibicao}
            </BotaoWhatsApp>
          </div>

          {/* Seletor rápido de serviço */}
          <div className="mt-10 border-t border-asfalto-700 pt-6">
            <p id="seletor-rotulo" className="label text-concreto-300">Ou escolha o que precisa mover</p>
            <ul aria-labelledby="seletor-rotulo" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
              {servicos.map((s, i) => (
                <li key={s.slug} className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
                  <Link
                    href={`/orcamento?servico=${s.slug}`}
                    className="group flex h-full min-h-[4.75rem] flex-col justify-between gap-2.5 border border-asfalto-700 bg-asfalto-900/60 p-3.5 transition-[border-color,background-color] duration-200 hover:border-sinal-400 hover:bg-asfalto-800"
                  >
                    <span className="flex items-center justify-between">
                      <IconeServico slug={s.slug} className="size-6 text-sinal-400" />
                      <ArrowRight className="size-4 -translate-x-1 text-concreto-300 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    </span>
                    <span className="text-[0.9375rem] font-bold leading-tight">{s.nomeCurto}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Foto */}
        <div className="relative lg:col-span-5 lg:self-center">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/6]">
            <div className="grain chamfer-lg absolute inset-0 overflow-hidden bg-asfalto-800">
              <Image
                src={arquivo("/images/veiculo-prancha-iveco.webp")}
                alt="Caminhão prancha da Bob Log Transportes, usado no guincho 24 horas"
                fill
                preload
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[22%_50%] saturate-[.8] contrast-[1.05]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-asfalto-950 via-asfalto-950/20 to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-asfalto-950/50 to-transparent" />
            </div>

            {/* Etiqueta técnica */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="label text-sinal-400">Serviço 03 / 05</p>
                <p className="display mt-2 text-3xl sm:text-4xl">Guincho 24h</p>
                <p className="mt-1 text-sm text-concreto-300">Prancha para remoção e transporte de veículos</p>
              </div>
              <Link
                href="/servicos/guincho-24h"
                aria-label="Ver detalhes do guincho 24 horas"
                className="grid size-12 shrink-0 place-items-center border border-osso-50/40 bg-asfalto-950/40 backdrop-blur transition-colors hover:border-sinal-400 hover:text-sinal-400"
              >
                <ArrowRight className="size-5 -rotate-45" aria-hidden />
              </Link>
            </div>

            {/* Marcação lateral */}
            <div aria-hidden className="absolute -left-5 top-0 bottom-0 hidden text-sinal-400/35 lg:block">
              <div className="lane-v h-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Faixa de informação */}
      <div className="border-y border-asfalto-700 bg-asfalto-900">
        <ul className="container-bl grid grid-cols-2 divide-asfalto-700 text-sm md:grid-cols-4 md:divide-x">
          {[
            ["24h", "Todos os dias, inclusive feriados"],
            ["DF", "Brasília e todas as regiões"],
            ["BR", "Transporte interestadual"],
            ["0", "Cadastro para pedir orçamento"],
          ].map(([k, v]) => (
            <li key={k} className="flex items-center gap-4 py-5 md:px-6 md:first:pl-0">
              <span className="display w-12 shrink-0 text-3xl text-sinal-400">{k}</span>
              <span className="leading-snug text-concreto-300">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
