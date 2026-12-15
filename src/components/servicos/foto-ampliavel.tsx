"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { Maximize2, X } from "lucide-react";

/** Foto com ampliação em modal (<dialog> nativo: foco e Esc gerenciados pelo navegador). */
export function FotoAmpliavel({ src, alt, legenda }: { src: string; alt: string; legenda: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current;
    return () => d?.close();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="group grain chamfer-lg relative block aspect-[16/11] w-full overflow-hidden bg-asfalto-800 text-left"
        aria-label={`Ampliar foto: ${alt}`}
      >
        <Image src={src} alt={alt} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover saturate-[.85] transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute inset-0 bg-gradient-to-t from-asfalto-950/85 via-transparent to-transparent" />
        <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
          <span className="display text-3xl sm:text-4xl">{legenda}</span>
          <span className="grid size-11 place-items-center border border-osso-50/40 bg-asfalto-950/40 backdrop-blur transition-colors group-hover:border-sinal-400 group-hover:text-sinal-400">
            <Maximize2 className="size-4" aria-hidden />
          </span>
        </span>
      </button>

      <dialog
        ref={ref}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        aria-label={alt}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] bg-transparent p-0 backdrop:bg-black/85 open:animate-[entrar-pagina_.3s_var(--ease-out)]"
      >
        <div className="relative">
          <Image src={src} alt={alt} width={1200} height={900} sizes="94vw" className="max-h-[86dvh] w-full object-contain" />
          <p className="mt-3 text-sm text-concreto-300">{alt}</p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-3 top-3 grid size-11 place-items-center bg-asfalto-950/80 text-osso-50 hover:text-sinal-400"
            aria-label="Fechar foto"
          >
            <X className="size-5" />
          </button>
        </div>
      </dialog>
    </>
  );
}
