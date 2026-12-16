// Testes funcionais dos fluxos simulados. Uso: BASE_URL=http://localhost:3000 node scripts/qa.mjs [pasta-capturas]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const base = process.env.BASE_URL ?? "http://localhost:3000";
const saida = process.argv[2] ?? "docs/screenshots/depois/fluxos";
const resultados = [];
const ok = (nome, cond, extra = "") => {
  resultados.push({ nome, ok: Boolean(cond), extra });
  console.log(`${cond ? "✅" : "❌"} ${nome}${extra ? " — " + extra : ""}`);
};

const b = await chromium.launch();

async function fluxoOrcamento(vp, sufixo) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const p = await ctx.newPage();
  const erros = [];
  p.on("pageerror", (e) => erros.push(e.message));
  await p.goto(base + "/orcamento", { waitUntil: "networkidle" });

  // Etapa 1: validação sem escolha
  await p.getByRole("button", { name: "Continuar" }).click();
  ok(`[${sufixo}] Etapa 1 exige serviço`, await p.getByText("Escolha um serviço para continuar.").isVisible());
  await p.screenshot({ path: `${saida}/orcamento-1-erro-${sufixo}.jpg` });
  await p.locator("main label").filter({ hasText: "Mudanças sob medida" }).click();
  await p.screenshot({ path: `${saida}/orcamento-1-servico-${sufixo}.jpg`, fullPage: true });
  await p.getByRole("button", { name: "Continuar" }).click();
  await p.waitForTimeout(500);

  // Etapa 2: validação
  ok(`[${sufixo}] Avança para etapa 2`, await p.getByRole("heading", { name: "Conte sobre o transporte." }).isVisible());
  await p.getByRole("button", { name: "Continuar" }).click();
  ok(`[${sufixo}] Etapa 2 mostra erros`, (await p.locator('[aria-invalid="true"]').count()) >= 3);
  await p.screenshot({ path: `${saida}/orcamento-2-erros-${sufixo}.jpg`, fullPage: true });
  await p.getByLabel("Endereço atual").fill("Santa Maria — DF, QR 106");
  await p.getByLabel("Novo endereço").fill("Águas Claras — DF, Rua 25 Norte");
  await p.getByLabel("Data da mudança").fill("2027-01-23");
  await p.locator("main label").filter({ hasText: /^Apartamento$/ }).click();
  await p.getByLabel("Informações complementares (opcional)").fill("2 quartos; origem sem elevador, 2º andar.");
  await p.screenshot({ path: `${saida}/orcamento-2-preenchido-${sufixo}.jpg`, fullPage: true });
  await p.getByRole("button", { name: "Continuar" }).click();
  await p.waitForTimeout(500);

  // Etapa 3
  await p.getByRole("button", { name: "Continuar" }).click();
  ok(`[${sufixo}] Etapa 3 valida contato e consentimento`, await p.getByText("Autorize o contato para receber o orçamento.").isVisible());
  await p.getByLabel("Seu nome").fill("Mariana Costa");
  await p.getByLabel("WhatsApp para retorno").fill("61988887777");
  ok(`[${sufixo}] Máscara de telefone`, (await p.getByLabel("WhatsApp para retorno").inputValue()) === "(61) 98888-7777");
  await p.getByText(/Autorizo a Bob Log/).click();
  await p.screenshot({ path: `${saida}/orcamento-3-contato-${sufixo}.jpg`, fullPage: true });
  await p.getByRole("button", { name: "Continuar" }).click();
  await p.waitForTimeout(500);

  // Etapa 4: revisão + editar + voltar
  ok(`[${sufixo}] Revisão mostra dados`, await p.getByText("Águas Claras — DF, Rua 25 Norte").first().isVisible());
  await p.getByRole("button", { name: /Ver a mensagem/ }).click();
  await p.screenshot({ path: `${saida}/orcamento-4-revisao-${sufixo}.jpg`, fullPage: true });
  await p.getByRole("button", { name: "Editar transporte" }).click();
  await p.waitForTimeout(500);
  ok(`[${sufixo}] "Editar" volta à etapa 2 com dados`, (await p.getByLabel("Endereço atual").inputValue()).startsWith("Santa Maria"));
  await p.getByLabel("Data da mudança").fill("2027-01-30");
  await p.getByRole("button", { name: "Continuar" }).click();
  await p.waitForTimeout(400);
  await p.getByRole("button", { name: "Continuar" }).click();
  await p.waitForTimeout(400);
  ok(`[${sufixo}] Edição refletida na revisão`, await p.getByText("30/01/2027").first().isVisible());

  // Etapa 5
  await p.getByRole("button", { name: "Enviar solicitação" }).click();
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${saida}/orcamento-5-processando-${sufixo}.jpg` });
  await p.getByRole("heading", { name: "Solicitação registrada." }).waitFor({ timeout: 5000 });
  const protocolo = await p.locator("dd.font-mono").first().textContent();
  ok(`[${sufixo}] Protocolo gerado`, /^BL-\d{8}-[A-Z0-9]{4}$/.test(protocolo ?? ""), protocolo);
  ok(`[${sufixo}] Aviso de demonstração`, await p.getByText(/nenhuma solicitação real foi enviada/).isVisible());
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${saida}/orcamento-5-confirmacao-${sufixo}.jpg`, fullPage: true });

  // WhatsApp simulado
  await p.getByRole("button", { name: "Enviar também pelo WhatsApp" }).click();
  const dialog = p.locator("dialog[open]");
  ok(`[${sufixo}] Simulador WhatsApp abre`, await dialog.isVisible());
  ok(`[${sufixo}] Mensagem contém protocolo`, (await dialog.textContent()).includes(protocolo));
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${saida}/whatsapp-simulado-${sufixo}.jpg` });
  await p.keyboard.press("Escape");
  ok(`[${sufixo}] Esc fecha o simulador`, (await p.locator("dialog[open]").count()) === 0);

  // Histórico na apresentação + restaurar
  await p.goto(base + "/apresentacao", { waitUntil: "networkidle" });
  ok(`[${sufixo}] Histórico mostra o pedido`, await p.getByText(protocolo).isVisible());
  await p.getByRole("button", { name: "Restaurar demonstração" }).last().click();
  await p.waitForTimeout(300);
  ok(`[${sufixo}] Restaurar limpa o histórico`, (await p.getByText(protocolo).count()) === 0);

  ok(`[${sufixo}] Sem erros de JavaScript no fluxo`, erros.length === 0, erros.join(" | "));
  await ctx.close();
}

await fluxoOrcamento({ width: 1440, height: 900 }, "desktop");
await fluxoOrcamento({ width: 390, height: 844 }, "mobile");

// Cena 06 da home ("Qual é o seu próximo destino?") → rascunho → orçamento pré-preenchido
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const p = await ctx.newPage();
  const erros = [];
  p.on("pageerror", (e) => erros.push(e.message));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const cena = p.locator("section.dst");
  await cena.scrollIntoViewIfNeeded();
  await cena.getByRole("button", { name: "Continuar orçamento" }).click();
  ok("Cena 06: exige serviço", await cena.getByText("Escolha um serviço para continuar.").isVisible());
  await cena.getByLabel("Serviço").selectOption("guincho-24h");
  ok("Cena 06: carga muda conforme o serviço", await cena.getByLabel("Tipo de veículo").isVisible());
  await cena.getByLabel("Onde o veículo está").fill("Taguatinga — DF");
  await cena.getByLabel("Para onde levar").fill("Asa Sul");
  await cena.getByLabel("Tipo de veículo").selectOption("Moto");
  ok("Cena 06: manifesto acompanha o formulário", (await cena.locator(".dst-manifesto").textContent()).includes("Taguatinga — DF"));
  await cena.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
  ok("Cena 06: WhatsApp abre o simulador com o pedido", (await p.locator("dialog[open]").textContent()).includes("Taguatinga"));
  await p.keyboard.press("Escape");
  await p.screenshot({ path: `${saida}/home-cena-06.jpg` });
  await cena.getByRole("button", { name: "Continuar orçamento" }).click();
  await p.waitForURL(/\/orcamento\/?$/);
  await p.getByRole("heading", { name: "Onde está o veículo?" }).waitFor();
  ok("Cena 06 leva ao orçamento com guincho pré-selecionado", true);
  ok("Origem chega preenchida", (await p.getByLabel("Onde o veículo está").inputValue()) === "Taguatinga — DF");
  ok("Guincho tem opção 'Agora / urgente'", await p.getByText("Agora / urgente").isVisible());
  await p.getByLabel("Onde o veículo está").fill("Taguatinga Norte — DF");
  await p.waitForTimeout(600);
  await p.reload({ waitUntil: "networkidle" });
  ok("Rascunho recuperado após recarregar", (await p.getByLabel("Onde o veículo está").inputValue()) === "Taguatinga Norte — DF");
  ok("Aviso de rascunho recuperado", await p.getByText("Continuamos de onde você parou.").isVisible());
  await p.getByRole("button", { name: "Começar do zero" }).click();
  await p.waitForTimeout(700);
  ok("'Começar do zero' reinicia", await p.getByRole("heading", { name: "Qual serviço você precisa?" }).isVisible());

  // Cena 04: o botão de cada serviço leva ao orçamento daquele serviço
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.locator(".srv").getByRole("link", { name: /Orçar mudança/ }).click();
  await p.waitForURL(/\/orcamento\/?$/);
  const etapaMudanca = await p.getByRole("heading", { name: "Conte sobre o transporte." }).waitFor({ timeout: 8000 }).then(() => true, () => false);
  ok("Cena 04: 'Orçar mudança' pré-seleciona Mudanças", etapaMudanca && (await p.getByText("Tipo de mudança").first().isVisible()));
  ok("Home e fluxo sem erros de JavaScript", erros.length === 0, erros.join(" | "));
  await ctx.close();
}

// Menu mobile
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "Abrir menu" }).click();
  ok("Menu mobile abre", await p.locator("#menu-mobile").isVisible());
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${saida}/menu-mobile.jpg` });
  await p.keyboard.press("Escape");
  ok("Esc fecha o menu mobile", await p.locator("#menu-mobile").isHidden());
  await p.getByRole("button", { name: "Abrir menu" }).click();
  await p.locator("#menu-mobile").getByRole("link", { name: /Dúvidas/ }).click();
  await p.waitForURL(/\/duvidas\/?$/);
  ok("Link do menu navega e fecha o menu", await p.locator("#menu-mobile").isHidden());
  await ctx.close();
}

// Filtro de serviços, verificador de região, busca de dúvidas, contato, foto ampliada
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const p = await ctx.newPage();
  await p.goto(base + "/servicos", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /^Veículos/ }).click();
  ok("Filtro 'Veículos' mostra 1 serviço", (await p.locator("main article").count()) === 1);
  await p.getByRole("button", { name: /^Longa distância/ }).click();
  ok("Filtro 'Longa distância' mostra 2 serviços", (await p.locator("main article").count()) === 2);
  await p.screenshot({ path: `${saida}/servicos-filtro.jpg` });

  await p.goto(base + "/servicos/guincho-24h", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /Ampliar foto/ }).click();
  ok("Foto ampliada abre em modal", await p.locator("dialog[open]").isVisible());
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${saida}/foto-ampliada.jpg` });
  await p.keyboard.press("Escape");

  await p.goto(base + "/atendimento", { waitUntil: "networkidle" });
  await p.getByLabel(/Digite sua região/).fill("Sobradinho");
  await p.getByRole("button", { name: "Verificar atendimento" }).click();
  ok("Verificador: região do DF atendida", await p.getByText("Atendemos Sobradinho").isVisible());
  await p.screenshot({ path: `${saida}/atendimento-df.jpg` });
  await p.getByLabel(/Digite sua região/).fill("Minas Gerais");
  await p.getByRole("button", { name: "Verificar atendimento" }).click();
  ok("Verificador: estado → interestadual", await p.getByText(/Minas Gerais \(MG\)/).isVisible());
  await p.getByLabel(/Digite sua região/).fill("Atlântida");
  await p.getByRole("button", { name: "Verificar atendimento" }).click();
  ok("Verificador: termo desconhecido", await p.getByText(/Não encontramos/).isVisible());

  await p.goto(base + "/duvidas", { waitUntil: "networkidle" });
  await p.getByLabel("Buscar").fill("guincho");
  ok("Busca de dúvidas filtra", (await p.locator("main details").count()) >= 1 && (await p.locator("main details").count()) < 12);
  await p.getByLabel("Buscar").fill("xyzabc");
  ok("Busca sem resultado mostra estado vazio", await p.getByText(/Nenhuma dúvida encontrada/).isVisible());
  await p.getByRole("button", { name: "Limpar busca" }).click();
  await p.getByRole("button", { name: "Mudanças", exact: true }).click();
  ok("Filtro de categoria", (await p.locator("main details").count()) === 2);
  await p.locator("main details summary").first().click();
  ok("Acordeão abre", (await p.locator("main details[open]").count()) === 1);

  await p.goto(base + "/contato", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
  ok("Contato: validação", (await p.locator('main [aria-invalid="true"]').count()) === 3);
  await p.getByLabel("Nome").fill("Carlos");
  await p.getByLabel("Telefone / WhatsApp").fill("61999990000");
  await p.getByLabel("Mensagem").fill("Vocês atendem no Gama no domingo?");
  await p.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
  ok("Contato: abre simulador com a mensagem", (await p.locator("dialog[open]").textContent()).includes("Gama no domingo"));
  await p.keyboard.press("Escape");

  // Redes sociais nunca apontam para contas antigas
  const antigas = await p.locator('a[href*="instagram.com/boblogtransportes"], a[href*="facebook.com/boblogtransportes"]').count();
  ok("Nenhum link para redes antigas", antigas === 0);

  // Links internos: todos respondem 200
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const hrefs = new Set();
  for (const rota of ["/", "/servicos", "/contato", "/apresentacao"]) {
    await p.goto(base + rota, { waitUntil: "networkidle" });
    for (const h of await p.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")))) hrefs.add(h.split("#")[0]);
  }
  const quebrados = [];
  for (const h of hrefs) {
    const r = await p.request.get(new URL(h, base).href); // href já traz o basePath, se houver
    if (r.status() !== 200) quebrados.push(`${h} (${r.status()})`);
  }
  ok(`Links internos (${hrefs.size}) sem quebra`, quebrados.length === 0, quebrados.join(", "));

  // Indexação bloqueada
  // Em subpasta (GitHub Pages) robots.txt não se aplica: só vale na raiz do domínio.
  if (new URL(base).pathname.length > 1) console.log("➖ robots.txt: não se aplica em subpasta (proteção pela meta noindex)");
  else {
    const robots = await (await p.request.get(base + "/robots.txt")).text();
    ok("robots.txt bloqueia tudo na demo", /Disallow: \/\s*$/m.test(robots));
  }
  await p.goto(base + "/", { waitUntil: "networkidle" });
  ok("meta robots noindex", (await p.locator('meta[name="robots"]').getAttribute("content"))?.includes("noindex"));
  const h1s = await p.locator("h1").count();
  ok("Home com um único h1", h1s === 1);
  await ctx.close();
}

await b.close();
const falhas = resultados.filter((r) => !r.ok);
console.log(`\n${resultados.length - falhas.length}/${resultados.length} verificações aprovadas`);
process.exit(falhas.length ? 1 : 0);
