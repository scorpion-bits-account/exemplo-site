"use client";

/**
 * CENA 04 · What We Move
 * Desktop com movimento: a seção fixa e a rolagem vertical percorre um trilho horizontal
 * de cinco painéis — cada serviço com cor, foto e composição próprias.
 * Celular, movimento reduzido ou sem JS: os mesmos painéis empilhados.
 */
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, PERFIS, ScrollTrigger } from "@/lib/gsap";
import { servicos, categorias } from "@/data/servicos";
import { BRASIL_PATH, BRASIL_VIEWBOX, CIDADES } from "./brasil";

/** Identidade de cada painel: fundo sólido + tom do texto (contraste medido no CINEMATIC_DESIGN_PLAN.md). */
const TEMAS: Record<string, "claro" | "escuro" | "ouro" | "noite" | "areia"> = {
  "fretes-e-carretos": "claro",
  "mudancas-sob-medida": "escuro",
  "guincho-24h": "ouro",
  "transporte-interestadual": "noite",
  "cargas-especiais": "areia",
};

const ROTAS = ["Manaus", "Fortaleza", "Salvador", "São Paulo", "Porto Alegre", "Belém"] as const;

function MapaRotas() {
  const [x0, y0] = CIDADES["Brasília"];
  return (
    <svg viewBox={BRASIL_VIEWBOX} className="srv-mapa" role="img" aria-label="Contorno do Brasil com rotas saindo de Brasília">
      <path d={BRASIL_PATH} fill="none" stroke="#4a4844" strokeWidth="3" />
      {ROTAS.map((d) => {
        const [x1, y1] = CIDADES[d];
        const mx = (x0 + x1) / 2 - (y1 - y0) * 0.2;
        const my = (y0 + y1) / 2 + (x1 - x0) * 0.2;
        return (
          <g key={d}>
            <path d={`M${x0},${y0} Q${mx.toFixed(1)},${my.toFixed(1)} ${x1},${y1}`} fill="none" stroke="#e8b54a" strokeWidth="3" strokeDasharray="10 9" />
            <circle cx={x1} cy={y1} r="8" fill="#080808" stroke="#e8b54a" strokeWidth="3" />
          </g>
        );
      })}
      <circle cx={x0} cy={y0} r="26" fill="#e8b54a" opacity="0.2" />
      <circle cx={x0} cy={y0} r="11" fill="#e8b54a" />
    </svg>
  );
}

export function CenaServicos() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(PERFIS.desktop, () => {
        const secao = raiz.current!;
        const trilho = secao.querySelector<HTMLElement>(".srv-trilho")!;
        const distancia = () => trilho.scrollWidth - window.innerWidth;

        const mover = gsap.to(trilho, {
          x: () => -distancia(),
          ease: "none",
          scrollTrigger: {
            id: "servicos",
            trigger: secao.querySelector(".srv-palco"),
            pin: true,
            start: "top top",
            end: () => "+=" + distancia(),
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(secao.querySelector(".srv-progresso > span"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: secao.querySelector(".srv-palco"), start: "top top", end: () => "+=" + distancia(), scrub: true },
        });

        // Cada painel revela a foto e a tipografia quando entra pela direita
        secao.querySelectorAll<HTMLElement>(".srv-painel").forEach((painel) => {
          const foto = painel.querySelector(".srv-foto");
          const st = { trigger: painel, containerAnimation: mover, start: "left 92%", end: "left 30%", scrub: true };
          if (foto) {
            gsap.fromTo(foto, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: st });
            gsap.fromTo(foto.querySelector("img, svg"), { scale: 1.3, xPercent: 8 }, { scale: 1, xPercent: 0, ease: "none", scrollTrigger: st });
          }
          gsap.fromTo(painel.querySelector(".srv-numero"), { xPercent: 40 }, { xPercent: -20, ease: "none", scrollTrigger: { ...st, end: "right left" } });
          gsap.fromTo(painel.querySelectorAll(".srv-anima"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out", scrollTrigger: { ...st, end: "left 45%" } });
        });

        // Teclado: ao focar um link dentro de um painel fora da tela, rola até ele
        const aoFocar = (e: FocusEvent) => {
          // só foco por teclado: um clique de mouse não pode mover a cena sob o ponteiro
          if (!(e.target as HTMLElement).matches(":focus-visible")) return;
          const painel = (e.target as HTMLElement).closest<HTMLElement>(".srv-painel, .srv-abertura");
          const gatilho = mover.scrollTrigger;
          if (!painel || !gatilho) return;
          trilho.parentElement!.scrollLeft = 0;
          const frac = Math.min(1, Math.max(0, painel.offsetLeft / distancia()));
          window.scrollTo({ top: gatilho.start + frac * (gatilho.end - gatilho.start), behavior: "instant" as ScrollBehavior });
        };
        secao.addEventListener("focusin", aoFocar);
        ScrollTrigger.refresh();
        return () => secao.removeEventListener("focusin", aoFocar);
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="srv" aria-labelledby="srv-titulo">
      <div className="srv-palco">
        <div className="srv-trilho">
          <div className="srv-abertura">
            <p className="label text-ouro">Serviços</p>
            <h2 id="srv-titulo" className="srv-abertura-titulo">
              O que
              <br />
              movemos<span className="text-ouro">.</span>
            </h2>
            <p className="srv-abertura-texto">Cinco serviços, um só atendimento — do móvel avulso ao veículo que precisa de guincho.</p>
            <Link href="/servicos" className="btn btn-secondary mt-8 self-start">
              Todos os serviços <ArrowRight className="seta size-4" aria-hidden />
            </Link>
          </div>

          {servicos.map((s) => {
            const tema = TEMAS[s.slug] ?? "escuro";
            const cats = s.categorias.map((c) => categorias.find((k) => k.id === c)?.rotulo).filter(Boolean).join(" · ");
            return (
              <article key={s.slug} className={`srv-painel srv-${tema}`} aria-labelledby={`srv-${s.slug}`}>
                <span className="srv-numero" aria-hidden>
                  {s.numero}
                </span>
                <div className="srv-texto">
                  <p className="srv-anima srv-rotulo">
                    Serviço {s.numero} · {cats}
                  </p>
                  <h3 id={`srv-${s.slug}`} className="srv-anima srv-nome">
                    {s.nome}
                  </h3>
                  <p className="srv-anima srv-chamada">{s.chamada}</p>
                  <p className="srv-anima srv-resumo">{s.resumo}</p>
                  <ul className="srv-anima srv-ideal" aria-label="Ideal para">
                    {s.idealPara.slice(0, 3).map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <div className="srv-anima srv-acoes">
                    <Link href={`/orcamento?servico=${s.slug}`} className="btn srv-btn-1">
                      Orçar {s.nomeCurto.toLowerCase()} <ArrowRight className="seta size-4" aria-hidden />
                    </Link>
                    <Link href={`/servicos/${s.slug}`} className="btn srv-btn-2">
                      Ver detalhes
                    </Link>
                  </div>
                </div>
                <figure className="srv-foto">
                  {s.imagem ? (
                    <Image src={s.imagem.src} alt={s.imagem.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
                  ) : (
                    <MapaRotas />
                  )}
                  {s.imagem && <figcaption className="srv-legenda">Foto da frota Bob Log</figcaption>}
                </figure>
              </article>
            );
          })}
        </div>
        <div className="srv-progresso" aria-hidden>
          <span />
        </div>
      </div>
    </section>
  );
}
