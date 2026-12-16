/**
 * Camadas de cenário da jornada (ilustrações vetoriais criadas para o projeto).
 * Geração determinística (semente fixa): servidor e cliente desenham o mesmo SVG.
 */

function semente(s: number) {
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Silhueta de Brasília: catedral, Esplanada, Congresso, Torre de TV e Ponte JK. Base em y = 220. */
export function SkylineBrasilia({ className, cor = "#14161b", janelas = true }: { className?: string; cor?: string; janelas?: boolean }) {
  const r = semente(7);
  const esplanada = Array.from({ length: 9 }, (_, i) => 1290 + i * 30);
  return (
    <svg viewBox="0 0 2400 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <g fill={cor}>
        {/* morros baixos ao longe */}
        <path d="M0,200 C200,186 380,192 520,184 C700,174 860,190 1040,188 C1260,186 1400,176 1600,182 C1820,188 2000,178 2200,186 L2400,190 L2400,220 L0,220 Z" opacity="0.7" />
        {/* Catedral */}
        <path d="M560,220 C566,180 552,150 540,128 C560,146 572,160 578,176 C580,150 576,124 572,104 C588,128 594,150 594,176 C600,150 606,124 612,100 C616,126 614,152 610,176 C620,154 632,140 650,124 C638,150 628,182 632,220 Z" />
        <rect x="586" y="88" width="3" height="20" />
        <rect x="580" y="94" width="15" height="2.5" />
        {/* Esplanada dos Ministérios */}
        {esplanada.map((x) => (
          <rect key={x} x={x} y="150" width="18" height="70" />
        ))}
        {/* Congresso Nacional */}
        <rect x="820" y="198" width="440" height="22" />
        <path d="M880,198 A52 30 0 0 1 984,198 Z" />
        <path d="M1110,166 L1214,166 C1206,186 1186,198 1162,198 C1138,198 1118,186 1110,166 Z" />
        <rect x="1016" y="42" width="24" height="158" />
        <rect x="1050" y="42" width="24" height="158" />
        <rect x="1040" y="104" width="10" height="16" />
        {/* Torre de TV */}
        <path d="M1690,220 L1712,70 L1724,70 L1746,220 L1736,220 L1720,96 L1716,96 L1700,220 Z" />
        <rect x="1700" y="112" width="36" height="12" />
        <rect x="1716" y="8" width="4" height="64" />
        {/* Ponte JK */}
        <rect x="1880" y="196" width="520" height="7" />
        <g fill="none" stroke={cor} strokeWidth="6">
          <path d="M1900,200 Q1980,110 2060,200" />
          <path d="M2040,200 Q2120,110 2200,200" />
          <path d="M2180,200 Q2260,110 2340,200" />
        </g>
        {/* casario baixo */}
        {Array.from({ length: 26 }, (_, i) => {
          const x = 100 + i * 90 + r() * 40;
          if ((x > 800 && x < 1280) || (x > 1680 && x < 1760)) return null;
          const h = 14 + r() * 30;
          return <rect key={i} x={x} y={220 - h} width={30 + r() * 40} height={h} />;
        })}
      </g>
      {janelas && (
        <g fill="#e8b54a">
          {esplanada.map((x, i) => (
            <rect key={x} x={x + 4 + (i % 3) * 3} y={160 + (i % 4) * 12} width="3" height="3" opacity="0.7" />
          ))}
          <rect x="1022" y="70" width="3" height="3" opacity="0.7" />
          <rect x="1058" y="132" width="3" height="3" opacity="0.6" />
          <circle cx="1718" cy="10" r="3" fill="#ff5a3c" />
        </g>
      )}
    </svg>
  );
}

/** Cerrado: relevo, árvores retorcidas e ipês amarelos. Base em y = 300. Larga para rolagem horizontal. */
export function Cerrado({ className, largura = 4800, semente: s = 3 }: { className?: string; largura?: number; semente?: number }) {
  const r = semente(s);
  const arvores = [] as { x: number; y: number; esc: number; ipe: boolean; k: number }[];
  for (let x = 40; x < largura; x += 70 + r() * 150) {
    arvores.push({ x, y: 250 + r() * 18, esc: 0.6 + r() * 0.7, ipe: r() < 0.32, k: arvores.length });
  }
  const pontos = Array.from({ length: Math.ceil(largura / 300) + 1 }, (_, i) => [i * 300, Math.round((232 + Math.sin(i * 1.3) * 16 + r() * 10) * 10) / 10]);
  const relevo = "M0,300 L" + pontos.map(([x, y]) => `${x},${y.toFixed(1)}`).join(" L") + ` L${largura},300 Z`;
  return (
    <svg viewBox={`0 0 ${largura} 300`} preserveAspectRatio="xMinYMax meet" className={className} aria-hidden>
      <path d={relevo} fill="#0c100c" />
      {arvores.map(({ x, y, esc, ipe, k }) => {
        const copa = ipe ? (k % 2 ? "#e8b54a" : "#d99f32") : "#121a12";
        const brilho = ipe ? "#f6d27a" : "#1a241a";
        return (
          <g key={k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${esc.toFixed(2)})`}>
            <path d="M0,0 C2,-20 -8,-34 -4,-52 C-2,-62 6,-66 4,-78" stroke="#0a0c09" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M-4,-50 C-14,-58 -22,-60 -30,-70" stroke="#0a0c09" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx="2" cy="-86" rx="30" ry="17" fill={copa} />
            <ellipse cx="-28" cy="-74" rx="20" ry="12" fill={copa} />
            <ellipse cx="22" cy="-76" rx="18" ry="11" fill={copa} />
            <ellipse cx="-4" cy="-94" rx="16" ry="7" fill={brilho} opacity="0.55" />
          </g>
        );
      })}
    </svg>
  );
}

/** Placas e postes à beira da estrada (primeiro plano). */
export function BeiraEstrada({ className, largura = 6000 }: { className?: string; largura?: number }) {
  const placas: [number, string, string][] = [
    [700, "SANTA MARIA", "DISTRITO FEDERAL"],
    [2500, "BRASÍLIA", "PLANO PILOTO"],
    [4400, "TODO O BRASIL", "TRANSPORTE INTERESTADUAL →"],
  ];
  return (
    <svg viewBox={`0 0 ${largura} 260`} preserveAspectRatio="xMinYMax meet" className={className} aria-hidden>
      {Array.from({ length: Math.ceil(largura / 520) }, (_, i) => i * 520 + 260).map((x) => (
        <g key={x}>
          <rect x={x} y="40" width="6" height="220" fill="#1c1c1b" />
          <path d={`M${x + 3},44 Q${x + 40},30 ${x + 70},38`} stroke="#1c1c1b" strokeWidth="5" fill="none" />
          <rect x={x + 62} y="36" width="22" height="7" rx="2" fill="#2a2a28" />
        </g>
      ))}
      {placas.map(([x, t1, t2]) => {
        // largura da placa conforme o texto mais longo (letras condensadas ≈ 0,62 do corpo)
        const w = Math.max(260, Math.ceil(Math.max(t1.length * 36 * 0.5, t2.length * 15 * 0.62) + 56));
        const interno = w - 40;
        const caber = (n: number, corpo: number, f: number) => (n * corpo * f > interno ? { textLength: interno, lengthAdjust: "spacingAndGlyphs" as const } : {});
        return (
          <g key={x}>
            <rect x={x + 20} y="110" width="8" height="150" fill="#2a2a28" />
            <rect x={x + w - 28} y="110" width="8" height="150" fill="#2a2a28" />
            <rect x={x} y="40" width={w} height="96" rx="6" fill="#0f5132" />
            <rect x={x + 6} y="46" width={w - 12} height="84" rx="4" fill="none" stroke="#f5f3ee" strokeWidth="3" />
            <text x={x + w / 2} y="92" textAnchor="middle" fill="#f5f3ee" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="700" fontSize="36" letterSpacing="1" {...caber(t1.length, 36, 0.5)}>
              {t1}
            </text>
            <text x={x + w / 2} y="119" textAnchor="middle" fill="#f5f3ee" fontFamily="var(--font-barlow), 'Arial Narrow', sans-serif" fontWeight="600" fontSize="15" letterSpacing="1.5" {...caber(t2.length, 15, 0.62)}>
              {t2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Caminhão visto de cima (vista aérea). Frente para a direita; viewBox centrado. */
export function CaminhaoAereo({ className }: { className?: string }) {
  return (
    <svg viewBox="-60 -22 120 44" className={className} aria-hidden style={{ overflow: "visible" }}>
      <CaminhaoAereoForma />
    </svg>
  );
}

/** As formas do caminhão aéreo como <g>, para usar dentro de outro SVG (MotionPath). */
export function CaminhaoAereoForma() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="60" ry="22" fill="#000" opacity="0.45" />
      <rect x="-56" y="-18" width="78" height="36" rx="2" fill="#eceae4" />
      <rect x="-56" y="-18" width="78" height="5" fill="#e8b54a" />
      <rect x="-56" y="13" width="78" height="5" fill="#e8b54a" />
      <rect x="25" y="-16" width="30" height="32" rx="6" fill="#f5f3ee" />
      <rect x="40" y="-13" width="10" height="26" rx="3" fill="#15191d" />
      <circle cx="56" cy="-10" r="2.5" fill="#fff6d0" />
      <circle cx="56" cy="10" r="2.5" fill="#fff6d0" />
    </g>
  );
}
