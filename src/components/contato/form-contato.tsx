"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { empresa } from "@/data/empresa";
import { mascaraTelefone, telefoneValido } from "@/lib/orcamento";
import { useWhatsApp } from "@/components/whatsapp/whatsapp-provider";

/** Mensagem rápida: monta o texto e abre o (simulador de) WhatsApp. Nada é enviado a servidores. */
export function FormContato() {
  const uid = useId();
  const { abrir } = useWhatsApp();
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [msg, setMsg] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const er: Record<string, string> = {};
        if (nome.trim().length < 2) er.nome = "Informe seu nome.";
        if (!telefoneValido(tel)) er.tel = "Informe um telefone com DDD.";
        if (msg.trim().length < 5) er.msg = "Escreva sua mensagem.";
        setErros(er);
        if (Object.keys(er).length) {
          document.getElementById(`${uid}-${Object.keys(er)[0]}`)?.focus();
          return;
        }
        abrir(`*Mensagem pelo site — ${empresa.nomeCurto}*\n\n*Nome:* ${nome}\n*Telefone:* ${tel}\n\n${msg}`);
      }}
      className="grid gap-5"
    >
      {[
        { k: "nome", rotulo: "Nome", el: <input id={`${uid}-nome`} className="field" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} aria-invalid={Boolean(erros.nome) || undefined} aria-describedby={erros.nome ? `${uid}-nome-e` : undefined} /> },
        { k: "tel", rotulo: "Telefone / WhatsApp", el: <input id={`${uid}-tel`} className="field font-mono" type="tel" inputMode="numeric" value={tel} onChange={(e) => setTel(mascaraTelefone(e.target.value))} placeholder="(61) 98888-7777" aria-invalid={Boolean(erros.tel) || undefined} aria-describedby={erros.tel ? `${uid}-tel-e` : undefined} /> },
        { k: "msg", rotulo: "Mensagem", el: <textarea id={`${uid}-msg`} className="field" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Como podemos ajudar?" aria-invalid={Boolean(erros.msg) || undefined} aria-describedby={erros.msg ? `${uid}-msg-e` : undefined} /> },
      ].map(({ k, rotulo, el }) => (
        <div key={k}>
          <label htmlFor={`${uid}-${k}`} className="mb-2 block text-sm font-semibold">{rotulo}</label>
          {el}
          {erros[k] && <p id={`${uid}-${k}-e`} className="mt-2 text-sm font-medium text-alerta">■ {erros[k]}</p>}
        </div>
      ))}
      <button type="submit" className="btn btn-primary justify-self-start">
        Enviar pelo WhatsApp <ArrowRight className="seta size-4" aria-hidden />
      </button>
    </form>
  );
}
