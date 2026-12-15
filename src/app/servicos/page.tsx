import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { CatalogoServicos } from "@/components/servicos/catalogo-servicos";
import { ChamadaFinal } from "@/components/home/secoes";

export const metadata: Metadata = {
  title: "Serviços — Fretes, Mudanças, Guincho 24h e Interestadual",
  description:
    "Fretes e carretos, mudanças sob medida, guincho 24 horas, transporte interestadual e cargas especiais em Brasília-DF. Peça seu orçamento sem cadastro.",
  alternates: { canonical: "/servicos" },
};

export default function PaginaServicos() {
  return (
    <>
      <CabecalhoPagina
        trilha={[{ rotulo: "Serviços" }]}
        rotulo="Serviços"
        titulo="O transporte certo para cada necessidade."
        texto="Do móvel avulso à mudança completa, do guincho de madrugada ao transporte para outro estado. Filtre pelo tipo de serviço e peça o orçamento direto do card."
      />
      <section className="section pt-12 md:pt-16">
        <div className="container-bl">
          <CatalogoServicos />
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
