import type { Metadata } from "next";
import { MapaGoogle, MAPA_LINK } from "@/components/cinema/cena-onde";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, ShieldAlert } from "lucide-react";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { FormContato } from "@/components/contato/form-contato";
import { RedesSociais } from "@/components/layout/redes-sociais";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { IconeWhatsApp } from "@/components/whatsapp/icone-whatsapp";
import { empresa } from "@/data/empresa";

export const metadata: Metadata = {
  title: "Contato — WhatsApp (61) 99217-6508",
  description: "Fale com a Bob Log Transportes pelo WhatsApp ou telefone (61) 99217-6508. Atendimento 24 horas, todos os dias, em Brasília-DF.",
  alternates: { canonical: "/contato" },
};

export default function PaginaContato() {
  return (
    <>
      <CabecalhoPagina trilha={[{ rotulo: "Contato" }]} rotulo="Contato" titulo="Fale direto com a Bob Log." texto="Atendimento 24 horas pelo WhatsApp e telefone. Para orçamento, o formulário guiado é o caminho mais rápido." />

      <section className="section pt-14">
        <div className="container-bl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="label text-concreto-300">Canais oficiais</h2>
            <ul className="mt-5 divide-y divide-asfalto-700 border-y border-asfalto-700">
              <li className="flex items-center gap-4 py-5">
                <IconeWhatsApp className="size-6 text-sinal-400" />
                <div className="flex-1">
                  <p className="text-sm text-concreto-300">WhatsApp</p>
                  <p className="font-mono text-lg">{empresa.contato.telefoneExibicao}</p>
                </div>
                <BotaoWhatsApp mensagem="Olá, vim pelo site da Bob Log." className="btn btn-secondary px-4" aria-label="Abrir conversa no WhatsApp">
                  <span className="hidden sm:inline">Conversar</span>
                </BotaoWhatsApp>
              </li>
              <li className="flex items-center gap-4 py-5">
                <Phone className="size-6 text-sinal-400" aria-hidden />
                <div className="flex-1">
                  <p className="text-sm text-concreto-300">Telefone</p>
                  <p className="font-mono text-lg">{empresa.contato.telefoneExibicao}</p>
                </div>
                <a href={`tel:${empresa.contato.telefoneE164}`} className="btn btn-secondary px-4">Ligar</a>
              </li>
              <li className="flex items-center gap-4 py-5">
                <Clock className="size-6 text-sinal-400" aria-hidden />
                <div>
                  <p className="text-sm text-concreto-300">Horário</p>
                  <p className="font-semibold">{empresa.horario.resumo}</p>
                  <p className="text-sm text-concreto-300">{empresa.horario.detalhe}</p>
                </div>
              </li>
              <li className="flex items-center gap-4 py-5">
                <MapPin className="size-6 text-sinal-400" aria-hidden />
                <div>
                  <p className="text-sm text-concreto-300">Área de atendimento</p>
                  <p className="font-semibold">Base em {empresa.localizacao.cidadeBase} — {empresa.localizacao.uf}</p>
                  <Link href="/atendimento" className="link-ul text-sm text-sinal-400">Ver regiões atendidas</Link>
                </div>
              </li>
            </ul>

            <div className="mt-8 border border-asfalto-700 bg-asfalto-900 p-5">
              <p className="flex items-center gap-2 font-semibold"><ShieldAlert className="size-5 text-sinal-400" aria-hidden /> Atenção a perfis antigos</p>
              <p className="mt-2 text-sm text-concreto-300">
                As redes sociais da {empresa.nomeCurto} estão sendo atualizadas. Até a divulgação dos novos perfis aqui, use apenas o WhatsApp oficial acima.
              </p>
              <RedesSociais className="mt-4" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-asfalto-700 bg-asfalto-900 p-6 sm:p-8">
              <h2 className="display text-4xl">Mensagem rápida</h2>
              <p className="mt-2 text-concreto-300">Escreva sua dúvida e envie pelo WhatsApp com tudo organizado.</p>
              <div className="mt-8"><FormContato /></div>
            </div>
            <Link href="/orcamento" className="group mt-4 flex items-center justify-between border border-sinal-400/40 p-5 transition-colors hover:bg-sinal-400 hover:text-asfalto-950">
              <span>
                <span className="block font-semibold">Quer um orçamento?</span>
                <span className="text-sm opacity-80">O formulário guiado agiliza o retorno.</span>
              </span>
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Mapa real da região de atendimento (mesma consulta que o site atual já publica) */}
      <section aria-labelledby="maps" className="border-t border-asfalto-700 bg-asfalto-900 py-16">
        <div className="container-bl grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-sinal-400">Onde atendemos</p>
            <h2 id="maps" className="display mt-3 text-4xl">Brasília como base, o Brasil como destino</h2>
            <p className="mt-3 text-concreto-300">
              Base em {empresa.localizacao.bairro}. Atendemos todo o Distrito Federal e fazemos transporte interestadual para qualquer estado.
            </p>
            <a className="btn btn-secondary mt-6 inline-flex" href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <MapaGoogle />
          </div>
        </div>
      </section>
    </>
  );
}
