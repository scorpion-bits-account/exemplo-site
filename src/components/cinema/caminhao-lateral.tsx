/**
 * Caminhão baú Boblog em elevação lateral (ilustração vetorial criada para o projeto).
 * NÃO é foto da frota: é a personagem da narrativa, desenhada em camadas para animar
 * em código (rodas, faróis, luz, lanternas), como recomenda o estudo da Loadline.
 *
 * viewBox 0 0 1200 500 · chão (base do pneu) em y = 490 · frente para a direita.
 * Classes animáveis: .cl-roda, .cl-farol-luz, .cl-farol, .cl-lanterna, .cl-sombra
 */
import { arquivo } from "@/lib/caminho";

const ROD_R = 58;

function Roda({ x, id, dupla = false }: { x: number; id: string; dupla?: boolean }) {
  const furos = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${x} 432)`}>
      <g className="cl-roda-intro">
      <g className="cl-roda">
        <circle r={ROD_R} fill="#0d0d0d" />
        {/* banda de rodagem */}
        <circle r={ROD_R - 3} fill="none" stroke="#1f1f1f" strokeWidth="6" strokeDasharray="7 5" />
        <circle r={ROD_R - 12} fill="#161616" />
        {dupla && <circle r={40} fill="none" stroke="#050505" strokeWidth="5" />}
        <circle r="35" fill={`url(#${id}-aro)`} />
        <circle r="35" fill="none" stroke="#5f5e5a" strokeWidth="2" />
        <circle r="27" fill="none" stroke="#3b3a37" strokeWidth="1.5" />
        {furos.map((a) => (
          <ellipse
            key={a}
            cx={r2(Math.cos((a * Math.PI) / 180) * 21)}
            cy={r2(Math.sin((a * Math.PI) / 180) * 21)}
            rx="5.5"
            ry="7"
            transform={`rotate(${a + 90} ${r2(Math.cos((a * Math.PI) / 180) * 21)} ${r2(Math.sin((a * Math.PI) / 180) * 21)})`}
            fill="#232322"
          />
        ))}
        <circle r="11" fill="#c9c6bf" />
        <circle r="11" fill="none" stroke="#8a8780" strokeWidth="1.5" />
        {/* marca assimétrica para a rotação ser perceptível */}
        <rect x="-2" y="-34" width="4" height="9" fill="#e8b54a" opacity="0.9" />
        <circle r="3.5" fill="#3a3936" />
      </g>
      </g>
    </g>
  );
}

/** Arredonda para 2 casas: evita divergência de ponto flutuante entre servidor e navegador na hidratação. */
const r2 = (n: number) => Math.round(n * 100) / 100;

export function CaminhaoLateral({
  id = "cl",
  className,
  farolAceso = true,
}: {
  id?: string;
  className?: string;
  farolAceso?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1200 500"
      className={className}
      role="img"
      aria-label="Ilustração de um caminhão baú da Boblog Transportes visto de lado"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={`${id}-bau`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f5f0" />
          <stop offset="0.55" stopColor="#e9e6df" />
          <stop offset="1" stopColor="#c9c5bc" />
        </linearGradient>
        <linearGradient id={`${id}-bau-h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`${id}-cab`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfaf6" />
          <stop offset="0.6" stopColor="#e7e4dc" />
          <stop offset="1" stopColor="#bdb8ae" />
        </linearGradient>
        <linearGradient id={`${id}-vidro`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3138" />
          <stop offset="0.5" stopColor="#12161a" />
          <stop offset="1" stopColor="#07090b" />
        </linearGradient>
        <linearGradient id={`${id}-reflexo`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-aro`}>
          <stop offset="0" stopColor="#b9b6ae" />
          <stop offset="0.7" stopColor="#8d8a83" />
          <stop offset="1" stopColor="#5d5b56" />
        </radialGradient>
        <linearGradient id={`${id}-tanque`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9b9891" />
          <stop offset="0.4" stopColor="#d9d6cf" />
          <stop offset="1" stopColor="#5e5c57" />
        </linearGradient>
        <linearGradient id={`${id}-feixe`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#ffe9b0" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-brilho`}>
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.35" stopColor="#ffe7a3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-ambar`}>
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff9d1c" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-desfoque`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* sombra de contato */}
      <ellipse className="cl-sombra" cx="600" cy="490" rx="590" ry="13" fill="#000" opacity="0.75" filter={`url(#${id}-desfoque)`} />

      {/* feixe do farol (fora do viewBox, à frente do caminhão) */}
      <g className="cl-farol-luz" style={{ mixBlendMode: "screen" }} opacity={farolAceso ? 1 : 0}>
        <polygon points="1136,302 1900,200 1900,560 1136,336" fill={`url(#${id}-feixe)`} />
        <ellipse cx="1520" cy="492" rx="360" ry="16" fill="#ffe9b0" opacity="0.12" filter={`url(#${id}-desfoque)`} />
      </g>

      {/* chassi, tanque e proteção lateral */}
      <rect x="44" y="370" width="1060" height="18" rx="2" fill="#141414" />
      <rect x="598" y="384" width="150" height="46" rx="16" fill={`url(#${id}-tanque)`} />
      <rect x="610" y="392" width="126" height="3" fill="#fff" opacity="0.35" />
      <g fill="#2e2d2b">
        <rect x="390" y="398" width="196" height="9" rx="2" />
        <rect x="390" y="418" width="196" height="9" rx="2" />
        <rect x="400" y="386" width="7" height="42" />
        <rect x="570" y="386" width="7" height="42" />
      </g>

      {/* baú */}
      <g>
        <rect x="40" y="26" width="742" height="338" rx="5" fill={`url(#${id}-bau)`} />
        <rect x="40" y="26" width="742" height="338" rx="5" fill={`url(#${id}-bau-h)`} />
        {/* frisos verticais do painel */}
        <g stroke="#000" strokeOpacity="0.07" strokeWidth="2">
          {Array.from({ length: 11 }, (_, i) => 100 + i * 62).map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="352" />
          ))}
        </g>
        <rect x="40" y="26" width="742" height="14" rx="5" fill="#d8d4cb" />
        <rect x="40" y="350" width="742" height="14" fill="#b9b4aa" />
        <rect x="40" y="26" width="18" height="338" fill="#cfcac0" />
        <rect x="764" y="26" width="18" height="338" fill="#d9d5cc" />
        <line x1="44" y1="27.5" x2="778" y2="27.5" stroke="#fff" strokeWidth="2" opacity="0.8" />
        {/* faixa da marca */}
        <rect x="58" y="292" width="706" height="12" fill="#e8b54a" />
        <rect x="58" y="310" width="706" height="3" fill="#e8b54a" opacity="0.55" />
        {/* logotipo e textos */}
        <image href={arquivo("/images/logo-boblog-256.webp")} x="92" y="84" width="176" height="176" />
        <text x="300" y="196" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="800" fontSize="132" letterSpacing="2" fill="#101010">
          BOBLOG
        </text>
        <text x="305" y="242" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="700" fontSize="34" letterSpacing="13" fill="#101010" opacity="0.78">
          TRANSPORTES
        </text>
        <text x="305" y="274" fontFamily="var(--font-manrope), sans-serif" fontWeight="700" fontSize="17" letterSpacing="3" fill="#4a4844">
          FRETES · MUDANÇAS · GUINCHO 24H
        </text>
        <text x="92" y="345" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="700" fontSize="26" letterSpacing="2" fill="#101010">
          (61) 99217-6508
        </text>
        {/* lanternas laterais âmbar */}
        {[120, 330, 540, 720].map((x) => (
          <g key={x} className="cl-lanterna">
            <circle cx={x} cy="358" r="14" fill={`url(#${id}-ambar)`} opacity="0.6" />
            <rect x={x - 6} y="354" width="12" height="7" rx="2" fill="#ffb53d" />
          </g>
        ))}
      </g>

      {/* paralama traseiro */}
      <path d="M232,398 A70 70 0 0 1 368,398" fill="none" stroke="#121212" strokeWidth="14" />
      <rect x="222" y="388" width="14" height="56" fill="#121212" />

      {/* cabine */}
      <g>
        <path
          d="M790,112 L1008,104 C1046,103 1072,114 1088,138 L1126,252 C1132,270 1136,292 1136,316 L1136,398 L1046,398 A70 70 0 0 0 904,398 L790,398 Z"
          fill={`url(#${id}-cab)`}
        />
        {/* luz de contorno no teto */}
        <path d="M796,113 L1008,105 C1044,104 1068,114 1084,136" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.9" />
        {/* vidros */}
        <path d="M806,132 L1000,126 C1030,126 1048,134 1058,150 L1082,232 L806,236 Z" fill={`url(#${id}-vidro)`} />
        <path d="M806,132 L1000,126 C1030,126 1048,134 1058,150 L1082,232 L806,236 Z" fill={`url(#${id}-reflexo)`} />
        <path d="M1092,146 L1128,258 L1114,258 L1078,148 Z" fill={`url(#${id}-vidro)`} />
        <rect x="852" y="128" width="9" height="110" fill="#e9e6df" />
        {/* porta */}
        <path d="M856,128 L856,392 L1050,392" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
        <path d="M1066,190 L1092,262 L1092,392" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="2" />
        <rect x="876" y="262" width="40" height="8" rx="4" fill="#3a3936" />
        {/* degrau */}
        <rect x="868" y="398" width="70" height="10" rx="2" fill="#1a1a1a" />
        {/* faixa da marca na cabine */}
        <path d="M790,292 L1136,292 L1136,304 L790,304 Z" fill="#e8b54a" />
        {/* para-choque e frente */}
        <rect x="1094" y="380" width="54" height="38" rx="4" fill="#1b1b1b" />
        <rect x="1130" y="300" width="8" height="70" fill="#2a2a28" />
        {/* farol */}
        <g className="cl-farol" opacity={farolAceso ? 1 : 0.35}>
          <circle cx="1137" cy="318" r="46" fill={`url(#${id}-brilho)`} />
          <rect x="1120" y="306" width="18" height="24" rx="3" fill="#fffbe8" />
        </g>
        <rect x="1122" y="336" width="16" height="10" rx="2" fill="#ffb53d" />
        {/* retrovisor */}
        <path d="M1098,196 L1150,184" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" />
        <rect x="1144" y="150" width="13" height="70" rx="4" fill="#1b1b1b" />
      </g>

      <Roda x={300} id={id} dupla />
      <Roda x={975} id={id} />
    </svg>
  );
}
