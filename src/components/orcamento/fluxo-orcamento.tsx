"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Pencil, RotateCcw, ShieldCheck, Zap } from "lucide-react";
import { servicos, servicoPorSlug } from "@/data/servicos";
import { regioesDF } from "@/data/regioes";
import { empresa } from "@/data/empresa";
import {
  formatarData,
  gerarProtocolo,
  mascaraTelefone,
  montarMensagem,
  orcamentoVazio,
  telefoneValido,
  type DadosOrcamento,
} from "@/lib/orcamento";
import { adicionarAoHistorico, lerRascunho, limparRascunho, salvarRascunho } from "@/lib/demo-store";
import { IconeServico } from "@/components/ui/icone-servico";
import { useWhatsApp } from "@/components/whatsapp/whatsapp-provider";
import { IconeWhatsApp } from "@/components/whatsapp/icone-whatsapp";

const ETAPAS = ["Serviço", "Transporte", "Contato", "Revisão", "Confirmação"] as const;
type Erros = Partial<Record<keyof DadosOrcamento | "consentimento", string>>;

export function FluxoOrcamento() {
  const [dados, setDados] = useState<DadosOrcamento>(orcamentoVazio);
  const [etapa, setEtapa] = useState(0);
  const [direcao, setDirecao] = useState(1);
  const [erros, setErros] = useState<Erros>({});
  const [consentimento, setConsentimento] = useState(false);
  const [recuperado, setRecuperado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [protocolo, setProtocolo] = useState("");
  const [hoje, setHoje] = useState("");
  const pronto = useRef(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const reduzir = useReducedMotion();

  const servico = servicoPorSlug(dados.servico);
  const f = servico?.formulario;

  // Inicialização: ?servico= + rascunho salvo (roda de novo quando a página volta a ficar visível).
  // Lê localStorage, URL e o relógio do visitante — só existem no navegador, por isso não pode ir para o render
  // (a página é pré-renderizada estática). Roda uma vez por exibição da rota.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const d = new Date();
    setHoje(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
    const param = new URLSearchParams(window.location.search).get("servico");
    const rascunho = lerRascunho();
    const valido = servicoPorSlug(param);
    if (valido) {
      const base = rascunho?.dados.servico === valido.slug ? rascunho.dados : { ...(rascunho?.dados ?? orcamentoVazio), carga: "", extra: "" };
      setDados({ ...base, servico: valido.slug });
      setEtapa(1);
      setRecuperado(Boolean(rascunho && rascunho.dados.servico === valido.slug && rascunho.dados.origem));
      window.history.replaceState(null, "", window.location.pathname);
    } else if (rascunho && rascunho.etapa < 4) {
      setDados(rascunho.dados);
      setEtapa(rascunho.etapa);
      setRecuperado(rascunho.etapa > 0 || Boolean(rascunho.dados.servico));
    }
    pronto.current = true;
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Rascunho automático
  useEffect(() => {
    if (!pronto.current || etapa >= 4 || !dados.servico) return;
    const t = window.setTimeout(() => salvarRascunho(dados, etapa), 250);
    return () => window.clearTimeout(t);
  }, [dados, etapa]);

  const atualizar = useCallback(<K extends keyof DadosOrcamento>(campo: K, valor: DadosOrcamento[K]) => {
    setDados((d) => ({ ...d, [campo]: valor }));
    setErros((e) => (e[campo] ? { ...e, [campo]: undefined } : e));
  }, []);

  const validar = (n: number): Erros => {
    const e: Erros = {};
    if (n === 0 && !dados.servico) e.servico = "Escolha um serviço para continuar.";
    if (n === 1 && f) {
      if (dados.origem.trim().length < 3) e.origem = `Informe ${f.rotuloOrigem.toLowerCase()}.`;
      if (f.precisaDestino && dados.destino.trim().length < 3) e.destino = `Informe ${f.rotuloDestino.toLowerCase()}.`;
      if (!dados.urgente && !dados.data) e.data = "Escolha uma data" + (f.permiteUrgente ? " ou marque “agora”." : ".");
      if (!dados.urgente && dados.data && hoje && dados.data < hoje) e.data = "A data não pode estar no passado.";
      if (!dados.carga) e.carga = "Selecione uma opção.";
      if (f.extra && !dados.extra) e.extra = "Selecione uma opção.";
    }
    if (n === 2) {
      if (dados.nome.trim().length < 2) e.nome = "Informe seu nome.";
      if (!telefoneValido(dados.telefone)) e.telefone = "Informe um WhatsApp com DDD, ex.: (61) 98888-7777.";
      if (!consentimento) e.consentimento = "Autorize o contato para receber o orçamento.";
    }
    return e;
  };

  const irPara = (n: number) => {
    setDirecao(n > etapa ? 1 : -1);
    setEtapa(n);
    setErros({});
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    window.setTimeout(() => tituloRef.current?.focus({ preventScroll: true }), 320);
  };

  const avancar = () => {
    const e = validar(etapa);
    if (Object.keys(e).length) {
      setErros(e);
      window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [data-erro="true"] input')?.focus(), 30);
      return;
    }
    irPara(etapa + 1);
  };

  const enviar = () => {
    setEnviando(true);
    setDirecao(1);
    setEtapa(4);
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    const p = gerarProtocolo();
    window.setTimeout(() => {
      setProtocolo(p);
      setEnviando(false);
      adicionarAoHistorico({ ...dados, protocolo: p, criadoEm: new Date().toISOString() });
      limparRascunho();
      tituloRef.current?.focus({ preventScroll: true });
    }, reduzir ? 400 : 1900);
  };

  const recomecar = () => {
    limparRascunho();
    setDados(orcamentoVazio);
    setConsentimento(false);
    setProtocolo("");
    setRecuperado(false);
    irPara(0);
  };

  const variantes = {
    entra: (d: number) => ({ opacity: 0, x: reduzir ? 0 : d * 40 }),
    centro: { opacity: 1, x: 0 },
    sai: (d: number) => ({ opacity: 0, x: reduzir ? 0 : d * -40 }),
  };

  const nErros = Object.values(erros).filter(Boolean).length;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-8">
        <Progresso etapa={etapa} />

        {recuperado && etapa < 4 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-asfalto-700 bg-asfalto-900 px-4 py-3 text-sm">
            <p className="flex items-center gap-2"><RotateCcw className="size-4 text-sinal-400" aria-hidden /> Continuamos de onde você parou.</p>
            <button type="button" onClick={recomecar} className="link-ul font-semibold text-sinal-400">Começar do zero</button>
          </div>
        )}

        <p className="sr-only" aria-live="assertive">{nErros ? `${nErros} campo(s) precisam de atenção.` : ""}</p>

        <div className="relative mt-8">
          <AnimatePresence mode="wait" custom={direcao} initial={false}>
            <motion.div
              key={etapa}
              custom={direcao}
              variants={variantes}
              initial="entra"
              animate="centro"
              exit="sai"
              transition={{ duration: reduzir ? 0.01 : 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="label text-sinal-400">Etapa {Math.min(etapa + 1, 5)} de 5</p>
              <h2 ref={tituloRef} tabIndex={-1} className="display mt-3 text-[2.5rem] leading-none outline-none sm:text-5xl">
                {etapa === 0 && "Qual serviço você precisa?"}
                {etapa === 1 && (servico?.slug === "guincho-24h" ? "Onde está o veículo?" : "Conte sobre o transporte.")}
                {etapa === 2 && "Como falamos com você?"}
                {etapa === 3 && "Confira antes de enviar."}
                {etapa === 4 && (enviando ? "Enviando sua solicitação…" : "Solicitação registrada.")}
              </h2>

              <div className="mt-8">
                {etapa === 0 && <EtapaServico valor={dados.servico} erro={erros.servico} aoEscolher={(slug) => { setDados((d) => (d.servico === slug ? d : { ...d, servico: slug, carga: "", extra: "", urgente: false })); setErros({}); }} />}
                {etapa === 1 && f && <EtapaTransporte dados={dados} erros={erros} atualizar={atualizar} hoje={hoje} />}
                {etapa === 2 && (
                  <EtapaContato dados={dados} erros={erros} atualizar={atualizar} consentimento={consentimento} setConsentimento={(v) => { setConsentimento(v); setErros((e) => ({ ...e, consentimento: undefined })); }} />
                )}
                {etapa === 3 && <EtapaRevisao dados={dados} irPara={irPara} />}
                {etapa === 4 && <EtapaConfirmacao enviando={enviando} protocolo={protocolo} dados={dados} recomecar={recomecar} />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {etapa < 4 && (
          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-asfalto-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {etapa > 0 ? (
              <button type="button" onClick={() => irPara(etapa - 1)} className="btn btn-secondary">
                <ArrowLeft className="size-4" aria-hidden /> Voltar
              </button>
            ) : (
              <Link href="/servicos" className="btn btn-secondary">Ver detalhes dos serviços</Link>
            )}
            {etapa < 3 ? (
              <button type="button" onClick={avancar} className="btn btn-primary sm:min-w-56">
                Continuar <ArrowRight className="seta size-4" aria-hidden />
              </button>
            ) : (
              <button type="button" onClick={enviar} className="btn btn-primary sm:min-w-56">
                Enviar solicitação <ArrowRight className="seta size-4" aria-hidden />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Manifesto ao vivo */}
      <aside className="hidden lg:col-span-4 lg:block" aria-label="Resumo do pedido">
        <Manifesto dados={dados} etapa={etapa} protocolo={protocolo} />
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Progresso({ etapa }: { etapa: number }) {
  return (
    <nav aria-label="Progresso do orçamento">
      <div className="relative">
      <div aria-hidden className="absolute left-[10%] right-[10%] top-[15px] text-asfalto-600"><div className="lane" /></div>
      <div
        aria-hidden
        className="absolute left-[10%] top-[14px] h-[4px] bg-sinal-400 transition-[width] duration-500 ease-[var(--ease-out)]"
        style={{ width: `${(Math.min(etapa, 4) / 4) * 80}%` }}
      />
      <ol className="relative grid grid-cols-5">
        {ETAPAS.map((nome, i) => {
          const feito = i < etapa;
          const atual = i === etapa;
          return (
            <li key={nome} className="relative flex flex-col items-center gap-2 text-center" aria-current={atual ? "step" : undefined}>
              <span
                className={`relative z-10 grid size-8 place-items-center font-mono text-xs transition-colors duration-300 chamfer-sm ${
                  feito ? "bg-sinal-400 text-asfalto-950" : atual ? "bg-osso-50 text-asfalto-950" : "bg-asfalto-800 text-concreto-300"
                }`}
              >
                {feito ? <Check className="size-4" aria-hidden /> : i + 1}
              </span>
              <span className={`whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-wide sm:text-xs ${atual ? "text-osso-50" : "sr-only text-concreto-300 sm:not-sr-only"}`}>
                {nome}
                <span className="sr-only">{feito ? " (concluída)" : atual ? " (atual)" : ""}</span>
              </span>
            </li>
          );
        })}
      </ol>
      </div>
    </nav>
  );
}

function MsgErro({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-alerta">
      <span aria-hidden>■</span> {texto}
    </p>
  );
}

function EtapaServico({ valor, erro, aoEscolher }: { valor: string; erro?: string; aoEscolher: (s: string) => void }) {
  const nome = useId();
  return (
    <fieldset data-erro={Boolean(erro)} aria-invalid={Boolean(erro) || undefined}>
      <legend className="sr-only">Escolha o serviço</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {servicos.map((s) => {
          const on = valor === s.slug;
          return (
            <label
              key={s.slug}
              className={`group relative flex cursor-pointer gap-4 border p-5 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sinal-400 ${
                on ? "border-sinal-400 bg-asfalto-800" : "border-asfalto-700 bg-asfalto-900 hover:border-asfalto-600"
              }`}
            >
              <input type="radio" name={nome} value={s.slug} checked={on} onChange={() => aoEscolher(s.slug)} className="sr-only" />
              <IconeServico slug={s.slug} className={`size-8 shrink-0 transition-colors ${on ? "text-sinal-400" : "text-concreto-300 group-hover:text-osso-50"}`} />
              <span className="min-w-0">
                <span className="display block text-[1.75rem] leading-none">{s.nome}</span>
                <span className="mt-2 block text-sm text-concreto-300">{s.chamada}</span>
              </span>
              <span className={`absolute right-4 top-4 grid size-6 place-items-center border transition-colors ${on ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : "border-asfalto-600"}`} aria-hidden>
                {on && <Check className="size-4" />}
              </span>
            </label>
          );
        })}
      </div>
      <MsgErro id="erro-servico" texto={erro} />
    </fieldset>
  );
}

type PropsCampos = {
  dados: DadosOrcamento;
  erros: Erros;
  atualizar: <K extends keyof DadosOrcamento>(c: K, v: DadosOrcamento[K]) => void;
};

function Campo({ id, rotulo, erro, children, dica }: { id: string; rotulo: string; erro?: string; children: React.ReactNode; dica?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{rotulo}</label>
      {children}
      {dica && !erro && <p className="mt-2 text-xs text-concreto-300">{dica}</p>}
      <MsgErro id={`${id}-erro`} texto={erro} />
    </div>
  );
}

function Chips({ nome, rotulo, opcoes, valor, erro, aoMudar }: { nome: string; rotulo: string; opcoes: string[]; valor: string; erro?: string; aoMudar: (v: string) => void }) {
  return (
    <fieldset data-erro={Boolean(erro)} aria-invalid={Boolean(erro) || undefined}>
      <legend className="mb-3 text-sm font-semibold">{rotulo}</legend>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => {
          const on = valor === o;
          return (
            <label
              key={o}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sinal-400 ${
                on ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : "border-asfalto-600 hover:border-osso-50"
              }`}
            >
              <input type="radio" name={nome} value={o} checked={on} onChange={() => aoMudar(o)} className="sr-only" />
              {on && <Check className="size-4" aria-hidden />}
              {o}
            </label>
          );
        })}
      </div>
      <MsgErro id={`${nome}-erro`} texto={erro} />
    </fieldset>
  );
}

function EtapaTransporte({ dados, erros, atualizar, hoje }: PropsCampos & { hoje: string }) {
  const s = servicoPorSlug(dados.servico)!;
  const f = s.formulario;
  const uid = useId();
  const interestadual = s.slug === "transporte-interestadual";

  return (
    <div className="grid gap-7">
      <div className="flex items-center gap-3 border-l-2 border-sinal-400 bg-asfalto-900 px-4 py-3 text-sm">
        <IconeServico slug={s.slug} className="size-5 text-sinal-400" />
        <span>Serviço: <strong>{s.nome}</strong></span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo id={`${uid}-origem`} rotulo={f.rotuloOrigem} erro={erros.origem} dica="Bairro, região administrativa ou endereço.">
          <input
            id={`${uid}-origem`}
            className="field"
            list={`${uid}-ras`}
            autoComplete="off"
            value={dados.origem}
            onChange={(e) => atualizar("origem", e.target.value)}
            placeholder={interestadual ? "Ex.: Santa Maria — DF" : "Ex.: Águas Claras, Rua 12"}
            aria-invalid={Boolean(erros.origem) || undefined}
            aria-describedby={erros.origem ? `${uid}-origem-erro` : undefined}
          />
        </Campo>
        {f.precisaDestino && (
          <Campo id={`${uid}-destino`} rotulo={f.rotuloDestino} erro={erros.destino} dica={interestadual ? "Cidade e UF de destino." : "Bairro, região ou endereço."}>
            <input
              id={`${uid}-destino`}
              className="field"
              list={interestadual ? undefined : `${uid}-ras`}
              autoComplete="off"
              value={dados.destino}
              onChange={(e) => atualizar("destino", e.target.value)}
              placeholder={interestadual ? "Ex.: Goiânia — GO" : "Ex.: Sudoeste, SQSW 300"}
              aria-invalid={Boolean(erros.destino) || undefined}
              aria-describedby={erros.destino ? `${uid}-destino-erro` : undefined}
            />
          </Campo>
        )}
        <datalist id={`${uid}-ras`}>
          {regioesDF.map((r) => <option key={r} value={`${r} — DF`} />)}
        </datalist>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
        <Campo id={`${uid}-data`} rotulo={f.rotuloData} erro={erros.data}>
          <input
            id={`${uid}-data`}
            type="date"
            className="field disabled:opacity-40"
            min={hoje || undefined}
            value={dados.data}
            disabled={dados.urgente}
            onChange={(e) => atualizar("data", e.target.value)}
            aria-invalid={Boolean(erros.data) || undefined}
            aria-describedby={erros.data ? `${uid}-data-erro` : undefined}
          />
        </Campo>
        {f.permiteUrgente && (
          <label className={`flex min-h-[3.25rem] cursor-pointer items-center gap-3 border px-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sinal-400 ${dados.urgente ? "border-sinal-400 bg-asfalto-800" : "border-asfalto-700 hover:border-asfalto-600"} ${erros.data ? "sm:mb-8" : ""}`}>
            <input type="checkbox" className="sr-only" checked={dados.urgente} onChange={(e) => { atualizar("urgente", e.target.checked); if (e.target.checked) atualizar("data", ""); }} />
            <span className={`grid size-5 place-items-center border ${dados.urgente ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : "border-asfalto-600"}`} aria-hidden>
              {dados.urgente && <Check className="size-3.5" />}
            </span>
            <Zap className="size-4 text-sinal-400" aria-hidden />
            <span className="text-sm font-semibold">Agora / urgente</span>
          </label>
        )}
      </div>

      <Chips nome={`${uid}-carga`} rotulo={f.carga.rotulo} opcoes={f.carga.opcoes} valor={dados.carga} erro={erros.carga} aoMudar={(v) => atualizar("carga", v)} />
      {f.extra && <Chips nome={`${uid}-extra`} rotulo={f.extra.rotulo} opcoes={f.extra.opcoes} valor={dados.extra} erro={erros.extra} aoMudar={(v) => atualizar("extra", v)} />}

      <Campo id={`${uid}-detalhes`} rotulo="Informações complementares (opcional)">
        <textarea id={`${uid}-detalhes`} className="field" value={dados.detalhes} maxLength={600} onChange={(e) => atualizar("detalhes", e.target.value)} placeholder={f.dicaDetalhes} />
      </Campo>
    </div>
  );
}

function EtapaContato({ dados, erros, atualizar, consentimento, setConsentimento }: PropsCampos & { consentimento: boolean; setConsentimento: (v: boolean) => void }) {
  const uid = useId();
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Campo id={`${uid}-nome`} rotulo="Seu nome" erro={erros.nome}>
          <input id={`${uid}-nome`} className="field" autoComplete="name" value={dados.nome} onChange={(e) => atualizar("nome", e.target.value)} placeholder="Ex.: Mariana Costa" aria-invalid={Boolean(erros.nome) || undefined} aria-describedby={erros.nome ? `${uid}-nome-erro` : undefined} />
        </Campo>
        <Campo id={`${uid}-tel`} rotulo="WhatsApp para retorno" erro={erros.telefone}>
          <input id={`${uid}-tel`} className="field font-mono" type="tel" inputMode="numeric" autoComplete="tel-national" value={dados.telefone} onChange={(e) => atualizar("telefone", mascaraTelefone(e.target.value))} placeholder="(61) 98888-7777" aria-invalid={Boolean(erros.telefone) || undefined} aria-describedby={erros.telefone ? `${uid}-tel-erro` : undefined} />
        </Campo>
      </div>
      <Campo id={`${uid}-obs`} rotulo="Observações (opcional)" dica="Melhor horário para retorno, ponto de referência etc.">
        <textarea id={`${uid}-obs`} className="field" value={dados.observacoes} maxLength={400} onChange={(e) => atualizar("observacoes", e.target.value)} placeholder="Ex.: prefiro contato após as 18h." />
      </Campo>
      <div data-erro={Boolean(erros.consentimento)}>
        <label className="flex cursor-pointer items-start gap-3 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-sinal-400">
          <input type="checkbox" className="sr-only" checked={consentimento} onChange={(e) => setConsentimento(e.target.checked)} aria-invalid={Boolean(erros.consentimento) || undefined} />
          <span className={`mt-0.5 grid size-5 shrink-0 place-items-center border ${consentimento ? "border-sinal-400 bg-sinal-400 text-asfalto-950" : erros.consentimento ? "border-alerta" : "border-asfalto-600"}`} aria-hidden>
            {consentimento && <Check className="size-3.5" />}
          </span>
          <span className="text-concreto-300">
            Autorizo a {empresa.nome} a entrar em contato pelo WhatsApp informado para enviar este orçamento. Veja a{" "}
            <Link href="/privacidade" className="link-ul font-semibold text-osso-50" target="_blank">política de privacidade</Link>.
          </span>
        </label>
        <MsgErro id={`${uid}-cons-erro`} texto={erros.consentimento} />
      </div>
      <p className="flex items-center gap-2 text-xs text-concreto-300">
        <ShieldCheck className="size-4 text-ok" aria-hidden /> Sem cadastro. Seus dados servem apenas para o retorno do orçamento.
      </p>
    </div>
  );
}

function linhasResumo(d: DadosOrcamento) {
  const s = servicoPorSlug(d.servico);
  const f = s?.formulario;
  return {
    servico: s,
    transporte: f
      ? ([
          [f.rotuloOrigem, d.origem],
          f.precisaDestino ? [f.rotuloDestino, d.destino] : null,
          [f.rotuloData, d.urgente ? "Agora / urgente" : formatarData(d.data)],
          [f.carga.rotulo, d.carga],
          f.extra ? [f.extra.rotulo, d.extra] : null,
          ["Complemento", d.detalhes],
        ].filter(Boolean) as [string, string][])
      : [],
    contato: [
      ["Nome", d.nome],
      ["WhatsApp", d.telefone],
      ["Observações", d.observacoes],
    ] as [string, string][],
  };
}

function EtapaRevisao({ dados, irPara }: { dados: DadosOrcamento; irPara: (n: number) => void }) {
  const r = linhasResumo(dados);
  const [verMsg, setVerMsg] = useState(false);
  const blocos: { titulo: string; etapa: number; linhas: [string, string][] }[] = [
    { titulo: "Serviço", etapa: 0, linhas: [["Tipo", r.servico?.nome ?? "-"]] },
    { titulo: "Transporte", etapa: 1, linhas: r.transporte },
    { titulo: "Contato", etapa: 2, linhas: r.contato },
  ];
  return (
    <div className="border border-asfalto-700 bg-asfalto-900">
      <div className="flex items-center justify-between border-b border-dashed border-asfalto-600 px-5 py-4">
        <p className="label text-concreto-300">Manifesto do pedido</p>
        <p className="label text-sinal-400">Rascunho</p>
      </div>
      {blocos.map((b) => (
        <section key={b.titulo} className="border-b border-asfalto-700 px-5 py-5 last:border-0">
          <div className="flex items-center justify-between">
            <h3 className="display text-2xl">{b.titulo}</h3>
            <button type="button" onClick={() => irPara(b.etapa)} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-sinal-400 hover:text-sinal-300">
              <Pencil className="size-3.5" aria-hidden /> Editar <span className="sr-only">{b.titulo.toLowerCase()}</span>
            </button>
          </div>
          <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {b.linhas.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-wide text-concreto-300">{k}</dt>
                <dd className="mt-0.5 break-words font-semibold">{v || <span className="font-normal text-concreto-300">—</span>}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <div className="border-t border-asfalto-700 px-5 py-4">
        <button type="button" onClick={() => setVerMsg((v) => !v)} aria-expanded={verMsg} className="inline-flex items-center gap-2 text-sm font-semibold text-concreto-300 hover:text-osso-50">
          <IconeWhatsApp className="size-4" /> {verMsg ? "Ocultar" : "Ver"} a mensagem que será enviada
        </button>
        {verMsg && <pre className="mt-4 whitespace-pre-wrap break-words bg-asfalto-950 p-4 font-mono text-xs leading-relaxed text-concreto-300">{montarMensagem(dados)}</pre>}
      </div>
    </div>
  );
}

function EtapaConfirmacao({ enviando, protocolo, dados, recomecar }: { enviando: boolean; protocolo: string; dados: DadosOrcamento; recomecar: () => void }) {
  const { abrir } = useWhatsApp();
  const [passo, setPasso] = useState(0);
  useEffect(() => {
    if (!enviando) return;
    const ts = [450, 1100].map((ms, i) => window.setTimeout(() => setPasso(i + 1), ms));
    return () => ts.forEach(window.clearTimeout);
  }, [enviando]);

  if (enviando) {
    const msgs = ["Organizando as informações", "Gerando protocolo", "Preparando a mensagem"];
    return (
      <div aria-live="polite" className="border border-asfalto-700 bg-asfalto-900 p-6 sm:p-8">
        <div className="h-1 overflow-hidden bg-asfalto-800">
          <div className="lane pista-movendo h-1 text-sinal-400" />
        </div>
        <ul className="mt-6 space-y-3">
          {msgs.map((m, i) => (
            <li key={m} className={`flex items-center gap-3 text-sm transition-opacity ${i <= passo ? "opacity-100" : "opacity-30"}`}>
              {i < passo ? <Check className="size-4 text-ok" aria-hidden /> : <span className="size-4 border-2 border-sinal-400 border-t-transparent rounded-full animate-spin" aria-hidden />}
              {m}…
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const nome = dados.nome.split(" ")[0];
  return (
    <div aria-live="polite">
      <div className="relative overflow-hidden border border-asfalto-700 bg-asfalto-900">
        <div aria-hidden className="hazard h-2" />
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-5">
            <svg viewBox="0 0 52 52" className="size-14 shrink-0" aria-hidden>
              <polygon points="26,2 47,14 47,38 26,50 5,38 5,14" fill="#FCC844" />
              <path d="M15 27l7 7 15-16" fill="none" stroke="#0b0b0c" strokeWidth="4.5" strokeLinecap="square" strokeDasharray="40" strokeDashoffset="40" style={{ animation: "desenhar .6s .15s var(--ease-out) forwards" }} />
            </svg>
            <div>
              <p className="text-lg">
                Obrigado{nome ? `, ${nome}` : ""}! Seu pedido de <strong>{servicoPorSlug(dados.servico)?.nome.toLowerCase()}</strong> foi organizado.
              </p>
              <p className="mt-2 text-concreto-300">
                A {empresa.nomeCurto} retorna pelo WhatsApp <strong className="font-mono text-osso-50">{dados.telefone}</strong> com o valor e a disponibilidade.
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-px bg-asfalto-700 sm:grid-cols-3">
            <div className="bg-asfalto-950 p-4">
              <dt className="label text-concreto-300">Protocolo</dt>
              <dd className="mt-2 font-mono text-lg text-sinal-400">{protocolo}</dd>
            </div>
            <div className="bg-asfalto-950 p-4">
              <dt className="label text-concreto-300">Serviço</dt>
              <dd className="mt-2 font-semibold">{servicoPorSlug(dados.servico)?.nome}</dd>
            </div>
            <div className="bg-asfalto-950 p-4">
              <dt className="label text-concreto-300">Quando</dt>
              <dd className="mt-2 font-semibold">{dados.urgente ? "Agora / urgente" : formatarData(dados.data)}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => abrir(montarMensagem(dados, protocolo))} className="btn btn-primary">
              <IconeWhatsApp className="size-[18px]" /> Enviar também pelo WhatsApp
            </button>
            <button type="button" onClick={recomecar} className="btn btn-secondary">Nova solicitação</button>
            <Link href="/" className="btn btn-secondary">Voltar ao início</Link>
          </div>
        </div>
      </div>

      <p className="mt-6 flex items-start gap-2 text-sm text-concreto-300">
        <span className="label mt-0.5 shrink-0 bg-asfalto-800 px-2 py-1 text-sinal-400">Demo</span>
        Esta é uma demonstração: nenhuma solicitação real foi enviada e nenhum dado saiu do seu navegador. A solicitação ficou salva apenas neste dispositivo e pode ser apagada em “Restaurar demonstração”.
      </p>
    </div>
  );
}

function Manifesto({ dados, etapa, protocolo }: { dados: DadosOrcamento; etapa: number; protocolo: string }) {
  const r = linhasResumo(dados);
  const todas = [...r.transporte.filter(([k]) => k !== "Complemento"), ...r.contato.filter(([k]) => k !== "Observações")];
  const preenchidas = todas.filter(([, v]) => v).length + (r.servico ? 1 : 0);
  const total = todas.length + 1;
  return (
    <div className="sticky top-28 border border-asfalto-700 bg-asfalto-900">
      <div className="flex items-center justify-between border-b border-dashed border-asfalto-600 p-5">
        <p className="label text-concreto-300">Manifesto</p>
        <p className="font-mono text-xs text-sinal-400">{protocolo || "BL-········"}</p>
      </div>
      <div className="p-5">
        {r.servico ? (
          <div className="flex items-center gap-3">
            <IconeServico slug={r.servico.slug} className="size-7 text-sinal-400" />
            <p className="display text-3xl leading-none">{r.servico.nome}</p>
          </div>
        ) : (
          <p className="text-sm text-concreto-300">Escolha um serviço para começar.</p>
        )}
        {r.servico && (
          <dl className="mt-6 space-y-3 text-sm">
            {todas.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-asfalto-700 pb-3">
                <dt className="text-concreto-300">{k}</dt>
                <dd className={`text-right font-semibold transition-colors ${v ? "text-osso-50" : "text-asfalto-600"}`}>{v || "—"}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="border-t border-asfalto-700 p-5">
        <div className="flex justify-between text-xs text-concreto-300">
          <span>{etapa >= 4 ? "Concluído" : "Preenchimento"}</span>
          <span className="font-mono">{Math.round((preenchidas / total) * 100)}%</span>
        </div>
        <div className="mt-2 h-1 bg-asfalto-800">
          <div className="h-1 bg-sinal-400 transition-[width] duration-500" style={{ width: `${(preenchidas / total) * 100}%` }} />
        </div>
        <p className="mt-4 text-xs text-concreto-300">Atendimento {empresa.horario.resumo.toLowerCase()} · {empresa.contato.telefoneExibicao}</p>
      </div>
    </div>
  );
}
