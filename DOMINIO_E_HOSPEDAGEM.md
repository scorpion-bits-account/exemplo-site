# Domínio e hospedagem — Bob Log Transportes

> Pesquisa feita em **15/12/2026**. Nenhum domínio foi registrado e nenhuma configuração real foi alterada.
> Legenda: ✅ verificado nesta data · ⚠️ estimativa ou dado que pode mudar · 🔒 depende do cliente

---

## 1. Situação atual

| Item | Situação |
|---|---|
| Endereço | `https://boblogtransportes.vercel.app` (subdomínio gratuito da Vercel) ✅ |
| URL canônica | Aponta para o próprio `vercel.app` ✅ |
| Hospedagem | Vercel. Plano não confirmado 🔒 |
| Sitemap | 1 URL ✅ |
| Domínio próprio | Nenhum ✅ |

**Atenção:** o plano gratuito da Vercel (**Hobby**) é restrito a **uso pessoal e não comercial**, segundo a [documentação da Vercel](https://vercel.com/docs/plans/hobby). Se o site da empresa estiver nesse plano, vale regularizar na migração (ver seção 4).

---

## 2. Disponibilidade dos domínios ✅

Consulta feita no Registro.br (`registro.br/v2/ajax/avail/raw/<domínio>`) e no RDAP da Verisign para `.com`.

| Domínio | Situação | Registro / renovação | Memorização | Adequação à marca |
|---|---|---|---|---|
| **boblogtransportes.com.br** | ✅ **Disponível** | R$ 40,00/ano ✅ | Boa: igual ao endereço atual, sem o `.vercel.app` | ⭐ **Recomendado** |
| boblog.log.br | ✅ Disponível | R$ 40,00/ano ✅ | Ótima (curto) | Boa: `.log.br` é a categoria de logística, mas menos conhecida pelo público |
| boblogtransportes.log.br | ✅ Disponível | R$ 40,00/ano ✅ | Média | Boa |
| boblogdf.com.br | ✅ Disponível | R$ 40,00/ano ✅ | Boa | Limita a imagem interestadual |
| boblogfretes.com.br | ✅ Disponível | R$ 40,00/ano ✅ | Boa | Restrito a um serviço |
| boblogmudancas.com.br | ✅ Disponível | R$ 40,00/ano ✅ | Boa | Restrito a um serviço |
| boblogtransportes.net.br | ✅ Disponível | R$ 40,00/ano ✅ | Média | Pouco usado no mercado |
| boblogtransportes.com | ✅ Disponível (RDAP 404) | ⚠️ Em dólar, varia por registrador (estimativa US$ 10–20/ano) | Média | Proteção de marca, opcional |
| boblog.com.br | ❌ **Registrado por terceiros** (DNS na UOL, expira em 23/05/2027) | — | — | Indisponível |
| boblog.com | ❌ Registrado desde 2001 | — | — | Indisponível |

- O preço do Registro.br vale para registro e renovação de `.com.br`, `.net.br` e `.log.br` (página oficial [registro.br/dominio/valores](https://registro.br/dominio/valores/)). Há desconto em períodos plurianuais.
- **Disponibilidade muda a qualquer momento.** Reconsultar no dia do registro.

### Recomendação

1. **Registrar `boblogtransportes.com.br`** como domínio principal.
2. Opcional, para proteção de marca: `boblog.log.br`, redirecionando para o principal.
3. Não registrar domínios por serviço (`boblogfretes`, `boblogmudancas`): dividem a autoridade e não ajudam no SEO.

### Titularidade 🔒

O domínio deve ser registrado **no CPF/CNPJ do cliente**, com a conta Registro.br **no nome dele**. A ScorpionBits pode ser incluída como contato técnico. Assim, o domínio não fica preso a nenhum fornecedor, nem a nós.

---

## 3. Plano técnico de migração

> Executar somente com autorização e com acesso fornecido pelo cliente.

### 3.1 DNS
Duas opções no Registro.br:

- **A. DNS do Registro.br** (mais simples): criar
  - `A  @  76.76.21.21` (apex → Vercel)
  - `CNAME  www  cname.vercel-dns.com.`
  > ⚠️ Conferir os valores exibidos pela Vercel no momento da configuração; eles podem mudar.
- **B. Nameservers da Vercel**: delegar o domínio para `ns1.vercel-dns.com` / `ns2.vercel-dns.com`. A Vercel passa a controlar todo o DNS. Mais prático, mas e-mails futuros (MX) precisarão ser cadastrados lá.

Antes de qualquer mudança, **registrar os registros existentes** (no caso de um domínio novo, não há nenhum).

### 3.2 HTTPS
Automático na Vercel (Let's Encrypt), emitido após a propagação do DNS e renovado sem ação manual.

### 3.3 `www` × sem `www`
- Versão principal: **`https://www.boblogtransportes.com.br`** (o código desta demonstração já usa esse valor como padrão em `src/data/empresa.ts`).
- `boblogtransportes.com.br` → **redirecionamento 308/301** para `www`.
- Configurado no painel da Vercel (Domains → "Redirect to").

### 3.4 URL canônica
- Definida pela variável `NEXT_PUBLIC_SITE_URL`. Ela alimenta `metadataBase`, o canonical de cada página, o `sitemap.xml`, o `robots.txt` e o JSON-LD.
- Cada página tem o próprio canonical.

### 3.5 Preservação do endereço anterior
- **Manter o projeto `boblogtransportes.vercel.app` ativo** e fazer redirecionamento **301 de cada URL antiga para a equivalente nova**:

  | Antiga | Nova |
  |---|---|
  | `/` | `/` |
  | `/#servicos` | `/servicos` (âncoras não chegam ao servidor; o 301 da raiz cobre) |
  | `/#contato` | `/contato` |

- Na Vercel, isso se faz com `redirects` no projeto antigo **ou** apontando o subdomínio `vercel.app` para o novo projeto com redirecionamento.
- **Verificar** se o CMS próprio (`/admin` → `/api/public-conteudo`) é usado. O `script.js` atual consulta a API com URL **absoluta** do `vercel.app`. Se o site antigo continuar no ar, nada quebra; se for desativado, o CMS para de funcionar (achado B4 da auditoria).

### 3.6 Google Search Console
1. Adicionar a **propriedade de domínio** `boblogtransportes.com.br` (verificação por registro TXT no DNS).
2. Enviar `https://www.boblogtransportes.com.br/sitemap.xml`.
3. Se o `vercel.app` antigo já tiver propriedade, manter e acompanhar a migração. A ferramenta "Mudança de endereço" do Search Console **não aceita** subdomínios `vercel.app` como origem, porque o domínio não é do cliente. Nesse caso, os **301** fazem o trabalho.
4. Acompanhar por 4–8 semanas: páginas indexadas, erros de cobertura, Core Web Vitals.

### 3.7 Sitemap e robots
Já gerados pelo código (`src/app/sitemap.ts`, `src/app/robots.ts`). Em produção (`NEXT_PUBLIC_MODO_DEMO=false`):
- `robots.txt`: `Allow: /`, bloqueia `/apresentacao`, aponta para o sitemap.
- `sitemap.xml`: 12 URLs públicas (início, serviços, 5 páginas de serviço, orçamento, atendimento, dúvidas, contato e privacidade).

### 3.8 Atualização dos links públicos 🔒
Depois da migração, trocar o endereço em:
- Perfil da Empresa no Google (campo "Site")
- Bio das novas redes sociais
- Status/catálogo do WhatsApp Business
- Cartões, adesivos de veículos e panfletos (na próxima reimpressão)

### 3.9 Preservação do posicionamento
- 301 permanentes de **todas** as URLs antigas.
- Manter títulos e termos principais ("Bob Log Transportes", "fretes", "mudanças", "guincho 24h", "Brasília").
- Não mudar domínio, estrutura e conteúdo num intervalo curto sem monitorar o Search Console.
- O site atual **não aparece** nas buscas pelo nome e pelo telefone (ver `GOOGLE_MAPS_E_SEO.md`). Há **pouco posicionamento a perder**, e quanto antes o domínio definitivo existir, antes começa a acumular histórico.

---

## 4. Hospedagem

| Opção | Uso comercial | Custo recorrente | Observação |
|---|---|---|---|
| **Vercel Pro** | ✅ | US$ 20/mês por membro ✅ ([vercel.com/pricing](https://vercel.com/pricing)) | Suporte nativo ao Next.js; mesma plataforma do site atual |
| Vercel Hobby | ❌ Apenas pessoal e não comercial ✅ ([docs](https://vercel.com/docs/plans/hobby)) | Gratuito | **Não indicado** para a empresa |
| Cloudflare Pages / Workers | ✅ (o plano gratuito não restringe uso comercial nos termos consultados) | Gratuito: 500 builds/mês ✅ ([limites](https://developers.cloudflare.com/pages/platform/limits/)) | Next.js exige o adaptador OpenNext; um pouco mais de configuração |
| Netlify | ⚠️ Verificar termos na contratação | ⚠️ Plano gratuito com limites | Suporte a Next.js via adaptador oficial |

**Recomendação:** o site é praticamente todo estático (22 páginas pré-renderizadas) e não tem banco de dados. Duas opções:
1. **Cloudflare (sem custo mensal)**, se o cliente priorizar custo.
2. **Vercel Pro**, se priorizar simplicidade e continuidade com a plataforma atual.

A escolha final cabe ao cliente. 🔒

### Custos recorrentes previstos (sem a mão de obra, que é tratada na proposta)

| Item | Valor | Periodicidade |
|---|---|---|
| Domínio `.com.br` | R$ 40,00 ✅ | anual |
| Domínio extra opcional (`.log.br`) | R$ 40,00 ✅ | anual |
| Hospedagem | R$ 0 (Cloudflare) **ou** US$ 20 (Vercel Pro) | mensal |
| E-mail profissional (opcional, não incluído) | ⚠️ cotar à parte | mensal |

---

## 5. Existe razão técnica para esperar seis meses antes de trocar o domínio?

**Resposta curta: não há razão técnica de SEO, de DNS ou de hospedagem que exija esperar seis meses.**

### O que não sustenta a espera
| Argumento comum | Avaliação |
|---|---|
| "O Google precisa de seis meses para indexar o site antigo" | Não procede. A indexação não depende de prazo fixo, e o site atual nem aparece nas buscas pelo nome. |
| "Trocar o domínio cedo perde o SEO" | Redirecionamentos **301 permanentes** transferem os sinais para o novo endereço. O próprio Google documenta mudança de site com 301 como procedimento padrão. Quanto **mais cedo** a troca, menos histórico há para migrar. |
| "Sandbox do Google" | Não é uma regra oficial e não seria evitada esperando no `vercel.app`: o domínio próprio só começa a acumular histórico depois de existir. |
| Bloqueio de 60 dias após registro | Vale para **transferência entre registradores** de domínios genéricos (ICANN), como `.com`. Não impede **apontar** o domínio para o site. Não se aplica a um domínio que ainda nem foi registrado. |

### O que pode sustentar a espera (não técnico)
- **Condição contratual com a empresa que fez o site atual**: prazo de garantia, carência, fidelidade, cláusula de exclusividade ou propriedade do código/conta Vercel.
- **Propriedade da conta**: se o projeto Vercel e o repositório estiverem na conta do desenvolvedor anterior, o cliente depende dele para os redirecionamentos.
- **Pendência de pagamento** ou entrega ainda em andamento.

🔒 **Ação:** pedir ao proprietário o contrato ou a conversa em que o prazo de seis meses foi mencionado, para saber se é condição comercial. Se for contratual, deve ser respeitado; o registro do domínio pode ser feito antes, para garantir o nome, e o apontamento no fim do prazo.

---

## 6. Proteção da prévia (demonstração)

Para mostrar esta demonstração ao cliente sem expô-la:
- O código já impede indexação: `noindex` em todas as páginas, `robots.txt` com `Disallow: /` e cabeçalho `X-Robots-Tag: noindex` (`vercel.json`).
- Se publicada na Vercel, ativar **Deployment Protection** (Vercel Authentication ou senha, conforme o plano) para que só quem tiver acesso veja a prévia.
- Faixa fixa "Demonstração — protótipo não oficial" em todas as páginas.
