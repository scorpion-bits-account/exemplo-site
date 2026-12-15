/** Mapa esquemático do Distrito Federal (posições aproximadas, não cartográfico). */
const pontos: [number, number, string][] = [
  [300, 190, "Plano Piloto"],
  [175, 175, "Ceilândia"],
  [205, 210, "Taguatinga"],
  [95, 110, "Brazlândia"],
  [320, 95, "Sobradinho"],
  [470, 85, "Planaltina"],
  [395, 165, "Paranoá"],
  [370, 255, "São Sebastião"],
  [205, 300, "Gama"],
  [175, 245, "Samambaia"],
  [255, 245, "Guará"],
];
const base: [number, number] = [262, 300];

export function MapaDF({ destaque }: { destaque?: string | null }) {
  return (
    <svg viewBox="0 0 560 380" className="h-auto w-full" role="img" aria-label="Mapa esquemático do Distrito Federal com a base em Santa Maria">
      <defs>
        <pattern id="pontilhado" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="#3b3b40" />
        </pattern>
      </defs>
      <polygon points="30,40 530,30 540,340 40,350" fill="url(#pontilhado)" stroke="#3b3b40" strokeWidth="1.5" strokeDasharray="6 6" />
      {pontos.map(([x, y]) => (
        <line key={`${x}-${y}`} x1={base[0]} y1={base[1]} x2={x} y2={y} stroke="#FCC844" strokeOpacity="0.28" strokeWidth="1.2" />
      ))}
      {pontos.map(([x, y, nome]) => {
        const on = destaque === nome;
        return (
          <g key={nome}>
            <circle cx={x} cy={y} r={on ? 7 : 4} fill={on ? "#FCC844" : "#a8a59e"} />
            {on && <circle cx={x} cy={y} r="14" fill="none" stroke="#FCC844" strokeOpacity=".5" />}
            <text x={x + 10} y={y - 8} fill={on ? "#FCC844" : "#a8a59e"} fontSize="12" fontFamily="var(--font-mono)">
              {nome}
            </text>
          </g>
        );
      })}
      <polygon
        points={`${base[0]},${base[1] - 15} ${base[0] + 13},${base[1] - 7.5} ${base[0] + 13},${base[1] + 7.5} ${base[0]},${base[1] + 15} ${base[0] - 13},${base[1] + 7.5} ${base[0] - 13},${base[1] - 7.5}`}
        fill="#FCC844"
      />
      <text x={base[0] + 20} y={base[1] + 24} fill="#faf9f6" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">
        BASE · SANTA MARIA
      </text>
      <text x="44" y="64" fill="#a8a59e" fontSize="11" letterSpacing="2" fontFamily="var(--font-mono)">DISTRITO FEDERAL · ESQUEMÁTICO</text>
    </svg>
  );
}
