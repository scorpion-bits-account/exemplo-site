import type { Metadata } from "next";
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

      {/* Pré-visualização da futura integração com Google Maps / Perfil da Empresa */}
      <section aria-labelledby="maps" className="border-t border-asfalto-700 bg-asfalto-900 py-16">
        <div className="container-bl grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-sinal-400">Em breve</p>
            <h2 id="maps" className="display mt-3 text-4xl">Bob Log no Google Maps</h2>
            <p className="mt-3 text-concreto-300">
              Na versão final, esta área exibirá o Perfil da Empresa no Google — com área de atendimento, horário e avaliações reais de clientes — sem expor o endereço residencial.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-asfalto-700 bg-asfalto-950 p-5">
              <div aria-hidden className="absolute inset-0 opacity-30 [background-image:linear-gradient(#3b3b40_1px,transparent_1px),linear-gradient(90deg,#3b3b40_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="relative max-w-sm bg-osso-50 p-5 text-asfalto-950 shadow-[0_30px_80px_-20px_rgb(0_0_0/.6)]">
                <p className="text-lg font-bold">{empresa.nome}</p>
                <p className="text-sm text-concreto-600">Empresa de mudanças · Brasília, DF</p>
                <p className="mt-2 text-sm"><span className="font-semibold text-[#1e8e3e]">Aberto 24 horas</span></p>
                <p className="mt-1 text-sm text-concreto-600">Atende em: Distrito Federal e região</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-[#1a73e8]">
                  <span className="border border-osso-200 py-2">Ligar</span>
                  <span className="border border-osso-200 py-2">Site</span>
                  <span className="border border-osso-200 py-2">WhatsApp</span>
                </div>
                <p className="mt-3 text-[11px] text-concreto-600">Ilustração da integração — não é um perfil real.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
