"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CheckCheck, X, ExternalLink } from "lucide-react";
import { empresa, MODO_DEMO } from "@/data/empresa";
import { linkWhatsApp } from "@/lib/orcamento";
import { IconeWhatsApp } from "./icone-whatsapp";

type Ctx = { abrir: (mensagem: string) => void };
const WhatsAppCtx = createContext<Ctx>({ abrir: () => {} });
export const useWhatsApp = () => useContext(WhatsAppCtx);

/**
 * Na demonstração, nenhuma mensagem é enviada: o clique abre um simulador
 * que mostra exatamente o que o visitante enviaria ao WhatsApp comercial.
 * Em produção (NEXT_PUBLIC_MODO_DEMO=false), abre o wa.me direto.
 */
export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [hora, setHora] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const abrir = useCallback((msg: string) => {
    if (!MODO_DEMO) {
      window.open(linkWhatsApp(msg), "_blank", "noopener");
      return;
    }
    setHora(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    setMensagem(msg);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (mensagem && !d.open) d.showModal();
    if (!mensagem && d.open) d.close();
  }, [mensagem]);

  return (
    <WhatsAppCtx.Provider value={{ abrir }}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={() => setMensagem(null)}
        onClick={(e) => e.target === e.currentTarget && setMensagem(null)}
        aria-labelledby="wa-sim-titulo"
        className="m-auto w-[min(440px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-hidden bg-transparent p-0 text-osso-50 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[entrar-pagina_.3s_var(--ease-out)]"
      >
        <div className="flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden bg-[#0b141a] shadow-[0_30px_80px_-20px_rgb(0_0_0/.8)] chamfer">
          <div className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
            <span className="grid size-10 place-items-center rounded-full bg-asfalto-950 text-sinal-400">
              <IconeWhatsApp className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p id="wa-sim-titulo" className="truncate font-semibold leading-tight">{empresa.nome}</p>
              <p className="text-xs text-[#8696a0]">{empresa.contato.telefoneExibicao}</p>
            </div>
            <button
              type="button"
              onClick={() => setMensagem(null)}
              className="grid size-11 place-items-center text-[#aebac1] hover:text-white"
              aria-label="Fechar simulação do WhatsApp"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto bg-[#0b141a] bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:14px_14px] px-4 py-6">
            <p className="mx-auto mb-4 w-fit rounded bg-[#182229] px-3 py-1 text-[11px] uppercase tracking-wide text-[#8696a0]">Hoje</p>
            <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-none bg-[#005c4b] px-3 py-2 text-[0.9rem] leading-snug shadow">
              <p className="whitespace-pre-wrap break-words">{formatarNegrito(mensagem ?? "")}</p>
              <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#9fc9bf]">
                {hora} <CheckCheck className="size-4 text-[#53bdeb]" aria-hidden />
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 bg-asfalto-900 p-4">
            <p className="label text-sinal-400">Demonstração</p>
            <p className="mt-2 text-sm text-concreto-300">
              Nenhuma mensagem foi enviada. Na versão publicada, este botão abre o WhatsApp de{" "}
              <strong className="text-osso-50">{empresa.contato.telefoneExibicao}</strong> com o texto acima já preenchido.
            </p>
            <button type="button" onClick={() => setMensagem(null)} className="btn btn-primary mt-4 w-full">
              Entendi <ExternalLink className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </WhatsAppCtx.Provider>
  );
}

/** Converte *negrito* do WhatsApp em <strong>. */
function formatarNegrito(texto: string) {
  return texto.split(/(\*[^*]+\*)/g).map((parte, i) =>
    parte.startsWith("*") && parte.endsWith("*") ? <strong key={i}>{parte.slice(1, -1)}</strong> : parte,
  );
}
