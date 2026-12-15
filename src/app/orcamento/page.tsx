import type { Metadata } from "next";
import { FluxoOrcamento } from "@/components/orcamento/fluxo-orcamento";

export const metadata: Metadata = {
  title: "Pedir orçamento — Frete, Mudança ou Guincho",
  description: "Peça seu orçamento de frete, mudança, guincho 24h ou transporte interestadual em cerca de 1 minuto, sem cadastro.",
  alternates: { canonical: "/orcamento" },
};

export default function PaginaOrcamento() {
  return (
    <section className="relative pb-24 pt-8 md:pt-12">
      <div className="container-bl">
        <header className="mb-10 max-w-3xl md:mb-14">
          <p className="label flex items-center gap-3 text-sinal-400">
            <span aria-hidden className="h-px w-8 bg-current opacity-60" /> Orçamento sem cadastro
          </p>
          <h1 className="display t-display-l mt-4">Pedir orçamento</h1>
          <p className="mt-4 text-concreto-300">Cinco etapas rápidas. Seu progresso fica salvo neste dispositivo.</p>
        </header>
        <FluxoOrcamento />
      </div>
    </section>
  );
}
