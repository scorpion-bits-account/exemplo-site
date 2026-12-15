# Pendências com o cliente — antes da publicação definitiva

> Nada abaixo foi inventado na demonstração: cada item ou está **oculto/desativado** no código até ser confirmado, ou repete o que já está no site atual e precisa só de validação.
> Onde houver, a coluna **"Onde muda"** indica o arquivo ou a chave que atualiza o site inteiro.

## 🔴 Obrigatórias (bloqueiam a publicação)

| # | Pergunta ao proprietário | Por que importa | Situação na demo | Onde muda |
|---|---|---|---|---|
| 1 | **Grafia oficial da marca:** "Bob Log", "BOBLOG" ou "Boblog"? | O logotipo diz "BOBLOG" e os textos dizem "Bob Log". O Google exige nome idêntico ao usado no mundo real (achado M1). | Usa "Bob Log Transportes", como nos textos do site atual | `empresa.nome`, `empresa.nomeCurto` |
| 2 | O WhatsApp **(61) 99217-6508** continua sendo o número oficial e atende 24h? | É o canal principal de conversão | Usado em todo o site | `empresa.contato` |
| 3 | O atendimento é mesmo **24 horas, todos os dias**, para **os três serviços** (frete, mudança e guincho)? Ou só o guincho? | O horário vai para o site, o JSON-LD e o Perfil do Google, e não pode ser enganoso | Repete o site atual: "24 horas, todos os dias" | `empresa.horario` |
| 4 | O endereço **Quadra 106, Total Ville Santa Maria** é residencial? Há algum local que **atenda o público** (pátio, garagem, escritório)? | Define se o Perfil do Google será de **área de atendimento** (endereço oculto) | **Endereço completo oculto**; só aparece "Base em Santa Maria — DF" | `empresa.localizacao.exibirEnderecoCompleto`, `.confirmado` |
| 5 | Quais **regiões do DF e do Entorno (GO)** atende de fato? Há alguma que **não** atende? | Áreas do Perfil do Google e respostas do verificador de região | Todas as 35 RAs aparecem como atendidas | `src/data/regioes.ts` |
| 6 | Os **5 serviços** estão corretos? (fretes e carretos, mudanças sob medida, guincho 24h, transporte interestadual, cargas especiais) Algum deixou de ser oferecido com a redução da frota? | Não prometer serviço indisponível | Os 5 vêm do site atual | `src/data/servicos.ts` |
| 7 | **Quais veículos continuam operando?** (prancha Iveco, baú HR, carroceria HR, Fiorino) | As fotos ilustram os serviços; não podem mostrar veículo vendido | Fotos usadas como ilustração do serviço, **sem lista de frota nem quantidade** | `servicos.ts` (campo `imagem`) ou `empresa.exibirFotosVeiculos` |
| 8 | **Transporte interestadual:** para quais destinos, com qual veículo? Leva veículos de terceiros (prancha) entre estados? | Hoje o site diz "para todo o Brasil" | Repete o site atual; FAQ menciona transporte programado de veículos entre estados | `servicos.ts`, `duvidas.ts` |
| 9 | Contrato com quem fez o site atual: **quem é dono** do domínio, da conta Vercel, do repositório e do painel `/admin`? Existe o **prazo de seis meses**? | Define se podemos fazer redirecionamentos e quando migrar (ver `DOMINIO_E_HOSPEDAGEM.md` §5) | — | — |
| 10 | Autoriza registrar `boblogtransportes.com.br` **no CPF/CNPJ do proprietário**? | Domínio em nome do cliente | Nada registrado | — |

## 🟠 Importantes (podem ser publicadas depois)

| # | Pergunta | Situação na demo | Onde muda |
|---|---|---|---|
| 11 | **CNPJ** e razão social (para o rodapé e a política de privacidade) | Não exibido | rodapé / `privacidade/page.tsx` |
| 12 | **Novos perfis** de Instagram e Facebook (quando existirem) | Ícones desativados com "Redes sociais em atualização". **Nenhum link para as contas antigas.** | `empresa.redes.instagram.url`, `.facebook.url` |
| 13 | Já existe **Perfil da Empresa no Google**? Com qual conta? | Não localizado na pesquisa; nada exibido | `empresa.google.perfilUrl` |
| 14 | **E-mail** comercial | Não exibido (`null`) | `empresa.contato.email` |
| 15 | O responsável **Júnior Clemente** (citado no JSON-LD do site atual) quer aparecer no site? Com foto? | Não exibido | — |
| 16 | **Formas de pagamento** (Pix, cartão, à vista, sinal) | **Não mencionado** em lugar nenhum | `duvidas.ts` |
| 17 | Oferece **embalagem, desmontagem e montagem de móveis, ajudantes**? | **Não mencionado**; o formulário de mudança tem só um campo livre "Informações complementares" | `servicos.ts` (`extra`, `dicaDetalhes`) |
| 18 | Há **seguro de carga** ou cobertura em caso de dano? | **Não mencionado** (nenhuma garantia prometida) | `duvidas.ts` |
| 19 | **Prazo médio de resposta** a um pedido de orçamento | Texto genérico "retorna pelo WhatsApp com valor e disponibilidade", sem prazo | `fluxo-orcamento.tsx` |
| 20 | Atende **mudança comercial** (escritório, loja)? | FAQ diz que sim, com base nas opções do site atual. Confirmar. | `duvidas.ts`, `servicos.ts` |
| 21 | Limites das **cargas especiais** (peso, dimensões, tipos recusados) | Texto genérico "itens grandes ou fora de medida" | `servicos.ts` |

## 🟡 Materiais

| # | Pedido | Uso |
|---|---|---|
| 22 | **Fotos novas, sem texto**, em boa resolução: veículos atuais, equipe trabalhando, carga protegida, guincho em operação (com autorização de quem aparece) | Substituir os recortes dos panfletos. A foto da prancha Iveco usada no topo tem resolução modesta. |
| 23 | Logotipo em **vetor** (SVG, AI ou PDF) | Nitidez em telas grandes e na impressão; hoje usamos o PNG do site atual |
| 24 | Acesso de leitura ao **Search Console / Analytics**, se existirem | Medir o antes e depois |
| 25 | Exemplos reais de pedidos (sem dados pessoais) | Ajustar perguntas e opções do formulário de orçamento |

## Quando receber as respostas

1. Atualizar `src/data/empresa.ts`, `servicos.ts`, `regioes.ts` e `duvidas.ts`.
2. Marcar `localizacao.confirmado: true` e revisar `exibirEnderecoCompleto`.
3. Publicar com `NEXT_PUBLIC_MODO_DEMO=false` e `NEXT_PUBLIC_SITE_URL=https://www.boblogtransportes.com.br` (ver `README.md`).
4. Validar o JSON-LD no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results).
