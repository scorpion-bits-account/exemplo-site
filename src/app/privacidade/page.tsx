import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/ui/cabecalho-pagina";
import { empresa, MODO_DEMO } from "@/data/empresa";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a Bob Log Transportes trata os dados informados no site.",
  alternates: { canonical: "/privacidade" },
};

const secoes: { titulo: string; texto: React.ReactNode }[] = [
  {
    titulo: "1. Quais dados coletamos",
    texto:
      "Somente o que você digita nos formulários de orçamento e de contato: nome, telefone/WhatsApp, locais de origem e destino, data desejada, tipo de carga ou veículo e observações. Não pedimos CPF, e-mail, senha ou dados de pagamento.",
  },
  {
    titulo: "2. Para que usamos",
    texto: "Exclusivamente para preparar e responder o seu pedido de orçamento ou mensagem. Não enviamos propaganda e não vendemos nem compartilhamos seus dados com terceiros para fins comerciais.",
  },
  {
    titulo: "3. Como os dados chegam até nós",
    texto:
      "Ao finalizar o formulário, o site organiza as informações em uma mensagem e abre o WhatsApp no seu aparelho. O envio só acontece quando você confirma a mensagem no WhatsApp, que tem sua própria política de privacidade (Meta).",
  },
  {
    titulo: "4. Armazenamento no seu navegador",
    texto:
      "Para você não perder o que já preencheu, o rascunho do orçamento fica salvo no armazenamento local (localStorage) do seu próprio navegador. Esses dados não são enviados a servidores e podem ser apagados limpando os dados do site.",
  },
  {
    titulo: "5. Cookies e métricas",
    texto: "Este site não utiliza cookies de publicidade. Caso ferramentas de medição de audiência sejam adotadas, esta política será atualizada antes da ativação.",
  },
  {
    titulo: "6. Seus direitos (LGPD)",
    texto: `Você pode solicitar a confirmação, correção ou exclusão dos dados que nos enviou pelo WhatsApp, a qualquer momento, pelo número ${empresa.contato.telefoneExibicao}.`,
  },
  {
    titulo: "7. Responsável",
    texto: `${empresa.nome} — Brasília-DF. Contato: ${empresa.contato.telefoneExibicao}.`,
  },
];

export default function PaginaPrivacidade() {
  return (
    <>
      <CabecalhoPagina trilha={[{ rotulo: "Privacidade" }]} rotulo="Lei Geral de Proteção de Dados" titulo="Política de privacidade" texto="Escrita em linguagem simples e adequada ao que o site realmente faz." />
      <section className="section pt-14">
        <div className="container-bl max-w-3xl">
          {MODO_DEMO && (
            <p className="mb-10 border-l-2 border-sinal-400 bg-asfalto-900 p-4 text-sm text-concreto-300">
              <strong className="text-osso-50">Nesta demonstração</strong> nenhum dado sai do seu navegador: o WhatsApp é apenas simulado. O texto abaixo é a proposta para a versão publicada e deve ser revisado pelo proprietário (dados cadastrais e CNPJ).
            </p>
          )}
          <div className="space-y-10">
            {secoes.map((s) => (
              <div key={s.titulo}>
                <h2 className="display text-3xl">{s.titulo}</h2>
                <p className="mt-3 text-concreto-300">{s.texto}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm text-concreto-300">Última atualização: dezembro de 2026.</p>
        </div>
      </section>
    </>
  );
}
