"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Route, Search } from "lucide-react";
import { estados, normalizar, regioesDF } from "@/data/regioes";
import { MapaDF } from "@/components/ui/mapa-df";

type Resultado =
  | { tipo: "df"; nome: string }
  | { tipo: "uf"; nome: string; sigla: string }
  | { tipo: "nada" }
  | null;

const NO_MAPA = new Set(["Plano Piloto", "Ceilândia", "Taguatinga", "Brazlândia", "Sobradinho", "Planaltina", "Paranoá", "São Sebastião", "Gama", "Samambaia", "Guará"]);

export function VerificadorRegiao() {
  const uid = useId();
  const [busca, setBusca] = useState("");
  const [resultado, setResultado] = useState<Resultado>(null);

  const sugestoes = useMemo(() => {
    const q = normalizar(busca);
    if (q.length < 2) return [];
    const ras = regioesDF.filter((r) => normalizar(r).includes(q)).map((r) => ({ rotulo: r, sub: "Distrito Federal" }));
    const ufs = estados.filter(([s, n]) => normalizar(n).includes(q) || normalizar(s) === q).map(([s, n]) => ({ rotulo: n, sub: s }));
    return [...ras, ...ufs].slice(0, 6);
  }, [busca]);

  const verificar = (termo: string) => {
    const q = normalizar(termo);
    if (!q) return;
    const ra = regioesDF.find((r) => normalizar(r) === q) ?? regioesDF.find((r) => normalizar(r).includes(q));
    if (ra || ["brasilia", "df", "distrito federal"].includes(q)) {
      setResultado({ tipo: "df", nome: ra ?? "Brasília" });
      return;
    }
    const uf = estados.find(([s, n]) => normalizar(n) === q || normalizar(s) === q) ?? estados.find(([, n]) => normalizar(n).includes(q));
    setResultado(uf ? { tipo: "uf", nome: uf[1], sigla: uf[0] } : { tipo: "nada" });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            verificar(busca);
          }}
        >
          <label htmlFor={`${uid}-busca`} className="label text-concreto-300">Digite sua região, cidade ou estado</label>
          <div className="mt-3 flex">
            <input
              id={`${uid}-busca`}
              className="field min-w-0 flex-1"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Ex.: Águas Claras, Goiás, SP"
              autoComplete="off"
              aria-describedby={`${uid}-res`}
            />
            <button type="submit" className="btn btn-primary shrink-0 px-5" aria-label="Verificar atendimento">
              <Search className="size-5" aria-hidden />
            </button>
          </div>
          {sugestoes.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Sugestões">
              {sugestoes.map((s) => (
                <li key={s.rotulo + s.sub}>
                  <button
                    type="button"
                    onClick={() => {
                      setBusca(s.rotulo);
                      verificar(s.rotulo);
                    }}
                    className="inline-flex min-h-10 items-center gap-2 border border-asfalto-700 px-3 text-sm hover:border-sinal-400"
                  >
                    {s.rotulo} <span className="font-mono text-xs text-concreto-300">{s.sub}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>

        <div id={`${uid}-res`} aria-live="polite" className="mt-8 min-h-48">
          {resultado?.tipo === "df" && (
            <div className="page-enter border border-ok/40 bg-asfalto-900 p-6">
              <p className="flex items-center gap-2 font-semibold text-ok"><CheckCircle2 className="size-5" aria-hidden /> Atendemos {resultado.nome}</p>
              <p className="mt-3 text-concreto-300">Atendimento local em todo o Distrito Federal, 24 horas, com base em Santa Maria.</p>
              <Link href="/orcamento" className="btn btn-primary mt-5">Pedir orçamento <ArrowRight className="seta size-4" aria-hidden /></Link>
            </div>
          )}
          {resultado?.tipo === "uf" && (
            <div className="page-enter border border-sinal-400/40 bg-asfalto-900 p-6">
              <p className="flex items-center gap-2 font-semibold text-sinal-400"><Route className="size-5" aria-hidden /> {resultado.nome} ({resultado.sigla}) — transporte interestadual</p>
              <p className="mt-3 text-concreto-300">Levamos sua carga do DF para {resultado.nome}. Rota, data de retirada e valor são combinados no orçamento.</p>
              <Link href="/orcamento?servico=transporte-interestadual" className="btn btn-primary mt-5">Orçar interestadual <ArrowRight className="seta size-4" aria-hidden /></Link>
            </div>
          )}
          {resultado?.tipo === "nada" && (
            <div className="page-enter border border-asfalto-700 bg-asfalto-900 p-6">
              <p className="font-semibold">Não encontramos “{busca}”.</p>
              <p className="mt-2 text-concreto-300">Tente o nome da região administrativa do DF ou do estado. Na dúvida, pergunte no orçamento — atendemos todo o DF e todo o Brasil.</p>
            </div>
          )}
          {!resultado && <p className="text-sm text-concreto-300">Experimente: “Santa Maria”, “Sobradinho II”, “Minas Gerais”.</p>}
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="border border-asfalto-700 bg-asfalto-900 p-4 sm:p-6">
          <MapaDF destaque={resultado?.tipo === "df" && NO_MAPA.has(resultado.nome) ? resultado.nome : null} />
        </div>
        <p className="mt-3 text-xs text-concreto-300">Mapa esquemático, fora de escala. Integração com Google Maps prevista para a versão final.</p>
      </div>
    </div>
  );
}
