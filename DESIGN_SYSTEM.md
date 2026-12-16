> **V2 (branch `claude/cinematic-v2`):** este documento descreve o sistema da V1. A V2 substituiu paleta, tipografia e componentes. Os tokens vigentes estão em `src/app/globals.css` (`@theme`) e a justificativa, com os contrastes medidos, em [`CINEMATIC_DESIGN_PLAN.md`](CINEMATIC_DESIGN_PLAN.md). Resumo: noite `#080808` · carvão `#101010` · grafite `#1B1B1A` · osso `#F5F3EE` · metal `#A1A1A1` · ouro `#E8B54A` (só destaque) · ouro-escuro `#7A5812` (texto dourado sobre claro); Barlow Condensed 600–800 + itálico 800 para display, Manrope para texto; botões retos (raio 2 px), sem chanfros; cabeçalho em cápsulas sólidas.

# Design System — Boblog · "Sinal & Asfalto"

Direção **Industrial Premium**, derivada do próprio logotipo da Boblog: hexágono preto, amarelo de sinalização e faixas de estrada. A ideia central é que **o site se comporte como sinalização rodoviária**: contraste alto, leitura instantânea e informação objetiva.

Os tokens ficam em `src/app/globals.css` (bloco `@theme` do Tailwind v4 + CSS variables). **Nenhuma cor ou fonte é definida fora desse arquivo.**

---

## 1. Direção artística

| Princípio | Como aparece |
|---|---|
| **Asfalto** | Fundos quase pretos e grafite, com textura de ruído sutil. Mesmo universo do fundo do logotipo |
| **Sinal** | Um único acento: o amarelo do logotipo (`#FCC844`), usado **somente** em ação, destaque e estado ativo. Não é decoração |
| **Faixa de rodagem** | Linhas tracejadas (marcação de pista) como divisores e como "rota" no fluxo de orçamento e no "Como funciona" |
| **Chanfro** | Cantos cortados em 45°, vindos do hexágono do logotipo, no lugar de cantos arredondados. É a assinatura visual |
| **Placa** | Tipografia condensada em caixa-alta para títulos, como em placas e na lateral de caminhões |
| **Prancheta** | Rótulos em fonte mono ("SERVIÇO 02 / 05", "ETAPA 3 DE 5"), lembrando ficha de carga e manifesto de transporte |

Fundos claros (`osso`) existem para dar respiro editorial: o site alterna seções escuras e claras, mas **abre e fecha no escuro**.

---

## 2. Paleta

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `asfalto-950` | `#0B0B0C` | Fundo principal escuro | — |
| `asfalto-900` | `#131315` | Superfícies escuras | — |
| `asfalto-800` | `#1C1C1F` | Cards e campos no escuro | — |
| `asfalto-700` | `#2A2A2E` | Bordas no escuro | — |
| `asfalto-600` | `#3B3B40` | Bordas em foco/hover no escuro | — |
| `concreto-300` | `#A8A59E` | Texto secundário no escuro | 8,0:1 sobre 950 ✅ |
| `concreto-600` | `#5C5A55` | Texto secundário no claro | 6,0:1 sobre osso-100 ✅ |
| `osso-50` | `#FAF9F6` | Texto principal no escuro / fundo claro | — |
| `osso-100` | `#F2EFE8` | Fundo de seções claras | — |
| `osso-200` | `#E4DFD4` | Bordas no claro | — |
| `sinal-400` | `#FCC844` | **Acento da marca**: botões primários, destaques | 12,6:1 com texto `asfalto-950` ✅ |
| `sinal-300` | `#FDD772` | Hover do botão primário | — |
| `sinal-700` | `#7D5A0B` | Amarelo como **texto** sobre fundo claro | 5,5:1 sobre osso-100 ✅ |
| `whats` | `#0E7C3E` | Somente o botão flutuante do WhatsApp | 5,3:1 com branco ✅ |
| `alerta` | `#F2555A` | Erros de formulário (no escuro) | 5,5:1 sobre 900 ✅ |
| `ok` | `#4CC38A` | Sucesso | — |

**Regras**
- O amarelo nunca aparece em grandes áreas de fundo, exceto na faixa de CTA final (área de "sinal").
- O verde do WhatsApp fica restrito ao botão flutuante e ao simulador. Nos demais botões, o WhatsApp usa o estilo neutro com ícone, para não brigar com o amarelo.
- Gradientes: apenas escurecimento de fotos (preto → transparente). Nenhum gradiente colorido.

---

## 3. Tipografia

| Papel | Família | Pesos | Justificativa |
|---|---|---|---|
| Display / títulos | **Barlow Condensed** | 600, 700, 800 | Inspirada em sinalização rodoviária e coerente com o lettering condensado do logotipo |
| Texto | **Manrope** | 400, 500, 600, 700 | Humanista, muito legível em telas pequenas e com boa acentuação em português |
| Rótulos técnicos | **JetBrains Mono** | 500 | Efeito de "prancheta/manifesto" em números, etapas e códigos de protocolo |

As três fontes estão sob licença SIL OFL 1.1, são servidas localmente pelo `next/font` (sem requisição ao Google em produção) e usam `display: swap`.

### Escala (fluida)

| Token | Tamanho | Altura de linha | Uso |
|---|---|---|---|
| `display-xl` | `clamp(3.4rem, 8.6vw, 8.75rem)` | 0.86 | H1 da home |
| `display-l` | `clamp(2.75rem, 6vw, 5.5rem)` | 0.9 | H1 das páginas internas |
| `h2` | `clamp(2.25rem, 4.4vw, 4rem)` | 0.95 | Títulos de seção |
| `h3` | `clamp(1.5rem, 2.2vw, 2rem)` | 1.05 | Subtítulos e itens |
| `lead` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | 1.55 | Parágrafo de abertura |
| `body` | `1rem` | 1.65 | Texto corrido |
| `small` | `0.875rem` | 1.5 | Notas |
| `label` | `0.75rem` mono, `letter-spacing: .14em`, caixa-alta | 1.2 | Rótulos |

Títulos display usam caixa-alta com `letter-spacing: -0.01em`. Textos corridos ficam com no máximo **68 caracteres** por linha.

---

## 4. Espaçamento, grid e larguras

- **Base de 4 px.** Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160.
- **Seções:** `padding-block: clamp(72px, 11vw, 160px)`.
- **Container:** `max-width: 1320px`, `padding-inline: clamp(20px, 4vw, 48px)`.
- **Grid:** 12 colunas no desktop, 6 no tablet e 4 no mobile; gap de `clamp(16px, 2vw, 32px)`.
- **Texto:** `max-width: 68ch`.

## 5. Bordas, chanfros e sombras

- **Raio:** `2px` (padrão) e `999px` apenas em indicadores circulares. **Não usamos cards arredondados.**
- **Chanfro** (`.chamfer`, `.chamfer-sm`): `clip-path` com corte de 14 px ou 8 px no canto superior direito e no inferior esquerdo. Aplicado em botões primários, fotos e cards de destaque.
- **Bordas:** 1 px `asfalto-700` no escuro e `osso-200` no claro.
- **Sombras:** praticamente ausentes. Profundidade vem de **camadas de cor**, não de sombras. A exceção é o menu mobile e os modais (`0 30px 80px -20px rgb(0 0 0 / .6)`).

## 6. Botões

| Variante | Visual | Uso |
|---|---|---|
| `primary` | Fundo `sinal-400`, texto `asfalto-950`, chanfro, seta que avança 4 px no hover | Ação principal (1 por bloco) |
| `secondary` | Borda `asfalto-600` (escuro) / `asfalto-950` (claro), fundo transparente | Ação alternativa |
| `whatsapp` | Como `secondary`, com ícone do WhatsApp | Canal direto |
| `ghost` | Só texto com sublinhado animado | Links de navegação inline |

Altura mínima de **48 px** (alvo de toque). Estados: hover (clarear/deslocar seta), `:focus-visible` (anel amarelo de 2 px com offset de 3 px), `:active` (`scale(.98)`) e `disabled` (opacidade .45, `cursor: not-allowed`).

## 7. Formulários

- Campo: fundo `asfalto-800`, borda `asfalto-700` e borda inferior de 2 px que vira **amarela** no foco ("linha de pista").
- Label sempre visível acima do campo, nunca apenas placeholder.
- Erro: texto em `alerta` abaixo do campo, `aria-invalid` e `aria-describedby`. A validação acontece ao avançar a etapa, não a cada tecla.
- Telefone com máscara brasileira `(61) 9XXXX-XXXX`; data em `dd/mm/aaaa` via `<input type="date">` nativo (melhor experiência no mobile).
- Seleção de serviço: cartões-rádio grandes (`role="radiogroup"`), navegáveis por teclado.

## 8. Iconografia

- **Lucide**, traço de 1,5 px, tamanhos de 18/20/24 px. Ícones sempre **acompanham texto**, nunca o substituem.
- Ícone do WhatsApp: SVG oficial simplificado, só para identificar o canal.
- Elementos gráficos próprios: tracejado de pista, setas de rota, faixa zebrada (usada no máximo uma vez por página) e mapa esquemático do DF.

## 9. Estados interativos

| Estado | Regra |
|---|---|
| Hover | Mudança de cor ou deslocamento ≤ 4 px em 160–240 ms. Nada de "pulo" |
| Foco | Anel amarelo visível em **todos** os elementos interativos (`:focus-visible`) |
| Ativo/selecionado | Borda amarela + marcador ■ amarelo; `aria-pressed`/`aria-checked` |
| Carregando | Barra de progresso em "pista" com tracejado em movimento (respeita reduced motion) |
| Sucesso | Ícone de check que se desenha + protocolo em fonte mono |

## 10. Breakpoints (mobile-first)

| Nome | Largura | Mudanças principais |
|---|---|---|
| base | < 640 | 1 coluna, barra de ação fixa inferior, menu em tela cheia |
| `sm` | ≥ 640 | Grades de 2 colunas |
| `md` | ≥ 768 | Tablet: hero em 2 linhas, serviços em lista com miniatura |
| `lg` | ≥ 1024 | Navegação completa no cabeçalho; some a barra inferior |
| `xl` | ≥ 1280 | Hero em composição assimétrica de 12 colunas |
| `2xl` | ≥ 1536 | Apenas aumento de respiro; o container é limitado a 1320 px |

## 11. Animação

| Token | Valor | Uso |
|---|---|---|
| `--dur-1` | 160 ms | Hover, foco |
| `--dur-2` | 240 ms | Menus, troca de estado |
| `--dur-3` | 420 ms | Entrada de seções, troca de etapa |
| `--dur-4` | 700 ms | Desenho de rotas (SVG) |
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | Entradas |
| `--ease-io` | `cubic-bezier(.7,0,.2,1)` | Transições de página e etapa |

**Regras**
1. Toda animação tem propósito: orientar (entrada), confirmar (feedback) ou mostrar progresso (rota).
2. **Sem loops contínuos**, exceto o ponto "24h" (pulso lento de 2,4 s) e a barra de processamento.
3. O conteúdo **nunca depende de JavaScript para ficar visível**: a classe `.js-reveal` só é aplicada quando o JS está ativo.
4. `prefers-reduced-motion: reduce` desliga translações, desenhos de rota e transições de página; mantém apenas fades curtos.
5. Somente `transform` e `opacity` são animados, para manter 60 fps em aparelhos modestos.

## 12. Acessibilidade

- Contraste mínimo de 4,5:1 para texto e 3:1 para elementos gráficos (ver tabela de paleta).
- "Pular para o conteúdo" como primeiro elemento focável.
- Hierarquia de títulos sem saltos (um `h1` por página).
- Menu mobile com `aria-expanded`, foco preso, `Esc` para fechar e `inert` no fundo.
- Modais com `<dialog>` nativo: foco gerenciado e `Esc` para fechar.
- Formulário com `aria-live` para erros e para a troca de etapa.
- Alvos de toque com no mínimo 44×44 px.
- `lang="pt-BR"`, textos alternativos descritivos e imagens decorativas com `alt=""`.

## 13. Diretrizes para fotografias

1. **Somente fotos reais da Boblog** ou fotos genéricas **sem veículos** (estrada, caixas, mãos). Nunca mostrar veículo que não seja da empresa.
2. **Sem texto gravado** na foto. Telefone e slogans são HTML.
3. Tratamento: leve dessaturação, escurecimento de 25–55% para sobrepor texto e granulação sutil, para unificar fotos de origens diferentes.
4. Placas de veículos sempre ocultas. Os recortes atuais já trazem as placas desfocadas no original.
5. Cada foto declara no `alt` o que mostra **e** o serviço relacionado.
6. Fotos de veículos ficam vinculadas ao sinalizador `exibirFotosVeiculos` em `src/data/empresa.ts`. Se a frota mudar, basta desligar ou trocar o arquivo.
7. **Recomendação ao cliente:** uma sessão fotográfica curta (veículo atual, equipe com EPI, embalagem de mudança, prancha em operação noturna) é o investimento de maior impacto visual para a versão final.
