"use client";
/**
 * GSAP 3 (licença "Standard no-charge": gratuita, inclusive para uso comercial).
 * Registro único dos plugins usados pela experiência cinematográfica.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, Observer, ScrollToPlugin, useGSAP);
}

/** Perfis de movimento (gsap.matchMedia). */
export const PERFIS = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  compacto: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  reduzido: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, MotionPathPlugin, Observer, useGSAP };
