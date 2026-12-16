import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { VerificadorRegiao } from "@/components/atendimento/verificador-regiao";
import { MapaRotaBrasil } from "@/components/ui/mapa-rota-brasil";
import { ChamadaFinal } from "@/components/home/secoes";
import { regioesDF } from "@/data/regioes";
import { empresa } from "@/data/empresa";
import { MapaGoogle, MAPA_LINK } from "@/components/cinema/cena-onde";

export const metadata: Metadata = {
  title: "Onde atendemos — Todo o DF e transporte interestadual",
  description:
    "Fretes, mudanças e guincho 24h em todas as regiões administrativas do Distrito Federal, com base em Santa Maria, e transporte interestadual para todo o Brasil.",
  alternates: { canonical: "/atendimento" },
};

export default function PaginaAtendimento() {
  return (
    <>
      <CabecalhoPagina
        trilha={[{ rotulo: "Onde atendemos" }]}
        rotulo="Área de atendimento"
        titulo="Todo o DF. E daqui para o Brasil."
        texto={`Base em ${empresa.localizacao.cidadeBase}, atendimento em ${empresa.localizacao.regiao.toLowerCase()} e transporte interestadual para qualquer estado. Verifique sua região abaixo.`}
      />

      <section aria-label="Verificador de região" className="section pt-14">
        <div className="container-bl">
          <VerificadorRegiao />
        </div>
      </section>

      <section aria-labelledby="mapa-base" className="section border-t border-asfalto-700 pt-14">
        <div className="container-bl grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-sinal-400">Nossa base</p>
            <h2 id="mapa-base" className="display mt-3 text-4xl">{empresa.localizacao.bairro}</h2>
            <p className="mt-3 text-concreto-300">
              Saímos de Santa Maria para todo o Distrito Federal e para qualquer estado do Brasil.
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

      <section aria-labelledby="ras" className="on-light section bg-osso-100 text-asfalto-950">
        <div className="container-bl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-sinal-700">Distrito Federal</p>
            <h2 id="ras" className="display t-h2 mt-4">{regioesDF.length} regiões administrativas.</h2>
            <p className="mt-5 text-concreto-600">Atendimento local em todas elas, 24 horas por dia.</p>
          </div>
          <ul className="columns-2 gap-8 sm:columns-3 lg:col-span-8">
            {[...regioesDF].sort((a, b) => a.localeCompare(b, "pt-BR")).map((r) => (
              <li key={r} className={`break-inside-avoid border-b border-asfalto-950/10 py-2.5 text-[0.9375rem] ${r === "Santa Maria" ? "font-bold text-sinal-700" : ""}`}>
                {r}
                {r === "Santa Maria" && <span className="label ml-2 text-[0.625rem]">base</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="inter" className="section">
        <div className="container-bl grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-sinal-400">Transporte interestadual</p>
            <h2 id="inter" className="display t-h2 mt-4">Do DF para qualquer estado.</h2>
            <p className="mt-5 max-w-md text-concreto-300">
              Mudanças, cargas comerciais e veículos para todas as regiões do país, com rota e datas combinadas no orçamento.
            </p>
          </div>
          <div className="chamfer-lg aspect-[4/3] overflow-hidden border border-asfalto-700 lg:col-span-7">
            <MapaRotaBrasil animado />
          </div>
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
