import Link from "next/link";
import { BotaoRestaurar } from "@/components/demo/botao-restaurar";

export function FaixaDemo() {
  return (
    <div className="relative z-[51] border-b border-asfalto-700 bg-asfalto-900 text-[0.8125rem] text-concreto-300">
      <div className="container-bl flex min-h-9 flex-wrap items-center justify-center gap-x-4 gap-y-1 py-1.5 text-center sm:justify-between">
        <p>
          <span className="label mr-2 text-sinal-400">Demonstração</span>
          <span className="hidden sm:inline">Protótipo não oficial — nenhuma solicitação é enviada de verdade.</span>
          <span className="sm:hidden">Protótipo não oficial</span>
        </p>
        <div className="hidden items-center gap-4 sm:flex">
          <Link href="/apresentacao" className="link-ul font-semibold text-osso-50">Proposta ScorpionBits</Link>
          <BotaoRestaurar className="link-ul font-semibold text-osso-50" />
        </div>
      </div>
    </div>
  );
}
