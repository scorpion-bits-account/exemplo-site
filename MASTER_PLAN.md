# MASTER PLAN — Demonstração Boblog Transportes

**Cliente prospectado:** Bob Log Transportes (Brasília-DF) · WhatsApp (61) 99217-6508
**Estúdio:** ScorpionBits
**Natureza do projeto:** protótipo comercial de alta fidelidade. **Não é produção.** Não altera o site atual, não usa backend e não envia nada a terceiros.

---

## 1. Papéis (executados em sequência por um único agente)

O ambiente permitiria subagentes, mas o trabalho foi feito em sequência para manter uma única visão de marca e evitar retrabalho entre especialidades. Cada papel abaixo tem uma entrega rastreável:

| Papel | Responsabilidade | Entregas |
|---|---|---|
| Design Director | Direção, referências, identidade e aprovação estética | `DESIGN_RESEARCH.md`, `DESIGN_SYSTEM.md`, seção 3 deste plano |
| UX Designer | Arquitetura de informação, jornada de orçamento, mobile e acessibilidade | Seção 4 deste plano, fluxo `/orcamento` |
| Frontend Engineer | Implementação Next.js, componentes e responsividade | `src/` |
| SEO Specialist | SEO técnico/local, domínio, Schema.org e Perfil da Empresa | `DOMINIO_E_HOSPEDAGEM.md`, `GOOGLE_MAPS_E_SEO.md` |
| QA Engineer | Testes funcionais, visuais e de desempenho | `QA_REPORT.md`, `scripts/qa.mjs` |
| Project Manager | Escopo, consolidação e pendências | Este plano, `PENDENCIAS_CLIENTE.md`, `PROPOSTA_COMERCIAL.md` |

## 2. Ferramentas

| Ferramenta | Situação | Uso |
|---|---|---|
| Playwright (pré-instalado, via CLI/script) | ✅ Usado | Navegar no site atual, capturar referências, validar o redesign e testar fluxos |
| Lighthouse (npm, local) | ✅ Usado | Métricas reais do site atual e do redesign |
| Documentação do Next.js 16.5 (embarcada em `node_modules/next/dist/docs`) | ✅ Usado | Fonte de verdade da API (no lugar do Context7) |
| Skills de terceiros (Frontend Design, UI/UX Pro Max, Impeccable, Taste, Emil Kowalski, Vercel) | ⏸️ Não instaladas | Exigem autorização para instalar código de terceiros. Seus princípios (anti-genérico, auditoria, motion com propósito, boas práticas React) foram aplicados manualmente e estão documentados no Design System |
| MCPs Chrome DevTools / shadcn / Context7 | ⏸️ Não instalados | Substituídos por Playwright + Lighthouse + docs locais, sem perda para o objetivo |

## 3. Direção visual: três alternativas para o hero

Os protótipos foram renderizados em 1440×900 e estão em [`docs/screenshots/direcoes/`](docs/screenshots/direcoes/).

| | A. Industrial Premium | B. Corporativo minimalista | C. Comercial de conversão |
|---|---|---|---|
| Captura | `direcao-a.png` | `direcao-b.png` | `direcao-c.png` |
| Fundo | Asfalto (quase preto), foto real tratada | Branco | Creme + formulário em card |
| Tipografia | Barlow Condensed caixa-alta, gigante | Inter semibold, moderada | Inter extra-bold com marca-texto amarelo |
| Cor de ação | Amarelo do logotipo | Preto (contorno) | Verde WhatsApp + preto |
| Pontos fortes | Herda o DNA do logotipo; impacto imediato; diferenciação total do site atual | Sobriedade; foco em confiança | Formulário visível; urgência |
| Pontos fracos | Exige fotos de boa qualidade | Genérico; perde a força do logotipo; parecido com milhares de sites | Visual de "landing de anúncio"; cards arredondados; próximo do site atual |

### Decisão: **A. Industrial Premium**, incorporando o seletor rápido de serviço da direção C

**Justificativa**
1. **Identidade:** o logotipo é preto e amarelo, com hexágono e marcação de pista. A direção A é a única que *parte* da marca em vez de colocá-la sobre um template.
2. **Público:** quem procura guincho à noite ou mudança no fim de semana precisa entender em 2 segundos *o que* a empresa faz e *como* chamar. O título gigante e direto resolve isso melhor que B.
3. **Auditoria:** os problemas centrais do site atual são cabeçalho, panfletos e falta de hierarquia, que a direção A corrige de forma visível. A direção C repetiria a estética atual (claro, cards arredondados, verde).
4. **Conversão:** da direção C aproveitamos a pergunta "O que você precisa mover?" com atalhos que já abrem o orçamento com o serviço selecionado. Fica o impacto de A com a objetividade de C.
5. **Risco assumido:** as fotos do cliente têm resolução modesta (600–1200 px). Mitigação: exibi-las em painel enquadrado (não em tela cheia), com tratamento escuro e granulação. A sessão fotográfica fica recomendada em `PENDENCIAS_CLIENTE.md`.

## 4. Arquitetura de informação

```
/                       Home: hero + seletor, serviços, como funciona, diferenciais, área, dúvidas, CTA
/servicos               Lista de serviços com filtro (Na cidade · Mudança · Veículos · Longa distância)
/servicos/[slug]        Detalhe: fretes-e-carretos, mudancas-sob-medida, guincho-24h,
                        transporte-interestadual, cargas-especiais
/orcamento              Fluxo de 5 etapas: Serviço → Transporte → Contato → Revisão → Confirmação
/atendimento            Área de atendimento + verificador de região (DF e estados)
/duvidas                Perguntas frequentes com busca e filtro
/contato                Canais oficiais, horário, redes "em atualização"
/privacidade            Política de privacidade adequada ao que o site faz
/apresentacao           (ScorpionBits) Antes × depois, domínio, integrações futuras e restauração da demo
```

### Jornada de orçamento (UX)

1. **Entrada por necessidade:** hero, card de serviço, página de serviço, cabeçalho ou barra inferior no mobile. O serviço chega pré-selecionado via `?servico=`.
2. **Etapa 1 — Serviço:** cartões-rádio grandes com descrição curta.
3. **Etapa 2 — Transporte:** origem, destino (oculto quando não se aplica), data, tipo de carga (opções diferentes por serviço) e detalhes. No guincho, a "carga" vira "tipo de veículo" e "situação".
4. **Etapa 3 — Contato:** nome, WhatsApp (máscara BR) e observações. Sem cadastro.
5. **Etapa 4 — Revisão:** resumo em formato de "manifesto de carga", com botão "Editar" por bloco que volta direto à etapa.
6. **Etapa 5 — Confirmação:** processamento simulado (~1,8 s), protocolo `BL-AAAAMMDD-XXXX`, prévia da mensagem do WhatsApp e aviso discreto de demonstração.
7. O rascunho é salvo em `localStorage`; o histórico de solicitações simuladas fica visível em `/apresentacao` e pode ser **restaurado** com um clique.

## 5. Modelo de dados (mock, substituível)

```
src/data/empresa.ts       Nome, contatos, domínio, horários, redes, sinalizadores (fotos, endereço, demo)
src/data/servicos.ts      Serviços: textos, categorias, imagens, perguntas do formulário
src/data/duvidas.ts       FAQ sem preços nem políticas inventadas
src/data/regioes.ts       RAs do DF (lista oficial) e UFs para o verificador
src/data/apresentacao.ts  Conteúdo da página de proposta (domínios verificados, integrações)
src/lib/whatsapp.ts       Monta a mensagem e o link wa.me (sem envio na demo)
src/lib/demo-store.ts     Rascunho e histórico no localStorage + restaurar
```

Na produção, cada arquivo vira uma fonte real (CMS ou API) **sem alterar os componentes**.

## 6. Regras de conteúdo (anti-invenção)

- ✅ Usar: serviços, horário 24h, Brasília-DF + interestadual, telefone, textos e fotos do site atual.
- ❌ Não usar: quantidade de veículos, anos de mercado, número de clientes, avaliações, depoimentos, preços, prazos, seguro de carga e certificações.
- ⚠️ Redes sociais: desativadas até que os novos perfis sejam confirmados.
- ⚠️ Endereço: exibido só como "Base em Santa Maria — DF" (sem rua), controlado por um sinalizador e pendente de confirmação.

## 7. Demonstração segura

- `NEXT_PUBLIC_MODO_DEMO=true` (padrão): `noindex` em todas as páginas, `robots.txt` bloqueando tudo, cabeçalho `X-Robots-Tag` via `vercel.json`, selo "Demonstração" visível e WhatsApp **simulado** (mostra a mensagem que seria enviada, sem abrir o app).
- `NEXT_PUBLIC_MODO_DEMO=false`: modo produção, com indexação liberada, WhatsApp real e sitemap.
- Recomenda-se a **Proteção por senha / Vercel Authentication** na prévia.

## 8. Cronograma executado

1. ✅ Análise do site atual (Playwright, HTML/CSS/JS, Lighthouse).
2. ✅ Pesquisa da empresa (web, Registro.br, Verisign RDAP).
3. ✅ Auditoria → `AUDITORIA_SITE.md`.
4. ✅ Domínio e presença no Google → `DOMINIO_E_HOSPEDAGEM.md`, `GOOGLE_MAPS_E_SEO.md`.
5. ✅ Direção visual → este documento + `DESIGN_SYSTEM.md`.
6. ✅ Implementação.
7. ✅ Três ciclos de QA visual → `QA_REPORT.md`.
8. ✅ Documentação comercial.
9. ✅ Comparativo → `COMPARATIVO.md`.
