import { arquivo } from "@/lib/caminho";

/**
 * SERVIÇOS — baseados exclusivamente no conteúdo do site atual.
 * Nenhum serviço novo foi criado. "Noite & finais de semana", que no site atual
 * aparece como serviço, virou atributo de atendimento (vale para todos).
 */

export type CategoriaServico = "na-cidade" | "mudanca" | "veiculos" | "longa-distancia";

export const categorias: { id: CategoriaServico; rotulo: string }[] = [
  { id: "na-cidade", rotulo: "Na cidade" },
  { id: "mudanca", rotulo: "Mudança" },
  { id: "veiculos", rotulo: "Veículos" },
  { id: "longa-distancia", rotulo: "Longa distância" },
];

export type CampoOpcoes = { rotulo: string; opcoes: string[] };

export type Servico = {
  slug: string;
  numero: string;
  nome: string;
  nomeCurto: string;
  categorias: CategoriaServico[];
  chamada: string;
  resumo: string;
  descricao: string[];
  idealPara: string[];
  imagem: { src: string; alt: string } | null;
  /** Configuração do formulário de orçamento para este serviço */
  formulario: {
    precisaDestino: boolean;
    rotuloOrigem: string;
    rotuloDestino: string;
    rotuloData: string;
    permiteUrgente: boolean;
    carga: CampoOpcoes;
    extra?: CampoOpcoes;
    dicaDetalhes: string;
  };
  mensagemWhatsApp: string;
};

export const servicos: Servico[] = [
  {
    slug: "fretes-e-carretos",
    numero: "01",
    nome: "Fretes & carretos",
    nomeCurto: "Frete",
    categorias: ["na-cidade"],
    chamada: "Do móvel avulso à carga maior.",
    resumo:
      "Da entrega de um móvel a cargas maiores. Retirada e entrega com rapidez, no horário que der certo pra você.",
    descricao: [
      "Comprou um móvel e a loja não entrega? Precisa levar eletrodomésticos para outro endereço ou retirar volumes de um depósito? O frete da Bob Log resolve o trajeto de ponta a ponta.",
      "A retirada é combinada no horário mais conveniente para você — inclusive à noite e nos fins de semana.",
    ],
    idealPara: [
      "Móveis e eletrodomésticos avulsos",
      "Retirada de compras em lojas",
      "Caixas, volumes e materiais",
      "Entregas no mesmo dia, conforme disponibilidade",
    ],
    imagem: {
      src: arquivo("/images/veiculo-furgao-fiorino.webp"),
      alt: "Furgão branco da Bob Log usado em fretes e carretos rápidos pela cidade",
    },
    formulario: {
      precisaDestino: true,
      rotuloOrigem: "Endereço de retirada",
      rotuloDestino: "Endereço de entrega",
      rotuloData: "Data desejada",
      permiteUrgente: true,
      carga: {
        rotulo: "O que vai ser transportado?",
        opcoes: ["Um ou poucos móveis", "Eletrodomésticos", "Caixas e volumes", "Compra de loja", "Material de obra", "Outro"],
      },
      dicaDetalhes: "Ex.: geladeira duplex e máquina de lavar; retirada no 3º andar, com elevador.",
    },
    mensagemWhatsApp: "Olá, vim pelo site e quero um orçamento de frete.",
  },
  {
    slug: "mudancas-sob-medida",
    numero: "02",
    nome: "Mudanças sob medida",
    nomeCurto: "Mudança",
    categorias: ["mudanca"],
    chamada: "Planejada do seu jeito.",
    resumo:
      "Residenciais e comerciais, planejadas do seu jeito. Cuidamos de cada item para tudo chegar inteiro no destino.",
    descricao: [
      "Toda mudança é diferente. Por isso o planejamento começa pelo que você precisa: quantidade de itens, acesso aos imóveis, horários e cuidados especiais.",
      "Atendemos mudanças residenciais e comerciais, completas ou parciais, em Brasília, em todo o DF e para outros estados.",
    ],
    idealPara: [
      "Apartamentos, casas e quitinetes",
      "Escritórios e pontos comerciais",
      "Mudanças parciais (só alguns itens)",
      "Mudanças fora do horário comercial",
    ],
    imagem: {
      src: arquivo("/images/veiculo-bau-hr.webp"),
      alt: "Caminhão baú fechado da Bob Log, que protege a mudança do sol e da chuva",
    },
    formulario: {
      precisaDestino: true,
      rotuloOrigem: "Endereço atual",
      rotuloDestino: "Novo endereço",
      rotuloData: "Data da mudança",
      permiteUrgente: false,
      carga: {
        rotulo: "Tipo de mudança",
        opcoes: ["Apartamento", "Casa", "Quitinete / estúdio", "Escritório / comercial", "Mudança parcial"],
      },
      dicaDetalhes: "Ex.: 2 quartos, sem elevador na origem; sofá retrátil e guarda-roupa de 6 portas.",
    },
    mensagemWhatsApp: "Olá, vim pelo site e quero um orçamento de mudança.",
  },
  {
    slug: "guincho-24h",
    numero: "03",
    nome: "Guincho 24 horas",
    nomeCurto: "Guincho",
    categorias: ["veiculos"],
    chamada: "Dia, noite e fim de semana.",
    resumo:
      "Precisou remover um veículo? A prancha atende dia e noite, inclusive nos finais de semana.",
    descricao: [
      "Pane, acidente ou transporte programado: o guincho da Bob Log atende 24 horas, todos os dias.",
      "Ao pedir, informe onde o veículo está, o tipo de veículo e a situação. Isso agiliza o atendimento e a escolha do equipamento.",
    ],
    idealPara: [
      "Veículo com pane ou que não liga",
      "Remoção após acidente",
      "Transporte programado de veículos",
      "Atendimento à noite e em feriados",
    ],
    imagem: {
      src: arquivo("/images/veiculo-prancha-iveco.webp"),
      alt: "Caminhão prancha da Bob Log para guincho e transporte de veículos",
    },
    formulario: {
      precisaDestino: true,
      rotuloOrigem: "Onde o veículo está",
      rotuloDestino: "Para onde levar",
      rotuloData: "Quando",
      permiteUrgente: true,
      carga: {
        rotulo: "Tipo de veículo",
        opcoes: ["Carro de passeio", "SUV / caminhonete", "Utilitário", "Moto", "Outro"],
      },
      extra: {
        rotulo: "Situação do veículo",
        opcoes: ["Pane / não liga", "Após acidente", "Transporte programado", "Outro"],
      },
      dicaDetalhes: "Ex.: Gol 2015, rodas travadas; está em estacionamento de subsolo.",
    },
    mensagemWhatsApp: "Olá, vim pelo site e preciso de guincho.",
  },
  {
    slug: "transporte-interestadual",
    numero: "04",
    nome: "Transporte interestadual",
    nomeCurto: "Interestadual",
    categorias: ["longa-distancia", "mudanca"],
    chamada: "Do DF para qualquer estado.",
    resumo:
      "Vai mudar de cidade ou de estado? Levamos sua carga com segurança do DF para qualquer lugar do Brasil.",
    descricao: [
      "Mudanças e cargas para fora do Distrito Federal são planejadas com antecedência: rota, data de retirada e previsão de entrega são combinadas no orçamento.",
      "Informe a cidade e o estado de destino e uma descrição do que será transportado.",
    ],
    idealPara: [
      "Mudança para outro estado",
      "Envio de móveis para familiares",
      "Cargas comerciais de longa distância",
      "Transporte de veículos entre estados",
    ],
    imagem: null,
    formulario: {
      precisaDestino: true,
      rotuloOrigem: "Cidade de origem",
      rotuloDestino: "Cidade e estado de destino",
      rotuloData: "Data desejada de retirada",
      permiteUrgente: false,
      carga: {
        rotulo: "O que vai ser transportado?",
        opcoes: ["Mudança completa", "Mudança parcial", "Carga comercial", "Veículo", "Outro"],
      },
      dicaDetalhes: "Ex.: mudança de apartamento de 2 quartos para Goiânia-GO.",
    },
    mensagemWhatsApp: "Olá, vim pelo site e quero um orçamento de transporte interestadual.",
  },
  {
    slug: "cargas-especiais",
    numero: "05",
    nome: "Cargas especiais",
    nomeCurto: "Carga especial",
    categorias: ["na-cidade", "longa-distancia"],
    chamada: "Grande, pesado ou fora de medida.",
    resumo:
      "Itens grandes ou fora de medida. Conte o que precisa mover e a gente encontra a solução.",
    descricao: [
      "Nem toda carga cabe em uma categoria. Equipamentos, peças grandes e itens fora de medida pedem avaliação caso a caso.",
      "Descreva o item com medidas aproximadas e, se possível, envie fotos pelo WhatsApp depois do orçamento.",
    ],
    idealPara: [
      "Itens grandes ou pesados",
      "Peças fora de medida",
      "Equipamentos",
      "Cargas que exigem carroceria aberta",
    ],
    imagem: {
      src: arquivo("/images/veiculo-carroceria-hr.webp"),
      alt: "Caminhão de carroceria aberta da Bob Log para cargas grandes e fora de medida",
    },
    formulario: {
      precisaDestino: true,
      rotuloOrigem: "Local de retirada",
      rotuloDestino: "Local de entrega",
      rotuloData: "Data desejada",
      permiteUrgente: false,
      carga: {
        rotulo: "Tipo de carga",
        opcoes: ["Item grande ou pesado", "Fora de medida", "Equipamento", "Outro"],
      },
      dicaDetalhes: "Ex.: balcão de 3 m × 0,8 m, cerca de 200 kg; acesso por portão lateral.",
    },
    mensagemWhatsApp: "Olá, vim pelo site e quero um orçamento para carga especial.",
  },
];

export const servicoPorSlug = (slug: string | null | undefined) =>
  servicos.find((s) => s.slug === slug) ?? null;
