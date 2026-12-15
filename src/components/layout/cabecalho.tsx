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
  const [rolou, setRolou] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const escuro = rolou || aberto;

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 ${
        escuro ? "border-b border-asfalto-700 bg-asfalto-950/92 backdrop-blur-md" : "border-b border-transparent bg-asfalto-950/0"
      }`}
    >
      <div className="container-bl flex h-[var(--header-h)] items-center gap-6">
        <Marca onNavigate={fechar} />

        <nav aria-label="Navegação principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {navegacao.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={ativo(item.href) ? "page" : undefined}
                  className={`link-ul py-2 text-[0.9375rem] font-semibold transition-colors ${
                    ativo(item.href) ? "text-sinal-400" : "text-osso-50/85 hover:text-osso-50"
                  }`}
                >
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-6">
          <a
            href={`tel:${empresa.contato.telefoneE164}`}
            className="hidden items-center gap-2 px-3 py-2 text-sm font-semibold text-osso-50/85 hover:text-osso-50 xl:flex"
          >
            <Phone className="size-4 text-sinal-400" aria-hidden />
            {empresa.contato.telefoneExibicao}
          </a>
          <Link href="/orcamento" className="btn btn-primary hidden sm:inline-flex">
            Pedir orçamento <ArrowRight className="seta size-4" aria-hidden />
          </Link>
          <button
            ref={botaoRef}
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="grid size-12 place-items-center border border-asfalto-600 text-osso-50 transition-colors hover:border-osso-50 lg:hidden"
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
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[45] overflow-y-auto bg-asfalto-950 lg:hidden"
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
