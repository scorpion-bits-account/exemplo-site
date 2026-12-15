import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert, X } from "lucide-react";
import { AntesDepois } from "@/components/apresentacao/antes-depois";
import { HistoricoDemo } from "@/components/apresentacao/historico-demo";
import { dominios, integracoes, melhorias } from "@/data/apresentacao";
import { arquivo } from "@/lib/caminho";

export const metadata: Metadata = {
  title: "Proposta ScorpionBits",
  description: "Demonstração de modernização do site da Bob Log Transportes.",
  robots: { index: false, follow: false },
};

const roteiro = [
  ["Primeira impressão", "/", "Hero com proposta clara, seletor de serviço e cabeçalho fixo."],
  ["Escolha um serviço", "/servicos", "Filtre por categoria e abra os detalhes de um serviço."],
  ["Peça um orçamento", "/orcamento?servico=mudancas-sob-medida", "5 etapas com revisão, edição e confirmação com protocolo."],
  ["Verifique a região", "/atendimento", "Digite “Santa Maria” ou “Minas Gerais”."],
  ["Busque uma dúvida", "/duvidas", "Busca instantânea e filtro por categoria."],
  ["Teste o WhatsApp", "/contato", "Envie uma mensagem rápida e veja a simulação."],
] as const;

const escopos = [
  { n: "1", titulo: "Domínio próprio", itens: ["Registro do .com.br em nome do cliente", "DNS, HTTPS e redirecionamentos", "Site atual mantido no novo endereço", "Search Console e sitemap"] },
  { n: "2", titulo: "Domínio + redesign", itens: ["Tudo do escopo 1", "Este redesign finalizado com dados confirmados", "Orçamento guiado com WhatsApp real", "Páginas por serviço e SEO técnico"], destaque: true },
  { n: "3", titulo: "Presença digital completa", itens: ["Tudo do escopo 2", "Perfil da Empresa no Google (área de atendimento)", "SEO local e estratégia de avaliações reais", "Atualização das redes sociais no site"] },
];

export default function PaginaApresentacao() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-asfalto-700">
        <div className="container-bl pb-16 pt-12 md:pb-24 md:pt-16">
          <p className="label text-sinal-400">ScorpionBits × Bob Log Transportes · dezembro de 2026</p>
          <h1 className="display t-display-l mt-5 max-w-[18ch]">Uma proposta de transformação digital — para experimentar, não só para ler.</h1>
          <p className="t-lead mt-6 max-w-[60ch] text-concreto-300">
            Este protótipo navegável mostra como o site da Bob Log pode apresentar melhor os serviços, receber pedidos organizados e se preparar para o Google — sem desperdiçar o investimento já feito.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn btn-primary">Começar o tour <ArrowRight className="seta size-4" aria-hidden /></Link>
            <a href="#dominio" className="btn btn-secondary">Ver domínio e Google</a>
          </div>
        </div>
      </section>

      {/* Antes × depois */}
      <section aria-labelledby="comp" className="section">
        <div className="container-bl">
          <p className="label text-sinal-400">01 · Comparativo</p>
          <h2 id="comp" className="display t-h2 mt-4">Antes × depois</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AntesDepois antes={arquivo("/apresentacao/antes-desktop.png")} depois={arquivo("/apresentacao/depois-desktop.png")} largura={1440} altura={900} rotulo="Computador, 1440 × 900" />
            </div>
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[260px]">
                <AntesDepois antes={arquivo("/apresentacao/antes-mobile.png")} depois={arquivo("/apresentacao/depois-mobile.png")} largura={390} altura={844} rotulo="Celular, 390 × 844" />
              </div>
            </div>
          </div>

          <div className="mt-14 overflow-x-auto border border-asfalto-700">
            <table className="w-full min-w-[42rem] text-left">
              <thead className="bg-asfalto-900">
                <tr>
                  <th scope="col" className="label px-5 py-4 text-concreto-300">Item</th>
                  <th scope="col" className="label px-5 py-4 text-concreto-300">Site atual</th>
                  <th scope="col" className="label px-5 py-4 text-sinal-400">Proposta</th>
                </tr>
              </thead>
              <tbody>
                {melhorias.map(([item, antes, depois]) => (
                  <tr key={item} className="border-t border-asfalto-700">
                    <th scope="row" className="px-5 py-4 font-semibold">{item}</th>
                    <td className="px-5 py-4 text-concreto-300"><span className="inline-flex gap-2"><X className="mt-1 size-4 shrink-0 text-alerta" aria-hidden />{antes}</span></td>
                    <td className="px-5 py-4"><span className="inline-flex gap-2"><Check className="mt-1 size-4 shrink-0 text-ok" aria-hidden />{depois}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-concreto-300">
            Reconhecimento justo: o site atual já é rápido e acessível (Lighthouse 98/100/100/100, medido em 15/12/2026). A proposta preserva esse padrão técnico e muda a experiência.
          </p>
        </div>
      </section>

      {/* Roteiro */}
      <section aria-labelledby="tour" className="on-light section bg-osso-100 text-asfalto-950">
        <div className="container-bl">
          <p className="label text-sinal-700">02 · Roteiro sugerido para a apresentação</p>
          <h2 id="tour" className="display t-h2 mt-4">Seis minutos de demonstração.</h2>
          <ol className="mt-12 grid gap-px bg-asfalto-950/12 sm:grid-cols-2 lg:grid-cols-3">
            {roteiro.map(([titulo, href, texto], i) => (
              <li key={titulo} className="bg-osso-100">
                <Link href={href} className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-osso-50">
                  <span className="label text-sinal-700">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-3xl leading-none">{titulo}</span>
                  <span className="text-concreto-600">{texto}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold">Abrir <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Domínio */}
      <section id="dominio" aria-labelledby="dom" className="section">
        <div className="container-bl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-sinal-400">03 · Domínio próprio</p>
            <h2 id="dom" className="display t-h2 mt-4">Sai o “vercel.app”. Entra o nome da empresa.</h2>
            <p className="mt-5 text-concreto-300">
              Consulta feita em 15/12/2026 no Registro.br (.br) e na Verisign (.com). Domínios .br custam R$ 40,00/ano no Registro.br. Nada foi registrado — o domínio deve ficar no nome (CPF/CNPJ) do proprietário.
            </p>
          </div>
          <ul className="divide-y divide-asfalto-700 border-y border-asfalto-700 lg:col-span-8">
            {dominios.map((d) => (
              <li key={d.dominio} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
                <span className={`font-mono text-[0.95rem] ${"recomendado" in d ? "text-sinal-400" : ""}`}>{d.dominio}</span>
                {d.status === "disponivel" ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ok"><Check className="size-3.5" aria-hidden /> Disponível</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-alerta"><CircleAlert className="size-3.5" aria-hidden /> Registrado</span>
                )}
                {"recomendado" in d && <span className="label bg-sinal-400 px-2 py-1 text-asfalto-950">Recomendado</span>}
                <span className="w-full text-sm text-concreto-300 md:ml-auto md:w-auto">{d.nota}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integrações */}
      <section aria-labelledby="integ" className="section border-y border-asfalto-700 bg-asfalto-900">
        <div className="container-bl">
          <p className="label text-sinal-400">04 · Presença digital</p>
          <h2 id="integ" className="display t-h2 mt-4">Integrações planejadas</h2>
          <p className="mt-4 max-w-2xl text-concreto-300">Apenas planejadas nesta etapa: nenhuma conta, perfil ou configuração real foi criada ou alterada.</p>
          <ul className="mt-12 grid gap-px bg-asfalto-700 md:grid-cols-2 lg:grid-cols-3">
            {integracoes.map((it) => (
              <li key={it.nome} className="bg-asfalto-900 p-6">
                <p className={`label ${it.status === "Pronto para ativar" ? "text-ok" : it.status === "Planejado" ? "text-sinal-400" : "text-concreto-300"}`}>{it.status}</p>
                <h3 className="display mt-3 text-3xl">{it.nome}</h3>
                <p className="mt-3 text-sm text-concreto-300">{it.descricao}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Escopos */}
      <section aria-labelledby="esc" className="section">
        <div className="container-bl">
          <p className="label text-sinal-400">05 · Próximos passos</p>
          <h2 id="esc" className="display t-h2 mt-4">Três caminhos possíveis.</h2>
          <p className="mt-4 max-w-2xl text-concreto-300">Valores a definir após conversa com o proprietário — alinhados ao calendário de decisões de janeiro e fevereiro de 2027.</p>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {escopos.map((e) => (
              <li key={e.n} className={`flex flex-col border p-7 ${e.destaque ? "border-sinal-400 bg-asfalto-900" : "border-asfalto-700"}`}>
                <span className="label text-concreto-300">Escopo {e.n}</span>
                <h3 className="display mt-3 text-4xl">{e.titulo}</h3>
                <ul className="mt-6 space-y-3 text-sm">
                  {e.itens.map((i) => (
                    <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-sinal-400" aria-hidden />{i}</li>
                  ))}
                </ul>
                {e.destaque && <p className="label mt-auto pt-8 text-sinal-400">Recomendado</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bastidores */}
      <section aria-labelledby="bast" className="section border-t border-asfalto-700 pt-16">
        <div className="container-bl">
          <p className="label text-sinal-400">06 · Bastidores</p>
          <h2 id="bast" className="display t-h2 mt-4">Pedidos de teste</h2>
          <p className="mt-4 max-w-2xl text-concreto-300">
            Os pedidos feitos na demonstração ficam salvos apenas neste navegador. Use “Restaurar demonstração” para limpar tudo e repetir a apresentação.
          </p>
          <div className="mt-10"><HistoricoDemo /></div>
        </div>
      </section>
    </>
  );
}
