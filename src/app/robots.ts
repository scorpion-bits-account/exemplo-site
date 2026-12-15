import type { MetadataRoute } from "next";
import { empresa, MODO_DEMO } from "@/data/empresa";

export default function robots(): MetadataRoute.Robots {
  // Demonstração: bloqueia todos os robôs. Produção: libera e aponta o sitemap.
  if (MODO_DEMO) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/apresentacao" },
    sitemap: `${empresa.dominio.usarNoCanonical}/sitemap.xml`,
  };
}
