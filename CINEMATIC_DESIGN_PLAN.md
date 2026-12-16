# BOBLOG — A JOURNEY IN MOTION

> **Status:** implementado na branch `claude/cinematic-v2`. Resultados, testes, desvios do plano e limitações estão em [`ENTREGA_V2.md`](ENTREGA_V2.md). Desvio principal: a cena 05 usa ilustração (compartimento de carga) em vez de fotos humanas, porque não há fotos reais de embalagem e carregamento e o brief proíbe inventá-las.
### Plano de direção criativa · Cinematic Web Experience V2

> Branch: `claude/cinematic-v2` (a versão anterior fica preservada em `claude/sweet-brahmagupta-j6dcg9`).
> Data: 16/12/2026.

---

## 1. Diagnóstico da V1

Auditoria feita com capturas da versão publicada (GitHub Pages) e das capturas de QA em `docs/screenshots/depois/`.

| Problema | Onde | Por que acontece |
|---|---|---|
| Texto escuro ou cinza sobre foto escura | Prévia da lista de serviços (início), cartões com foto | Texto posicionado sobre a imagem, contando só com um gradiente |
| "Cara de landing page" | Início inteiro | Sequência de seções empilhadas (hero → lista → passos → diferenciais → área → dúvidas → CTA), todas com a mesma entrada (fade/subida) |
| Recortes geométricos arbitrários | Botões, fotos e painéis com cantos chanfrados (`clip-path`) | Ornamento repetido em todo elemento, sem função |
| Hero sem protagonista | Foto da prancha (810 px, recorte de panfleto) num painel à direita | Asset de baixa resolução; o veículo não domina a cena |
| Tipografia "rótulo" em excesso | JetBrains Mono em dezenas de rótulos | Terceira família, pequena e de baixo peso |
| Mapas esquemáticos genéricos | Área de atendimento | Diagrama de pontos e linhas sem narrativa |

**O que se reaproveita:** dados centralizados (`src/data`), fluxo de orçamento (5 etapas, rascunho, protocolo, simulador do WhatsApp), páginas por serviço, verificador de região, dúvidas, SEO/JSON-LD, modo demonstração, exportação para o GitHub Pages, scripts de QA.

---

## 2. Referências analisadas (capturas em várias posições de rolagem)

| Referência | Lição aplicada |
|---|---|
| **Loadline** (avivashishta.com/lab/freight) e o estudo técnico | **Um mundo, uma câmera.** Máquinas como **cortes laterais planos**, com rodas separadas que giram pela distância percorrida. A faixa do chão sobe para virar fundo de conteúdo. Palavra-fantasma gigante atrás do veículo. Troca para a vista aérea. O autor resume: "gere as máquinas como recortes laterais, não como filmes". |
| **Atlas** | Cenas fixadas durante a rolagem, fotografia grande e editorial, alternância de cenas claras e escuras |
| **Porsche Motorsport** | Tipografia monumental em fundo escuro; o veículo como herói; navegação mínima |
| Scout Motors / Lando Norris | Personalidade e velocidade: itálico, movimento, contraste forte |

Não copiamos layouts, marcas, código nem imagens de nenhuma referência.

---

## 3. Conceito

**A rolagem é o acelerador.** O visitante acompanha **um único caminhão Boblog** do primeiro ao último frame: ele chega na madrugada, acende os faróis, parte pela estrada do cerrado ao amanhecer, cruza o Brasil na vista aérea, é carregado com cuidado e termina perguntando "qual é o seu próximo destino?".

Princípios:
1. **Continuidade:** o mesmo veículo e o mesmo chão atravessam todas as cenas. Nada some com fade para dar lugar a outro caminhão.
2. **Scroll = tempo:** timelines com `scrub`. Rolar para trás desfaz o movimento.
3. **Texto em zona segura:** todo texto fica sobre área sólida (céu escuro, faixa do chão, painel); nunca sobre foto ou ilustração com variação de tom.
4. **Honestidade:** a ilustração é declarada como ilustração. As fotos reais da frota são apresentadas como fotos reais. Nenhum número ou diferencial inventado.

---

## 4. Storyboard da página inicial

| Cena | Altura (desktop) | Composição | Movimento (scrub) |
|---|---|---|---|
| **01 — The Arrival** | 100vh, início da sequência fixada | Madrugada. Céu quase preto e horizonte com o skyline de Brasília em silhueta (Congresso, Torre de TV). Palavra-fantasma **BOBLOG** gigante atrás do caminhão. Caminhão baú branco com faixa dourada, de perfil, faróis acesos com cone de luz, reflexo no asfalto. Título "Movemos mais que cargas." no alto à esquerda, subtítulo, CTA, indicador de rolagem. | Entrada: o caminhão chega da esquerda, os faróis acendem e o título se revela linha a linha (só no carregamento) |
| **02 — The Journey Begins** | +150vh, fixada | Continuação da mesma cena | O título sai por máscara; o caminhão anda (rodas giram), a câmera recua (escala ~0,8); a palavra-fantasma desliza em paralaxe; **a faixa do chão sobe** e revela "Transportamos o que importa para você." e os 3 atendimentos; o horizonte ganha um brilho de amanhecer |
| **03 — From Origin to Destination** | +350vh, fixada | Vista lateral: o caminhão fica parado na tela e o **mundo se move**. Camadas: céu (madrugada → amanhecer → dia dourado), skyline de Brasília ao longe, cerrado com **ipês amarelos** (o dourado da marca vem da natureza do DF), postes e placas, estrada com faixas. No topo, uma régua de rota ORIGEM → DESTINO preenchida pelo progresso. | Paralaxe em 5 camadas, rodas pela distância, placas passando ("Santa Maria · DF", "Brasília", "BR · Todo o Brasil"). No fim, a **câmera sobe**: máscara circular abre a vista aérea, o mapa do Brasil com rotas saindo do DF desenhadas por `stroke-dashoffset` e o caminhão visto de cima seguindo a rota (MotionPath). Título "Da origem ao destino." |
| **04 — What We Move** | 5 × 100vw em rolagem horizontal, fixada | Cada serviço é um quadro de cinema: número gigante, nome monumental, foto real em grande formato (revelada por `clip-path`), texto sobre fundo sólido, "Ver serviço" e "Pedir orçamento". Cada serviço tem uma cor de fundo própria dentro do sistema. | Trilha horizontal guiada pela rolagem; cada foto abre por máscara e se move em paralaxe dentro do quadro |
| **05 — Care in Every Detail** | +200vh, fixada, **cena clara** | Corte lateral do baú (vista "raio X"), caixas de papelão ilustradas, "FRÁGIL", manta, fita. Título "Cada destino. Um compromisso." Os 4 passos reais de "como funciona" e os 4 diferenciais reais. | Cada etapa de rolagem coloca uma caixa no baú (encaixe com leve quique) e acende o passo correspondente; a porta do baú fecha no fim |
| **06 — Your Next Destination** | auto | Fundo noturno, frase interativa grande: "Preciso de [serviço] saindo de [origem] para [destino]". À direita, um **bilhete de viagem** (manifesto) que se preenche ao vivo e desenha a rota entre origem e destino. | Microinterações; o botão leva ao orçamento completo **já preenchido** (rascunho salvo no aparelho) |
| **07 — Final** | auto | Rodapé com wordmark gigante, contato verificado, navegação, estado das redes (em atualização) e aviso de demonstração | — |

---

## 5. Design system (substitui o da V1)

### Cores (tokens semânticos; contraste medido)
| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `noite` | `#080808` | Fundo das cenas noturnas | — |
| `carvao` | `#101010` | Superfícies escuras | — |
| `grafite` | `#1B1B1A` | Painéis sobre fundo escuro | — |
| `osso` | `#F5F3EE` | Texto em fundo escuro; fundo das cenas claras | 18,1:1 sobre `noite` |
| `metal` | `#A1A1A1` | Texto secundário no escuro | 7,8:1 sobre `noite`, 6,7:1 sobre `grafite` |
| `ouro` | `#E8B54A` | **Só destaque:** CTA, rota, ipês, números | 10,6:1 sobre `noite`; texto `carvao` sobre `ouro` 10,1:1 |
| `tinta` | `#101010` | Texto em fundo claro | 17,2:1 sobre `osso` |
| `metal-escuro` | `#5A5853` | Texto secundário no claro | 6,4:1 sobre `osso` |
| `ouro-escuro` | `#7A5812` | Destaque textual no claro | 5,9:1 sobre `osso` |

Regras: o ouro nunca é usado como texto corrido em fundo claro; fundo de texto longo é sempre sólido; títulos sobre ilustração ficam em zona de céu escuro ou na faixa do chão.

### Tipografia (2 famílias)
- **Barlow Condensed** 600/700/800 e **itálico 800**: títulos monumentais, números, rótulos curtos. O itálico expressa velocidade, como na publicidade automotiva.
- **Manrope** 400/500/600/700: textos, botões, formulários.
- A JetBrains Mono sai do projeto. Rótulos passam a usar Manrope em versalete espaçado, no mínimo 12 px.
- Escala: display `clamp(3.5rem, 11vw, 12rem)`; corpo nunca abaixo de 16 px; texto secundário no mínimo 14 px.

### Forma
- Sem chanfros. Cantos retos ou raio de 2 px; botões com seta que desliza no hover e preenchimento por varredura.
- Sem cards em grade na página inicial. Divisores de 1 px só onde organizam.

---

## 6. Planejamento de assets

| Asset | Origem | Observação |
|---|---|---|
| Caminhão baú de perfil (carroceria, cabine, chassi) | **Ilustração vetorial (SVG) criada para o projeto** | Elevação lateral plana, como recomenda o estudo da Loadline. Nítida em qualquer resolução; iluminação controlada por gradientes. Declarada como ilustração conceitual, **não** como foto da frota. |
| Rodas (dianteira e traseira dupla) | SVG, camadas separadas | Giram pela distância percorrida |
| Faróis, cone de luz, reflexo, sombra | SVG + gradientes | Profundidade e separação do fundo |
| Caminhão em vista aérea | SVG | Cena da rota no mapa |
| Skyline de Brasília (Congresso, Torre de TV) | SVG de silhueta criado para o projeto | Silhuetas genéricas de arquitetura pública |
| Cerrado, ipês amarelos, postes, placas, estrada | SVG | Camadas de paralaxe |
| Mapa do Brasil | SVG já existente no projeto (traçado próprio) | Rotas com `stroke-dashoffset` |
| Caixas, fita, manta, "FRÁGIL" | SVG | Cena 05 |
| Fotos dos serviços | **Fotos reais do cliente** (recortes sem texto dos panfletos) | Resolução limitada (até ~1200 px): exibidas no máximo a ~50vw, com tratamento de cor, granulação e moldura sólida |
| Granulação | SVG `feTurbulence` | Textura de filme, sem arquivo externo |

**Por que não fotos de banco ou IA:** as fotos de banco ficaram fora por regra de licença e de fidelidade, e não há ferramenta de geração de imagem disponível neste ambiente. Um caminhão gerado por IA também poderia passar por foto da frota real, o que o briefing proíbe. A ilustração vetorial em camadas é o caminho que o próprio briefing indica quando não há geração de imagem: "imagens em camadas, máscaras CSS, SVG e transformações controladas pelo scroll".

**Recomendação ao cliente:** uma sessão fotográfica curta (perfil lateral do veículo atual em fundo limpo, equipe embalando e carregando) permite trocar a ilustração por fotos recortadas sem refazer a animação.

---

## 7. Estratégia de animação

- **GSAP 3.15 + ScrollTrigger** (licença "Standard no-charge": gratuita, inclusive para uso comercial) + `@gsap/react` (`useGSAP`, com limpeza automática).
- **Timelines com `scrub`** (suavização de 0,6–1 s), `pin` com `anticipatePin`. Rolar para trás desfaz o movimento.
- **MotionPathPlugin** para o caminhão na rota aérea; `stroke-dashoffset` para desenhar as rotas.
- **Rodas:** rotação = distância ÷ raio.
- **Só `transform` e `opacity`** nos elementos em movimento (camada da GPU); `will-change` só durante as cenas fixadas.
- **Lenis não será usado:** o `scrub` do ScrollTrigger já suaviza o movimento, e a rolagem nativa continua intacta (teclado, leitores de tela, âncoras, gestos do celular), como pede o briefing ("não capture ou bloqueie a rolagem natural").
- **Three.js não será usado:** não há modelo 3D do veículo real que justifique, e um ambiente 3D genérico foi descartado no briefing.
- `gsap.matchMedia()` separa três perfis: desktop (≥ 1024 px), celular/tablet e `prefers-reduced-motion`.

## 8. Estratégia para celular e tablet

- A mesma narrativa, com **composições próprias**: caminhão menor e centralizado, título acima e faixa do chão mais alta.
- Cenas fixadas mais curtas; paralaxe com 3 camadas em vez de 5.
- **Serviços em sequência vertical** (cada um em tela cheia, sem rolagem horizontal).
- Barra fixa de ação (WhatsApp + Orçamento) mantida.
- **Movimento reduzido:** nenhuma cena fixada. Cada cena vira uma composição estática completa, com todo o texto visível.

## 9. Garantia de contraste durante as animações

- Texto só em zonas sólidas; a cor de cada zona vem de um token semântico.
- **QA automático de contraste por posição de rolagem:** o script `scripts/contraste.mjs` torna o texto transparente, captura o fundo real em cada posição de rolagem e mede o contraste do texto contra o pixel mais desfavorável do fundo. Critério: ≥ 4,5:1, ou ≥ 3:1 para texto grande.
- Capturas em 1920×1080, 1440×900, 768×1024 e 390×844, com 8 a 12 posições de rolagem por cena.

## 10. Páginas internas

Recebem o novo sistema: cabeçalho de página monumental, cores e tipografia novas, sem chanfros, botões novos. As funcionalidades da V1 continuam (orçamento, verificador, dúvidas, contato, apresentação).

## 11. Compatibilidade

Next.js 16, exportação estática para o GitHub Pages (`basePath`), sem backend. GSAP roda apenas no cliente, sem dependência de servidor.
