# Pesquisa de design — referências de mercado

**Data:** 15/12/2026. As capturas foram feitas com Playwright (1440×900) e estão em [`docs/screenshots/referencias/`](docs/screenshots/referencias/).

## Escopo e limitações (transparência)

- Os sites de curadoria **Awwwards, Land-book, Lapa Ninja, Landingfolio, SiteInspire e Behance** não puderam ser navegados de forma automatizada neste ambiente: a busca automatizada em bancos de imagens/curadoria foi bloqueada pela política de rede. Por isso, a pesquisa priorizou **sites reais de empresas do segmento**, que é o que a diretriz pede como critério principal ("empresas que apresentam seus serviços com clareza, transmitem credibilidade e facilitam o orçamento").
- Maersk, DHL e UPS foram testados, mas não carregaram (timeout/download) e ficaram fora da análise.
- Bibliotecas de componentes (21st.dev, Aceternity, Magic UI, shadcn/ui, React Bits, Relume) foram avaliadas como **padrões de referência**. Nenhum componente de terceiros foi copiado: tudo foi escrito do zero sob a identidade Boblog, o que elimina questões de licença (ver seção final).

---

## Referências analisadas (9)

### 1. Two Men and a Truck — https://twomenandatruck.com/
![](docs/screenshots/referencias/twomen.jpg)
- **Interessante:** foto real do caminhão no hero, título em caixa-alta condensada e itálica, botão "Free Quote" amarelo no cabeçalho e no hero.
- **Estrutura:** hero, números, serviços, localizador de unidades e orçamento.
- **Tipografia:** condensada pesada para títulos e sans neutra para textos.
- **Conversão:** CTA amarela repetida e localizador de unidade.
- **Inspira a Boblog:** amarelo como cor de ação, tipografia condensada de sinalização e foto do veículo real.
- **Evitar:** números grandes ("11 million moves") sem base. **Não inventaremos estatísticas.**

### 2. Mayflower — https://www.mayflower.com/
![](docs/screenshots/referencias/mayflower.jpg)
- **Interessante:** fotografia humana (pessoas carregando caixas) e título serifado itálico que passa tradição.
- **Conversão:** "Get a Quote" no cabeçalho e no hero; cards de serviços com fotos.
- **Inspira:** clareza de "o que fazemos + um botão".
- **Evitar:** selo de "100 anos" e excesso de navegação secundária.

### 3. Granero (BR) — https://www.granero.com.br/
![](docs/screenshots/referencias/granero.jpg)
- **Interessante:** pergunta direta no hero ("Qual a mudança para hoje?") e WhatsApp flutuante.
- **Estrutura:** mudança residencial, comercial, internacional e storage.
- **Inspira:** **perguntar ao visitante o que ele precisa** logo no início. Adotamos isso no seletor "O que você precisa mover?".
- **Evitar:** azul corporativo saturado e banners de carrossel.

### 4. Lalamove Brasil — https://www.lalamove.com/pt-br/
![](docs/screenshots/referencias/lalamove.jpg)
- **Interessante:** segmentação imediata de público ("Para empresas / Para você / Seja motorista").
- **Inspira:** caminhos de entrada por **necessidade** (frete, mudança, guincho).
- **Evitar:** ilustrações 3D genéricas e layout de app/SaaS.

### 5. Fretebras — https://www.fretebras.com.br/
![](docs/screenshots/referencias/fretebras.jpg)
- **Interessante:** formulário visível no hero e título grande e objetivo.
- **Inspira:** formulário de entrada curto, logo no início.
- **Evitar:** é um marketplace e a linguagem é de plataforma, não de prestador de serviço.

### 6. Flexport — https://www.flexport.com/
![](docs/screenshots/referencias/flexport.jpg)
- **Interessante:** composição editorial, fundo fotográfico com tratamento e tipografia leve com muito espaço.
- **Inspira:** **tratamento de foto escuro e editorial** e espaçamento generoso.
- **Evitar:** discurso de "AI", dashboard de software e paleta azul. A Boblog **não é SaaS**.

### 7. Loggi — https://www.loggi.com/
![](docs/screenshots/referencias/loggi.jpg)
- **Interessante:** modal de alerta antifraude. Bom exemplo de **comunicar canais oficiais**.
- **Inspira:** como a Boblog perdeu as redes antigas, o site deve listar **apenas os canais oficiais confirmados** (página Contato).
- **Evitar:** modal bloqueando o conteúdo na primeira visita.

### 8. JSL — https://www.jsl.com.br/
![](docs/screenshots/referencias/jsl.jpg)
- **Constatação:** o CSS não carregou na captura e o site apareceu como HTML cru. Isso mostra a importância de **degradar com elegância**.
- **Inspira:** tagline curta ("Entender para atender") e menu por tipo de serviço.

### 9. AAA (assistência rodoviária) — https://www.aaa.com/
![](docs/screenshots/referencias/aaa.jpg)
- **Interessante:** botão **"Roadside" vermelho fixo no cabeçalho**, um atalho para emergência.
- **Inspira:** o **guincho 24h** é um serviço de urgência e merece um acesso rápido próprio (página dedicada e ligação direta).

---

## Síntese: o que levar para a Boblog

| Padrão | Fonte | Aplicação na Boblog |
|---|---|---|
| CTA de orçamento sempre visível | Two Men, Mayflower | Botão "Pedir orçamento" fixo no cabeçalho e barra inferior no mobile |
| Pergunta ao visitante no hero | Granero, Fretebras | Seletor "O que você precisa mover?" que leva direto ao orçamento |
| Atalho de urgência | AAA | Guincho 24h com página própria e botão de ligar |
| Fotografia real e tratada | Two Men, Flexport | Fotos reais do cliente, recortadas e sem textos de panfleto |
| Tipografia condensada de sinalização | Two Men | Barlow Condensed, que conversa com placas rodoviárias e com o logotipo |
| Canais oficiais explícitos | Loggi | Página de contato com "canais oficiais" e redes "em atualização" |

## O que evitar (consolidado)

- Estatísticas, anos de mercado, quantidade de clientes ou veículos **sem confirmação**.
- Depoimentos e avaliações fictícias.
- Visual de SaaS (gradientes azul/roxo, dashboards, "AI").
- Carrosséis automáticos e animações contínuas.
- Grades de cards idênticos em todas as seções.

## Licenças

- **Fotografias:** apenas as fotos do próprio site da Boblog (material do cliente), recortadas para remover o texto dos panfletos. **Nenhuma imagem de banco ou gerada por IA** foi usada para representar veículos.
- **Fontes:** Barlow Condensed, Manrope e JetBrains Mono, todas sob **SIL Open Font License 1.1** (uso comercial permitido), servidas localmente via `next/font`.
- **Ícones:** Lucide (licença ISC). O ícone do WhatsApp é um SVG simples da marca, usado apenas para identificar o canal.
- **Componentes:** escritos do zero, sem código copiado de 21st.dev, Aceternity, Magic UI ou React Bits.
