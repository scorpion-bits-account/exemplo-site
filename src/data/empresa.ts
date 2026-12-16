/**
 * CONFIGURAÇÃO CENTRAL DA EMPRESA
 * ------------------------------------------------------------------
 * Todas as informações comerciais do site saem daqui.
 * Itens marcados com `confirmado: false` dependem do proprietário
 * (ver PENDENCIAS_CLIENTE.md) e NÃO devem ir para produção sem revisão.
 */

export const MODO_DEMO = process.env.NEXT_PUBLIC_MODO_DEMO !== "false";

export const empresa = {
  /** Grafia usada nos textos do site atual. O logotipo usa "BOBLOG". Confirmar a oficial. */
  nome: "Bob Log Transportes",
  nomeCurto: "Bob Log",
  slogan: "Fretes, mudanças e guincho 24h",
  descricao:
    "Carretos, fretes, mudanças sob medida e guincho 24 horas em Brasília-DF e transporte interestadual para todo o Brasil — inclusive à noite e nos finais de semana.",

  contato: {
    whatsapp: "5561992176508", // formato wa.me (DDI+DDD+número)
    telefoneE164: "+5561992176508",
    telefoneExibicao: "(61) 99217-6508",
    email: null as string | null, // não informado no site atual
  },

  /** Domínio da versão final. Enquanto não houver, usamos o endereço da prévia. */
  dominio: {
    atual: "https://boblogtransportes.vercel.app",
    recomendado: "https://www.boblogtransportes.com.br",
    usarNoCanonical: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.boblogtransportes.com.br",
  },

  horario: {
    resumo: "24 horas, todos os dias",
    detalhe: "Inclusive à noite, sábados, domingos e feriados",
    vinteQuatroHoras: true,
  },

  localizacao: {
    cidadeBase: "Santa Maria",
    uf: "DF",
    regiao: "Brasília e todo o Distrito Federal",
    alcance: "Transporte interestadual para todo o Brasil",
    /**
     * O site atual publica o endereço completo. Como a empresa atende no local do
     * cliente, recomendamos ocultá-lo (empresa com área de atendimento).
     */
    enderecoCompleto: "Quadra 106, Total Ville Santa Maria — Brasília-DF · CEP 72549-650",
    exibirEnderecoCompleto: false,
    /** Região mostrada no mapa: a mesma consulta que o site atual já publica (bairro e CEP, sem a quadra). */
    bairro: "Total Ville, Santa Maria",
    mapaConsulta: "Total Ville Santa Maria Brasília DF 72549-650",
    confirmado: false,
  },

  /**
   * Redes sociais: o proprietário perdeu o acesso às contas antigas.
   * Deixe `url: null` até receber os novos perfis — o site mostra "em atualização"
   * e nunca direciona para as contas antigas.
   */
  redes: {
    instagram: { url: null as string | null, antiga: "https://instagram.com/boblogtransportes" },
    facebook: { url: null as string | null, antiga: "https://www.facebook.com/boblogtransportes" },
  },

  /**
   * Fotos de veículos: a empresa está reorganizando a frota.
   * Se algum veículo deixar de operar, troque a foto em servicos.ts ou desligue aqui.
   */
  exibirFotosVeiculos: true,

  /** Perfil da Empresa no Google — preencher quando existir. */
  google: {
    perfilUrl: null as string | null,
    avaliacoesUrl: null as string | null,
  },
} as const;

export const navegacao = [
  { href: "/servicos", rotulo: "Serviços" },
  { href: "/atendimento", rotulo: "Onde atendemos" },
  { href: "/duvidas", rotulo: "Dúvidas" },
  { href: "/contato", rotulo: "Contato" },
] as const;

export const diferenciais = [
  {
    titulo: "Atendimento 24 horas",
    texto: "Dia, noite e fins de semana. Você chama e a Bob Log atende, sem depender do horário comercial.",
  },
  {
    titulo: "Serviço sob medida",
    texto: "Cada transporte é planejado conforme a sua necessidade — nada de pacote engessado.",
  },
  {
    titulo: "Resposta ágil",
    texto: "Retorno rápido pelo WhatsApp e retirada organizada para você não perder tempo.",
  },
  {
    titulo: "Cuidado em cada trajeto",
    texto: "Carga bem acomodada e conduzida com atenção, do DF para qualquer estado do país.",
  },
] as const;

export const comoFunciona = [
  { titulo: "Conte o que precisa", texto: "Escolha o serviço e informe origem, destino e o que vai ser transportado." },
  { titulo: "Receba o orçamento", texto: "Retorno pelo WhatsApp com valor e o melhor horário — inclusive à noite." },
  { titulo: "Agende", texto: "Definimos o veículo adequado e combinamos a retirada com você." },
  { titulo: "Transporte feito", texto: "Sua carga chega ao destino no horário combinado." },
] as const;
