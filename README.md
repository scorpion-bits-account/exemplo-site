# Bob Log Transportes — nova versão do site (demonstração)

> **Demonstração não oficial** desenvolvida pela ScorpionBits para apresentação comercial.
> Não está indexada, não envia mensagens e não altera o site original (`boblogtransportes.vercel.app`).

> **V2 — "A Journey in Motion"** (branch `claude/cinematic-v2`): home reconstruída como uma sequência cinematográfica guiada pela rolagem (GSAP ScrollTrigger). Ver [`ENTREGA_V2.md`](ENTREGA_V2.md) e [`CINEMATIC_DESIGN_PLAN.md`](CINEMATIC_DESIGN_PLAN.md). A V1 está preservada na branch `claude/sweet-brahmagupta-j6dcg9`.

Protótipo navegável de alta fidelidade: 12 páginas, orçamento guiado em 5 etapas com mensagem para o WhatsApp, páginas por serviço, verificador de região, dúvidas com busca, e uma página de apresentação (`/apresentacao`) com antes e depois, roteiro e escopos.

## Documentos

| Arquivo | Conteúdo |
|---|---|
| [`ENTREGA_V2.md`](ENTREGA_V2.md) | **V2:** alterações, tecnologias, assets e origens, testes, limitações, publicação |
| [`CINEMATIC_DESIGN_PLAN.md`](CINEMATIC_DESIGN_PLAN.md) | **V2:** direção criativa, storyboard, paleta, tipografia, assets, animação, mobile |
| [`MASTER_PLAN.md`](MASTER_PLAN.md) | Plano mestre, direções de hero (A/B/C) e decisão |
| [`AUDITORIA_SITE.md`](AUDITORIA_SITE.md) | Auditoria do site atual com evidências e prioridades |
| [`DESIGN_RESEARCH.md`](DESIGN_RESEARCH.md) | Referências de mercado analisadas |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Cores (com contraste medido), tipografia, componentes, movimento |
| [`PLANO_DE_MELHORIAS.md`](PLANO_DE_MELHORIAS.md) | O que foi melhorado e o benefício para a empresa |
| [`COMPARATIVO.md`](COMPARATIVO.md) | Antes × depois com capturas e Lighthouse |
| [`DOMINIO_E_HOSPEDAGEM.md`](DOMINIO_E_HOSPEDAGEM.md) | Domínios disponíveis, custos, hospedagem, migração, "seis meses" |
| [`GOOGLE_MAPS_E_SEO.md`](GOOGLE_MAPS_E_SEO.md) | Perfil da Empresa no Google, SEO local, Schema.org, avaliações |
| [`PENDENCIAS_CLIENTE.md`](PENDENCIAS_CLIENTE.md) | O que confirmar com o proprietário antes de publicar |
| [`PROPOSTA_COMERCIAL.md`](PROPOSTA_COMERCIAL.md) | Três escopos (sem preços) |
| [`QA_REPORT.md`](QA_REPORT.md) | Testes, ciclos de revisão, Lighthouse, limitações |

Capturas: `docs/screenshots/v2/` (sequência de rolagem da V2 em 4 resoluções), `docs/screenshots/comparativo-v2/`, `docs/screenshots/antes/`, `docs/screenshots/depois/` (6 resoluções), `docs/screenshots/depois/fluxos/`, `docs/screenshots/comparativo/`, `docs/screenshots/direcoes/`, `docs/screenshots/referencias/`.

## Tecnologias

Next.js 16.5 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · **GSAP 3.15 + ScrollTrigger + MotionPath** (V2) · Lucide · Motion. Sem banco de dados, sem autenticação, sem APIs externas.

Fontes: Barlow Condensed e Manrope (a V2 removeu a JetBrains Mono) (licença SIL OFL, via `next/font`, servidas pelo próprio site). Ícones: Lucide (ISC). Ícones de Instagram/Facebook desenhados no projeto. Fotos e logotipo: do próprio cliente (site atual). Ilustrações da V2 (caminhão, cenário de Brasília, mapa): SVG original; contorno do Brasil: Natural Earth (domínio público).

## Executar

Requer Node.js 20.9 ou superior.

```bash
npm install
```
```bash
npm run dev
```
Abra http://localhost:3000.

Build de produção:
```bash
npm run build
```
```bash
npm start
```

## Configurar

Variáveis de ambiente (copie `.env.example` para `.env.local`):

| Variável | Padrão | Efeito |
|---|---|---|
| `NEXT_PUBLIC_MODO_DEMO` | `true` | `true`: `noindex`, `robots.txt` bloqueado, faixa "Demonstração", WhatsApp **simulado** (abre uma janela mostrando a mensagem; nada é enviado). `false`: site indexável e botões abrindo o WhatsApp real. |
| `NEXT_PUBLIC_SITE_URL` | `https://www.boblogtransportes.com.br` | URL canônica: metadados, sitemap, robots, Schema.org e `og:image` |

> Como são variáveis `NEXT_PUBLIC_`, elas entram no build: **refaça o build** depois de mudá-las.

## Atualizar conteúdo

Todo o conteúdo comercial fica em `src/data/`. Nenhuma mudança comum exige mexer em componentes.

| O que mudar | Onde |
|---|---|
| Nome, telefone, WhatsApp, e-mail, horário, cidade-base, domínio | `src/data/empresa.ts` |
| **Redes sociais novas** | `empresa.redes.instagram.url` / `.facebook.url`. Com `null`, o site mostra "Redes sociais em atualização" e **nunca** aponta para as contas antigas. |
| Perfil do Google | `empresa.google.perfilUrl` |
| Mostrar ou ocultar endereço completo | `empresa.localizacao.exibirEnderecoCompleto` |
| Ocultar fotos de veículos | `empresa.exibirFotosVeiculos` |
| Serviços (textos, imagens, campos do formulário de cada serviço) | `src/data/servicos.ts` |
| Dúvidas frequentes | `src/data/duvidas.ts` |
| Regiões do DF e estados atendidos | `src/data/regioes.ts` |
| Conteúdo da página `/apresentacao` | `src/data/apresentacao.ts` |
| Imagens | `public/images/` (WebP recomendado) |
| Cores, fontes, espaçamentos | `src/app/globals.css` (`@theme`) e `DESIGN_SYSTEM.md` |

## Restaurar os dados da demonstração

Pedidos de teste e rascunhos ficam só no navegador (`localStorage`, chaves `boblog-demo:*`). Para zerar:
- clique em **"Restaurar demonstração"** na faixa superior ou em `/apresentacao`; **ou**
- limpe os dados do site no navegador.

## Testes

Com o site rodando em `http://localhost:3000` (Playwright precisa estar disponível; se não estiver, `npm i -D playwright` e `npx playwright install chromium`):

```bash
npm run qa
```
```bash
npm run capturas -- docs/screenshots/depois /,/servicos,/orcamento
```
```bash
npm run lint
```

Resultados atuais: ver `QA_REPORT.md` (57/57 testes, Lighthouse 97–100).

## Publicar

### Prévia para o cliente (demonstração)
1. Criar um projeto na Vercel (ou Cloudflare) **na conta da ScorpionBits**, apontando para este repositório.
2. Manter `NEXT_PUBLIC_MODO_DEMO=true`. Opcional: `NEXT_PUBLIC_SITE_URL` = URL da prévia, para a miniatura de compartilhamento funcionar.
3. Ativar a **proteção de acesso** da prévia (Vercel: Deployment Protection).
4. O `vercel.json` adiciona `X-Robots-Tag: noindex`, uma camada extra contra indexação.

### GitHub Pages (demonstração pública)
Endereço: **https://scorpion-bits-account.github.io/exemplo-site/**

- Publicação automática pelo workflow `.github/workflows/pages.yml` a cada push em `main` ou `claude/sweet-brahmagupta-j6dcg9` (ou manualmente em Actions → "GitHub Pages" → Run workflow).
- No repositório: Settings → Pages → Source: **GitHub Actions**.
- O build usa `GITHUB_PAGES=true`, que liga `output: "export"`, `basePath: "/exemplo-site"`, `trailingSlash` e imagens sem otimização, e desliga Cache Components (ainda incompatível com exportação estática). Sem a variável, o build normal não muda.
- Caminhos de arquivos de `public/` usados em imagens passam por `arquivo()` (`src/lib/caminho.ts`) para receber o prefixo.
- **Diferenças em relação à Vercel:** sem senha (qualquer pessoa com o link acessa); `robots.txt`, `sitemap.xml` e manifest não são gerados, porque numa subpasta eles não valem. A demo continua fora do Google pela meta `noindex` em todas as páginas. O GitHub Pages não deve hospedar o site oficial da empresa (as regras do GitHub não permitem uso como hospedagem comercial).

Testar a exportação localmente:
```bash
GITHUB_PAGES=true npm run build
```
```bash
mkdir -p /tmp/pages && ln -sfn "$PWD/out" /tmp/pages/exemplo-site && python3 -m http.server 8080 -d /tmp/pages
```
```bash
BASE_URL=http://localhost:8080/exemplo-site npm run qa
```

### Produção (após aprovação e confirmação das pendências)
1. Responder às pendências obrigatórias de `PENDENCIAS_CLIENTE.md` e atualizar `src/data/`.
2. Hospedagem **em conta do cliente**, num plano que permita uso comercial (o plano Hobby da Vercel não permite; ver `DOMINIO_E_HOSPEDAGEM.md`).
3. Variáveis: `NEXT_PUBLIC_MODO_DEMO=false`, `NEXT_PUBLIC_SITE_URL=https://www.boblogtransportes.com.br`.
4. **Remover o `X-Robots-Tag` do `vercel.json`.**
5. Domínio, DNS, HTTPS, `www`, 301 e Search Console: seguir `DOMINIO_E_HOSPEDAGEM.md` §3.
6. Validar JSON-LD no Teste de pesquisa aprimorada do Google e rodar `npm run qa` contra a URL publicada (`BASE_URL=https://… npm run qa`).

## Estrutura

```
src/
  app/                 rotas (App Router), robots, sitemap, manifest, ícones, OG
  components/
    layout/            cabeçalho, rodapé, faixa demo, barra de ação móvel, redes
    home/              topo, lista de serviços, seções da página inicial
    orcamento/         fluxo de orçamento em 5 etapas
    servicos/ atendimento/ duvidas/ contato/ apresentacao/
    whatsapp/          provedor (simulado na demo × wa.me em produção)
    seo/               JSON-LD da empresa
    ui/                componentes reutilizáveis
  data/                configuração central e conteúdo
  lib/                 regras do orçamento (máscara, protocolo, mensagem) e armazenamento da demo
scripts/               QA funcional e capturas (Playwright)
docs/screenshots/      capturas antes/depois, fluxos, comparativo, referências
```

## Regras do projeto

- Não inventar depoimentos, números de clientes, frota, anos de mercado ou certificações.
- Não exibir preços; não prometer posição no Google.
- Não linkar as redes sociais antigas.
- Informações não confirmadas ficam ocultas até a confirmação do proprietário.
