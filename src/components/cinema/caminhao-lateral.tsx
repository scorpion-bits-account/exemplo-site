/**
 * Caminhão baú Boblog em elevação lateral (ilustração vetorial criada para o projeto).
 * NÃO é foto da frota: é a personagem da narrativa, desenhada em camadas para animar
 * em código (rodas, faróis, luz, lanternas), como recomenda o estudo da Loadline.
 *
 * viewBox 0 0 1200 500 · chão (base do pneu) em y = 490 · frente para a direita.
 * Classes animáveis: .cl-roda, .cl-farol-luz, .cl-farol, .cl-lanterna, .cl-sombra
 */
import { arquivo } from "@/lib/caminho";

const ROD_R = 62;
const ROD_Y = 428; // centro das rodas: base do pneu em y = 490

function Roda({ x, id, dupla = false }: { x: number; id: string; dupla?: boolean }) {
  const furos = [0, 45, 90, 135, 180, 225, 270, 315];
  const porcas = [0, 60, 120, 180, 240, 300];
  const p = (a: number, r: number) => [r2(Math.cos((a * Math.PI) / 180) * r), r2(Math.sin((a * Math.PI) / 180) * r)];
  return (
    <g transform={`translate(${x} ${ROD_Y})`}>
      <g className="cl-roda-intro">
        <g className="cl-roda">
          {/* pneu: banda, flanco e ombro */}
          <circle r={ROD_R} fill="#0b0b0b" />
          <circle r={ROD_R - 2} fill="none" stroke="#1c1c1c" strokeWidth="5" strokeDasharray="6 4" />
          <circle r={ROD_R - 8} fill={`url(#${id}-flanco)`} />
          {dupla && <circle r={44} fill="none" stroke="#050505" strokeWidth="4" />}
          {/* roda de aço */}
          <circle r="40" fill={`url(#${id}-aro)`} />
          <circle r="40" fill="none" stroke="#2a2a28" strokeWidth="2.5" />
          <circle r="34" fill="none" stroke="#6d6b66" strokeWidth="1.5" />
          {furos.map((a) => {
            const [cx, cy] = p(a + 22.5, 27);
            return <circle key={a} cx={cx} cy={cy} r="5" fill="#2b2b29" />;
          })}
          <circle r="19" fill={dupla ? "#a9a69f" : "#c4c1ba"} />
          <circle r="19" fill="none" stroke="#7d7a74" strokeWidth="1.5" />
          {porcas.map((a) => {
            const [cx, cy] = p(a, 13);
            return <circle key={a} cx={cx} cy={cy} r="2.6" fill="#4a4844" />;
          })}
          <circle r="7" fill="#8f8c86" />
          <circle r="3" fill="#3a3936" />
          {/* bico da válvula: deixa a rotação perceptível */}
          <rect x="-2.5" y="-39" width="5" height="9" rx="1.5" fill="#d9d6cf" />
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
          <stop offset="0" stopColor="#d6d3cc" />
          <stop offset="0.75" stopColor="#a9a69f" />
          <stop offset="1" stopColor="#6c6a65" />
        </radialGradient>
        <radialGradient id={`${id}-flanco`}>
          <stop offset="0.7" stopColor="#181818" />
          <stop offset="1" stopColor="#262626" />
        </radialGradient>
        <linearGradient id={`${id}-trilho`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e1da" />
          <stop offset="0.5" stopColor="#c8c4bb" />
          <stop offset="1" stopColor="#a9a499" />
        </linearGradient>
        <linearGradient id={`${id}-coluna`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bdb8ae" />
          <stop offset="0.5" stopColor="#e2ded6" />
          <stop offset="1" stopColor="#b3aea4" />
        </linearGradient>
        <linearGradient id={`${id}-oclusao`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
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
        <polygon points="1150,300 1900,196 1900,560 1150,330" fill={`url(#${id}-feixe)`} />
        <ellipse cx="1520" cy="492" rx="360" ry="16" fill="#ffe9b0" opacity="0.12" filter={`url(#${id}-desfoque)`} />
      </g>

      {/* chassi: longarina, travessas do assoalho do baú */}
      <rect x="40" y="372" width="1080" height="16" rx="2" fill="#121212" />
      <g fill="#1a1a1a">
        {Array.from({ length: 18 }, (_, i) => 52 + i * 41).map((x) => (
          <rect key={x} x={x} y="362" width="12" height="12" />
        ))}
      </g>
      {/* sombra de oclusão sob o baú */}
      <rect x="34" y="362" width="748" height="14" fill={`url(#${id}-oclusao)`} />

      {/* tanque de combustível com cintas, e proteção lateral */}
      <rect x="600" y="384" width="168" height="48" rx="22" fill={`url(#${id}-tanque)`} />
      <rect x="616" y="392" width="136" height="3" rx="1.5" fill="#fff" opacity="0.4" />
      <rect x="636" y="382" width="8" height="52" rx="2" fill="#2a2a28" />
      <rect x="724" y="382" width="8" height="52" rx="2" fill="#2a2a28" />
      <rect x="772" y="390" width="40" height="36" rx="3" fill="#1d1d1c" />
      <g fill="#2e2d2b">
        <rect x="392" y="398" width="192" height="8" rx="2" />
        <rect x="392" y="416" width="192" height="8" rx="2" />
        <rect x="402" y="386" width="7" height="40" />
        <rect x="568" y="386" width="7" height="40" />
      </g>

      {/* baú de alumínio */}
      <g>
        <rect x="30" y="26" width="752" height="336" rx="4" fill={`url(#${id}-bau)`} />
        <rect x="30" y="26" width="752" height="336" rx="4" fill={`url(#${id}-bau-h)`} />
        {/* painéis verticais */}
        <g stroke="#000" strokeOpacity="0.06" strokeWidth="2">
          {Array.from({ length: 11 }, (_, i) => 96 + i * 62).map((x) => (
            <line key={x} x1={x} y1="44" x2={x} y2="344" />
          ))}
        </g>
        {/* trilhos superior e inferior com rebites */}
        <rect x="30" y="26" width="752" height="18" rx="4" fill={`url(#${id}-trilho)`} />
        <rect x="30" y="344" width="752" height="18" fill={`url(#${id}-trilho)`} />
        <g fill="#8b877e">
          {Array.from({ length: 36 }, (_, i) => 56 + i * 20.5).map((x) => (
            <g key={x}>
              <circle cx={r2(x)} cy="35" r="1.6" />
              <circle cx={r2(x)} cy="353" r="1.6" />
            </g>
          ))}
        </g>
        {/* colunas: traseira (com dobradiças da porta) e dianteira */}
        <rect x="30" y="26" width="22" height="336" fill={`url(#${id}-coluna)`} />
        <rect x="762" y="26" width="20" height="336" fill={`url(#${id}-coluna)`} />
        {[70, 196, 316].map((y) => (
          <rect key={y} x="26" y={y} width="12" height="22" rx="2" fill="#6f6b63" />
        ))}
        <line x1="34" y1="27.5" x2="778" y2="27.5" stroke="#fff" strokeWidth="2" opacity="0.85" />
        {/* faixa da marca */}
        <rect x="52" y="292" width="710" height="12" fill="#e8b54a" />
        <rect x="52" y="310" width="710" height="3" fill="#e8b54a" opacity="0.55" />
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
        <text x="92" y="338" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="700" fontSize="26" letterSpacing="2" fill="#101010">
          (61) 99217-6508
        </text>
        {/* lanterna traseira e marcadores */}
        <rect x="30" y="318" width="8" height="24" rx="2" fill="#c4271c" />
        <rect x="34" y="30" width="10" height="6" rx="2" fill="#c4271c" />
        <rect x="768" y="30" width="10" height="6" rx="2" fill="#ffb53d" />
        {[130, 330, 530, 720].map((x) => (
          <g key={x} className="cl-lanterna">
            <circle cx={x} cy="358" r="14" fill={`url(#${id}-ambar)`} opacity="0.6" />
            <rect x={x - 6} y="354" width="12" height="7" rx="2" fill="#ffb53d" />
          </g>
        ))}
      </g>

      {/* paralama traseiro (sobre as rodas duplas) e para-barro */}
      <path d="M204,412 Q204,374 240,372 L340,372 Q376,374 376,412 L364,412 Q362,388 340,386 L240,386 Q218,388 216,412 Z" fill="#141414" />
      <rect x="188" y="378" width="12" height="96" rx="2" fill="#151515" />

      {/* cabine avançada */}
      <g>
        {/* defletor de teto: liga a cabine ao baú */}
        <path d="M990,99 C934,98 876,70 850,34 C846,30 840,28 834,28 L812,28 L806,102 Z" fill={`url(#${id}-cab)`} />
        <path d="M990,99 C934,98 876,70 850,34 C846,30 840,28 834,28" fill="none" stroke="#fff" strokeWidth="2" opacity="0.8" />
        <path d="M990,99 C934,98 876,70 850,34" fill="none" stroke="#000" strokeOpacity="0.1" strokeWidth="10" transform="translate(-4 8)" />
        {/* casco: teto, frente levemente inclinada, recorte da caixa de roda */}
        <path
          d="M806,104 L1052,96 C1092,95 1116,108 1124,136 L1146,290 C1150,312 1152,330 1152,352 L1152,404 L1064,404 A84 84 0 0 0 896,404 L806,404 Z"
          fill={`url(#${id}-cab)`}
        />
        <path d="M806,104 L1052,96 C1090,95 1114,108 1122,134" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.9" />
        {/* painel inferior mais escuro e vinco da carroceria */}
        <path d="M806,318 L1150,318 L1152,404 L1064,404 A84 84 0 0 0 896,404 L806,404 Z" fill="#000" opacity="0.06" />
        <path d="M812,252 L1136,248" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
        <rect x="806" y="104" width="10" height="300" fill="#000" opacity="0.08" />
        {/* face frontal: leve sombra ao longo da frente para dar volume */}
        <path d="M1124,136 L1146,290 C1150,312 1152,330 1152,352 L1152,404 L1140,404 L1140,352 C1140,330 1138,312 1134,290 L1114,140 Z" fill="#000" opacity="0.1" />
        {/* caixa de roda (forro preto) */}
        <path d="M896,404 A84 84 0 0 1 1064,404 L1052,404 A72 72 0 0 0 908,404 Z" fill="#161616" />
        {/* para-brisa visto de lado (faixa escura inclinada) e coluna A */}
        <path d="M1100,116 C1112,120 1120,128 1123,140 L1142,280 L1116,280 L1098,124 Z" fill={`url(#${id}-vidro)`} />
        <path d="M1100,116 C1112,120 1120,128 1123,140 L1142,280" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
        {/* janela da porta */}
        <path d="M884,124 L1060,118 C1078,118 1086,124 1090,136 L1104,240 L884,244 Z" fill={`url(#${id}-vidro)`} />
        <path d="M884,124 L1060,118 C1078,118 1086,124 1090,136 L1104,240 L884,244 Z" fill={`url(#${id}-reflexo)`} />
        <path d="M884,244 L1104,240" stroke="#111" strokeWidth="4" />
        {/* porta: contorno, maçaneta e fechadura */}
        <path d="M874,114 L874,322 L1060,322" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
        <rect x="892" y="262" width="46" height="10" rx="5" fill="#2e2d2b" />
        <circle cx="948" cy="267" r="3" fill="#555" />
        {/* degrau atrás da roda */}
        <rect x="820" y="352" width="66" height="9" rx="2" fill="#1a1a1a" />
        <rect x="820" y="384" width="66" height="9" rx="2" fill="#1a1a1a" />
        {/* faixa da marca na cabine */}
        <path d="M806,292 L1146,292 L1148,304 L806,304 Z" fill="#e8b54a" />
        {/* pisca lateral */}
        <rect x="1080" y="274" width="16" height="7" rx="3" fill="#ffb53d" />
        {/* para-choque, grade e luz de neblina */}
        <path d="M1060,372 L1152,372 Q1166,372 1166,388 L1166,404 Q1166,416 1152,416 L1066,416 Z" fill="#1a1a1a" />
        <rect x="1070" y="378" width="84" height="3" rx="1.5" fill="#fff" opacity="0.08" />
        <rect x="1146" y="336" width="8" height="30" rx="2" fill="#222" />
        <rect x="1150" y="392" width="10" height="8" rx="2" fill="#e9e4d4" opacity="0.8" />
        {/* farol envolvente */}
        <g className="cl-farol" opacity={farolAceso ? 1 : 0.35}>
          <circle cx="1148" cy="316" r="48" fill={`url(#${id}-brilho)`} />
          <path d="M1112,300 L1150,298 L1152,330 L1118,330 Z" fill="#2a2a28" />
          <path d="M1120,304 L1149,302 L1150,326 L1124,326 Z" fill="#fffbe8" />
          <rect x="1136" y="306" width="10" height="16" rx="3" fill="#fff" />
        </g>
        <path d="M1118,330 L1152,330 L1152,338 L1120,338 Z" fill="#ffb53d" />
        {/* retrovisor com braço */}
        <path d="M1104,206 L1168,188" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" />
        <path d="M1110,170 L1166,152" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
        <rect x="1160" y="138" width="16" height="78" rx="5" fill="#1b1b1b" />
        <rect x="1163" y="222" width="12" height="20" rx="4" fill="#1b1b1b" />
        <rect x="1162" y="142" width="3" height="70" rx="1.5" fill="#fff" opacity="0.12" />
      </g>

      <Roda x={290} id={id} dupla />
      <Roda x={980} id={id} />
    </svg>
  );
}
