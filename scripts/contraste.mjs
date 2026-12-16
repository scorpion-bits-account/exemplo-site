// Contraste DURANTE a rolagem/animação.
// Para cada posição de rolagem: (1) lista os trechos de texto visíveis e sua cor real,
// (2) deixa todo texto transparente e fotografa só o fundo, (3) mede, pixel a pixel sob cada
// trecho, o pior contraste (percentil 5 do fundo). Ignora texto decorativo (aria-hidden) e
// texto em transição (opacidade efetiva < 0,98), que é contado à parte.
// Uso: BASE_URL=http://localhost:3000 node scripts/contraste.mjs [rota] [larguraxaltura] [passos]
// Na home, use a rota "/?semsnap": sem o snap entre cenas o script mede também o meio das transições.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.env.BASE_URL ?? "http://localhost:3000";
const rota = process.argv[2] ?? "/";
const [W, H] = (process.argv[3] ?? "1440x900").split("x").map(Number);
const passos = Number(process.argv[4] ?? 40);

const lum = (r, g, b) => {
  const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const razao = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto(base + rota, { waitUntil: "networkidle" });
await p.waitForTimeout(3500);
const altura = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);

const falhas = new Map();
let transicao = 0;
let medidos = 0;

// POS="1147,1720" mede só essas posições (útil para investigar uma falha)
const posicoes = process.env.POS ? process.env.POS.split(",").map(Number) : Array.from({ length: passos + 1 }, (_, i) => Math.round((altura * i) / passos));
for (const y of posicoes) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(1300);

  const trechos = await p.evaluate(() => {
    const out = [];
    // camadas fixas (cabeçalho, faixa da demo, barra inferior): texto que passa por baixo delas está oculto, não ilegível
    const fixos = [...document.querySelectorAll("body *")]
      .filter((e) => getComputedStyle(e).position === "fixed" && e.offsetWidth && !e.closest(".pin-spacer"))
      .map((e) => [e, e.getBoundingClientRect()]);
    const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const opac = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o; };
    while (andar.nextNode()) {
      const n = andar.currentNode;
      const txt = n.textContent.trim();
      if (!txt) continue;
      const el = n.parentElement;
      if (!el || el.closest("[aria-hidden='true'], script, style, noscript, .sr-only, [hidden], option, nextjs-portal")) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") continue;
      // recorte: interseção com todo ancestral que esconde o que transborda (máscaras de título, palcos)
      // começa pela própria caixa do elemento: com line-height < 1 a caixa do Range é maior que as letras
      let caixaEl = el;
      while (caixaEl.parentElement && getComputedStyle(caixaEl).display === "inline") caixaEl = caixaEl.parentElement;
      const eb = caixaEl.getBoundingClientRect();
      let clip = [Math.max(0, eb.left), Math.max(0, eb.top), Math.min(innerWidth, eb.right), Math.min(innerHeight, eb.bottom)];
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const c = getComputedStyle(e);
        if (c.overflowX !== "visible" || c.overflowY !== "visible" || c.clipPath !== "none") {
          const b = e.getBoundingClientRect();
          clip = [Math.max(clip[0], b.left), Math.max(clip[1], b.top), Math.min(clip[2], b.right), Math.min(clip[3], b.bottom)];
        }
      }
      const svg = el instanceof SVGElement;
      const r = document.createRange(); r.selectNodeContents(n);
      for (const rect of r.getClientRects()) {
        const x0 = Math.max(clip[0], rect.left), y0 = Math.max(clip[1], rect.top);
        const x1 = Math.min(clip[2], rect.right), y1 = Math.min(clip[3], rect.bottom);
        if (x1 - x0 < 4 || y1 - y0 < 4) continue;
        if (fixos.some(([f, b]) => !f.contains(el) && b.left < x1 && b.right > x0 && b.top < y1 && b.bottom > y0)) continue;
        // o ponto central precisa estar de fato visível (não coberto nem recortado)
        const topo = document.elementFromPoint((x0 + x1) / 2, (y0 + y1) / 2);
        if (!topo || !(topo === el || el.contains(topo) || topo.contains(el))) continue;
        const peso = Number(cs.fontWeight);
        // em SVG o tamanho efetivo é a altura renderizada da linha
        const tam = svg ? (rect.bottom - rect.top) / 1.2 : parseFloat(cs.fontSize);
        out.push({ txt: txt.slice(0, 40), cor: svg ? cs.fill : cs.color, op: opac(el), grande: tam >= 24 || (tam >= 18.66 && peso >= 700), caixa: [x0, y0, x1, y1].map(Math.round) });
      }
    }
    return out;
  });

  await p.addStyleTag({ content: "*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important} input::placeholder{color:transparent!important} svg text,svg tspan{fill:transparent!important;stroke:transparent!important}", });
  const png = await p.screenshot({ type: "png" });
  await p.evaluate(() => document.querySelectorAll("style").forEach((s) => s.textContent.startsWith("*{color:transparent") && s.remove()));

  const { PNG } = await import("pngjs").catch(() => ({ PNG: null }));
  const img = PNG ? PNG.sync.read(png) : null;
  if (!img) throw new Error("pngjs não encontrado — instale com: npm i -D pngjs");

  for (const t of trechos) {
    if (t.op < 0.98) { transicao++; continue; }
    const m = t.cor.match(/[\d.]+/g).map(Number);
    if (m.length > 3 && m[3] < 0.98) { transicao++; continue; }
    const lt = lum(m[0], m[1], m[2]);
    const [x0, y0, x1, y1] = t.caixa;
    const rs = [];
    for (let yy = y0; yy < y1; yy += 2) for (let xx = x0; xx < x1; xx += 2) {
      const k = (yy * img.width + xx) * 4;
      rs.push(razao(lt, lum(img.data[k], img.data[k + 1], img.data[k + 2])));
    }
    rs.sort((a, b) => a - b);
    const pior = rs[Math.floor(rs.length * 0.05)] ?? 21;
    medidos++;
    const minimo = t.grande ? 3 : 4.5;
    if (pior < minimo) {
      const chave = t.txt;
      const atual = falhas.get(chave);
      if (!atual || atual.pior > pior) falhas.set(chave, { pior: +pior.toFixed(2), minimo, y, grande: t.grande, caixa: t.caixa });
    }
  }
}

console.log(`Rota ${rota} @ ${W}x${H}: ${posicoes.length} posições, ${medidos} medições, ${transicao} trechos em transição (ignorados).`);
if (!falhas.size) console.log("✅ Nenhum texto abaixo do mínimo WCAG AA.");
for (const [txt, f] of falhas) console.log(`❌ "${txt}" — ${f.pior}:1 (mín. ${f.minimo}) em scrollY=${f.y}${process.env.POS ? " caixa " + f.caixa.join(",") : ""}`);
await b.close();
process.exit(falhas.size ? 1 : 0);
