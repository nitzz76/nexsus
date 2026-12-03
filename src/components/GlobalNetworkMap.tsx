import { TRADE_HUBS } from '../data/logisticsData';

interface GlobalNetworkMapProps {
  activeHubId: string;
  onSelectHub?: (id: string) => void;
}

// Project lat/lng onto an 800x400 equirectangular SVG viewBox
function project(lat: number, lng: number): [number, number] {
  const x = ((lng + 180) / 360) * 800;
  const y = ((90 - lat) / 180) * 400;
  return [x, y];
}

export function GlobalNetworkMap({ activeHubId, onSelectHub }: GlobalNetworkMapProps) {
  const chennai = TRADE_HUBS[0];
  const [cx, cy] = project(chennai.lat, chennai.lng);

  return (
    <div className="relative w-full h-full bg-[#F8FAFC] rounded-xl border border-slate-200 overflow-hidden select-none">
      <svg
        viewBox="0 0 800 400"
        className="w-full h-full object-cover"
        aria-label="Global Trade Corridor Map"
      >
        {/* Subtle Graticule Grid */}
        <g stroke="#E2E8F0" strokeWidth="0.75">
          {[100, 200, 300].map((y) => (
            <line key={`lat-${y}`} x1="0" y1={y} x2="800" y2={y} />
          ))}
          {[160, 320, 480, 640].map((x) => (
            <line key={`lng-${x}`} x1={x} y1="0" x2={x} y2="400" />
          ))}
        </g>

        {/* Simplified Crisp World Continents */}
        <g fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8">
          {/* North America */}
          <path d="M55,75 L155,48 L245,62 L265,105 L220,145 L185,175 L155,165 L120,140 L75,115 Z" />
          {/* South America */}
          <path d="M225,185 L275,205 L295,255 L265,335 L235,345 L220,275 L210,220 Z" />
          {/* Europe */}
          <path d="M378,72 L435,58 L485,68 L475,112 L425,122 L385,112 Z" />
          {/* Africa */}
          <path d="M375,132 L455,130 L495,175 L475,265 L435,295 L405,245 L370,185 Z" />
          {/* Asia + India + SE Asia */}
          <path d="M475,65 L665,55 L735,95 L710,145 L655,165 L625,195 L595,175 L575,200 L555,175 L525,155 L485,135 Z" />
          {/* Sri Lanka */}
          <circle cx="578" cy="186" r="3" />
          {/* Australia */}
          <path d="M655,245 L735,240 L755,295 L715,325 L665,305 Z" />
        </g>

        {/* Trade Route Arcs from Chennai HQ */}
        {TRADE_HUBS.slice(1).map((hub) => {
          const [hx, hy] = project(hub.lat, hub.lng);
          const mx = (cx + hx) / 2;
          const my = Math.min(cy, hy) - 36;
          const isHighlighted = activeHubId === hub.id || activeHubId === 'chennai';

          return (
            <path
              key={hub.id}
              d={`M ${cx} ${cy} Q ${mx} ${my} ${hx} ${hy}`}
              fill="none"
              stroke={isHighlighted ? '#0369A1' : '#94A3B8'}
              strokeWidth={isHighlighted ? '2' : '1.1'}
              strokeDasharray={isHighlighted ? 'none' : '4 4'}
              opacity={isHighlighted ? 0.95 : 0.45}
            />
          );
        })}

        {/* Hub Nodes */}
        {TRADE_HUBS.map((hub) => {
          const [hx, hy] = project(hub.lat, hub.lng);
          const isActive = hub.id === activeHubId;

          return (
            <g
              key={hub.id}
              className={onSelectHub ? 'cursor-pointer' : undefined}
              onClick={() => onSelectHub?.(hub.id)}
            >
              {isActive && (
                <circle
                  cx={hx}
                  cy={hy}
                  r="11"
                  fill="#0369A1"
                  opacity="0.16"
                />
              )}
              <circle
                cx={hx}
                cy={hy}
                r={isActive ? '5.5' : '4'}
                fill={isActive ? '#0B1F3A' : '#0369A1'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={hx}
                y={hy - 10}
                textAnchor="middle"
                className="font-mono text-[9px] font-semibold fill-[#0B1F3A]"
              >
                {hub.portCode}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Bottom Legend */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-600 bg-white/90 border border-slate-200 rounded-lg px-3 py-1.5">
        <span>HQ: Chennai (INMAA) • Colombo (LKCMB)</span>
        <span className="text-emerald-700 font-medium">120+ Active Ports</span>
      </div>
    </div>
  );
}
