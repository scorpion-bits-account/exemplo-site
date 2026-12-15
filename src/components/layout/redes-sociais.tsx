import { empresa } from "@/data/empresa";

/**
 * Redes sociais vindas da configuração central.
 * Sem URL confirmada, o ícone aparece desativado com a legenda "em atualização"
 * — nunca direciona para as contas antigas.
 */
function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function Facebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.5V21h3z" />
    </svg>
  );
}

export function RedesSociais({ className = "" }: { className?: string }) {
  const redes = [
    { nome: "Instagram", Icone: Instagram, url: empresa.redes.instagram.url },
    { nome: "Facebook", Icone: Facebook, url: empresa.redes.facebook.url },
  ];
  const pendentes = redes.every((r) => !r.url);

  return (
    <div className={className}>
      <ul className="flex gap-2">
        {redes.map(({ nome, Icone, url }) => (
          <li key={nome}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${nome} da ${empresa.nome}`} className="grid size-11 place-items-center border border-asfalto-600 hover:border-sinal-400 hover:text-sinal-400">
                <Icone className="size-5" />
              </a>
            ) : (
              <span title={`${nome}: novo perfil em atualização`} className="grid size-11 cursor-not-allowed place-items-center border border-dashed border-asfalto-600 text-concreto-600">
                <Icone className="size-5" />
                <span className="sr-only">{nome}: novo perfil em atualização</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      {pendentes && <p className="mt-2 text-xs text-concreto-300">Redes sociais em atualização.</p>}
    </div>
  );
}
