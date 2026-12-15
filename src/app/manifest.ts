import type { MetadataRoute } from "next";
import { empresa } from "@/data/empresa";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: empresa.nome,
    short_name: empresa.nomeCurto,
    description: empresa.descricao,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0c",
    theme_color: "#0b0b0c",
    lang: "pt-BR",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
