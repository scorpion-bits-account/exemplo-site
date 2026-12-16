"use client";

/**
 * Rolagem por etapas (pedido do cliente): um toque na rolagem leva à próxima cena,
 * para cima volta à anterior. A cena anda até a parada com a animação tocando no caminho.
 *
 * As paradas são calculadas na hora, a partir do layout real:
 *  - palco fixo (cenas 01–03): rótulos da timeline ("abertura", "o-que-move", "origem") + fim (mapa);
 *  - serviços: um painel por parada (trilho horizontal no desktop, topo do painel no compacto);
 *  - compromisso, como funciona, orçamento e rodapé: topo de cada bloco.
 * Trechos mais altos que a tela, fora das cenas fixas, ganham paradas intermediárias,
 * para nenhum conteúdo ser pulado. Com movimento reduzido não há snap.
 * `?semsnap` na URL desliga (usado pelos testes automatizados de contraste).
 */
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const absTopo = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

function paradas(): { pontos: number[]; fixos: [number, number][] } {
  const pontos: number[] = [];
  const fixos: [number, number][] = [];
  const topoFixo = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const vh = window.innerHeight;

  // Cenas 01–03
  const palco = ScrollTrigger.getById("palco");
  const tl = palco?.animation as gsap.core.Timeline | undefined;
  if (palco && tl) {
    const dur = tl.duration();
    Object.values(tl.labels).forEach((t) => pontos.push(palco.start + (t / dur) * (palco.end - palco.start)));
    pontos.push(palco.end);
    fixos.push([palco.start, palco.end]);
  }

  // Cena 04
  const srv = ScrollTrigger.getById("servicos");
  const trilho = document.querySelector<HTMLElement>(".srv-trilho");
  const quadros = [...document.querySelectorAll<HTMLElement>(".srv-abertura, .srv-painel")];
  if (srv && trilho) {
    const distancia = trilho.scrollWidth - window.innerWidth;
    quadros.forEach((q) => pontos.push(srv.start + Math.min(1, Math.max(0, q.offsetLeft / distancia)) * (srv.end - srv.start)));
    pontos.push(srv.end);
    fixos.push([srv.start, srv.end]);
  } else {
    quadros.forEach((q) => pontos.push(absTopo(q) - topoFixo));
  }

  // Cena 05: título, cada compromisso (a caixa termina de cair com o item a ~45% da tela), estrada
  const cmp = document.querySelector(".cmp");
  if (cmp) pontos.push(absTopo(cmp));
  document.querySelectorAll(".cmp-item").forEach((i) => pontos.push(absTopo(i) - vh * 0.45));
  const cf = document.querySelector(".cf");
  if (cf) pontos.push(absTopo(cf) - topoFixo - 24);

  // Cenas 06 e 07
  const dst = document.querySelector(".dst");
  if (dst) pontos.push(absTopo(dst));
  const rodape = document.querySelector("footer");
  if (rodape) pontos.push(absTopo(rodape));
  const max = ScrollTrigger.maxScroll(window);
  pontos.push(max);

  // ordena, limita e junta paradas quase iguais
  const unicos = pontos
    .map((p) => Math.round(Math.min(max, Math.max(0, p))))
    .sort((a, b) => a - b)
    .filter((p, i, arr) => i === 0 || p - arr[i - 1] > 40);

  // preenche trechos longos fora das cenas fixas
  const final: number[] = [];
  unicos.forEach((p, i) => {
    final.push(p);
    const prox = unicos[i + 1];
    if (prox === undefined) return;
    const dentroDeFixo = fixos.some(([a, b]) => p >= a - 2 && prox <= b + 2);
    // logo após uma cena fixa o trecho é só a cena saindo de quadro: sem paradas no meio dele
    const saidaDeFixo = fixos.some(([, b]) => Math.abs(p - b) < 3);
    if (!dentroDeFixo && !saidaDeFixo && prox - p > vh * 1.05) {
      // parada extra com o FIM do bloco encostado no pé da tela (acima da barra fixa do celular),
      // e, se ainda sobrar muito, divisões iguais entre o topo e essa parada
      // barra fixa no pé da tela (orçamento/WhatsApp no celular); o menu, também fixo, fica escondido e mede 0
      const barra = Math.max(0, ...[...document.querySelectorAll<HTMLElement>(".fixed.bottom-0")].filter((e) => e.getBoundingClientRect().top > vh * 0.5).map((e) => e.offsetHeight));
      const fim = Math.round(prox - vh + barra);
      if (fim - p > vh * 1.05) {
        const passos = Math.ceil((fim - p) / (vh * 0.85));
        for (let k = 1; k < passos; k++) final.push(Math.round(p + ((fim - p) * k) / passos));
      }
      if (fim - p > 40 && prox - fim > 40) final.push(fim);
    }
  });
  return { pontos: final, fixos };
}

export function SnapCenas() {
  const suspensoAte = useRef(0);

  useGSAP(() => {
    if (new URLSearchParams(window.location.search).has("semsnap")) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Tab leva o foco até links de outras cenas (ver aoFocar nas cenas): o snap não pode puxar de volta
      const aoTeclar = (e: KeyboardEvent) => {
        if (e.key === "Tab") suspensoAte.current = Date.now() + 900;
      };
      window.addEventListener("keydown", aoTeclar);

      ScrollTrigger.create({
        id: "snap-cenas",
        start: 0,
        end: "max",
        snap: {
          snapTo: (valor, self) => {
            if (Date.now() < suspensoAte.current || !self) return valor;
            const max = ScrollTrigger.maxScroll(window);
            const y = valor * max;
            const { pontos } = paradas();
            if (pontos.some((p) => Math.abs(p - y) < 6)) return valor; // já está numa parada
            const alvo = self.direction > 0 ? pontos.find((p) => p > y) : [...pontos].reverse().find((p) => p < y);
            return alvo === undefined ? valor : alvo / max;
          },
          duration: { min: 0.45, max: 1.3 },
          delay: 0.06,
          ease: "power2.inOut",
          inertia: false,
        },
      });
      return () => window.removeEventListener("keydown", aoTeclar);
    });
    return () => mm.revert();
  });

  return null;
}
