# Google Maps, Perfil da Empresa e SEO — Bob Log Transportes

> Pesquisa feita em **15/12/2026**. **Nenhum perfil real foi criado ou alterado.**
> Não prometemos primeira posição no Google nem aprovação imediata do perfil: a verificação e o ranqueamento são decisões do Google.
> Legenda: ✅ verificado · ⚠️ estimativa/recomendação · 🔒 depende do cliente

---

## 1. Situação atual da presença digital

| Canal | Situação | Evidência |
|---|---|---|
| Perfil da Empresa no Google (Maps) | **Não localizado** | ✅ Buscas por "Bob Log Transportes" Brasília, "Boblog Transportes" e pelo telefone "61 99217-6508" não retornaram perfil, diretório ou menção. 🔒 Confirmar com o proprietário, pois o perfil pode existir sem aparecer, por exemplo se ainda não foi verificado. |
| Site atual nos resultados de busca | **Não encontrado** pelo nome nem pelo telefone | ✅ Mesmas buscas. O sitemap tem 1 URL e a canonical aponta para `vercel.app`. |
| Instagram `@boblogtransportes` | Link no site; o proprietário **perdeu o acesso** | ✅ O link redireciona para a tela de login, então não foi possível confirmar se a conta está ativa. |
| Facebook `/boblogtransportes` | Link no site; o proprietário **perdeu o acesso** | ✅ Mesma situação |
| WhatsApp (61) 99217-6508 | Canal principal ✅ | Único canal de conversão ativo |
| Dados estruturados | `MovingCompany` com endereço residencial completo e `sameAs` das redes antigas | ✅ No HTML do site atual |

**Conclusão:** hoje a empresa praticamente **não tem presença orgânica no Google**. O ponto de partida é baixo, e por isso as ações abaixo têm alto potencial de ganho.

---

## 2. Plano para o Perfil da Empresa no Google

### 2.1 Tipo de perfil: **empresa com área de atendimento**

A Bob Log vai até o cliente (busca carga, faz a mudança, remove o veículo). Pelo que foi verificado, **não há loja ou pátio aberto ao público**. Segundo as [diretrizes do Google](https://support.google.com/business/answer/9157481), nesse caso o perfil deve ser **de área de atendimento**:

- **Ocultar o endereço** (o endereço residencial continua sendo usado na verificação, mas não aparece publicamente).
- Definir **até 20 áreas de atendimento**. O Google recomenda que os limites não passem de cerca de 2 horas de deslocamento a partir da base ([ajuda](https://support.google.com/business/answer/3038177)).
- Áreas sugeridas: Santa Maria, Gama, Recanto das Emas, Riacho Fundo, Samambaia, Taguatinga, Ceilândia, Águas Claras, Guará, Núcleo Bandeirante, Park Way, Plano Piloto (Brasília), Lago Sul, Sobradinho, Planaltina, São Sebastião, Paranoá, Valparaíso de Goiás (GO), Novo Gama (GO) e Luziânia (GO). 🔒 **Confirmar com o proprietário** as que ele realmente atende.
- **Não inventar endereço comercial.** Se o proprietário tiver um pátio ou garagem que atenda o público em horário fixo, aí sim o perfil pode ter endereço visível. 🔒

> O transporte interestadual **não** entra como área de atendimento: o Google limita a distância. Ele fica descrito nos serviços e no site.

### 2.2 Passo a passo (com o proprietário, quando autorizado)

1. Pesquisar no Google Maps pelo nome e pelo telefone, no celular do proprietário, para confirmar se já existe perfil (inclusive criado automaticamente ou por terceiros).
2. **Se existir:** reivindicar a propriedade pelo próprio Maps ("Reivindicar esta empresa"). Se outra pessoa for dona, o Google tem um processo de solicitação de acesso.
3. **Se não existir:** criar em `business.google.com` com a conta Google **do proprietário**. Nunca com conta da agência.
4. Verificação: o Google define o método (vídeo, telefone, SMS ou e-mail). Para áreas de atendimento, é comum pedir **vídeo** mostrando veículo, ferramentas e comprovante. Prazo variável, sem garantia de aprovação.
5. Incluir a ScorpionBits como **gerente** (não proprietária) para manutenção, se o cliente quiser.

### 2.3 Conteúdo recomendado do perfil

| Campo | Recomendação |
|---|---|
| Nome | Exatamente o nome usado na fachada, nos veículos e nos documentos. 🔒 **Definir a grafia oficial ("Bob Log" ou "Boblog")**. Não acrescentar palavras-chave ao nome, pois isso viola as diretrizes e pode suspender o perfil. |
| Categoria principal | ⚠️ **"Serviço de mudanças"** (Moving company), alinhada ao `MovingCompany` do site |
| Categorias secundárias | ⚠️ "Serviço de reboque" (guincho), "Serviço de transporte", "Serviço de fretes" (conferir nomes exatos disponíveis no painel) |
| Telefone | (61) 99217-6508 |
| Site | `https://www.boblogtransportes.com.br` (após a migração), com parâmetros UTM para medir os acessos vindos do perfil: `?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Horário | "Aberto 24 horas" em todos os dias, **somente se for verdade para os três serviços**. 🔒 |
| Descrição (até 750 caracteres) | Texto sugerido abaixo |
| Serviços | Fretes e carretos · Mudanças sob medida · Guincho 24 horas · Transporte interestadual · Cargas especiais |
| Fotos | Veículos limpos e atuais, equipe trabalhando, carga sendo protegida. **Sem panfletos nem texto gravado na imagem.** Tirar novas fotos depois da redução da frota. |
| Botão de mensagem | WhatsApp |

**Descrição sugerida** (revisar com o proprietário):
> A Bob Log Transportes faz fretes, carretos, mudanças residenciais e comerciais, guincho 24 horas e transporte interestadual a partir de Santa Maria, no Distrito Federal. Atendemos todo o DF, inclusive à noite e nos fins de semana, e levamos sua carga para qualquer estado do Brasil. Peça seu orçamento pelo WhatsApp informando origem, destino, data e o que precisa transportar.

### 2.4 Consistência das informações (NAP)

Nome, telefone e área devem ser **idênticos** em: site, Perfil do Google, WhatsApp Business, novas redes sociais, diretórios e adesivos dos veículos. A demonstração já centraliza esses dados em `src/data/empresa.ts`, e o site inteiro, o JSON-LD e os links mudam a partir desse único arquivo.

### 2.5 Integração com o site
- Botão "Ver no Google Maps" e link "Avalie no Google" **só depois** que o perfil existir (`empresa.google.perfilUrl`). Enquanto o valor for `null`, o site não mostra o link, para não apontar para endereço inexistente.
- **Mapa incorporado:** para empresa com área de atendimento, o recomendado é mostrar a área (como faz a página `/atendimento`) e não um marcador no endereço residencial.
- `sameAs` do JSON-LD recebe a URL do perfil quando confirmada.

### 2.6 Avaliações — estratégia legítima
**Permitido e recomendado:**
- Pedir avaliação **a todo cliente atendido**, logo após o serviço, com o link curto do perfil ("Pedir avaliações" no painel).
- Mensagem pronta no WhatsApp, por exemplo: _"Obrigado por escolher a Bob Log! Se puder, conte como foi o atendimento: [link]. Isso ajuda muito nosso trabalho."_
- QR code com o link no adesivo do veículo e no recibo.
- **Responder a todas as avaliações**, inclusive as negativas, com educação e solução.

**Proibido** (viola as políticas do Google e pode levar à remoção das avaliações ou à suspensão do perfil):
- Comprar avaliações, trocar avaliação por desconto ou brinde, pedir só a clientes satisfeitos ("filtragem"), avaliar o próprio negócio ou pedir a familiares e funcionários.

> O site **não exibe depoimentos** enquanto não houver avaliações reais. Quando existirem, podem ser exibidas citando a fonte.

---

## 3. Dados estruturados (Schema.org) — implementados na demonstração

| Página | Tipo | Observação |
|---|---|---|
| Todas | `MovingCompany` (`@id` `/#empresa`) | Nome, telefone, logo, `areaServed` (DF, Brasília, Brasil), horário 24h, `priceRange: "Sob orçamento"`, endereço **somente cidade/UF** (sem rua). `sameAs` só recebe URLs **confirmadas**: hoje fica vazio. Inclui `hasOfferCatalog` com os 5 serviços (`Offer` → `Service`), gerado de `src/data/servicos.ts`. |
| `/duvidas` | `FAQPage` | Gerado a partir de `src/data/duvidas.ts` |
| Páginas internas | `BreadcrumbList` | Mesma trilha visível "Início › Serviços › …", gerada pelo componente `CabecalhoPagina` |

Para validar: [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) e [validator.schema.org](https://validator.schema.org), com o site publicado em produção.

> Observação: o Google restringe a exibição de resultados aprimorados de FAQ a sites governamentais e de saúde. O `FAQPage` continua válido como marcação semântica, mas **não garante** o "acordeão" nos resultados.

---

## 4. SEO técnico implementado

| Item | Situação na demonstração |
|---|---|
| Títulos e descrições individuais | ✅ Cada rota tem `title` e `description` próprios (tabela abaixo) |
| HTML semântico | ✅ `header`, `nav`, `main`, `footer`, `section` com títulos, `dl` para fichas, `fieldset`/`legend` nos formulários |
| Hierarquia de títulos | ✅ Um `h1` por página, verificado no QA |
| Open Graph / Twitter | ✅ Imagem 1200×630 (`src/app/opengraph-image.jpg`) com alt, `og:locale pt_BR` |
| Favicon / ícones / manifest | ✅ `favicon.ico`, `icon.png`, `apple-icon.png`, `manifest.webmanifest` |
| Sitemap | ✅ 12 URLs, gerado de `src/data` |
| robots.txt | ✅ Produção: `Allow: /`. Demonstração: `Disallow: /` |
| URLs amigáveis | ✅ `/servicos/guincho-24h`, `/servicos/mudancas-sob-medida`… |
| Canonical | ✅ Por página, a partir de `NEXT_PUBLIC_SITE_URL` |
| Imagens | ✅ `next/image` (AVIF/WebP responsivo, `srcset`, lazy loading, `preload` na imagem principal) |
| Links internos | ✅ Serviços ↔ orçamento pré-selecionado ↔ dúvidas ↔ área de atendimento |
| Acessibilidade | ✅ Lighthouse 100 (ver `QA_REPORT.md`) |
| Core Web Vitals (laboratório) | ✅ CLS 0; LCP 0,9 s (início, celular) |

### Títulos atuais (medidos no build)

| Rota | `<title>` |
|---|---|
| `/` | Fretes, Mudanças e Guincho 24h em Brasília-DF \| Bob Log Transportes |
| `/servicos` | Serviços — Fretes, Mudanças, Guincho 24h e Interestadual \| Bob Log Transportes |
| `/servicos/guincho-24h` | Guincho 24 horas em Brasília-DF \| Bob Log Transportes |
| `/servicos/transporte-interestadual` | Transporte interestadual em Brasília-DF \| Bob Log Transportes |
| `/orcamento` | Pedir orçamento — Frete, Mudança ou Guincho \| Bob Log Transportes |
| `/atendimento` | Onde atendemos — Todo o DF e transporte interestadual \| Bob Log Transportes |
| `/duvidas` | Dúvidas frequentes \| Bob Log Transportes |
| `/contato` | Contato — WhatsApp (61) 99217-6508 \| Bob Log Transportes |

---

## 5. Palavras-chave (baseadas nos serviços e regiões reais)

> ⚠️ Lista qualitativa. **Não medimos volume de busca**: isso exige ferramenta como Google Ads Keyword Planner ou Search Console, que só passa a ter dados depois que o site estiver publicado no domínio. Não inventamos números.

| Intenção | Termos | Página-alvo |
|---|---|---|
| Guincho (urgência) | guincho 24 horas Brasília · guincho Santa Maria DF · reboque 24h DF · guincho noite fim de semana | `/servicos/guincho-24h` |
| Mudança | mudança Brasília DF · empresa de mudança Santa Maria · mudança residencial DF · mudança pequena / parcial | `/servicos/mudancas-sob-medida` |
| Frete local | frete Brasília · carreto DF · frete Santa Maria · frete pequeno · carreto de móvel | `/servicos/fretes-e-carretos` |
| Longa distância | mudança interestadual Brasília · frete do DF para [estado] · transporte de carga interestadual | `/servicos/transporte-interestadual` |
| Carga especial | transporte de carga pesada DF · transporte de máquinas Brasília | `/servicos/cargas-especiais` |
| Marca | Bob Log Transportes · Boblog Transportes · Bob Log frete | `/` |
| Regiões | frete Gama · mudança Recanto das Emas · guincho Valparaíso… | `/atendimento` (verificador de região) |

**Práticas proibidas que não usamos:** texto oculto, repetição artificial de palavras-chave, páginas-porta por cidade com conteúdo duplicado, endereço falso, avaliações falsas.

**Expansão futura (com conteúdo real):** páginas por região só quando houver diferença real de atendimento ou casos reais para mostrar. Do contrário, viram conteúdo duplicado.

---

## 6. Conversão

Implementado na demonstração:
- **WhatsApp** em todas as páginas: barra inferior fixa no celular, botão flutuante no desktop, cabeçalho e rodapé.
- **Mensagem pré-preenchida e organizada** pelo fluxo de orçamento (serviço, origem, destino, data, tipo de carga, nome e protocolo). O atendente recebe tudo de uma vez.
- Orçamento **pré-selecionado** a partir de cada serviço (`/orcamento?servico=guincho-24h`).
- CTA "Pedir orçamento" sempre visível no cabeçalho, acima da dobra em 1280×720.
- **Medição recomendada para produção:** eventos de clique no WhatsApp e de conclusão do orçamento, via Google Analytics 4 ou Vercel/Cloudflare Web Analytics (sem cookies), mediante autorização do cliente e com aviso de privacidade.

---

## 7. Search Console

Ver `DOMINIO_E_HOSPEDAGEM.md`, seção 3.6. Resumo: propriedade de domínio (TXT), envio do sitemap, acompanhamento de cobertura e Core Web Vitals, e vínculo com o Perfil da Empresa (o mesmo e-mail facilita).

---

## 8. Cronograma sugerido (após aprovação)

| Semana | Ação |
|---|---|
| 1 | Confirmar dados pendentes (`PENDENCIAS_CLIENTE.md`), registrar o domínio, publicar o site |
| 1 | Search Console + sitemap; criar ou reivindicar o Perfil da Empresa |
| 2–4 | Verificação do perfil (prazo definido pelo Google); novas fotos |
| Contínuo | Pedir avaliação a cada cliente atendido; responder avaliações; atualizar as redes no site |
| 4–8 | Revisar Search Console: consultas reais → ajustar textos das páginas |
