"use client";

import { useWhatsApp } from "./whatsapp-provider";
import { IconeWhatsApp } from "./icone-whatsapp";

type Props = {
  mensagem: string;
  children?: React.ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function BotaoWhatsApp({ mensagem, children, className = "btn btn-secondary", ...rest }: Props) {
  const { abrir } = useWhatsApp();
  return (
    <button type="button" className={className} onClick={() => abrir(mensagem)} aria-label={rest["aria-label"]}>
      <IconeWhatsApp className="size-[18px] shrink-0" />
      {children ?? "Falar no WhatsApp"}
    </button>
  );
}
