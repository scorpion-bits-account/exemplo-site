import Link from "next/link";
import { BotaoRestaurar } from "@/components/demo/botao-restaurar";

export function FaixaDemo() {
  return (
    <div className="fixed inset-x-0 top-0 z-[51] h-[var(--demo-h)] border-b border-linha bg-carvao text-[0.8125rem] text-metal">
      <div className="container-bl flex h-full items-center justify-center gap-x-4 text-center sm:justify-between">
        <p>
          <span className="label mr-2 text-sinal-400">Demonstração</span>
          <span className="hidden lg:inline">Protótipo não oficial — nenhuma solicitação é enviada de verdade.</span>
          <span className="lg:hidden">Protótipo não oficial</span>
        </p>
        <div className="hidden items-center gap-4 whitespace-nowrap sm:flex">
          <Link href="/apresentacao" className="link-ul font-semibold text-osso">Proposta ScorpionBits</Link>
          <BotaoRestaurar className="link-ul font-semibold text-osso" />
        </div>
      </div>
    </div>
  );
}
