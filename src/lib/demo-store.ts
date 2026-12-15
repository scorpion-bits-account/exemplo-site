"use client";

/**
 * Armazenamento local da demonstração.
 * Substituível por uma API real sem alterar os componentes:
 * troque as funções abaixo por chamadas fetch().
 */
import type { DadosOrcamento, SolicitacaoSimulada } from "./orcamento";

const CHAVE_RASCUNHO = "boblog-demo:rascunho";
const CHAVE_HISTORICO = "boblog-demo:solicitacoes";
const EVENTO = "boblog-demo:atualizado";

const ler = <T,>(chave: string, padrao: T): T => {
  if (typeof window === "undefined") return padrao;
  try {
    const v = window.localStorage.getItem(chave);
    return v ? (JSON.parse(v) as T) : padrao;
  } catch {
    return padrao;
  }
};

const gravar = (chave: string, valor: unknown) => {
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
    window.dispatchEvent(new Event(EVENTO));
  } catch {
    /* modo privado / cota: a demo segue funcionando em memória */
  }
};

export const lerRascunho = () => ler<{ dados: DadosOrcamento; etapa: number } | null>(CHAVE_RASCUNHO, null);
export const salvarRascunho = (dados: DadosOrcamento, etapa: number) => gravar(CHAVE_RASCUNHO, { dados, etapa });
export const limparRascunho = () => {
  window.localStorage.removeItem(CHAVE_RASCUNHO);
  window.dispatchEvent(new Event(EVENTO));
};

export const lerHistorico = () => ler<SolicitacaoSimulada[]>(CHAVE_HISTORICO, []);
export const adicionarAoHistorico = (s: SolicitacaoSimulada) =>
  gravar(CHAVE_HISTORICO, [s, ...lerHistorico()].slice(0, 20));

/** Restaura a demonstração ao estado inicial para repetir a apresentação. */
export const restaurarDemo = () => {
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith("boblog-demo:"))
    .forEach((k) => window.localStorage.removeItem(k));
  window.dispatchEvent(new Event(EVENTO));
};

export const aoAtualizar = (cb: () => void) => {
  window.addEventListener(EVENTO, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENTO, cb);
    window.removeEventListener("storage", cb);
  };
};
