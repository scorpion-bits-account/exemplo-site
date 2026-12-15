import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ListaServicos } from "@/components/home/lista-servicos";
import { AreaAtendimentoResumo, ChamadaFinal, ComoFunciona, Diferenciais, DuvidasResumo } from "@/components/home/secoes";
import { TituloSecao } from "@/components/ui/titulo-secao";

export default function Inicio() {
  return (
    <>
      <Hero />

      <section aria-labelledby="servicos-titulo" className="on-light section bg-osso-50 text-asfalto-950">
        <div className="container-bl">
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12">
            <TituloSecao
              claro
              className="lg:col-span-7"
              numero="01"
              rotulo="Serviços"
              titulo={<span id="servicos-titulo">Tudo o que você precisa mover, a gente move.</span>}
            />
            <div className="reveal self-end lg:col-span-4 lg:col-start-9">
              <p className="text-concreto-600">Cinco serviços, um atendimento. Escolha o seu e veja os detalhes — ou vá direto para o orçamento.</p>
              <Link href="/servicos" className="btn btn-secondary mt-6">
                Todos os serviços <ArrowRight className="seta size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <ListaServicos />
        </div>
      </section>

      <ComoFunciona />
      <Diferenciais />
      <AreaAtendimentoResumo />
      <DuvidasResumo />
      <ChamadaFinal />
    </>
  );
}
