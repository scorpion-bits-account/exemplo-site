import type { MetadataRoute } from "next";
import { empresa } from "@/data/empresa";
import { servicos } from "@/data/servicos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = empresa.dominio.usarNoCanonical;
  const rotas: [string, number][] = [
    ["", 1],
    ["/servicos", 0.9],
    ...servicos.map((s) => [`/servicos/${s.slug}`, 0.8] as [string, number]),
    ["/orcamento", 0.9],
    ["/atendimento", 0.7],
    ["/duvidas", 0.6],
    ["/contato", 0.7],
    ["/privacidade", 0.2],
  ];
  return rotas.map(([r, priority]) => ({ url: `${base}${r}`, changeFrequency: "monthly", priority }));
}
