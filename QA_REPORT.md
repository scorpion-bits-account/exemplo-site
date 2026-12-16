# QA — V2 "A Journey in Motion"

Resumo (detalhes em [`ENTREGA_V2.md`](ENTREGA_V2.md), seção 4):

- **Funcional:** `scripts/qa.mjs` 63/63 contra a exportação estática em `/exemplo-site/`, incluindo os novos fluxos da home (cena 06 → rascunho → orçamento; cena 04 → orçamento do serviço).
- **Contraste durante a animação:** `scripts/contraste.mjs` mede o pior contraste de cada trecho de texto visível em 61 posições de rolagem, com o texto removido da captura do fundo e considerando máscaras, recortes e camadas fixas.
- **Teclado:** 45/45 paradas de Tab visíveis. O foco leva as cenas fixas até o link.
- **Movimento reduzido:** sequência estática completa, sem palco fixo.
- **Overflow:** 0 em 1920×1080, 1440×900, 768×1024, 390×844 e 360×640.
- **Lighthouse** (com gzip): desktop 89/100/100, celular 75/100/100 (Performance/Acessibilidade/Boas práticas). SEO 66 por causa do `noindex` da demo. LCP real no celular emulado: 1,55 s.
- **Ciclos de refinamento:** quatro (composição; contraste em movimento; acessibilidade e interação; celular e desempenho). Ver ENTREGA_V2.md.

---

# QA — V1 (histórico)

# Relatório de QA — demonstração Bob Log Transportes

> Testes executados em **15/12/2026** sobre o **build de produção** (`next build` + `next start`), Chromium headless (Playwright), localidade `pt-BR`, fuso `America/Sao_Paulo`.
> Todos os números abaixo foram medidos; nada foi estimado.

## 1. Resumo

| Verificação | Resultado |
|---|---|
| Build de produção (Next.js 16.5, Turbopack) | ✅ Sem erros; 22 rotas estáticas geradas |
| TypeScript | ✅ Sem erros (verificado no build) |
| ESLint (`npx eslint src scripts`) | ✅ 0 erros, 0 avisos |
| Testes funcionais (`node scripts/qa.mjs`) | ✅ **57/57 aprovados** |
| Capturas em 6 resoluções × 10 rotas | ✅ **Rolagem horizontal: 0 px em todas as 60 combinações** |
| Erros de console | ✅ Nenhum (após a geração das imagens "depois" usadas em `/apresentacao`) |
| Links internos | ✅ 18 links únicos verificados, nenhum quebrado |
| Links para redes antigas | ✅ Nenhum |
| Lighthouse produção (início, celular) | ✅ 99 / 100 / 100 / 100 |
| Indexação da demo | ✅ Bloqueada (`noindex`, `robots.txt Disallow: /`, `X-Robots-Tag`) |

## 2. Testes funcionais (`scripts/qa.mjs`)

Executados em **desktop (1440×900)** e **celular (390×844)** onde indicado. Capturas em `docs/screenshots/depois/fluxos/`.

### Orçamento: fluxo completo (16 verificações × 2 dispositivos)
1. Etapa 1 exige escolher serviço
2. Avança para a etapa 2
3. Etapa 2 mostra erros nos campos obrigatórios
4. Etapa 3 valida nome, WhatsApp e consentimento (LGPD)
5. Máscara de telefone `(61) 98888-7777`
6. Revisão mostra todos os dados
7. "Editar" volta à etapa 2 com os dados preservados
8. Edição refletida na revisão
9. Protocolo gerado no formato `BL-AAAAMMDD-XXXX`
10. Aviso de demonstração na confirmação
11. Simulador de WhatsApp abre
12. Mensagem contém o protocolo
13. Esc fecha o simulador
14. Histórico da demonstração mostra o pedido (`/apresentacao`)
15. "Restaurar demonstração" limpa o histórico
16. Nenhum erro de JavaScript durante o fluxo

### Demais fluxos (25 verificações)
- Atalho do topo leva ao orçamento com **guincho pré-selecionado**; guincho oferece "Agora / urgente"
- **Rascunho** recuperado após recarregar a página; aviso exibido; "Começar do zero" reinicia
- **Menu móvel:** abre, fecha com Esc, link navega e fecha o menu
- **Catálogo:** filtro "Veículos" → 1 serviço; "Longa distância" → 2
- **Foto ampliada** abre em modal
- **Verificador de região:** RA do DF → atendida; estado → interestadual; termo desconhecido → orientação
- **Dúvidas:** busca filtra; busca sem resultado mostra estado vazio; filtro de categoria; acordeão abre
- **Contato:** validação; abre simulador com a mensagem
- Nenhum link para as redes antigas; links internos sem quebra
- `robots.txt` bloqueia tudo na demo; meta `noindex`; página inicial com um único `h1`

## 3. Ciclos de revisão visual

Script: `node scripts/capturas.mjs <saída> <rotas> [resoluções]`. Ele captura a dobra e a página inteira, mede a rolagem horizontal e registra erros de console e respostas ≥ 400.

Resoluções: **1920×1080, 1440×900, 1280×720, 768×1024, 390×844, 360×800**.
Rotas: `/`, `/servicos`, `/servicos/guincho-24h`, `/servicos/transporte-interestadual`, `/orcamento`, `/atendimento`, `/duvidas`, `/contato`, `/privacidade`, `/apresentacao`.

| Ciclo | Escopo | Problemas encontrados | Correção |
|---|---|---|---|
| **1** | Todas as rotas em 1440×900 e 390×844 | Texto ilegível sobre foto clara na prévia de serviços · mapa da rota interestadual encolhido (letterbox) · rascunho vazio sendo salvo · aninhamento quebrado no topo após reordenar os CTAs | Gradiente reforçado · `viewBox`/`preserveAspectRatio` adaptativos · salvar só com serviço escolhido · JSX corrigido |
| **2** | Início e interestadual em 1440, 1280×720 e 390; fluxos | **Menu móvel com altura 0** (o `backdrop-filter` do cabeçalho cria um bloco de contenção para `position: fixed`) · menu atrás da barra inferior · CTAs abaixo da dobra em 1280×720 | Painel movido para fora do `<header>` · `z-index` acima da barra · topo reorganizado (CTAs antes do seletor) |
| **3** | Todas as rotas nas **6 resoluções** + Lighthouse | Em 360 px, os rótulos das etapas do orçamento se juntavam ("TRANSPORTECONTATO") · `<dl>` inválido na ficha do serviço (Lighthouse a11y 93) · `div` dentro de `<ol>` no indicador de etapas · `priority` do `next/image` obsoleto no Next 16 · campo de data aparecendo em formato americano nos testes | Abaixo de 640 px só o rótulo da etapa atual fica visível (os demais continuam para leitores de tela) · `dl > div > dt + dd` · linhas decorativas fora da lista · `preload` / `loading="eager"` · contexto do teste em `pt-BR` |

Após o ciclo 3: rolagem horizontal 0 em todas as 60 combinações; 57/57 testes; acessibilidade 100.

## 4. Lighthouse

Executado com Lighthouse (CLI) sobre `next start` local. "Celular" = perfil padrão (Moto G, 4G lenta simulada); "Desktop" = `--preset=desktop`.

### Modo produção (`NEXT_PUBLIC_MODO_DEMO=false`)
| Página | Perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | Celular | 99 | 100 | 100 | 100 | 0,9 s | 0 | 150 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0,3 s | 0 | 10 ms |
| `/orcamento` | Celular | 99 | 100 | 100 | 100 | 1,3 s | 0 | 90 ms |
| `/orcamento` | Desktop | 100 | 100 | 100 | 100 | 0,2 s | 0 | 10 ms |
| `/servicos/guincho-24h` | Celular | 97 | 100 | 100 | 100 | 2,6 s | 0 | 70 ms |
| `/servicos/guincho-24h` | Desktop | 100 | 100 | 100 | 100 | 0,6 s | 0 | 10 ms |

**Metas do projeto (≥ 90 / ≥ 95 / ≥ 95 / ≥ 95): todas atingidas.**

### Modo demonstração (padrão)
| Página | Perfil | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|---|
| `/` | Celular | 97 | 100 | 100 | **69** |
| `/` | Desktop | 100 | 100 | 100 | **69** |
| `/orcamento` | Celular | 98 | 100 | 100 | **69** |
| `/servicos/guincho-24h` | Celular | 96 | 100 | 100 | **69** |

**Diferença de SEO causada pelo `noindex`:** a única auditoria de SEO reprovada na demo é `is-crawlable` ("Page is blocked from indexing"). É o comportamento desejado, porque a demonstração não pode ser indexada.

### Site atual, para referência
Celular 98 / 100 / 100 / 100 (LCP 1,9 s) · Desktop 98 / 100 / 100 / 100 (LCP 1,1 s).

## 5. Checklist dos critérios de qualidade

| Critério | Situação |
|---|---|
| Desktop, tablet e celular | ✅ 6 resoluções |
| Todos os links | ✅ Internos verificados; externos: só `wa.me`/`tel:` (simulados na demo) |
| Formulário de orçamento | ✅ 32 verificações |
| Integração com WhatsApp | ✅ Simulada na demo (nenhuma mensagem é enviada). Em produção, abre `wa.me/5561992176508?text=…`; formato da URL verificado no código, **não testado com envio real**, por regra do projeto |
| Acessibilidade | ✅ Lighthouse 100; teclado, foco, Esc, `aria-*`, `prefers-reduced-motion` |
| Desempenho | ✅ ver seção 4 |
| Erros de console | ✅ 0 |
| Problemas de layout | ✅ 0 rolagem horizontal; revisão visual em 3 ciclos |
| Build de produção | ✅ |
| Informações comerciais | ✅ Apenas dados do site atual; itens não confirmados ocultos (`PENDENCIAS_CLIENTE.md`) |

## 6. Limitações conhecidas

- **Testes automatizados apenas em Chromium.** Safari (iOS) e Firefox não foram testados nesta etapa. Recomenda-se testar em um iPhone real antes da publicação.
- **Leitores de tela:** estrutura validada por Lighthouse/axe e revisão de código, **sem teste manual** com NVDA/VoiceOver.
- **Lighthouse local:** medido em `localhost`; a hospedagem real (CDN, compressão, distância) pode alterar os números.
- **Foto da prancha Iveco** tem resolução modesta (recorte de panfleto); LCP de 2,6 s no celular na página do guincho. Uma foto nova deve melhorar.
- **`og:image` aponta para o domínio definitivo** (`NEXT_PUBLIC_SITE_URL`). Para compartilhar a prévia em aplicativos com miniatura, publique a demo com `NEXT_PUBLIC_SITE_URL` igual à URL da prévia.
- O **CMS `/admin`** do site atual não foi reproduzido (sem acesso). A demo usa arquivos de dados.
- Os dados de pedidos ficam apenas no `localStorage` do navegador do visitante.

## 7. Versão estática (GitHub Pages)

Exportação com `GITHUB_PAGES=true`, servida localmente em `/exemplo-site/` (como no Pages):
- ✅ Build sem erros, 19 páginas estáticas
- ✅ `node scripts/qa.mjs` → **56/56** (o teste de `robots.txt` não se aplica em subpasta)
- ✅ 5 rotas × 2 resoluções (1440×900, 390×844): rolagem horizontal 0, nenhum erro de console, imagens carregando com o prefixo

## 8. Como repetir

```bash
npm run build && npx next start -p 3000
```
```bash
node scripts/qa.mjs
```
```bash
node scripts/capturas.mjs docs/screenshots/depois /,/servicos,/orcamento
```
