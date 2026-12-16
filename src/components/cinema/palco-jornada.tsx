"use client";

/**
 * CENAS 01–03 · The Arrival → The Journey Begins → From Origin to Destination
 * Um só mundo, uma só câmera, um só caminhão. A rolagem controla a timeline (scrub);
 * rolar para trás desfaz o movimento. Sem JS ou com movimento reduzido, os blocos
 * aparecem em sequência estática (ver .palco no globals.css).
 */
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { gsap, useGSAP, PERFIS } from "@/lib/gsap";
import { CaminhaoLateral } from "./caminhao-lateral";
import {
  SkylineBrasilia,
  Cerrado,
  BeiraEstrada,
  CaminhaoAereoForma,
} from "./cenario";
import { BRASIL_PATH, BRASIL_VIEWBOX, CIDADES } from "./brasil";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { empresa } from "@/data/empresa";
import { servicos } from "@/data/servicos";

const DESTINOS = [
  "Manaus",
  "Belém",
  "Fortaleza",
  "Salvador",
  "Belo Horizonte",
  "Rio de Janeiro",
  "São Paulo",
  "Porto Alegre",
  "Cuiabá",
] as const;

function rota(destino: string) {
  const [x0, y0] = CIDADES["Brasília"];
  const [x1, y1] = CIDADES[destino];
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const k = 0.22;
  return `M${x0},${y0} Q${(mx - dy * k).toFixed(1)},${(my + dx * k).toFixed(1)} ${x1},${y1}`;
}

const TRES = ["fretes-e-carretos", "mudancas-sob-medida", "guincho-24h"]
  .map((slug) => servicos.find((s) => s.slug === slug)!)
  .filter(Boolean);

export function PalcoJornada() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: PERFIS.desktop, compacto: PERFIS.compacto }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };
        const q = gsap.utils.selector(raiz);
        const cena = q(".palco-cena")[0];
        const rodasIntro = q(".cl-roda-intro");
        const rodas = q(".cl-roda");
        const rotaPrincipal = raiz.current!.querySelector<SVGPathElement>(
          ".mapa-rota-principal",
        )!;

        /* ---------- Entrada (carregamento, não rolagem) ---------- */
        if (window.scrollY < 40) {
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .from(q(".caminhao-intro"), { x: "-115vw", duration: 2.1 }, 0)
            .from(
              rodasIntro,
              { rotation: -720, duration: 2.1, transformOrigin: "50% 50%" },
              0,
            )
            .from(
              q(".fantasma-in"),
              { autoAlpha: 0, x: "8vw", duration: 2.4 },
              0.2,
            )
            .from(
              q(".cl-farol-luz"),
              {
                autoAlpha: 0,
                duration: 0.08,
                repeat: 3,
                yoyo: true,
                ease: "none",
              },
              1.7,
            )
            .from(
              q(".hl-entra"),
              { yPercent: 115, duration: 1.1, stagger: 0.1 },
              0.5,
            )
            .from(
              q(".hero-apoio"),
              { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1 },
              1.0,
            )
            .from(
              q(".indicador-rolagem"),
              { autoAlpha: 0, duration: 0.8 },
              1.8,
            );
        }

        /* ---------- Timeline guiada pela rolagem ---------- */
        // Quanto a faixa do chão sobe na cena 02. No compacto, calculado para as rodas pararem logo acima da lista.
        const subida = desktop
          ? "-26vh"
          : () => {
              const lista = q(".faixa-lista")[0].getBoundingClientRect().top - cena.getBoundingClientRect().top;
              const rodas = cena.offsetHeight * 0.88;
              return Math.min(0, lista - 14 - rodas);
            };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: cena,
            pin: true,
            start: "top top",
            end: desktop ? "+=720%" : "+=560%",
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 01 → 02: o título sai, o caminhão parte e a faixa do chão sobe
        // fromTo explícito: a entrada (acima) não pode virar o "estado inicial" gravado pelo scrub
        // Entrada (acima) anima os elementos internos; a rolagem anima os invólucros: nunca disputam a mesma propriedade.
        tl.to(
          q(".hl-sai"),
          { yPercent: -115, stagger: 1, duration: 6, ease: "power2.in" },
          0,
        )
          .to(q(".hero-lado"), { opacity: 0, y: -30, duration: 5 }, 0)
          .to(q(".hero-rotulo-saida"), { autoAlpha: 0, y: -20, duration: 4 }, 0)
          .to(q(".indicador-saida"), { autoAlpha: 0, duration: 3 }, 0)
          // invisível também não recebe clique (o foco por teclado continua possível — ver aoFocar)
          .set(q(".hero-lado"), { pointerEvents: "none" }, 4)
          .set(q(".faixa-nome"), { pointerEvents: "auto" }, 14)
          .set(q(".faixa-nome"), { pointerEvents: "none" }, 27)
          .to(
            rodas,
            { rotation: 900, duration: 30, transformOrigin: "50% 50%" },
            0,
          )
          .to(
            q(".caminhao"),
            {
              x: desktop ? "-14vw" : "0vw",
              scale: desktop ? 0.82 : 0.9,
              transformOrigin: "50% 100%",
              duration: 14,
              ease: "power1.inOut",
            },
            4,
          )
          .to(q(".fantasma"), { x: "-30vw", autoAlpha: 0.35, duration: 24 }, 0)
          .to(
            [q(".chao"), q(".camada-caminhao")],
            { y: subida, duration: 12, ease: "power2.inOut" },
            6,
          )
          .to(q(".ceu-aurora"), { autoAlpha: 1, duration: 28 }, 2)
          .fromTo(
            q(".faixa-item"),
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, stagger: desktop ? 2 : 1.2, duration: desktop ? 5 : 3, ease: "power2.out" },
            desktop ? 12 : 17,
          )
          .fromTo(
            q(".faixa-titulo"),
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 5 },
            11,
          )
          .to(
            [q(".faixa-item"), q(".faixa-titulo")],
            { opacity: 0, y: -30, duration: 4, stagger: 0.5 },
            25,
          )
          .to(
            [q(".chao"), q(".camada-caminhao")],
            { y: 0, duration: 8, ease: "power2.inOut" },
            28,
          );

        // 03: a jornada — o mundo se move, o caminhão segue
        const J0 = 32;
        const J1 = 72;
        const dur = J1 - J0;
        tl.to(q(".fantasma"), { autoAlpha: 0, duration: 6 }, J0 - 4)
          .to(rodas, { rotation: "+=6480", duration: dur }, J0 - 2)
          .fromTo(
            q(".camada-skyline"),
            { x: "0vw" },
            { x: desktop ? "-70vw" : "-110vw", duration: dur },
            J0 - 2,
          )
          .fromTo(
            q(".camada-cerrado"),
            { x: "100vw" },
            { x: desktop ? "-300vw" : "-330vw", duration: dur },
            J0 - 2,
          )
          .fromTo(
            q(".camada-beira"),
            { x: "70vw" },
            { x: desktop ? "-330vw" : "-360vw", duration: dur },
            J0 - 2,
          )
          .to(
            q(".faixa-estrada"),
            { backgroundPositionX: "-5200px", duration: dur + 30 },
            0,
          )
          .to(q(".ceu-dia"), { autoAlpha: 1, duration: 22 }, J0 + 8)
          .fromTo(
            q(".regua"),
            { autoAlpha: 0, y: -20 },
            { autoAlpha: 1, y: 0, duration: 4 },
            J0,
          )
          .fromTo(
            q(".regua-progresso"),
            { scaleX: 0 },
            { scaleX: 1, duration: dur - 4, transformOrigin: "0 50%" },
            J0 + 2,
          )
          .fromTo(
            q(".regua-marcador"),
            { left: "0%" },
            { left: "100%", duration: dur - 4 },
            J0 + 2,
          )
          .fromTo(
            q(".origem-linha > span"),
            { y: 0, yPercent: 110 },
            { yPercent: 0, stagger: 1.2, duration: 5, ease: "power3.out" },
            J0 + 3,
          )
          .fromTo(
            q(".origem-texto"),
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 4 },
            J0 + 7,
          )
          .to(
            q(".origem-linha > span"),
            { yPercent: -110, stagger: 0.8, duration: 4, ease: "power2.in" },
            J1 - 6,
          )
          .to(
            [q(".origem-texto"), q(".regua")],
            { autoAlpha: 0, duration: 3 },
            J1 - 5,
          );

        // 03b: a câmera sobe — vista aérea do Brasil
        const A = J1;
        tl.fromTo(
          q(".bloco-mapa"),
          { clipPath: "circle(0% at 62% 72%)" },
          {
            clipPath: "circle(150% at 62% 72%)",
            duration: 9,
            ease: "power2.in",
          },
          A,
        )
          .fromTo(
            q(".mapa-pais"),
            { scale: 1.5, transformOrigin: "65% 53%" },
            { scale: 1, duration: 12, ease: "power2.out" },
            A + 2,
          )
          .fromTo(
            q(".mapa-rota"),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 12, stagger: 0.8 },
            A + 8,
          )
          .fromTo(
            q(".mapa-cidade"),
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 3, stagger: 0.8 },
            A + 10,
          )
          .fromTo(
            q(".mapa-caminhao"),
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 16,
              motionPath: {
                path: rotaPrincipal,
                align: rotaPrincipal,
                alignOrigin: [0.5, 0.5],
                autoRotate: true,
              },
              ease: "power1.inOut",
            },
            A + 9,
          )
          .fromTo(
            q(".mapa-linha > span"),
            { y: 0, yPercent: 110 },
            { yPercent: 0, stagger: 1, duration: 5, ease: "power3.out" },
            A + 12,
          )
          .fromTo(
            q(".mapa-apoio"),
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 4, stagger: 1 },
            A + 16,
          )
          .to({}, { duration: 4 });

        // Teclado: ao focar um link de outra cena, leva a timeline até onde ele está visível
        const tempoDe = (el: Element) =>
          el.closest(".bloco-faixa") ? 21 : el.closest(".bloco-mapa") ? tl.duration() : el.closest(".hero-copy") ? 0 : null;
        const aoFocar = (e: FocusEvent) => {
          // só foco por teclado: um clique de mouse não pode mover a cena sob o ponteiro
          if (!(e.target as HTMLElement).matches(":focus-visible")) return;
          const t = tempoDe(e.target as Element);
          const st = tl.scrollTrigger;
          if (t === null || !st) return;
          cena.scrollTop = 0;
          window.scrollTo({ top: st.start + (t / tl.duration()) * (st.end - st.start), behavior: "instant" as ScrollBehavior });
          tl.scrollTrigger?.update();
        };
        raiz.current!.addEventListener("focusin", aoFocar);
        return () => raiz.current?.removeEventListener("focusin", aoFocar);
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  const [cx, cy] = CIDADES["Brasília"];

  return (
    <section ref={raiz} className="palco" aria-labelledby="titulo-abertura">
      <div className="palco-cena">
        {/* ================= Mundo ================= */}
        <div className="palco-mundo" aria-hidden={false}>
          <div className="ceu ceu-noite" />
          <div className="ceu ceu-aurora" />
          <div className="ceu ceu-dia" />
          <div className="estrelas" />
          <div className="camada-skyline">
            <SkylineBrasilia className="h-full w-full" />
          </div>
          <div className="terra" />
          <div className="fantasma" aria-hidden>
            <span className="fantasma-in">BOBLOG</span>
          </div>
          <div className="camada-cerrado">
            <Cerrado className="h-full w-full" />
          </div>
          <div className="camada-beira">
            <BeiraEstrada className="h-full w-full" />
          </div>
          <div className="chao">
            <div className="faixa-estrada" />
          </div>
          <div className="camada-caminhao">
            <div className="caminhao-intro">
              <div className="caminhao">
                <CaminhaoLateral id="heroi" className="caminhao-svg" />
              </div>
            </div>
          </div>
          <div className="vinheta" />

          {/* ---------- CENA 01: texto de abertura ---------- */}
          <div className="hero-copy">
            <div className="hero-saida">
              <div className="hero-rotulo-saida">
                <p className="hero-apoio label text-ouro">
                  Fretes · Mudanças · Guincho 24h — Brasília-DF
                </p>
              </div>
              <div className="hero-grade">
                <h1 id="titulo-abertura" className="hero-titulo">
                  <span className="hero-linha">
                    <span className="hl-sai">
                      <span className="hl-entra">Movemos mais</span>
                    </span>
                  </span>
                  <span className="hero-linha">
                    <span className="hl-sai">
                      <span className="hl-entra">
                        que cargas<span className="text-ouro">.</span>
                      </span>
                    </span>
                  </span>
                </h1>
                <div className="hero-lado">
                  <p className="hero-apoio hero-sub">
                    Transportamos o que importa para você.
                  </p>
                  <div className="hero-apoio hero-acoes">
                    <Link href="/orcamento" className="btn btn-primary">
                      Pedir orçamento{" "}
                      <ArrowRight className="seta size-4" aria-hidden />
                    </Link>
                    <BotaoWhatsApp mensagem="Olá! Vim pelo site e quero um orçamento.">
                      {empresa.contato.telefoneExibicao}
                    </BotaoWhatsApp>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="indicador-saida">
            <p className="indicador-rolagem">
              <span className="indicador-trilho">
                <span />
              </span>
              Role para começar a viagem{" "}
              <ArrowDown className="size-4" aria-hidden />
            </p>
          </div>

          {/* régua de rota (cena 03) */}
          <div className="regua" aria-hidden>
            <span className="regua-ponta">
              <b>Origem</b> Santa Maria · DF
            </span>
            <span className="regua-trilho">
              <span className="regua-progresso" />
              <span className="regua-marcador" />
            </span>
            <span className="regua-ponta text-right">
              <b>Destino</b> Onde você precisar
            </span>
          </div>
        </div>

        {/* ================= CENA 02 ================= */}
        <div className="bloco bloco-faixa">
          <h2 className="faixa-titulo">
            O que a Boblog <span className="text-ouro">move.</span>
          </h2>
          <ol className="faixa-lista">
            {TRES.map((s, i) => (
              <li key={s.slug} className="faixa-item">
                <span className="faixa-num">0{i + 1}</span>
                <Link href={`/servicos/${s.slug}`} className="faixa-nome">
                  {s.nome}
                </Link>
                <span className="faixa-sub">{s.chamada}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* ================= CENA 03 ================= */}
        <div className="bloco bloco-origem">
          <h2 className="origem-titulo">
            <span className="origem-linha">
              <span>Da origem</span>
            </span>
            <span className="origem-linha">
              <span>
                ao destino<span className="text-ouro">.</span>
              </span>
            </span>
          </h2>
          <p className="origem-texto">
            Coleta onde você estiver no Distrito Federal e entrega onde você
            precisar, de dia, à noite e nos fins de semana.
          </p>
        </div>

        {/* ================= CENA 03b: vista aérea ================= */}
        <div className="bloco bloco-mapa">
          <div className="mapa-copy">
            <p className="mapa-apoio label text-ouro">
              Transporte interestadual
            </p>
            <h2 className="mapa-titulo">
              <span className="mapa-linha">
                <span>Do DF para</span>
              </span>
              <span className="mapa-linha">
                <span>
                  todo o Brasil<span className="text-ouro">.</span>
                </span>
              </span>
            </h2>
            <p className="mapa-apoio mapa-texto">
              Mudanças, cargas e veículos para qualquer estado, com rota e datas
              combinadas no orçamento.
            </p>
            <Link
              href="/servicos/transporte-interestadual"
              className="mapa-apoio btn btn-secondary mt-8 self-start"
            >
              Ver transporte interestadual{" "}
              <ArrowRight className="seta size-4" aria-hidden />
            </Link>
          </div>
          <svg
            viewBox={BRASIL_VIEWBOX}
            className="mapa-svg"
            role="img"
            aria-label="Mapa do Brasil com rotas saindo de Brasília para capitais de todas as regiões"
          >
            <defs>
              <pattern
                id="mapa-pontos"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.6" fill="#3a3936" />
              </pattern>
            </defs>
            <g className="mapa-pais">
              <path
                d={BRASIL_PATH}
                fill="#141413"
                stroke="#4a4844"
                strokeWidth="2"
              />
              <path d={BRASIL_PATH} fill="url(#mapa-pontos)" />
              {DESTINOS.map((d, i) => (
                <path
                  key={d}
                  d={rota(d)}
                  pathLength={1}
                  className={`mapa-rota${i === 2 ? " mapa-rota-principal" : ""}`}
                  fill="none"
                  stroke="#e8b54a"
                  strokeWidth={i === 2 ? 4 : 2.5}
                  strokeDasharray="1"
                  strokeLinecap="round"
                  opacity={i === 2 ? 1 : 0.75}
                />
              ))}
              {DESTINOS.map((d) => {
                const [x, y] = CIDADES[d];
                const esquerda = x < cx - 40;
                return (
                  <g key={d} className="mapa-cidade">
                    <circle
                      cx={x}
                      cy={y}
                      r="7"
                      fill="#080808"
                      stroke="#e8b54a"
                      strokeWidth="3"
                    />
                    <text
                      x={esquerda ? x - 14 : x + 14}
                      y={y + 6}
                      textAnchor={esquerda ? "end" : "start"}
                      fill="#d6d3cc"
                      fontSize="22"
                      fontWeight="600"
                      fontFamily="var(--font-manrope), sans-serif"
                    >
                      {d}
                    </text>
                  </g>
                );
              })}
              <circle cx={cx} cy={cy} r="30" fill="#e8b54a" opacity="0.18" />
              <circle cx={cx} cy={cy} r="11" fill="#e8b54a" />
              <text
                x={cx - 18}
                y={cy + 44}
                textAnchor="end"
                fill="#f5f3ee"
                fontSize="26"
                fontWeight="800"
                fontFamily="var(--font-barlow), sans-serif"
                letterSpacing="2"
              >
                BRASÍLIA · DF
              </text>
              <g className="mapa-caminhao">
                <CaminhaoAereoForma />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
