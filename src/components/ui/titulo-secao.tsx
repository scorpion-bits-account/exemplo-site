type Props = {
  numero?: string;
  rotulo: string;
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  claro?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

/** Cabeçalho de seção no padrão "prancheta": rótulo mono numerado + título display. */
export function TituloSecao({ numero, rotulo, titulo, texto, claro = false, as: Tag = "h2", className = "" }: Props) {
  return (
    <div className={`reveal ${className}`}>
      <p className={`label flex items-center gap-3 ${claro ? "text-sinal-700" : "text-sinal-400"}`}>
        {numero && <span>{numero}</span>}
        <span aria-hidden className="h-px w-8 bg-current opacity-60" />
        <span>{rotulo}</span>
      </p>
      <Tag className={`display mt-5 ${Tag === "h1" ? "t-display-l" : "t-h2"} ${claro ? "text-asfalto-950" : ""}`}>{titulo}</Tag>
      {texto && <p className={`t-lead mt-6 max-w-[60ch] ${claro ? "text-concreto-600" : "text-concreto-300"}`}>{texto}</p>}
    </div>
  );
}
