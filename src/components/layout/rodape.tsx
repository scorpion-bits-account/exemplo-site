import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { empresa, navegacao, MODO_DEMO } from "@/data/empresa";
import { servicos } from "@/data/servicos";
import { Marca } from "./marca";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";
import { RedesSociais } from "./redes-sociais";

export function Rodape() {
  return (
    <footer className="rdp">
      <div className="container-bl">
        {/* CENA 07 · chegada: chamada final + telefone em destaque */}
        <div className="rdp-chegada">
          <div>
            <p className="label text-ouro">Fim da linha — por enquanto</p>
            <p className="rdp-chamada">
              A próxima viagem
              <br />
              começa com uma mensagem<span className="text-ouro">.</span>
            </p>
          </div>
          <div>
            <a href={`tel:${empresa.contato.telefoneE164}`} className="rdp-telefone">
              {empresa.contato.telefoneExibicao}
            </a>
            <p className="mt-2 text-metal">
              Atendimento <strong className="text-osso">{empresa.horario.resumo}</strong>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/orcamento" className="btn btn-primary">
                Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
              </Link>
              <BotaoWhatsApp mensagem="Olá, vim pelo site da Bob Log e quero um orçamento." />
            </div>
          </div>
        </div>

        <div className="rdp-colunas">
          <div>
            <Marca />
            <p className="mt-5 max-w-sm text-metal">{empresa.descricao}</p>
          </div>

          <nav aria-label="Serviços">
            <h2 className="label text-metal">Serviços</h2>
            <ul className="mt-5 space-y-3">
              {servicos.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`} className="link-ul text-osso/90 hover:text-osso">
                    {s.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Institucional">
            <h2 className="label text-metal">Navegação</h2>
            <ul className="mt-5 space-y-3">
              {[...navegacao, { href: "/orcamento", rotulo: "Orçamento" }, { href: "/privacidade", rotulo: "Privacidade" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-ul text-osso/90 hover:text-osso">
                    {n.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label text-metal">Base</h2>
            <ul className="mt-5 space-y-4 text-osso/90">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-ouro" aria-hidden />
                <span>
                  {empresa.localizacao.exibirEnderecoCompleto
                    ? empresa.localizacao.enderecoCompleto
                    : `${empresa.localizacao.cidadeBase} — ${empresa.localizacao.uf}`}
                  <br />
                  <span className="text-metal">{empresa.localizacao.alcance}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 size-4 shrink-0 text-ouro" aria-hidden />
                <span>{empresa.horario.resumo}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-ouro" aria-hidden />
                <a href={`tel:${empresa.contato.telefoneE164}`} className="link-ul">
                  {empresa.contato.telefoneExibicao}
                </a>
              </li>
            </ul>
            <RedesSociais className="mt-6" />
          </div>
        </div>
      </div>

      <p className="rdp-marca" aria-hidden>
        BOBLOG
      </p>

      <div className="border-t border-linha">
        <div className="container-bl flex flex-col gap-2 py-6 text-sm text-metal md:flex-row md:items-center md:justify-between">
          <p>© 2026 {empresa.nome} · Brasília-DF</p>
          {MODO_DEMO ? (
            <p>
              Demonstração não oficial desenvolvida por <strong className="text-osso">ScorpionBits</strong> ·{" "}
              <Link href="/apresentacao" className="link-ul text-ouro">
                ver proposta
              </Link>
            </p>
          ) : (
            <Link href="/privacidade" className="link-ul">
              Política de privacidade
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
