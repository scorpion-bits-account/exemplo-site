/**
 * Conteúdo da página /apresentacao (uso comercial da ScorpionBits).
 * Disponibilidade verificada em 15/12/2026 via Registro.br e Verisign RDAP.
 * Disponibilidade muda a qualquer momento: reconsultar antes do registro.
 */
export const dominios = [
  { dominio: "boblogtransportes.com.br", status: "disponivel", nota: "Recomendado: nome completo, .com.br, igual ao site atual", recomendado: true },
  { dominio: "boblog.log.br", status: "disponivel", nota: "Curto e temático (.log.br é a categoria de logística)" },
  { dominio: "boblogtransportes.log.br", status: "disponivel", nota: "Alternativa temática" },
  { dominio: "boblogdf.com.br", status: "disponivel", nota: "Reforça o local, mas limita a imagem interestadual" },
  { dominio: "boblogfretes.com.br", status: "disponivel", nota: "Restrito a um serviço" },
  { dominio: "boblogmudancas.com.br", status: "disponivel", nota: "Restrito a um serviço" },
  { dominio: "boblogtransportes.com", status: "disponivel", nota: "Proteção de marca (opcional, preço em dólar)" },
  { dominio: "boblog.com.br", status: "registrado", nota: "Já registrado por terceiros (expira em 05/2027)" },
] as const;

export const integracoes = [
  {
    nome: "Perfil da Empresa no Google",
    status: "Planejado",
    descricao: "Cadastro como empresa com área de atendimento (endereço oculto), categoria principal “Empresa de mudanças”, horário 24h e link para o site.",
  },
  {
    nome: "Google Maps",
    status: "Planejado",
    descricao: "Exibição do perfil e da área atendida no site, sem expor endereço residencial. Rotas e localização apenas quando houver ponto aberto ao público.",
  },
  {
    nome: "Google Search Console",
    status: "Planejado",
    descricao: "Verificação do domínio, envio do sitemap, acompanhamento de buscas como “frete Santa Maria DF” e “guincho 24h Brasília”.",
  },
  {
    nome: "WhatsApp",
    status: "Pronto para ativar",
    descricao: "Mensagens organizadas com protocolo a partir do orçamento. Basta desligar o modo demonstração.",
  },
  {
    nome: "Instagram",
    status: "Aguardando novo perfil",
    descricao: "Links centralizados em um único arquivo. Contas antigas foram desativadas no site para evitar direcionar clientes a perfis sem acesso.",
  },
  {
    nome: "Facebook",
    status: "Aguardando novo perfil",
    descricao: "Mesma estrutura do Instagram; o link aparece automaticamente quando o novo endereço for informado.",
  },
] as const;

export const melhorias = [
  ["Menu e botão de orçamento", "Ocultos em todas as larguras", "Visíveis e fixos no topo"],
  ["Altura do cabeçalho", "≈ 390 px", "72 px"],
  ["Pedido de orçamento", "Mensagem vazia no WhatsApp", "Fluxo guiado em 5 etapas com protocolo"],
  ["Páginas", "1 página", "12 páginas (uma por serviço, área, dúvidas, contato…)"],
  ["Imagens", "Panfletos com texto gravado", "Fotos limpas, tratadas, sem texto"],
  ["Redes sociais", "Links para contas sem acesso", "Desativadas até confirmação"],
  ["Área de atendimento", "Endereço residencial exposto", "Área atendida + verificador de região"],
  ["Domínio", "boblogtransportes.vercel.app", "boblogtransportes.com.br (proposto)"],
] as const;
