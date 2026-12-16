# Entrega — BOBLOG · A Journey in Motion (V2)

Redesign completo da experiência visual do protótipo da Boblog Transportes.
Branch: **`claude/cinematic-v2`** · A V1 continua preservada na branch `claude/sweet-brahmagupta-j6dcg9`.
Plano criativo: [`CINEMATIC_DESIGN_PLAN.md`](CINEMATIC_DESIGN_PLAN.md).

![Abertura: original, V1 e V2](docs/screenshots/comparativo-v2/abertura-desktop.jpg)

## 1. O que mudou

A V1 era uma landing page escura com fotos atrás do texto e seções de cards. A V2 é **um só mundo e uma só câmera**: a rolagem funciona como acelerador. O caminhão da Boblog é o protagonista do início ao fim.

| Cena | O que acontece (rolagem com *scrub*: rolar para trás desfaz) |
|---|---|
| **01 · The Arrival** | O caminhão entra pela esquerda à noite, com as rodas girando e o farol piscando. O título monumental "Movemos mais que cargas." sobe por uma máscara, e "BOBLOG" vazado aparece ao fundo. |
| **02 · The Journey Begins** *(palco fixo)* | O título sai de cena, o caminhão recua e diminui, e a faixa do chão sobe. Surge "O que a Boblog move." com três serviços. O céu passa da noite para a aurora. |
| **03 · From Origin to Destination** *(mesmo palco)* | O mundo se move em camadas de parallax: skyline de Brasília, cerrado com ipês e placas reais do percurso (Santa Maria → Plano Piloto → Todo o Brasil). Uma régua mostra o progresso origem → destino. Em seguida, a câmera sobe: um círculo se abre para a **vista aérea do Brasil**, as rotas a partir de Brasília se desenham e um caminhão visto de cima percorre a rota principal. |
| **04 · What We Move** *(palco fixo, trilho horizontal)* | Cinco painéis de serviço, cada um com identidade própria (osso, grafite, ouro, noite, areia). As fotos reais da frota são reveladas por máscara, com tipografia grande e números gigantes em parallax. Cada painel leva aos detalhes e ao orçamento daquele serviço. |
| **05 · Care in Every Detail** *(cena clara)* | "Cada destino. Um compromisso." À esquerda, fixo por CSS, um compartimento de carga em corte. Cada compromisso real da empresa acomoda uma caixa, e no fim uma cinta de amarração se desenha. Logo abaixo, "Quatro paradas até a entrega." mostra o processo real numa estrada que se desenha conforme a rolagem. |
| **06 · Your Next Destination** | "Qual é o seu próximo destino?" é uma frase-formulário: "Preciso de [serviço] saindo de [origem] para [destino] em [data] levando [carga]." Um manifesto de viagem se monta ao lado em tempo real. "Continuar orçamento" salva o rascunho e abre `/orcamento` já na etapa 2, com os campos preenchidos. Também é possível enviar pelo WhatsApp (simulado). |
| **07 · Final** | Rodapé com chamada final, telefone em destaque, navegação, base, redes ("em atualização") e a marca "BOBLOG" monumental se dissolvendo. |

**Rolagem por etapas (snap), a pedido do cliente.** Um toque na rolagem (roda do mouse, gesto, seta ou Page Down) leva até a próxima cena, e para cima volta à anterior. A cena anda até lá com a animação tocando no caminho.

- **Paradas:** abertura → o que a Boblog move → da origem ao destino → mapa do Brasil → abertura dos serviços → cada serviço → compromisso → cada um dos 4 compromissos → como funciona → onde atendemos → orçamento → rodapé.
- **Resposta imediata:** o gesto já dispara a ida à próxima parada, sem esperar a rolagem nativa terminar (GSAP Observer + ScrollToPlugin). A barra de rolagem arrastada encaixa na parada mais próxima.
- **Blocos mais altos que a tela** (painéis de serviço e orçamento no celular) ganham uma parada extra, com o fim do bloco no pé da tela, para nada ser pulado.
- **Não afeta:** a navegação por Tab (o snap se suspende para o foco não ser puxado) nem quem ativa "reduzir movimento" no sistema (rolagem livre).
- **Para testes:** `?semsnap` na URL desliga o snap.
- **Implementação:** `src/components/cinema/snap-cenas.tsx`. Isso substitui a regra original do briefing ("não capture a rolagem") por decisão do cliente.

**Onde atendemos (mapa real), a pedido do cliente.** Entre o compromisso e o orçamento, a home ganhou "Brasília como base. O Brasil como destino.", com um mapa do Google Maps incorporado (sem chave de API e sem custo). O mapa usa a mesma região que o site atual já publica, Total Ville, Santa Maria (bairro e CEP). A quadra continua fora do texto até o proprietário confirmar. O mesmo mapa substituiu a ilustração "em breve" em `/contato` e entrou em `/atendimento`. Componente: `src/components/cinema/cena-onde.tsx`.

**Caminhão redesenhado.** A ilustração lateral (`caminhao-lateral.tsx`) agora é um caminhão baú moderno, com cabine avançada inclinada, defletor de teto, para-brisa e coluna, janela e porta com maçaneta, retrovisor com braço, para-choque, farol envolvente com pisca, caixa de roda, baú de alumínio com trilhos rebitados, colunas e dobradiças, lanternas, paralama das rodas duplas, para-barro, tanque com cintas e rodas de aço maiores. Continua sendo ilustração, não foto da frota.

Também mudaram:

- **Cabeçalho flutuante em cápsulas sólidas.** Fica legível sobre qualquer cena, clara ou escura.
- **Design system substituído.** Paleta noite/osso/ouro com contraste medido, Barlow Condensed (inclusive itálico) + Manrope, sem chanfros, botões retos e sem bordas decorativas. As páginas internas herdam os novos tokens.

## 2. Tecnologias

| Item | Uso | Licença |
|---|---|---|
| Next.js 16.5 · React 19 · TypeScript · Tailwind 4 | Base mantida | MIT |
| **GSAP 3.15 + ScrollTrigger + MotionPathPlugin + @gsap/react** | Pin, scrub, timelines, parallax, clip-path, trilho horizontal (`containerAnimation`), desenho de rotas SVG, caminhão seguindo a rota | Licença Standard da GSAP: gratuita, inclusive para uso comercial e com todos os plugins |
| CSS (`position: sticky`, `@keyframes`, máscaras) | Cena 05, entrada da abertura sem depender de JS | — |
| pngjs (só desenvolvimento) | Leitura das capturas no teste de contraste | MIT |

**Não usados, por decisão:**

- **Lenis.** O `scrub` do GSAP já suaviza o movimento. Manter a rolagem nativa respeita o brief ("não capture a rolagem") e o teclado/leitores de tela.
- **Three.js.** Não há modelos 3D licenciados da frota. Um 3D genérico pioraria o desempenho sem ganho real.

**Skills/plugins.** Não havia skill de *frontend design* nem de motion disponível nesta sessão. As skills de terceiros não foram instaladas, porque exigiriam sua autorização. A automação de navegador foi feita com o Playwright já instalado no ambiente.

## 3. Assets e origens

| Asset | Origem | Observação |
|---|---|---|
| Caminhão baú em vista lateral (rodas, farol e lanternas separados) | **Ilustração SVG original** feita no projeto | Declarada como ilustração (`aria-label`), **não** como foto da frota. Leva o logo e o telefone reais. |
| Skyline de Brasília (Catedral, Esplanada, Congresso, Torre de TV, Ponte JK), cerrado com ipês, placas de estrada | SVG original | Gerado por código, com sementes fixas |
| Caminhão em vista aérea | SVG original | — |
| Contorno do Brasil e posição das capitais | Natural Earth via `johan/world.geo.json` | Domínio público (Unlicense) |
| Compartimento de carga com caixas | SVG original | — |
| Fotos dos veículos (furgão Fiorino, baú HR, prancha Iveco, carroceria HR) | **Do próprio cliente** (site atual) | Únicas fotos usadas, e só onde aparecem como foto, com a legenda "Foto da frota Bob Log" |
| Logo | Do cliente | — |
| Fontes Barlow Condensed e Manrope | Google Fonts via `next/font` (servidas pelo site) | SIL OFL |

Nenhuma imagem de banco, nenhuma imagem gerada por IA e nenhum placeholder. As fotos do cliente são de baixa resolução (≤ 1200 px) e foram cortadas de panfletos. Por isso não ocupam tela cheia: a abertura usa a ilustração.

## 4. Testes

| Teste | Resultado |
|---|---|
| `scripts/qa.mjs` contra a **exportação estática** servida em `/exemplo-site/` (igual ao Pages) | **63/63** (orçamento em 5 etapas no desktop e no celular, cena 06 → rascunho → orçamento, cena 04 → orçamento do serviço, menu, filtros, verificador, dúvidas, contato, links, redes antigas) |
| **`scripts/contraste.mjs`** (novo): em 61 posições de rolagem por resolução, deixa todo texto transparente, fotografa só o fundo e mede o **pior** contraste sob cada trecho, considerando máscaras, recortes e camadas fixas | 1920×1080, 1440×900 e 390×844: **nenhuma falha**. 768×1024: um único quadro em movimento (o círculo da vista aérea passando por cima do lettering do caminhão), nenhum texto parado sobre fundo ruim |
| Teclado: 45 paradas de Tab pela home | 45/45 visíveis, opacas e descobertas. Focar um link de outra cena leva a cena até ele |
| `prefers-reduced-motion` | Sem palco fixo e sem animação. As cenas viram sequência estática completa, sem overflow |
| Overflow horizontal | 0 nas quatro resoluções e em 360×640 |
| Lint · TypeScript · `next build` · build do Pages | Sem erros |
| Lighthouse (exportação com gzip, como no Pages) | Desktop: Performance 89 · Acessibilidade 100 · Boas práticas 100. Celular: 75 · 100 · 100. SEO 66 é intencional (`noindex` da demo) |
| LCP real medido (celular emulado: 1,6 Mbps, 150 ms, CPU 4×) | FCP 1,38 s · **LCP 1,55 s** (o Lighthouse simula 4,5 s porque supõe que a pintura espera o JS, o que não acontece) |

Capturas da sequência inteira: `docs/screenshots/v2/v2-{1920,1440,768,390}-NNN.jpg` (NNN = % da rolagem).
Comparativos: `docs/screenshots/comparativo-v2/`.

### Ciclos de refinamento (o que as capturas revelaram e foi corrigido)

1. **Composição e estrutura.**
   - Um `transform` deixado pela animação de página quebrava o *pin*, e o palco rolava embora.
   - O título da abertura sumia porque a entrada e o *scrub* disputavam a mesma propriedade.
   - Os títulos "Da origem…" e "Do DF…" ficavam presos abaixo da máscara.
   - A navegação desktop vazava no celular (a camada da classe `.capsula`).
   - A cena 02 deixava o céu vazio: ganhou título monumental.
   - A faixa de demonstração quebrava em duas linhas no tablet.
2. **Contraste durante a animação** (a partir do script).
   - Ao pular direto para o meio da página, o título reaparecia sobre o caminhão: animações separadas em invólucros.
   - No celular, a lista de serviços aparecia antes da faixa do chão subir.
   - Os textos dos compromissos deixaram de ter *fade*: ficam sempre 100% legíveis.
3. **Acessibilidade e interação.**
   - Conteúdo a revelar usava `visibility: hidden` e sumia do teclado: agora a revelação é só por opacidade.
   - Foco por teclado move a cena até o link.
   - Links invisíveis não recebem clique.
   - Clique de mouse não move a cena sob o ponteiro.
4. **Celular e desempenho.**
   - No celular, o caminhão encostava na lista: a subida agora é calculada pela posição real da lista, e em telas baixas a linha de apoio some nessa cena.
   - O título da abertura passou a entrar por CSS (LCP sem esperar o JS).
   - Ícone de 161 KB → 22 KB.

## 5. Limitações

- **Imagens.** Não há fotografia publicitária da frota nem fotos de carregamento ou embalagem. A cena 05 usa ilustração em vez de fotos humanas, para não usar banco de imagens nem inventar cenas da empresa. Com uma sessão de fotos (caminhão de perfil em fundo limpo, equipe embalando, carregamento), as ilustrações podem ser trocadas por recortes reais em camadas sem mudar a animação.
- **Desempenho no celular.** É bom em uso real (LCP 1,5 s), mas o Lighthouse simulado fica em 75 por causa do JS do React e do GSAP. A V1 tinha 97–100.
- **Avisos do modo de desenvolvimento.** `/servicos/[slug]` mostra um aviso de "instant navigation" no `next dev`, que já existia na V1. Não afeta o build nem o site publicado.
- **O formato do campo de data** segue o idioma do navegador (dd/mm/aaaa em pt-BR).
- **Ambiente do GitHub Pages.** Não consegui confirmar pela API se o ambiente `github-pages` aceita publicar da branch `claude/cinematic-v2`: o proxy bloqueia esse endpoint. Ver a seção 6.

## 6. Publicação

O workflow `.github/workflows/pages.yml` publica no push para `main`, `claude/sweet-brahmagupta-j6dcg9` ou `claude/cinematic-v2`, além de execução manual.

- **Publicar a V2:** basta o push desta branch. O site em `https://scorpion-bits-account.github.io/exemplo-site/` passa a mostrar a V2.
- **Se o deploy for recusado por regra do ambiente:** em *Settings → Environments → github-pages → Deployment branches*, adicione `claude/cinematic-v2`. Ou rode o workflow manualmente (*Actions → Deploy GitHub Pages → Run workflow*) escolhendo a branch.
- **Voltar para a V1:** rode o workflow manualmente na branch `claude/sweet-brahmagupta-j6dcg9`.

Comandos locais:

```bash
npm run dev
```
```bash
BASE_URL=http://localhost:3000 npm run qa
```
```bash
BASE_URL=http://localhost:3000 npm run contraste -- "/?semsnap" 1440x900 60
```

## 7. Critério final — respostas honestas

| Pergunta | Resposta |
|---|---|
| Impacto nos primeiros 5 segundos? | **Sim.** O caminhão entra na tela com rodas, farol e título monumental, sem foto escurecida nem caixa centralizada. |
| Experiência memorável? | **Sim.** A troca da estrada pela vista aérea com a rota desenhada e o caminhão visto de cima é o momento-assinatura. |
| A rolagem controla a narrativa? | **Sim.** Cenas 01–03 e 04 são *scrub* puro (avança e volta). A 05 é ligada à rolagem sem prendê-la. |
| Imagens com qualidade publicitária? | **Parcialmente.** As ilustrações são consistentes e nítidas em qualquer tela, mas as fotos reais do cliente são amadoras e de baixa resolução. É o principal ponto a evoluir, com uma sessão de fotos. |
| Textos perfeitamente legíveis? | **Sim, e medido:** script de contraste em 61 posições por resolução. Texto sempre sobre fundo sólido ou céu escuro controlado. |
| Personalizado para uma transportadora? | **Sim.** Brasília, Santa Maria, placas verdes, régua origem→destino, manifesto de viagem, compartimento de carga. |
| Fácil navegar e pedir orçamento? | **Sim.** CTA fixo no cabeçalho e na barra do celular, botão "Orçar" em cada serviço, frase-formulário que continua no fluxo de 5 etapas. |
| Significativamente superior à V1? | **Sim** em impacto, narrativa e legibilidade. Inferior só no Lighthouse simulado de celular. |
| Mobile bem construído? | **Sim.** As mesmas cenas foram recompostas, não encolhidas: título em 2 linhas, lista calculada, painéis empilhados, compartimento animado na própria tela, barra de orçamento fixa. Testado em 390×844 e 360×640. |
