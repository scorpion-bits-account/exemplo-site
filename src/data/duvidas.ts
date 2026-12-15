/**
 * PERGUNTAS FREQUENTES
 * Regra: nenhuma resposta cria preço, prazo, política comercial ou garantia.
 * Temas que dependem do proprietário (pagamento, seguro, embalagem, montagem)
 * estão listados em PENDENCIAS_CLIENTE.md e só entram após confirmação.
 */

export type CategoriaDuvida = "geral" | "orcamento" | "guincho" | "mudanca";

export const categoriasDuvida: { id: CategoriaDuvida; rotulo: string }[] = [
  { id: "geral", rotulo: "Geral" },
  { id: "orcamento", rotulo: "Orçamento" },
  { id: "mudanca", rotulo: "Mudanças" },
  { id: "guincho", rotulo: "Guincho" },
];

export const duvidas: { pergunta: string; resposta: string; categoria: CategoriaDuvida }[] = [
  {
    categoria: "geral",
    pergunta: "Vocês atendem à noite e nos fins de semana?",
    resposta:
      "Sim. O atendimento é 24 horas, todos os dias — inclusive à noite, sábados, domingos e feriados.",
  },
  {
    categoria: "geral",
    pergunta: "Quais regiões vocês atendem?",
    resposta:
      "Brasília e todo o Distrito Federal, com base em Santa Maria. Também fazemos transporte interestadual para qualquer estado do Brasil.",
  },
  {
    categoria: "orcamento",
    pergunta: "Como peço um orçamento?",
    resposta:
      "Pelo formulário de orçamento do site (leva cerca de 1 minuto) ou diretamente pelo WhatsApp (61) 99217-6508. O formulário organiza as informações e monta a mensagem para você.",
  },
  {
    categoria: "orcamento",
    pergunta: "Quanto custa um frete ou uma mudança?",
    resposta:
      "O valor depende da distância, do volume, do tipo de carga, do acesso aos imóveis e do horário. Por isso cada orçamento é feito caso a caso. Quanto mais detalhes você informar, mais rápido e preciso é o retorno.",
  },
  {
    categoria: "orcamento",
    pergunta: "Preciso fazer cadastro para pedir orçamento?",
    resposta: "Não. Basta informar seu nome e um número de WhatsApp para retorno.",
  },
  {
    categoria: "orcamento",
    pergunta: "Quais informações ajudam a agilizar o orçamento?",
    resposta:
      "Origem e destino (bairro ou cidade), data desejada, o que será transportado e detalhes de acesso — andar, elevador, escada ou rua estreita. Para cargas especiais, medidas e peso aproximados.",
  },
  {
    categoria: "mudanca",
    pergunta: "Vocês fazem mudanças comerciais?",
    resposta: "Sim. Atendemos mudanças residenciais e comerciais, completas ou parciais.",
  },
  {
    categoria: "mudanca",
    pergunta: "Fazem mudança para outro estado?",
    resposta:
      "Sim. O transporte interestadual leva sua mudança ou carga do DF para qualquer lugar do Brasil. Rota e datas são combinadas no orçamento.",
  },
  {
    categoria: "guincho",
    pergunta: "O guincho atende emergências de madrugada?",
    resposta:
      "Sim, o guincho funciona 24 horas. Informe onde o veículo está, o modelo e a situação (pane, acidente ou transporte programado).",
  },
  {
    categoria: "guincho",
    pergunta: "Vocês transportam veículos para outras cidades?",
    resposta:
      "Sim, além da remoção local, a prancha pode fazer transporte programado de veículos, inclusive entre estados. Consulte pelo orçamento.",
  },
  {
    categoria: "geral",
    pergunta: "Que tipos de carga vocês transportam?",
    resposta:
      "Móveis, eletrodomésticos, mudanças, veículos e cargas especiais — itens grandes ou fora de medida. Conte o que precisa mover e a gente avalia a melhor solução.",
  },
  {
    categoria: "geral",
    pergunta: "Qual é o canal oficial da Bob Log?",
    resposta:
      "O WhatsApp e telefone oficial é (61) 99217-6508. As redes sociais estão sendo atualizadas: desconsidere perfis antigos até que os novos sejam divulgados neste site.",
  },
];
