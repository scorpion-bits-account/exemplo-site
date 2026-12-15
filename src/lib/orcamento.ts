import { empresa } from "@/data/empresa";
import { servicoPorSlug } from "@/data/servicos";

export type DadosOrcamento = {
  servico: string;
  origem: string;
  destino: string;
  data: string; // yyyy-mm-dd
  urgente: boolean;
  carga: string;
  extra: string;
  detalhes: string;
  nome: string;
  telefone: string;
  observacoes: string;
};

export const orcamentoVazio: DadosOrcamento = {
  servico: "",
  origem: "",
  destino: "",
  data: "",
  urgente: false,
  carga: "",
  extra: "",
  detalhes: "",
  nome: "",
  telefone: "",
  observacoes: "",
};

export type SolicitacaoSimulada = DadosOrcamento & { protocolo: string; criadoEm: string };

export const formatarData = (iso: string) => {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
};

export const mascaraTelefone = (valor: string) => {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

export const telefoneValido = (valor: string) => {
  const d = valor.replace(/\D/g, "");
  return d.length === 10 || d.length === 11;
};

export const gerarProtocolo = (agora = new Date()) => {
  const p = (n: number) => String(n).padStart(2, "0");
  const sufixo = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BL-${agora.getFullYear()}${p(agora.getMonth() + 1)}${p(agora.getDate())}-${sufixo}`;
};

/** Mensagem organizada que seria enviada ao WhatsApp comercial. */
export function montarMensagem(d: DadosOrcamento, protocolo?: string) {
  const s = servicoPorSlug(d.servico);
  const f = s?.formulario;
  const linhas = [
    `*Pedido de orçamento — ${empresa.nomeCurto}*`,
    protocolo ? `Protocolo: ${protocolo}` : null,
    "",
    `*Serviço:* ${s?.nome ?? "-"}`,
    `*${f?.rotuloOrigem ?? "Origem"}:* ${d.origem || "-"}`,
    f?.precisaDestino ? `*${f.rotuloDestino}:* ${d.destino || "-"}` : null,
    `*${f?.rotuloData ?? "Data"}:* ${d.urgente ? "Agora / urgente" : formatarData(d.data) || "A combinar"}`,
    `*${f?.carga.rotulo ?? "Carga"}:* ${d.carga || "-"}`,
    f?.extra && d.extra ? `*${f.extra.rotulo}:* ${d.extra}` : null,
    d.detalhes ? `*Detalhes:* ${d.detalhes}` : null,
    "",
    `*Nome:* ${d.nome}`,
    `*WhatsApp:* ${d.telefone}`,
    d.observacoes ? `*Observações:* ${d.observacoes}` : null,
  ];
  return linhas.filter((l) => l !== null).join("\n");
}

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${empresa.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
