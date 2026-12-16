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
import { gsap, useGSAP, ScrollTrigger, Observer } from "@/lib/gsap";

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

  // Onde atendemos (mapa)
  const onde = document.querySelector(".onde");
  if (onde) pontos.push(absTopo(onde));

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
      // passos muito curtos (menos de 1/4 de tela) mais atrapalham do que ajudam
      if (fim - p > Math.max(40, vh * 0.25) && prox - fim > 40) final.push(fim);
    }
  });
  return { pontos: final, fixos };
}

const EDITAVEL = "input, select, textarea, button, a, [contenteditable], [role=button]";

export function SnapCenas() {
  const suspensoAte = useRef(0);

  useGSAP(() => {
    if (new URLSearchParams(window.location.search).has("semsnap")) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let animando = false;
      let cauda = false; // eventos que sobram do mesmo gesto (inércia do trackpad, dedo ainda arrastando)
      let ultimo = 0;

      const ir = (dir: 1 | -1) => {
        const agora = Date.now();
        const intervalo = agora - ultimo;
        ultimo = agora;
        if (animando) return;
        if (cauda) {
          if (intervalo < 160) return; // ainda é o mesmo gesto
          cauda = false;
        }
        const y = window.scrollY;
        const { pontos } = paradas();
        const alvo = dir > 0 ? pontos.find((p) => p > y + 6) : [...pontos].reverse().find((p) => p < y - 6);
        if (alvo === undefined) return;
        animando = true;
        const dist = Math.abs(alvo - y) / window.innerHeight;
        gsap.to(window, {
          scrollTo: { y: alvo, autoKill: false },
          duration: Math.min(1.1, Math.max(0.55, 0.35 + dist * 0.3)),
          ease: "power2.inOut",
          overwrite: true,
          onComplete: () => {
            animando = false;
            cauda = true;
            ultimo = Date.now();
          },
        });
      };

      // Roda do mouse, trackpad e toque: o gesto já dispara a ida à próxima parada, sem esperar a rolagem nativa
      const obs = Observer.create({
        target: window,
        type: "wheel,touch",
        wheelSpeed: -1,
        tolerance: 8,
        preventDefault: true,
        ignore: ".overflow-y-auto",
        onUp: () => ir(1),
        onDown: () => ir(-1),
        onPress: () => {
          cauda = false; // novo toque na tela é um gesto novo
        },
      });

      // Teclas de rolagem seguem as mesmas paradas; Tab leva o foco a links de outras cenas (ver aoFocar)
      const aoTeclar = (e: KeyboardEvent) => {
        if (e.key === "Tab") {
          suspensoAte.current = Date.now() + 900;
          return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const alvo = e.target as HTMLElement | null;
        if (alvo?.closest?.(EDITAVEL) && e.key !== "PageDown" && e.key !== "PageUp") return;
        const desce = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
        const sobe = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
        if (!desce && !sobe) return;
        e.preventDefault();
        cauda = false;
        ir(desce ? 1 : -1);
      };
      window.addEventListener("keydown", aoTeclar);

      // Rolagem que não passa pelo Observer (barra de rolagem arrastada, roda sobre o mapa do Google,
      // que é um iframe): ao parar, segue para a próxima parada no sentido em que a pessoa rolou
      ScrollTrigger.create({
        id: "snap-cenas",
        start: 0,
        end: "max",
        snap: {
          snapTo: (valor, self) => {
            if (animando || Date.now() < suspensoAte.current || !self) return valor;
            const max = ScrollTrigger.maxScroll(window);
            const y = valor * max;
            const { pontos } = paradas();
            if (pontos.some((p) => Math.abs(p - y) < 6)) return valor;
            const alvo = self.direction > 0 ? pontos.find((p) => p > y) : [...pontos].reverse().find((p) => p < y);
            return alvo === undefined ? valor : alvo / max;
          },
          duration: { min: 0.3, max: 0.9 },
          delay: 0.12,
          ease: "power2.inOut",
          inertia: false,
        },
      });
      return () => {
        obs.kill();
        window.removeEventListener("keydown", aoTeclar);
      };
    });
    return () => mm.revert();
  });

  return null;
}
