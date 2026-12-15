"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Inbox } from "lucide-react";
import { aoAtualizar, lerHistorico, lerRascunho } from "@/lib/demo-store";
import { formatarData, type SolicitacaoSimulada } from "@/lib/orcamento";
import { servicoPorSlug } from "@/data/servicos";
import { BotaoRestaurar } from "@/components/demo/botao-restaurar";

/** Painel de bastidores: solicitações simuladas salvas neste navegador. */
export function HistoricoDemo() {
  const [lista, setLista] = useState<SolicitacaoSimulada[]>([]);
  const [temRascunho, setTemRascunho] = useState(false);

  useEffect(() => {
    const ler = () => {
      setLista(lerHistorico());
      setTemRascunho(Boolean(lerRascunho()));
    };
    ler();
    return aoAtualizar(ler);
  }, []);

  return (
    <div className="border border-asfalto-700 bg-asfalto-900">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-asfalto-700 p-5">
        <div>
          <p className="label text-concreto-300">Bastidores da demonstração</p>
          <p className="mt-1 font-semibold">
            {lista.length} solicitaç{lista.length === 1 ? "ão" : "ões"} simulada{lista.length === 1 ? "" : "s"}
            {temRascunho && <span className="text-concreto-300"> · 1 rascunho em andamento</span>}
          </p>
        </div>
        <BotaoRestaurar className="btn btn-secondary" />
      </div>
      {lista.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="text-concreto-300">
              <tr className="border-b border-asfalto-700">
                {["Protocolo", "Serviço", "Origem → destino", "Data", "Cliente"].map((h) => (
                  <th key={h} scope="col" className="label px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lista.map((s) => (
                <tr key={s.protocolo} className="border-b border-asfalto-700 last:border-0">
                  <td className="px-5 py-4 font-mono text-sinal-400">{s.protocolo}</td>
                  <td className="px-5 py-4 font-semibold">{servicoPorSlug(s.servico)?.nome}</td>
                  <td className="px-5 py-4 text-concreto-300">{s.origem} → {s.destino || "—"}</td>
                  <td className="px-5 py-4">{s.urgente ? "Urgente" : formatarData(s.data)}</td>
                  <td className="px-5 py-4">{s.nome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 p-10 text-center">
          <Inbox className="size-8 text-concreto-300" aria-hidden />
          <p className="text-concreto-300">Nenhuma solicitação simulada ainda. Faça um pedido para vê-lo aqui — como o proprietário veria em um painel futuro.</p>
          <Link href="/orcamento" className="btn btn-primary">Fazer um pedido de teste <ArrowRight className="seta size-4" aria-hidden /></Link>
        </div>
      )}
    </div>
  );
}
