import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NaoEncontrado() {
  return (
    <section className="container-bl flex min-h-[70vh] flex-col justify-center py-24">
      <p className="label text-sinal-400">Erro 404 · rota não encontrada</p>
      <h1 className="display t-display-l mt-5 max-w-[14ch]">Essa estrada não leva a lugar nenhum.</h1>
      <div aria-hidden className="lane mt-10 max-w-md text-sinal-400" />
      <p className="mt-8 max-w-md text-concreto-300">A página que você procurou não existe ou mudou de endereço.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Voltar ao início <ArrowRight className="seta size-4" aria-hidden /></Link>
        <Link href="/orcamento" className="btn btn-secondary">Pedir orçamento</Link>
      </div>
    </section>
  );
}
