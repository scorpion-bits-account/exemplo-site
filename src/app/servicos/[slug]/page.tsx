import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin, Plus } from "lucide-react";
import { servicoPorSlug, servicos } from "@/data/servicos";
import { duvidas } from "@/data/duvidas";
import { empresa } from "@/data/empresa";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { IconeServico } from "@/components/ui/icone-servico";
import { MapaRotaBrasil } from "@/components/ui/mapa-rota-brasil";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { FotoAmpliavel } from "@/components/servicos/foto-ampliavel";
import { ChamadaFinal } from "@/components/home/secoes";

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = servicoPorSlug(slug);
  if (!s) return {};
  return {
    title: `${s.nome} em Brasília-DF`,
    description: `${s.resumo} Atendimento ${empresa.horario.resumo.toLowerCase()}. Peça seu orçamento.`,
    alternates: { canonical: `/servicos/${s.slug}` },
  };
}

const faqPorServico: Record<string, string[]> = {
  "fretes-e-carretos": ["orcamento", "geral"],
  "mudancas-sob-medida": ["mudanca", "orcamento"],
  "guincho-24h": ["guincho", "geral"],
  "transporte-interestadual": ["mudanca", "geral"],
  "cargas-especiais": ["orcamento", "geral"],
};

export default async function PaginaServico({ params }: PageProps<"/servicos/[slug]">) {
  const { slug } = await params;
  const s = servicoPorSlug(slug);
  if (!s) notFound();

  const f = s.formulario;
  const perguntas = duvidas.filter((d) => faqPorServico[s.slug]?.includes(d.categoria)).slice(0, 4);
  const outros = servicos.filter((o) => o.slug !== s.slug);
  const informar = [f.rotuloOrigem, f.precisaDestino ? f.rotuloDestino : null, f.rotuloData, f.carga.rotulo, f.extra?.rotulo].filter(Boolean);

  return (
    <>
      <CabecalhoPagina
        trilha={[{ href: "/servicos", rotulo: "Serviços" }, { rotulo: s.nome }]}
        rotulo={`Serviço ${s.numero} / 0${servicos.length}`}
        titulo={s.nome}
        texto={s.resumo}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={`/orcamento?servico=${s.slug}`} className="btn btn-primary">
            Pedir orçamento de {s.nomeCurto.toLowerCase()} <ArrowRight className="seta size-4" aria-hidden />
          </Link>
          <BotaoWhatsApp mensagem={s.mensagemWhatsApp} />
        </div>
      </CabecalhoPagina>

      <section className="section">
        <div className="container-bl grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              {s.imagem && empresa.exibirFotosVeiculos ? (
                <FotoAmpliavel src={s.imagem.src} alt={s.imagem.alt} legenda={s.chamada} />
              ) : (
                <div className="chamfer-lg aspect-[16/11] overflow-hidden border border-asfalto-700">
                  <MapaRotaBrasil animado />
                </div>
              )}
            </div>

            <div className="reveal mt-12 space-y-5 text-lg text-concreto-300">
              {s.descricao.map((p) => (
                <p key={p} className="max-w-[62ch]">{p}</p>
              ))}
            </div>

            <h2 className="display reveal mt-14 text-4xl">Ideal para</h2>
            <ul className="mt-6 grid gap-px bg-asfalto-700 sm:grid-cols-2">
              {s.idealPara.map((item, i) => (
                <li key={item} className="reveal flex items-start gap-3 bg-asfalto-950 p-5" style={{ ["--d" as string]: `${i * 60}ms` }}>
                  <Check className="mt-0.5 size-5 shrink-0 text-sinal-400" aria-hidden />
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha lateral */}
          <aside className="lg:col-span-5">
            <div className="reveal border border-asfalto-700 bg-asfalto-900 lg:sticky lg:top-28">
              <div className="flex items-center gap-4 border-b border-asfalto-700 p-6">
                <IconeServico slug={s.slug} className="size-8 text-sinal-400" />
                <div>
                  <p className="label text-concreto-300">Ficha do serviço</p>
                  <p className="display text-2xl">{s.nome}</p>
                </div>
              </div>
              <dl className="divide-y divide-asfalto-700">
                <div className="grid grid-cols-[1.25rem_1fr] gap-x-4 p-6">
                    <dt className="label col-span-2 grid grid-cols-subgrid items-center text-concreto-300">
                      <Clock className="size-5 text-sinal-400" aria-hidden /> Disponibilidade
                    </dt>
                    <dd className="col-start-2 mt-1 font-semibold">{empresa.horario.resumo}</dd>
                </div>
                <div className="grid grid-cols-[1.25rem_1fr] gap-x-4 p-6">
                    <dt className="label col-span-2 grid grid-cols-subgrid items-center text-concreto-300">
                      <MapPin className="size-5 text-sinal-400" aria-hidden /> Cobertura
                    </dt>
                    <dd className="col-start-2 mt-1 font-semibold">
                      {s.categorias.includes("longa-distancia") ? "Do DF para todo o Brasil" : "Brasília e todo o DF"}
                    </dd>
                </div>
                <div className="p-6">
                  <dt className="label text-concreto-300">Para o orçamento, tenha em mãos</dt>
                  <dd>
                    <ol className="mt-3 space-y-2">
                      {informar.map((item, i) => (
                        <li key={item} className="flex gap-3 text-sm">
                          <span className="font-mono text-sinal-400">{String(i + 1).padStart(2, "0")}</span> {item}
                        </li>
                      ))}
                    </ol>
                  </dd>
                </div>
              </dl>
              <div className="p-6 pt-0">
                <Link href={`/orcamento?servico=${s.slug}`} className="btn btn-primary w-full">
                  Começar orçamento <ArrowRight className="seta size-4" aria-hidden />
                </Link>
                <p className="mt-3 text-center text-xs text-concreto-300">Sem cadastro · leva cerca de 1 minuto</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {perguntas.length > 0 && (
        <section aria-labelledby="faq-servico" className="border-t border-asfalto-700 bg-asfalto-900 py-20">
          <div className="container-bl grid gap-10 lg:grid-cols-12">
            <h2 id="faq-servico" className="display reveal text-5xl lg:col-span-4">Dúvidas sobre {s.nomeCurto.toLowerCase()}</h2>
            <div className="border-t border-asfalto-700 lg:col-span-8">
              {perguntas.map((d) => (
                <details key={d.pergunta} className="group border-b border-asfalto-700">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                    {d.pergunta}
                    <Plus className="size-5 shrink-0 text-sinal-400 transition-transform group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="pb-5 text-concreto-300">{d.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="outros" className="section">
        <div className="container-bl">
          <h2 id="outros" className="display reveal text-5xl">Outros serviços</h2>
          <ul className="mt-10 grid gap-px bg-asfalto-700 sm:grid-cols-2 lg:grid-cols-4">
            {outros.map((o) => (
              <li key={o.slug} className="bg-asfalto-950">
                <Link href={`/servicos/${o.slug}`} className="group flex h-full flex-col gap-6 p-6 transition-colors hover:bg-asfalto-900">
                  <span className="flex items-center justify-between">
                    <IconeServico slug={o.slug} className="size-7 text-sinal-400" />
                    <span className="label text-concreto-300">{o.numero}</span>
                  </span>
                  <span className="display text-3xl leading-none">{o.nome}</span>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-concreto-300 group-hover:text-sinal-400">
                    Ver serviço <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ChamadaFinal />
    </>
  );
}
