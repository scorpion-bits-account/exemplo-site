"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X, Phone } from "lucide-react";
import { empresa, navegacao } from "@/data/empresa";
import { servicos } from "@/data/servicos";
import { Marca } from "./marca";
import { BotaoWhatsApp } from "@/components/whatsapp/botao-whatsapp";

export function Cabecalho() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Fecha o menu se o componente for ocultado (Activity / navegação)
  useLayoutEffect(() => () => setAberto(false), []);

  // Menu mobile: trava rolagem, Esc fecha, fundo inerte, foco preso
  useEffect(() => {
    if (!aberto) return;
    const fundo = [document.getElementById("conteudo"), document.querySelector("footer")];
    if (painelRef.current && headerRef.current)
      painelRef.current.style.top = `${headerRef.current.getBoundingClientRect().bottom}px`;
    document.body.style.overflow = "hidden";
    fundo.forEach((el) => el?.setAttribute("inert", ""));
    const primeiro = painelRef.current?.querySelector<HTMLElement>("a,button");
    primeiro?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
      if (e.key === "Tab" && painelRef.current) {
        const f = [...painelRef.current.querySelectorAll<HTMLElement>("a,button")];
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const botao = botaoRef.current;
    return () => {
      document.body.style.overflow = "";
      fundo.forEach((el) => el?.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      botao?.focus({ preventScroll: true });
    };
  }, [aberto]);

  const ativo = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const fechar = () => setAberto(false);

  return (
    <>
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-[var(--demo-h)] z-50 transition-[background-color,border-color] duration-300 ${
        aberto ? "border-b border-linha bg-noite" : "border-b border-transparent"
      }`}
    >
      <div className="container-bl flex h-[var(--header-h)] items-center gap-3">
        {/* Elementos em "cápsulas" sólidas: legíveis sobre qualquer cena */}
        <div className="capsula pl-2 pr-4">
          <Marca compacta onNavigate={fechar} />
        </div>

        <nav aria-label="Navegação principal" className="capsula ml-auto hidden px-2 lg:block">
          <ul className="flex items-center">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={ativo(item.href) ? "page" : undefined}
                  className={`block px-3.5 py-2.5 text-[0.9375rem] font-semibold transition-colors ${
                    ativo(item.href) ? "text-ouro" : "text-osso/85 hover:text-osso"
                  }`}
                >
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={`tel:${empresa.contato.telefoneE164}`}
            className="capsula hidden h-12 items-center gap-2 px-4 text-sm font-semibold text-osso/85 hover:text-osso 2xl:flex"
          >
            <Phone className="size-4 text-ouro" aria-hidden />
            {empresa.contato.telefoneExibicao}
          </a>
          <Link href="/orcamento" className="btn btn-primary hidden h-12 sm:inline-flex">
            Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
          </Link>
          <button
            ref={botaoRef}
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="capsula grid size-12 place-items-center text-osso transition-colors hover:text-ouro lg:hidden"
          >
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
    </header>
      {/* Menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        ref={painelRef}
        hidden={!aberto}
        className="fixed inset-x-0 bottom-0 top-[var(--topo)] z-[45] overflow-y-auto bg-asfalto-950 lg:hidden"
      >
        <div className="container-bl flex min-h-full flex-col py-8 page-enter">
          <p className="label text-concreto-300">Menu</p>
          <ul className="mt-4 border-t border-asfalto-700">
            {[{ href: "/", rotulo: "Início" }, ...navegacao].map((item, i) => (
              <li key={item.href} className="border-b border-asfalto-700">
                <Link
                  href={item.href}
                  onNavigate={fechar}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="label w-6 text-concreto-300">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`display text-[2.5rem] ${pathname === item.href ? "text-sinal-400" : ""}`}>{item.rotulo}</span>
                  <ArrowRight className="ml-auto size-5 text-concreto-300 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <p className="label mt-8 text-concreto-300">Serviços</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {servicos.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicos/${s.slug}`} onNavigate={fechar} className="inline-flex min-h-11 items-center border border-asfalto-700 px-3 text-sm font-semibold hover:border-sinal-400">
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto grid gap-3 pt-10">
            <Link href="/orcamento" onNavigate={fechar} className="btn btn-primary w-full">
              Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
            </Link>
            <BotaoWhatsApp mensagem="Olá, vim pelo site da Bob Log e quero um orçamento." className="btn btn-secondary w-full" />
            <p className="mt-2 text-center text-sm text-concreto-300">
              Atendimento <strong className="text-osso-50">{empresa.horario.resumo}</strong>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
