import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { empresa, MODO_DEMO } from "@/data/empresa";
import { Cabecalho } from "@/components/layout/cabecalho";
import { Rodape } from "@/components/layout/rodape";
import { FaixaDemo } from "@/components/layout/faixa-demo";
import { BarraAcaoMobile } from "@/components/layout/barra-acao-mobile";
import { WhatsAppProvider } from "@/components/whatsapp/whatsapp-provider";
import { Revelar } from "@/components/ui/revelar";
import { DadosEstruturados } from "@/components/seo/dados-estruturados";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(empresa.dominio.usarNoCanonical),
  title: {
    default: "Fretes, Mudanças e Guincho 24h em Brasília-DF | Bob Log Transportes",
    template: "%s | Bob Log Transportes",
  },
  description: empresa.descricao,
  applicationName: empresa.nome,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: empresa.nome,
    title: "Bob Log Transportes — Fretes, mudanças e guincho 24h",
    description: empresa.descricao,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Demonstração: nunca indexar.
  robots: MODO_DEMO
    ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <head>
        {/* Habilita animações de revelação somente quando há JavaScript */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-sinal-400 focus:px-4 focus:py-3 focus:font-bold focus:text-asfalto-950"
        >
          Pular para o conteúdo
        </a>
        <WhatsAppProvider>
          {MODO_DEMO && <FaixaDemo />}
          <Cabecalho />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <Rodape />
          <BarraAcaoMobile />
        </WhatsAppProvider>
        <Revelar />
        <DadosEstruturados />
      </body>
    </html>
  );
}
