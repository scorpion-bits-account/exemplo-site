/**
 * Onde atendemos — mapa real (Google Maps incorporado, sem chave de API e sem custo),
 * com a mesma região que o site atual já publica: Total Ville, Santa Maria (bairro e CEP).
 * A quadra não aparece no texto enquanto o proprietário não confirmar (empresa.localizacao).
 */
import { MapPin, Clock, Route, ArrowUpRight } from "lucide-react";
import { empresa } from "@/data/empresa";

const consulta = encodeURIComponent(empresa.localizacao.mapaConsulta);
export const MAPA_EMBED = `https://www.google.com/maps?q=${consulta}&output=embed`;
export const MAPA_LINK = `https://www.google.com/maps/search/?api=1&query=${consulta}`;

export function MapaGoogle({ className }: { className?: string }) {
  return (
    <figure className={`onde-mapa ${className ?? ""}`}>
      <iframe
        title={`Mapa da região de atendimento da ${empresa.nome}: ${empresa.localizacao.bairro}, Brasília-DF`}
        src={MAPA_EMBED}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <figcaption>
        <MapPin className="size-4 text-ouro" aria-hidden />
        Base em {empresa.localizacao.bairro} · Brasília-DF
      </figcaption>
    </figure>
  );
}

export function CenaOnde() {
  const itens = [
    { Icone: MapPin, titulo: "Nossa base", texto: `${empresa.localizacao.bairro} — Brasília-DF` },
    { Icone: Route, titulo: "Cobertura", texto: `${empresa.localizacao.regiao}. ${empresa.localizacao.alcance}.` },
    { Icone: Clock, titulo: "Horário", texto: `${empresa.horario.resumo} — ${empresa.horario.detalhe.toLowerCase()}` },
  ];
  return (
    <section className="onde" aria-labelledby="onde-titulo">
      <div className="container-bl onde-grade">
        <div>
          <p className="label text-ouro">Onde atendemos</p>
          <h2 id="onde-titulo" className="onde-titulo">
            Brasília como base<span className="text-ouro">.</span>
            <br />
            O Brasil como destino<span className="text-ouro">.</span>
          </h2>
          <ul className="onde-lista">
            {itens.map(({ Icone, titulo, texto }) => (
              <li key={titulo}>
                <Icone className="size-5 shrink-0 text-ouro" aria-hidden />
                <span>
                  <strong>{titulo}</strong>
                  {texto}
                </span>
              </li>
            ))}
          </ul>
          <a className="btn btn-secondary mt-8 inline-flex" href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
            Abrir no Google Maps <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
        <MapaGoogle />
      </div>
    </section>
  );
}
