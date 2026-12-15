// Uso: node scripts/capturas.mjs <saida> <rota1,rota2> [larguras]
// Captura a dobra e a página inteira em várias resoluções (deviceScaleFactor 1).
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // Playwright pré-instalado no ambiente (ou: npm i -D playwright)
const [, , saida = "docs/screenshots/depois", rotas = "/", tams = "1920x1080,1440x900,1280x720,768x1024,390x844,360x800"] = process.argv;
const base = process.env.BASE_URL ?? "http://localhost:3000";
const b = await chromium.launch();
for (const t of tams.split(",")) {
  const [w, h] = t.split("x").map(Number);
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const p = await ctx.newPage();
  const erros = [];
  p.on("console", (m) => m.type() === "error" && !m.text().startsWith("Failed to load resource") && erros.push(m.text()));
  p.on("pageerror", (e) => erros.push(e.message));
  p.on("response", (r) => r.status() >= 400 && erros.push(`${r.status()} ${r.url()}`));
  for (const r of rotas.split(",")) {
    await p.goto(base + r, { waitUntil: "networkidle" });
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await p.waitForTimeout(700);
    const nome = (r === "/" ? "inicio" : r.slice(1).replace(/[/?=&]/g, "_")) + `-${w}x${h}`;
    await p.screenshot({ path: `${saida}/${nome}.jpg` });
    await p.screenshot({ path: `${saida}/${nome}-completa.jpg`, fullPage: true });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(`${nome}: overflow=${overflow}px erros=${erros.length ? erros.join(" | ") : 0}`);
    erros.length = 0;
  }
  await ctx.close();
}
await b.close();
