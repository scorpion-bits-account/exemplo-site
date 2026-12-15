"use client";

import { useEffect } from "react";

/**
 * Revelação progressiva: observa elementos `.reveal` (inclusive os que surgem
 * depois, em navegações) e adiciona `.is-in` quando entram na tela.
 * Sem JS, a classe `.js` não existe e o conteúdo fica sempre visível.
 */
export function Revelar() {
  useEffect(() => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const observar = () =>
      document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
        if (reduzido) el.classList.add("is-in");
        else io.observe(el);
      });
    observar();
    const mo = new MutationObserver(observar);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
