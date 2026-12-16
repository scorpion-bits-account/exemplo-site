"use client";

/**
 * CENA 05 · Care in Every Detail — "Cada destino. Um compromisso."
 * Cena clara. À esquerda (fixa por CSS sticky, sem prender a rolagem) o compartimento de carga;
 * cada compromisso real da empresa (empresa.ts → diferenciais) acomoda uma caixa.
 * Abaixo, o "como funciona" vira uma estrada com quatro paradas que se desenha com a rolagem.
 */
import { useRef } from "react";
import { gsap, useGSAP, PERFIS } from "@/lib/gsap";
import { diferenciais, comoFunciona } from "@/data/empresa";

/** Caixas no compartimento (x, y, largura, altura) — coordenadas do viewBox 0 0 560 320 */
const CAIXAS = [
  [36, 168, 170, 120],
  [214, 198, 128, 90],
  [350, 148, 172, 140],
  [222, 120, 110, 78],
] as const;

function Compartimento() {
  return (
    <svg viewBox="0 0 560 320" className="cmp-svg" role="img" aria-label="Ilustração do compartimento de carga com quatro caixas bem acomodadas">
      {/* parede do baú em corte */}
      <rect x="14" y="14" width="532" height="282" fill="#e9e5dc" stroke="#101010" strokeWidth="4" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={14 + (i + 1) * 53.2} y1="14" x2={14 + (i + 1) * 53.2} y2="296" stroke="#d6d0c3" strokeWidth="2" />
      ))}
      <line x1="14" y1="60" x2="546" y2="60" stroke="#101010" strokeWidth="2" strokeDasharray="6 8" opacity="0.35" />
      {/* piso */}
      <rect x="14" y="288" width="532" height="14" fill="#101010" />
      {CAIXAS.map(([x, y, w, h], i) => (
        <g key={i} className="cmp-caixa">
          <rect x={x} y={y} width={w} height={h} fill="#c99a52" stroke="#101010" strokeWidth="3" />
          <rect x={x + w / 2 - 12} y={y} width="24" height={h} fill="#e8b54a" opacity="0.9" />
          <line x1={x} y1={y + 16} x2={x + w} y2={y + 16} stroke="#101010" strokeWidth="2" opacity="0.25" />
          <text x={x + 12} y={y + h - 12} fill="#101010" fontSize="15" fontWeight="800" fontFamily="var(--font-barlow), sans-serif" letterSpacing="1.5">
            0{i + 1}
          </text>
        </g>
      ))}
      {/* cinta de amarração */}
      <path className="cmp-cinta" d="M14 112 C 180 98, 380 98, 546 112" fill="none" stroke="#101010" strokeWidth="4" pathLength={1} />
    </svg>
  );
}

export function CenaCompromisso() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: PERFIS.desktop, compacto: PERFIS.compacto }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };
        const q = gsap.utils.selector(raiz);
        const itens = q(".cmp-item");
        const caixas = q(".cmp-caixa");

        // Desktop: o compartimento fica fixo (sticky) e cada compromisso acomoda uma caixa.
        // Compacto: o compartimento rola junto, então as caixas caem enquanto ele está na tela.
        itens.forEach((item, i) => {
          const st = desktop
            ? { trigger: item, start: "top 78%", end: "top 42%", scrub: 0.6 }
            : { trigger: q(".cmp-svg")[0], start: `top ${82 - i * 9}%`, end: `top ${62 - i * 9}%`, scrub: 0.6 };
          gsap.fromTo(caixas[i], { y: -260, autoAlpha: 0, rotation: i % 2 ? 6 : -5, transformOrigin: "50% 100%" }, { y: 0, autoAlpha: 1, rotation: 0, ease: "bounce.out", scrollTrigger: st });
        });
        gsap.fromTo(q(".cmp-cinta"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: desktop ? { trigger: itens[itens.length - 1], start: "top 45%", end: "top 25%", scrub: true } : { trigger: q(".cmp-svg")[0], start: "top 30%", end: "top 15%", scrub: true } });

        // Estrada do "como funciona": a linha se desenha e cada parada acende
        gsap.fromTo(q(".cf-linha-progresso"), { scaleX: desktop ? 0 : 1, scaleY: desktop ? 1 : 0 }, { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: q(".cf-lista")[0], start: "top 80%", end: desktop ? "bottom 60%" : "bottom 70%", scrub: true } });
        q(".cf-parada").forEach((p) => {
          gsap.fromTo(p, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, ease: "power2.out", scrollTrigger: { trigger: p, start: "top 88%", end: "top 66%", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="cmp" aria-labelledby="cmp-titulo">
      <div className="container-bl cmp-grade">
        <div className="cmp-fixo">
          <p className="label text-ouro-escuro">Compromisso</p>
          <h2 id="cmp-titulo" className="cmp-titulo">
            Cada destino<span className="text-ouro-escuro">.</span>
            <br />
            Um compromisso<span className="text-ouro-escuro">.</span>
          </h2>
          <Compartimento />
        </div>

        <ol className="cmp-lista">
          {diferenciais.map((d, i) => (
            <li key={d.titulo} className="cmp-item">
              <span className="cmp-num">0{i + 1}</span>
              <h3 className="cmp-item-titulo">{d.titulo}</h3>
              <p className="cmp-item-texto">{d.texto}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="container-bl cf">
        <div className="cf-cabeca">
          <p className="label text-ouro-escuro">Como funciona</p>
          <h2 className="cf-titulo">Quatro paradas até a entrega.</h2>
        </div>
        <div className="cf-trilho">
          <span className="cf-linha" aria-hidden>
            <span className="cf-linha-progresso" />
          </span>
          <ol className="cf-lista">
          {comoFunciona.map((p, i) => (
            <li key={p.titulo} className="cf-parada">
              <span className="cf-marco" aria-hidden>
                {i + 1}
              </span>
              <h3 className="cf-parada-titulo">{p.titulo}</h3>
              <p className="cf-parada-texto">{p.texto}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
