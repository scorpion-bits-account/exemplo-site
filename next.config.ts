import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true gera um site 100% estático em `out/`, servido numa subpasta
 * (https://scorpion-bits-account.github.io/exemplo-site/). Ver README → "GitHub Pages".
 * Sem a variável, o build é o padrão (Vercel/Cloudflare/next start).
 */
const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "/exemplo-site") : undefined;

const nextConfig: NextConfig = {
  // Cache Components e Partial Prefetching ainda não funcionam com `output: "export"`.
  cacheComponents: !githubPages,
  partialPrefetching: !githubPages,
  ...(githubPages && {
    output: "export",
    basePath,
    trailingSlash: true,
    // Só arquivos .tsx viram rotas: robots.ts, sitemap.ts e manifest.ts ficam de fora.
    // Num site em subpasta (github.io/exemplo-site) robots e sitemap não valem (só contam na
    // raiz do domínio) e essas rotas exigiriam `dynamic`, incompatível com Cache Components.
    // A demo continua protegida pela meta `noindex` em todas as páginas.
    pageExtensions: ["tsx"],
    // Sem servidor de imagens no Pages: os arquivos WebP são servidos como estão.
    images: { unoptimized: true },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
