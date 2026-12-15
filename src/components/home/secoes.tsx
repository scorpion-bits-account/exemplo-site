import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { comoFunciona, diferenciais, empresa } from "@/data/empresa";
import { duvidas } from "@/data/duvidas";
import { TituloSecao } from "@/components/ui/titulo-secao";
import { MapaDF } from "@/components/ui/mapa-df";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";

export function ComoFunciona() {
  return (
    <section aria-labelledby="como-titulo" className="section relative overflow-hidden">
      <div className="container-bl">
        <div className="grid gap-8 lg:grid-cols-12">
          <TituloSecao
            className="lg:col-span-6"
            numero="02"
            rotulo="Como funciona"
            titulo={<span id="como-titulo">Do primeiro contato à entrega.</span>}
          />
          <p className="reveal t-lead self-end text-concreto-300 lg:col-span-5 lg:col-start-8">
            Um processo simples, sem cadastro e sem burocracia. Você fala com quem faz o transporte.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-6">
          {/* Linha de rota */}
          <div aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden text-asfalto-600 lg:block">
            <div className="lane" />
          </div>
          {comoFunciona.map((p, i) => (
            <li key={p.titulo} className="reveal relative" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="relative z-10 grid size-11 place-items-center bg-sinal-400 font-mono text-sm font-medium text-asfalto-950 chamfer-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-6 text-[1.875rem] leading-none">{p.titulo}</h3>
              <p className="mt-3 max-w-[30ch] text-concreto-300">{p.texto}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-14 flex flex-col gap-3 sm:flex-row">
          <Link href="/orcamento" className="btn btn-primary">
            Começar meu orçamento <ArrowRight className="seta size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Diferenciais() {
  return (
    <section aria-labelledby="dif-titulo" className="on-light section bg-osso-100 text-asfalto-950">
      <div className="container-bl grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <TituloSecao claro numero="03" rotulo="Por que a Bob Log" titulo={<span id="dif-titulo">Transporte de confiança, na hora que você precisa.</span>} />
            <p className="reveal mt-8 max-w-md text-concreto-600">
              Sem números inflados e sem promessas genéricas: o que a Bob Log oferece é atendimento direto, disponibilidade real e cuidado com o que é seu.
            </p>
          </div>
        </div>
        <ul className="grid gap-px bg-asfalto-950/12 sm:grid-cols-2 lg:col-span-7">
          {diferenciais.map((d, i) => (
            <li key={d.titulo} className="reveal bg-osso-100 p-6 sm:p-8" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <span className="label text-sinal-700">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-4 text-[2rem] leading-none">{d.titulo}</h3>
              <p className="mt-4 text-concreto-600">{d.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AreaAtendimentoResumo() {
  return (
    <section aria-labelledby="area-titulo" className="section border-y border-asfalto-700 bg-asfalto-900">
      <div className="container-bl grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <TituloSecao
            numero="04"
            rotulo="Onde atendemos"
            titulo={<span id="area-titulo">Brasília como base. O Brasil como destino.</span>}
            texto={`Atendemos ${empresa.localizacao.regiao.toLowerCase()}, com base em ${empresa.localizacao.cidadeBase}, e fazemos transporte interestadual para qualquer estado.`}
          />
          <Link href="/atendimento" className="reveal btn btn-secondary mt-10">
            Verificar minha região <ArrowRight className="seta size-4" aria-hidden />
          </Link>
        </div>
        <div className="reveal lg:col-span-7">
          <MapaDF />
        </div>
      </div>
    </section>
  );
}

export function DuvidasResumo() {
  const lista = duvidas.slice(0, 5);
  return (
    <section aria-labelledby="faq-titulo" className="section">
      <div className="container-bl grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <TituloSecao numero="05" rotulo="Dúvidas frequentes" titulo={<span id="faq-titulo">Antes de pedir.</span>} />
          <Link href="/duvidas" className="reveal link-ul mt-8 inline-flex items-center gap-2 font-semibold text-sinal-400">
            Ver todas as dúvidas <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="border-t border-asfalto-700 lg:col-span-8">
          {lista.map((d) => (
            <details key={d.pergunta} className="reveal group border-b border-asfalto-700">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                {d.pergunta}
                <Plus className="size-5 shrink-0 text-sinal-400 transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[62ch] pb-6 text-concreto-300">{d.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ChamadaFinal() {
  return (
    <section aria-labelledby="cta-titulo" className="relative overflow-hidden bg-sinal-400 text-asfalto-950">
      <div aria-hidden className="hazard absolute inset-x-0 top-0 h-3" />
      <div className="container-bl relative grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-8">
          <p className="label">Orçamento sem cadastro · resposta pelo WhatsApp</p>
          <h2 id="cta-titulo" className="display t-display-l mt-5">
            Diga o que precisa mover.
            <br />A Bob Log resolve.
          </h2>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-4">
          <Link
            href="/orcamento"
            className="btn chamfer bg-asfalto-950 text-osso-50 hover:bg-asfalto-800"
          >
            Pedir orçamento agora <ArrowRight className="seta size-4" aria-hidden />
          </Link>
          <BotaoWhatsApp
            mensagem="Olá, vim pelo site da Bob Log e quero um orçamento."
            className="btn border border-asfalto-950 text-asfalto-950 hover:bg-asfalto-950 hover:text-sinal-400"
          >
            WhatsApp {empresa.contato.telefoneExibicao}
          </BotaoWhatsApp>
          <a href={`tel:${empresa.contato.telefoneE164}`} className="link-ul mt-1 self-center text-sm font-semibold">
            ou ligue agora
          </a>
        </div>
      </div>
    </section>
  );
}
