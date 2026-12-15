/**
 * Ilustração esquemática (não cartográfica) de rotas partindo do DF.
 * Usada no lugar de foto de veículo para o serviço interestadual,
 * evitando representar um veículo que talvez não exista mais na frota.
 */
const destinos: [number, number, string][] = [
  [250, 150, "Norte"],
  [340, 210, "Nordeste"],
  [300, 330, "Sudeste"],
  [215, 400, "Sul"],
  [130, 250, "Centro-Oeste"],
];

export function MapaRotaBrasil({ animado = false, vertical = false }: { animado?: boolean; vertical?: boolean }) {
  const df: [number, number] = [235, 265];
  return (
    <svg viewBox={vertical ? "0 60 420 420" : "0 105 420 330"} preserveAspectRatio={vertical ? "xMidYMid meet" : "xMidYMid slice"} className="h-full w-full" role="img" aria-label="Rotas a partir do Distrito Federal para todas as regiões do Brasil">
      <defs>
        <pattern id="grade" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#3b3b40" />
        </pattern>
      </defs>
      <rect x="-400" y="-200" width="1220" height="900" fill="#131315" />
      <rect x="-400" y="-200" width="1220" height="900" fill="url(#grade)" />
      {destinos.map(([x, y, nome], i) => {
        const cx = (df[0] + x) / 2 + (i % 2 ? 30 : -30);
        const cy = (df[1] + y) / 2;
        return (
          <g key={nome}>
            <path
              d={`M${df[0]} ${df[1]} Q${cx} ${cy} ${x} ${y}`}
              fill="none"
              stroke="#FCC844"
              strokeWidth="2"
              strokeDasharray={animado ? "400" : "6 7"}
              strokeDashoffset={animado ? "400" : undefined}
              style={animado ? { animation: `desenhar 1.4s ${i * 0.15}s var(--ease-out) forwards` } : undefined}
              opacity="0.9"
            />
            <circle cx={x} cy={y} r="5" fill="#0b0b0c" stroke="#FCC844" strokeWidth="2" />
            <text x={x + 10} y={y + 4} fill="#a8a59e" fontSize="13" fontFamily="var(--font-mono)" letterSpacing="1">
              {nome.toUpperCase()}
            </text>
          </g>
        );
      })}
      <polygon points={`${df[0]},${df[1] - 14} ${df[0] + 12},${df[1] - 7} ${df[0] + 12},${df[1] + 7} ${df[0]},${df[1] + 14} ${df[0] - 12},${df[1] + 7} ${df[0] - 12},${df[1] - 7}`} fill="#FCC844" />
      <text x={df[0] + 18} y={df[1] + 26} fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)">DF</text>
    </svg>
  );
}
