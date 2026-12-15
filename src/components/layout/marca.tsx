import Image from "next/image";
import Link from "next/link";
import { arquivo } from "@/lib/caminho";

export function Marca({ compacta = false, onNavigate }: { compacta?: boolean; onNavigate?: () => void }) {
  return (
    <Link href="/" onNavigate={onNavigate} className="group flex items-center gap-3" aria-label="Bob Log Transportes — página inicial">
      <Image
        src={arquivo("/images/logo-boblog-256.webp")}
        alt=""
        width={256}
        height={256}
        loading="eager"
        className={`${compacta ? "size-10" : "size-11 lg:size-12"} transition-transform duration-300 group-hover:rotate-[-6deg]`}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-extrabold uppercase tracking-wide">Bob Log</span>
        <span className="label mt-0.5 text-[0.625rem] text-sinal-400">Transportes</span>
      </span>
    </Link>
  );
}
