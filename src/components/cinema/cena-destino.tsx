"use client";

/**
 * CENA 06 · Your Next Destination — "Qual é o seu próximo destino?"
 * Frase-formulário: o visitante completa a frase e vê o manifesto da viagem se montar ao lado.
 * Nada é enviado daqui: o rascunho fica no navegador (localStorage) e segue para /orcamento,
 * onde a revisão e a confirmação simulada acontecem. Alternativa: WhatsApp (simulado na demonstração).
 */
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { servicos, servicoPorSlug } from "@/data/servicos";
import { orcamentoVazio, formatarData, montarMensagem, type DadosOrcamento } from "@/lib/orcamento";
import { salvarRascunho } from "@/lib/demo-store";
import { useWhatsApp } from "@/components/whatsapp/whatsapp-provider";
import { IconeWhatsApp } from "@/components/whatsapp/icone-whatsapp";
import { MODO_DEMO } from "@/data/empresa";

type Campos = Pick<DadosOrcamento, "servico" | "origem" | "destino" | "data" | "carga">;

export function CenaDestino() {
  const router = useRouter();
  const { abrir } = useWhatsApp();
  const id = useId();
  const [c, setC] = useState<Campos>({ servico: "", origem: "", destino: "", data: "", carga: "" });
  const [erro, setErro] = useState("");
  const servico = servicoPorSlug(c.servico);
  const f = servico?.formulario;

  const mudar = (campo: keyof Campos, valor: string) => {
    setC((v) => ({ ...v, [campo]: valor, ...(campo === "servico" ? { carga: "" } : {}) }));
    if (campo === "servico") setErro("");
  };

  const dados = (): DadosOrcamento => ({ ...orcamentoVazio, ...c });

  const continuar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!servico) {
      setErro("Escolha um serviço para continuar.");
      document.getElementById(`${id}-servico`)?.focus();
      return;
    }
    salvarRascunho(dados(), 1);
    router.push(`/orcamento?servico=${servico.slug}`);
  };

  const linhas: [string, string][] = [
    ["Serviço", servico?.nome ?? "—"],
    [f?.rotuloOrigem ?? "Origem", c.origem || "—"],
    [f?.rotuloDestino ?? "Destino", c.destino || "—"],
    ["Data", c.data ? formatarData(c.data) : "A combinar"],
    [f?.carga.rotulo.replace("?", "") ?? "Carga", c.carga || "—"],
  ];

  return (
    <section className="dst" aria-labelledby="dst-titulo">
      <div className="container-bl dst-grade">
        <div>
          <p className="label text-ouro">Orçamento</p>
          <h2 id="dst-titulo" className="dst-titulo">
            Qual é o seu
            <br />
            próximo destino<span className="text-ouro">?</span>
          </h2>

          <form className="dst-frase" onSubmit={continuar} noValidate>
            <span>Preciso de</span>
            <label className="dst-campo">
              <span className="sr-only">Serviço</span>
              <select
                id={`${id}-servico`}
                value={c.servico}
                onChange={(e) => mudar("servico", e.target.value)}
                aria-invalid={Boolean(erro)}
                aria-describedby={erro ? `${id}-erro` : undefined}
              >
                <option value="">escolha o serviço</option>
                {servicos.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.nome.toLowerCase()}
                  </option>
                ))}
              </select>
            </label>
            <span>saindo de</span>
            <label className="dst-campo">
              <span className="sr-only">{f?.rotuloOrigem ?? "Origem"}</span>
              <input value={c.origem} onChange={(e) => mudar("origem", e.target.value)} placeholder="bairro ou cidade" autoComplete="address-level2" />
            </label>
            <span>para</span>
            <label className="dst-campo">
              <span className="sr-only">{f?.rotuloDestino ?? "Destino"}</span>
              <input value={c.destino} onChange={(e) => mudar("destino", e.target.value)} placeholder="destino" autoComplete="off" />
            </label>
            <span>em</span>
            <label className="dst-campo dst-campo-data">
              <span className="sr-only">Data desejada</span>
              <input type="date" value={c.data} onChange={(e) => mudar("data", e.target.value)} />
            </label>
            {f && (
              <>
                <span>levando</span>
                <label className="dst-campo">
                  <span className="sr-only">{f.carga.rotulo}</span>
                  <select value={c.carga} onChange={(e) => mudar("carga", e.target.value)}>
                    <option value="">{f.carga.rotulo.toLowerCase().replace("?", "")}</option>
                    {f.carga.opcoes.map((o) => (
                      <option key={o} value={o}>
                        {o.toLowerCase()}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
            <span>.</span>

            {erro && (
              <p id={`${id}-erro`} role="alert" className="dst-erro">
                {erro}
              </p>
            )}
            <div className="dst-acoes">
              <button type="submit" className="btn btn-primary">
                Continuar orçamento <ArrowRight className="seta size-4" aria-hidden />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => abrir(montarMensagem(dados()))}>
                <IconeWhatsApp className="size-[18px] shrink-0" />
                Enviar pelo WhatsApp
              </button>
            </div>
            <p className="dst-nota">
              {MODO_DEMO
                ? "Demonstração: nada é enviado. O rascunho fica salvo só neste navegador e você revisa tudo antes da confirmação simulada."
                : "Você revisa tudo antes de enviar. O rascunho fica salvo neste navegador."}
            </p>
          </form>
        </div>

        <aside className="dst-manifesto" aria-label="Resumo da viagem" aria-live="polite">
          <div className="dst-manifesto-topo">
            <span>Manifesto de viagem</span>
            <span className="dst-status">Rascunho</span>
          </div>
          <div className="dst-rota">
            <span className="dst-ponto">{c.origem || "Origem"}</span>
            <span className="dst-seta" aria-hidden />
            <span className="dst-ponto text-right">{c.destino || "Destino"}</span>
          </div>
          <dl className="dst-linhas">
            {linhas.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="dst-manifesto-rodape">Valor e horário são combinados no retorno da Bob Log.</p>
        </aside>
      </div>
    </section>
  );
}
