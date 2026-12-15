import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { empresa, navegacao, MODO_DEMO } from "@/data/empresa";
import { servicos } from "@/data/servicos";
import { Marca } from "./marca";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { RedesSociais } from "./redes-sociais";

export function Rodape() {
  return (
    <footer className="relative border-t border-asfalto-700 bg-asfalto-950 pb-28 lg:pb-0">
      <div aria-hidden className="hazard h-2 w-full opacity-90" />
      <div className="container-bl grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Marca />
          <p className="mt-6 max-w-sm text-concreto-300">{empresa.descricao}</p>
          <RedesSociais className="mt-6" />
        </div>

        <nav aria-label="Serviços" className="lg:col-span-3">
          <h2 className="label text-concreto-300">Serviços</h2>
          <ul className="mt-5 space-y-3">
            {servicos.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicos/${s.slug}`} className="link-ul text-osso-50/90 hover:text-osso-50">
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional" className="lg:col-span-2">
          <h2 className="label text-concreto-300">Navegação</h2>
          <ul className="mt-5 space-y-3">
            {[...navegacao, { href: "/orcamento", rotulo: "Orçamento" }, { href: "/privacidade", rotulo: "Privacidade" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-ul text-osso-50/90 hover:text-osso-50">
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label text-concreto-300">Contato</h2>
          <ul className="mt-5 space-y-4 text-osso-50/90">
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-sinal-400" aria-hidden />
              <a href={`tel:${empresa.contato.telefoneE164}`} className="link-ul">{empresa.contato.telefoneExibicao}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-sinal-400" aria-hidden />
              <span>{empresa.horario.resumo}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-sinal-400" aria-hidden />
              <span>
                {empresa.localizacao.exibirEnderecoCompleto
                  ? empresa.localizacao.enderecoCompleto
                  : `Base em ${empresa.localizacao.cidadeBase} — ${empresa.localizacao.uf}`}
                <br />
                <span className="text-concreto-300">{empresa.localizacao.alcance}</span>
              </span>
            </li>
          </ul>
          <BotaoWhatsApp mensagem="Olá, vim pelo site da Bob Log e quero um orçamento." className="btn btn-secondary mt-6" />
        </div>
      </div>

      <div className="border-t border-asfalto-700">
        <div className="container-bl flex flex-col gap-2 py-6 text-sm text-concreto-300 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {empresa.nome} · Brasília-DF</p>
          {MODO_DEMO ? (
            <p>
              Demonstração não oficial desenvolvida por <strong className="text-osso-50">ScorpionBits</strong> ·{" "}
              <Link href="/apresentacao" className="link-ul text-sinal-400">ver proposta</Link>
            </p>
          ) : (
            <Link href="/privacidade" className="link-ul">Política de privacidade</Link>
          )}
        </div>
      </div>
    </footer>
  );
}
