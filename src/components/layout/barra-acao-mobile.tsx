"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { useWhatsApp } from "@/components/whatsapp/whatsapp-provider";
import { IconeWhatsApp } from "@/components/whatsapp/icone-whatsapp";

/** Mobile: barra fixa inferior. Desktop: botão flutuante do WhatsApp. */
export function BarraAcaoMobile() {
  const pathname = usePathname();
  const { abrir } = useWhatsApp();
  if (pathname.startsWith("/orcamento")) return null;
  const msg = "Olá, vim pelo site da Bob Log e quero um orçamento.";

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-asfalto-700 bg-asfalto-950/95 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <BotaoWhatsApp mensagem={msg} className="btn btn-secondary px-4" aria-label="Falar no WhatsApp">
            <span className="hidden xs:inline">WhatsApp</span>
          </BotaoWhatsApp>
          <Link href="/orcamento" className="btn btn-primary">
            Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => abrir(msg)}
        aria-label="Falar no WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-whats text-white shadow-[0_12px_30px_-8px_rgb(14_124_62/.7)] transition-transform hover:scale-105 lg:grid"
      >
        <IconeWhatsApp className="size-7" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap bg-asfalto-900 px-3 py-2 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Falar no WhatsApp
        </span>
      </button>
    </>
  );
}
