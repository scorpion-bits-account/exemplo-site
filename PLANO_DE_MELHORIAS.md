# Plano de melhorias — o que a nova versão resolve

> Cada linha liga um achado da `AUDITORIA_SITE.md` ao que foi **implementado na demonstração** e ao benefício para a empresa.
> ✅ implementado e testado · 🔒 depende de confirmação do cliente · ⏭️ etapa seguinte (fora da demo)

## 1. Achados da auditoria → solução

| Achado | Problema | O que foi feito | Benefício | Status |
|---|---|---|---|---|
| **C1** | Menu e botão de orçamento ocultos em todas as larguras | Cabeçalho fixo com navegação visível no desktop, telefone, **"Pedir orçamento" sempre à vista** e menu móvel em tela cheia (Esc fecha, foco preso, fundo inerte) | O visitante acha serviços e orçamento sem procurar | ✅ |
| **C2** | Cabeçalho de 390 px; título começa em 487 px | Cabeçalho de ~72 px; título e CTAs acima da dobra **inclusive em 1280×720** | A proposta aparece no primeiro segundo | ✅ |
| **A1** | Fotos em formato de panfleto (texto gravado) | Recortes **sem texto** das fotos do próprio cliente, com tratamento editorial; textos e telefone em HTML | Visual de empresa estabelecida, não de anúncio | ✅ (fotos novas recomendadas 🔒) |
| **A2** | Seção "Nossa frota" lista veículos durante a redução da frota | **Sem seção de frota e sem quantidades.** Fotos ilustram **serviços**; um sinalizador central (`exibirFotosVeiculos`) as oculta | Não promete veículo que pode não existir mais | ✅ |
| **A3** | Links para Instagram/Facebook cujo acesso foi perdido | Links removidos; ícones desativados com "Redes sociais em atualização"; `sameAs` vazio; um campo por rede para ativar os novos perfis | Nenhum cliente é levado a conta abandonada | ✅ |
| **A4** | Domínio `vercel.app` e canonical nele | Canonical, sitemap, robots e JSON-LD gerados de `NEXT_PUBLIC_SITE_URL`; plano completo de domínio e 301 | Pronto para `boblogtransportes.com.br` sem tocar no código | ✅ (registro ⏭️) |
| **A5** | Sem fluxo de orçamento: todo botão abre "Olá, quero um orçamento" | **Orçamento guiado em 5 etapas** (serviço → transporte → contato → revisão → confirmação), com validação, rascunho automático, edição na revisão, protocolo e **mensagem organizada para o WhatsApp** | A empresa recebe origem, destino, data e carga de uma vez. Menos idas e vindas. | ✅ |
| **A6** | Perfil da Empresa no Google não localizado | Plano de criação/reivindicação como **área de atendimento**, descrição, categorias e estratégia legítima de avaliações (`GOOGLE_MAPS_E_SEO.md`) | Base para aparecer no Maps em buscas locais | ⏭️ 🔒 |
| **M1** | "BOBLOG" × "Bob Log" | Nome centralizado em `empresa.nome`; pergunta registrada | Uma troca altera o site inteiro | 🔒 |
| **M2** | Endereço residencial completo exposto | Exibe só "Base em Santa Maria — DF" e a área atendida; JSON-LD sem rua | Privacidade e conformidade com as regras do Google | ✅ |
| **M3** | Diferenciais repetem os serviços | Hierarquia editorial: serviços (índice), como funciona (4 passos), diferenciais (4, sem repetir), área, dúvidas | Leitura mais rápida, argumentos mais fortes | ✅ |
| **M4** | Uma única página | **12 páginas indexáveis**: início, catálogo, 5 páginas de serviço, orçamento, área de atendimento, dúvidas, contato, privacidade | Mais portas de entrada pelo Google | ✅ |
| **M5** | "Noite e fins de semana" tratado como serviço | Virou atributo transversal "Atendimento 24 horas" | Oferta clara | ✅ |
| **M6** | Conteúdo invisível sem JavaScript ou em capturas | Animações só são aplicadas quando o JS está ativo (classe `.js`); conteúdo sempre presente no HTML | Ferramentas, prévias e leitores recebem o conteúdo | ✅ |
| **B1** | "Ligar agora" sem número visível | Telefone visível e clicável no cabeçalho (desktop), no contato e no rodapé | Contato direto | ✅ |
| **B2** | Imagens de tamanho único | `next/image` com AVIF/WebP e `srcset`; `preload` só na imagem principal | Menos dados no celular | ✅ |
| **B3** | Sem manifest | `manifest.webmanifest` com cores da marca e ícones | Atalho na tela inicial com a identidade correta | ✅ |
| **B4** | `script.js` depende da API absoluta no `vercel.app` | Plano: manter o projeto antigo no ar com 301 ou migrar o conteúdo | O CMS atual não quebra de surpresa | ⏭️ 🔒 |

## 2. Novidades além da auditoria

| Recurso | Descrição | Benefício |
|---|---|---|
| Páginas por serviço | Ficha lateral (disponibilidade, cobertura, o que informar), "ideal para", dúvidas do serviço e outros serviços | Responde antes de o cliente perguntar |
| Orçamento pré-selecionado | Cada serviço leva a `/orcamento?servico=…` já na etapa 2 | Um clique a menos |
| Verificador de região | Digita bairro/RA/cidade/estado → "Atendemos" (DF) / "Transporte interestadual" (UF) / orientação para casos desconhecidos | Elimina a pergunta "vocês atendem aqui?" |
| Dúvidas com busca e filtro | 12 perguntas, busca instantânea, categorias, acordeão acessível | Autoatendimento 24h |
| Manifesto ao vivo | Resumo lateral do pedido, preenchido conforme o cliente digita | Sensação de controle e transparência |
| Barra de ação no celular | WhatsApp + "Pedir orçamento" sempre ao alcance do polegar | Conversão no celular |
| Dados estruturados | `MovingCompany` com catálogo de serviços, `FAQPage`, `BreadcrumbList` | Google entende a empresa e os serviços |
| Acessibilidade | Navegação por teclado, foco visível, contraste medido (≥ 4,5:1), `prefers-reduced-motion`, rótulos e mensagens de erro ligadas aos campos | Atende mais pessoas; Lighthouse 100 |
| Configuração central | Nome, telefone, horário, regiões, redes, domínio, serviços, textos e imagens em `src/data/` | O cliente (ou nós) atualiza sem mexer em layout |
| Modo demonstração | `noindex`, robots bloqueado, faixa "não oficial", WhatsApp **simulado**, botão "Restaurar demonstração" | Apresentação segura, sem enviar nada a ninguém |

## 3. O que preservamos do investimento atual

- **Identidade:** logotipo, amarelo da marca (#FCC844, medido no logo), fotos dos veículos.
- **Todos os serviços** e o posicionamento "24h / DF / interestadual".
- **WhatsApp** como canal principal.
- **Desempenho:** o site atual já tinha Lighthouse alto (98 em desempenho), e a nova versão mantém esse nível (97–100) com 12× mais páginas e um fluxo interativo.
- **Endereço antigo:** o plano de migração mantém o `vercel.app` redirecionando (301) para o novo domínio.

## 4. Próximas etapas sugeridas (após aprovação)

1. Responder às pendências obrigatórias (`PENDENCIAS_CLIENTE.md`).
2. Sessão de fotos curta (veículos atuais e equipe).
3. Registro do domínio no nome do cliente e publicação em produção.
4. Perfil da Empresa no Google (área de atendimento) e Search Console.
5. Ativar os novos perfis sociais assim que existirem (uma linha em `empresa.ts`).
6. Medição de cliques no WhatsApp e de pedidos concluídos (com autorização e aviso de privacidade).
