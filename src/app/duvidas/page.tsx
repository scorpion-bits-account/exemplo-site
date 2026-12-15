import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { ListaDuvidas } from "@/components/duvidas/lista-duvidas";
import { ChamadaFinal } from "@/components/home/secoes";
import { duvidas } from "@/data/duvidas";

export const metadata: Metadata = {
  title: "Dúvidas frequentes",
  description: "Respostas sobre fretes, mudanças, guincho 24h, área de atendimento e como pedir orçamento na Bob Log Transportes.",
  alternates: { canonical: "/duvidas" },
};

export default function PaginaDuvidas() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: duvidas.map((d) => ({ "@type": "Question", name: d.pergunta, acceptedAnswer: { "@type": "Answer", text: d.resposta } })),
  };
  return (
    <>
      <CabecalhoPagina trilha={[{ rotulo: "Dúvidas" }]} rotulo="Dúvidas frequentes" titulo="Perguntas e respostas diretas." texto="Não achou o que procurava? Pergunte no orçamento ou pelo WhatsApp." />
      <section className="section pt-14">
        <div className="container-bl">
          <ListaDuvidas />
        </div>
      </section>
      <ChamadaFinal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
