import { empresa } from "@/data/empresa";
import { servicos } from "@/data/servicos";

/**
 * Schema.org MovingCompany como empresa com área de atendimento.
 * - Sem endereço de rua enquanto `exibirEnderecoCompleto` for false.
 * - `sameAs` apenas com perfis confirmados (as contas antigas foram removidas).
 */
export function DadosEstruturados() {
  const url = empresa.dominio.usarNoCanonical;
  const sameAs = [empresa.redes.instagram.url, empresa.redes.facebook.url, empresa.google.perfilUrl].filter(Boolean);

  const dados = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${url}/#empresa`,
    name: empresa.nome,
    description: empresa.descricao,
    url,
    logo: `${url}/images/logo-boblog.webp`,
    telephone: empresa.contato.telefoneE164,
    priceRange: "Sob orçamento",
    address: empresa.localizacao.exibirEnderecoCompleto
      ? {
          "@type": "PostalAddress",
          streetAddress: "Quadra 106, Total Ville Santa Maria",
          addressLocality: "Brasília",
          addressRegion: "DF",
          postalCode: "72549-650",
          addressCountry: "BR",
        }
      : { "@type": "PostalAddress", addressLocality: "Brasília", addressRegion: "DF", addressCountry: "BR" },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Distrito Federal" },
      { "@type": "City", name: "Brasília" },
      { "@type": "Country", name: "Brasil" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: servicos.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.nome, url: `${url}/servicos/${s.slug}` },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />;
}
