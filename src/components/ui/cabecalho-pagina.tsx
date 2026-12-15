import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { empresa } from "@/data/empresa";

type Props = {
  trilha: { href?: string; rotulo: string }[];
  rotulo: string;
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  children?: React.ReactNode;
};

export function CabecalhoPagina({ trilha, rotulo, titulo, texto, children }: Props) {
  const base = empresa.dominio.usarNoCanonical;
  const trilhaSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ href: "/", rotulo: "Início" }, ...trilha].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.rotulo,
      ...(t.href ? { item: base + (t.href === "/" ? "" : t.href) } : {}),
    })),
  };
  return (
    <section className="relative overflow-hidden border-b border-asfalto-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trilhaSchema) }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:88px_88px] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
      />
      <div className="container-bl relative pb-14 pt-8 md:pb-20 md:pt-12">
        <nav aria-label="Trilha de navegação">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-concreto-300">
            <li><Link href="/" className="link-ul hover:text-osso-50">Início</Link></li>
            {trilha.map((t) => (
              <li key={t.rotulo} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" aria-hidden />
                {t.href ? (
                  <Link href={t.href} className="link-ul hover:text-osso-50">{t.rotulo}</Link>
                ) : (
                  <span aria-current="page" className="text-osso-50">{t.rotulo}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="label mt-10 flex items-center gap-3 text-sinal-400">
          <span aria-hidden className="h-px w-8 bg-current opacity-60" /> {rotulo}
        </p>
        <h1 className="display t-display-l mt-5 max-w-[16ch]">{titulo}</h1>
        {texto && <p className="t-lead mt-6 max-w-[58ch] text-concreto-300">{texto}</p>}
        {children}
      </div>
    </section>
  );
}
