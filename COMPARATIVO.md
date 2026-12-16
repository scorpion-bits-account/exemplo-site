# Comparativo — site atual × nova versão

> Medições feitas em **15/12/2026**, no mesmo ambiente (Chromium headless, Lighthouse com perfil padrão móvel e desktop).
> Capturas completas: `docs/screenshots/antes/` e `docs/screenshots/depois/` (6 resoluções por página).

## 1. Primeira dobra

### Computador (1440 × 900)
![Antes e depois no computador](docs/screenshots/comparativo/desktop-1440.png)

### Celular (390 × 844)
![Antes e depois no celular](docs/screenshots/comparativo/mobile-390.png)

**O que muda na primeira tela**

| | Site atual | Nova versão |
|---|---|---|
| Menu no computador | Oculto (só aparece o botão ☰), em todas as larguras | Visível: Serviços, Onde atendemos, Dúvidas, Contato |
| Botão de orçamento no cabeçalho | Oculto | Sempre visível |
| Altura do cabeçalho | ~390 px (logotipo de 270 px) | ~72 px |
| Título em 1280 × 720 | Começa em ~487 px; botão de orçamento abaixo da dobra | Título, texto e os dois botões acima da dobra |
| Escolha de serviço | Não há na primeira tela | 5 atalhos que já abrem o orçamento no serviço certo |
| Celular | Logotipo ocupa ~1/4 da tela; botão flutuante do WhatsApp cobre o texto "24 horas" | Cabeçalho compacto; barra fixa com WhatsApp + "Pedir orçamento" |
| Imagens | Panfletos com texto e telefone gravados | Fotos limpas (recortes das fotos do cliente) |

## 2. Estrutura e conteúdo

| Critério | Site atual | Nova versão |
|---|---|---|
| Páginas indexáveis | 1 | 12 |
| Página por serviço | Não | Sim, 5 páginas com ficha, "ideal para" e dúvidas |
| Pedido de orçamento | Botão abre o WhatsApp com "Olá, quero um orçamento" | Fluxo em 5 etapas com validação, revisão editável, protocolo e mensagem completa para o WhatsApp |
| Rascunho do pedido | — | Salvo automaticamente no aparelho; "Continuamos de onde você parou" |
| Área de atendimento | Texto | Página própria + verificador de região (35 RAs do DF e 27 UFs) |
| Dúvidas frequentes | — | 12 respostas com busca e filtro |
| Seção de frota | Lista 3 veículos específicos | Removida; fotos ilustram serviços |
| Redes sociais | Links para contas sem acesso | Desativadas até os novos perfis serem confirmados |
| Endereço | Residencial completo + mapa | Só "Base em Santa Maria — DF" + área atendida |
| Dados estruturados | `MovingCompany` com endereço completo e redes antigas | `MovingCompany` sem rua, com catálogo de serviços, `FAQPage`, `BreadcrumbList` |
| Domínio / canonical | `vercel.app` | Configurável; pronto para `www.boblogtransportes.com.br` |
| Sitemap | 1 URL | 12 URLs |
| Manifest | 404 | Presente |
| Configuração | Textos no HTML + CMS próprio | Arquivos de dados centralizados (`src/data/`) |

## 3. Lighthouse

O site atual **já tinha boas notas técnicas**. A nova versão mantém esse nível e acrescenta 11 páginas e um fluxo interativo completo.

| Página / perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| **Atual** — início, celular | 98 | 100 | 100 | 100 | 1,9 s | 0 |
| **Atual** — início, desktop | 98 | 100 | 100 | 100 | 1,1 s | 0 |
| **Nova (produção)** — início, celular | 99 | 100 | 100 | 100 | 0,9 s | 0 |
| **Nova (produção)** — início, desktop | 100 | 100 | 100 | 100 | 0,3 s | 0 |
| **Nova (produção)** — orçamento, celular | 99 | 100 | 100 | 100 | 1,3 s | 0 |
| **Nova (produção)** — guincho 24h, celular | 97 | 100 | 100 | 100 | 2,6 s | 0 |
| Nova (**demonstração**) — início, celular | 97 | 100 | 100 | **69** | 0,9 s | 0 |

- "Produção" = build com `NEXT_PUBLIC_MODO_DEMO=false`, rodando localmente (`next start`). Os números da hospedagem real podem variar.
- **SEO 69 na demonstração é intencional:** a única auditoria reprovada é `is-crawlable` ("Page is blocked from indexing"), porque a demo tem `noindex` e `robots.txt` com `Disallow: /` para não ser indexada. Em modo produção, o SEO é 100.
- O LCP de 2,6 s na página do guincho (celular, rede 4G simulada) vem da foto grande. Fica dentro da faixa "boa" do Google (≤ 2,5 s) por pouco ou levemente acima, conforme a execução. Uma foto nova, mais leve e com melhor enquadramento, deve reduzir esse tempo.
- O bloqueio de JavaScript (TBT) no celular ficou entre 70 e 190 ms, mais que o site atual (90 ms), por causa das interações (orçamento, animações). Ainda dentro do recomendado (< 200 ms).

## 4. Resumo

| | Atual | Nova |
|---|---|---|
| Encontrar o orçamento | Difícil no computador (menu e CTA ocultos) | Visível em toda página |
| Qualidade do pedido recebido | "Olá, quero um orçamento" | Serviço, origem, destino, data, tipo de carga, observações, nome, WhatsApp e protocolo |
| Imagem transmitida | Anúncio / panfleto | Empresa de transporte organizada |
| Presença no Google | Sem estrutura para crescer | 12 páginas, dados estruturados e plano de Perfil da Empresa |
| Risco de informação errada | Frota, redes antigas, endereço residencial | Dados centralizados; itens não confirmados ficam ocultos |


---

## V2 — "A Journey in Motion"

![Abertura no desktop: original, V1 e V2](docs/screenshots/comparativo-v2/abertura-desktop.jpg)
![Abertura no celular: original, V1 e V2](docs/screenshots/comparativo-v2/abertura-mobile.jpg)
![V2, cenas 02 e 03](docs/screenshots/comparativo-v2/v2-cenas-01-03.jpg)
![V2, cenas 04 a 06](docs/screenshots/comparativo-v2/v2-cenas-04-06.jpg)

| | V1 | V2 |
|---|---|---|
| Abertura | Foto da frota escurecida + título + seletor de serviços | Caminhão ilustrado entrando em cena, título monumental, mundo em camadas |
| Narrativa | Seções independentes com *fade-in* | Uma câmera contínua: estrada → Brasília → vista aérea do Brasil → serviços → compromisso → orçamento |
| Serviços | Grade de cards | Trilho horizontal fixo, um painel com identidade própria por serviço |
| Orçamento na home | Botões | Frase-formulário com manifesto ao vivo, que continua no fluxo de 5 etapas |
| Contraste | Medido em estado final | Medido **durante a rolagem**, 61 posições por resolução |
| Lighthouse celular (Performance) | 97–100 | 75 (simulado) · LCP real 1,55 s |
