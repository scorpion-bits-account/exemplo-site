# Auditoria do site atual — Bob Log Transportes

**Site auditado:** https://boblogtransportes.vercel.app/
**Data da análise:** 15/12/2026
**Responsável:** ScorpionBits (avaliação autorizada pelo proprietário)
**Método:** navegação real com Playwright (Chromium) em 1920, 1440, 1280, 1024, 768 e 390 px; leitura do HTML, CSS, JavaScript, `robots.txt`, `sitemap.xml` e dados estruturados; Lighthouse (mobile e desktop); verificação de links externos via HTTP.

> **Legenda de evidência**
> - ✅ **Verificado** — observado diretamente no site publicado.
> - 🔒 **Depende de acesso** — exige código-fonte, painel da Vercel, contas do Google ou das redes sociais.

Capturas de tela: [`docs/screenshots/antes/`](docs/screenshots/antes/).

---

## 1. Resumo executivo

O site atual é **tecnicamente bem construído**: HTML estático rápido, boa acessibilidade, dados estruturados presentes e ótima pontuação no Lighthouse. Não seria honesto dizer que ele está quebrado.

Os problemas que de fato custam clientes estão em quatro pontos:

1. **Primeira impressão e navegação:** em telas de computador, o menu e o botão de orçamento do cabeçalho ficam escondidos, e o logotipo ocupa cerca de 390 px no topo da página.
2. **Imagens em formato de panfleto:** as fotos dos veículos têm texto, logotipo e telefone aplicados sobre a imagem, como num anúncio. Isso deixa o visual menos profissional.
3. **Informações que podem ter ficado desatualizadas:** a seção "Nossa frota" destaca veículos específicos durante a redução da frota, e os links do Instagram e do Facebook apontam para contas às quais o proprietário diz não ter mais acesso.
4. **Presença digital fora do site:** o endereço ainda é `vercel.app` e não encontramos Perfil da Empresa no Google. Também não existe nenhum fluxo que organize o pedido de orçamento: tudo depende de uma mensagem livre no WhatsApp.

### Lighthouse (medido em 15/12/2026)

| Categoria | Mobile | Desktop |
|---|---|---|
| Performance | 98 | 98 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 1,9 s | 1,1 s |
| CLS | 0 | 0 |

**Conclusão:** a proposta **não** deve ser vendida como "seu site é lento ou ruim tecnicamente". O argumento certo é **experiência, apresentação, conversão e presença digital**. Assim também preservamos o investimento que o proprietário já fez.

---

## 2. Tecnologia identificada ✅

| Item | Constatação |
|---|---|
| Stack | HTML + CSS + JavaScript puro (sem framework), hospedado na Vercel |
| Fontes | Space Grotesk (títulos) e Inter (textos), via Google Fonts |
| CMS | Painel próprio em `/admin` (com `noindex`), que lê conteúdo de `/api/public-conteudo` ("CMS via GitHub", segundo comentário no código). Hoje a API retorna `{"textos":{},"imagens":{}}`, ou seja, nada foi alterado pelo painel |
| Segurança HTTP | HSTS com preload, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` configurados |
| Mapa | iframe do Google Maps com a busca "Total Ville Santa Maria" |
| Dados estruturados | JSON-LD `MovingCompany` com telefone, endereço, horário 24/7, serviços e `sameAs` (Instagram/Facebook) |

🔒 Não sabemos como o painel `/admin` autentica nem a quem pertencem o repositório GitHub e a conta da Vercel. **Isso é fundamental para a migração de domínio** (ver `PENDENCIAS_CLIENTE.md`).

---

## 3. Problemas encontrados

### 🔴 Crítica

| # | Problema | Evidência | Solução proposta | Benefício comercial |
|---|---|---|---|---|
| C1 | **Menu de navegação e botão "Orçamento" do cabeçalho ficam ocultos em todas as larguras.** No CSS, `.nav { display:none }` nunca é revertido, e `.hdr__cta` fica oculto | ✅ Medido em 1920/1440/1280/1024/768 px: `nav: none`, `cta: none`, `burger: block` | Cabeçalho compacto e fixo, com navegação visível no desktop e botão de orçamento sempre à vista | O visitante encontra serviços e orçamento sem precisar descobrir o menu escondido |
| C2 | **Cabeçalho com ~390 px de altura** (logotipo de 270 px). O título principal só começa em ~487 px, e em notebooks de 1280×720 o botão "Pedir orçamento" fica abaixo da dobra | ✅ `hdr: 390`, `h1Top: 487` | Logotipo com 44–56 px no cabeçalho e título visível acima da dobra | A proposta de valor aparece no primeiro segundo |

### 🟠 Alta

| # | Problema | Evidência | Solução proposta | Benefício |
|---|---|---|---|---|
| A1 | **Imagens em formato de panfleto**, com texto "Frete Mudança e Guincho", logotipo e telefone gravados na foto | ✅ `promo-fiorino`, `promo-iveco`, `promo-bau`, `promo-prancha` | Usar as fotos limpas (recortes sem texto) com tratamento editorial; telefone e serviços como texto HTML | Visual de empresa consolidada, e não de anúncio |
| A2 | **Seção "Nossa frota" lista três veículos específicos** (prancha Iveco, baú HR, Fiorino), num momento de redução da frota | ✅ Conteúdo da seção `#frota` | Apresentar **serviços**, não frota. As fotos viram ilustração do serviço, com um sinalizador central para ocultá-las | Evita prometer um veículo que talvez não esteja mais disponível |
| A3 | **Links de Instagram e Facebook apontam para contas cujo acesso foi perdido** (`instagram.com/boblogtransportes`, `facebook.com/boblogtransportes`). Também estão no `sameAs` do JSON-LD | ✅ Links presentes. Ambos redirecionam para a tela de login, então **não foi possível confirmar se as contas estão ativas** | Desativar os links até que os novos perfis sejam confirmados, com configuração centralizada | Não manda o cliente para uma conta abandonada ou controlada por outra pessoa |
| A4 | **Domínio `vercel.app`** e URL canônica apontando para ele | ✅ `<link rel="canonical" href="https://boblogtransportes.vercel.app/">` | Domínio próprio `.com.br` (ver `DOMINIO_E_HOSPEDAGEM.md`) | Credibilidade, facilidade de memorizar e controle da marca |
| A5 | **Nenhum fluxo guiado de orçamento**: todos os botões abrem o WhatsApp com "Olá, quero um orçamento" | ✅ | Formulário em etapas que monta uma mensagem organizada (serviço, origem, destino, data e carga) | Menos idas e vindas no WhatsApp e orçamento mais rápido |
| A6 | **Perfil da Empresa no Google não localizado** | ✅ Buscas por nome e telefone não retornaram perfil, diretório ou menção. 🔒 Confirmar no Google Maps com o proprietário | Criar ou reivindicar como **empresa com área de atendimento** | Aparecer nas buscas locais ("frete Santa Maria DF", "guincho 24h Brasília") |

### 🟡 Média

| # | Problema | Evidência | Solução | Benefício |
|---|---|---|---|---|
| M1 | **Nome da marca inconsistente:** o logotipo diz "BOBLOG"; os textos, o título e o JSON-LD dizem "Bob Log" | ✅ | Definir a grafia oficial com o proprietário e aplicá-la em tudo (site, Google, redes) | Consistência de NAP (nome, endereço e telefone), importante para o SEO local |
| M2 | **Endereço residencial completo exibido** ("Quadra 106, Total Ville Santa Maria") e mapa apontando para ele | ✅ | Se não houver atendimento presencial ao público, exibir apenas a área de atendimento | Privacidade do proprietário e alinhamento às regras do Google para empresas com área de atendimento |
| M3 | Os "diferenciais" repetem os serviços (seis cards de serviço, quatro "pills", quatro itens na faixa de confiança e quatro diferenciais, quase todos falando de 24h, agilidade e segurança) | ✅ | Hierarquia editorial: cada mensagem aparece uma vez, no lugar certo | Leitura mais rápida e argumentos mais fortes |
| M4 | **Uma única página**, sem páginas por serviço | ✅ `sitemap.xml` com uma URL | Página própria para cada serviço (frete, mudança, guincho, interestadual e cargas especiais) | Mais páginas relevantes para buscas específicas |
| M5 | "Noite & finais de semana" aparece como **serviço**, mas é uma condição de atendimento | ✅ | Tratar como atributo transversal ("atendimento 24h") | Clareza na oferta |
| M6 | O conteúdo usa animação de revelação e fica invisível em capturas de página inteira | ✅ A página aparece em branco em screenshots `fullPage` (os usuários veem normalmente ao rolar) | Animações que não escondem conteúdo sem JavaScript ou fora da tela | Prévias, ferramentas de auditoria e leitores alternativos recebem o conteúdo |

### 🟢 Baixa

| # | Problema | Evidência | Solução |
|---|---|---|---|
| B1 | A CTA de rodapé tem botão "Ligar agora", mas o número só aparece no WhatsApp | ✅ | Telefone visível e clicável em todos os pontos de contato |
| B2 | Imagens WebP de 1024–1536 px servidas em tamanho único (Lighthouse: "Improve image delivery") | ✅ | Imagens responsivas (`srcset`) com `next/image` |
| B3 | Sem `manifest` (PWA); `site.webmanifest` retorna 404 | ✅ | Adicionar manifest com cores da marca |
| B4 | O `script.js` consulta `/api/public-conteudo` com URL **absoluta** da Vercel | ✅ | Após a migração, garantir que a API continue respondendo ou apontar para o novo domínio | 

---

## 4. Avaliação por critério

| Critério | Nota (0–5) | Observação |
|---|---|---|
| Identidade visual | 3 | Logotipo forte (hexágono preto e amarelo), mas pouco explorado; o site é claro e genérico, distante da força do logotipo |
| Logotipo e aplicação | 2 | Grande demais no cabeçalho e repetido dentro das fotos |
| Paleta | 3 | Âmbar `#F2A93B` próximo ao amarelo do logotipo (`#FCC844`); verde do WhatsApp dominante nos botões |
| Tipografia | 3 | Space Grotesk é bem executada, mas não conversa com a sinalização rodoviária do logotipo |
| Hierarquia | 2 | Mensagens repetidas, sem ritmo editorial |
| Imagens | 2 | Panfletos com texto gravado |
| Organização | 3 | Seções lógicas, porém redundantes |
| Navegação | 1 | Menu escondido no desktop |
| Mobile | 4 | Funciona bem; cabeçalho alto; texto "Atendimento 24 horas" quebra de forma estranha em 390 px |
| Acessibilidade | 5 | Skip link, `aria`, foco no menu, contraste adequado (Lighthouse 100) |
| Desempenho | 5 | Lighthouse 98 |
| SEO técnico | 4 | Título, descrição, OG, canonical e JSON-LD corretos; uma página só |
| SEO local | 2 | Sem Perfil da Empresa localizado; domínio genérico |
| Clareza dos serviços | 3 | Serviços claros, mas com repetição |
| Credibilidade | 3 | Falta prova social real, que só pode vir de avaliações verdadeiras |
| Facilidade de orçamento | 3 | O WhatsApp é fácil, mas a mensagem é vazia |
| WhatsApp | 4 | Presente em vários pontos, com mensagem pré-preenchida |
| Redes sociais | 1 | Links para contas sem acesso |
| Informações comerciais | 3 | Telefone e horário claros; nome da marca inconsistente |
| Segurança | 4 | Cabeçalhos HTTP bons. 🔒 A segurança do `/admin` não foi avaliada (sem credenciais, por escolha) |

---

## 5. O que **não** foi avaliado (depende de acesso) 🔒

- Código-fonte e repositório GitHub do site atual.
- Painel da Vercel: proprietário da conta, domínios, variáveis e logs.
- Autenticação e segurança do painel `/admin`.
- Google Search Console e Google Analytics, se existirem.
- Estado real das contas antigas de Instagram e Facebook.
- Existência de um Perfil da Empresa no Google criado por terceiros ou ainda não verificado.
- Contrato com a empresa que desenvolveu o site atual: cláusulas de propriedade, prazo e domínio.

Fontes de busca utilizadas: pesquisa web por "Bob Log Transportes" Brasília e pelo telefone "61 99217-6508", sem resultados sobre a empresa. Diretrizes do Google sobre área de atendimento: https://support.google.com/business/answer/9157481 e https://support.google.com/business/answer/3038177
