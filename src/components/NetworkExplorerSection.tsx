import { Clock, Globe, MapPin, Route } from 'lucide-react';
import { TRADE_HUBS } from '../data/logisticsData';

interface NetworkExplorerSectionProps {
  activeHubId: string;
  onSelectHub: (id: string) => void;
}

export function NetworkExplorerSection({
  activeHubId,
  onSelectHub,
}: NetworkExplorerSectionProps) {
  const activeHub = TRADE_HUBS.find((h) => h.id === activeHubId) ?? TRADE_HUBS[0];

  return (
    <section
      id="network"
      className="py-16 px-4 sm:px-6 bg-white border-b border-[#dce5eb]"
    >
      <div className="mx-auto max-w-[1240px] space-y-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#b28a3b]">
            <span className="h-[2px] w-6 bg-[#D4AF37]" />
            <span>Global Network &amp; Schedules</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0b2133]">
            International Trade Corridors
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start corporate-card p-6 sm:p-8">
          {/* Hub Photo */}
          <div className="lg:col-span-6 h-[300px] sm:h-[360px] relative rounded-[6px] overflow-hidden border border-[#dce5eb] bg-slate-100">
            <img
              src={activeHub.imageUrl}
              alt={`${activeHub.name} freight hub operations`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2133]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                {activeHub.country} • {activeHub.portCode}
              </div>
              <div className="font-display text-xl font-bold">{activeHub.name}</div>
            </div>
          </div>

          {/* Hub Selector & Details */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {TRADE_HUBS.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    onClick={() => onSelectHub(hub.id)}
                    className={`px-3.5 py-2 rounded-[7px] text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#0b2133] text-[#D4AF37]'
                        : 'bg-[#f5f8fa] text-[#172b3a] border border-[#dce5eb] hover:border-[#D4AF37]'
                    }`}
                  >
                    {hub.name} ({hub.portCode})
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#b28a3b] font-semibold">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {activeHub.country} • {activeHub.portCode}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0b2133]">
                  {activeHub.name}
                </h3>
                <p className="text-sm text-[#687887]">{activeHub.role}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-[8px] bg-[#f5f8fa] border border-[#dce5eb] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#687887]">
                    <Clock className="h-3.5 w-3.5 text-[#b28a3b]" />
                    TRANSIT FROM CHENNAI
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#0b2133]">
                    {activeHub.transitFromChennai}
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#f5f8fa] border border-[#dce5eb] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#687887]">
                    <Globe className="h-3.5 w-3.5 text-[#b28a3b]" />
                    FREQUENCY
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#0b2133]">
                    {activeHub.frequency}
                  </div>
                </div>
              </div>

              <div className="rounded-[8px] bg-[#f5f8fa] border border-[#dce5eb] p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#172b3a]">
                  <Route className="h-3.5 w-3.5 text-[#b28a3b]" />
                  <span>CUSTOMS PROTOCOL: {activeHub.customsSla}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeHub.activeCorridors.map((c) => (
                    <span
                      key={c}
                      className="rounded-[6px] bg-white border border-[#dce5eb] px-2.5 py-1 text-xs font-mono text-[#0b2133]"
                    >
                      → {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Port-to-Port Transit Schedule Table */}
        <div className="corporate-card overflow-hidden">
          <div className="bg-[#0b2133] px-5 py-3.5 flex items-center justify-between text-white">
            <span className="font-display text-sm font-bold">
              Active Port-to-Port Transit Directory (From INMAA)
            </span>
            <span className="font-mono text-[11px] text-[#D4AF37]">
              Schedule Verified Daily
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f5f8fa] border-b border-[#dce5eb] text-[11px] font-mono uppercase text-[#687887]">
                <tr>
                  <th className="px-5 py-3">Destination Hub</th>
                  <th className="px-5 py-3">UN/LOCODE</th>
                  <th className="px-5 py-3">Transit Window</th>
                  <th className="px-5 py-3">Schedule Frequency</th>
                  <th className="px-5 py-3">Customs SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dce5eb] bg-white">
                {TRADE_HUBS.slice(1).map((hub) => (
                  <tr
                    key={hub.id}
                    onClick={() => onSelectHub(hub.id)}
                    className={`cursor-pointer hover:bg-[#f5f8fa] transition-colors ${
                      hub.id === activeHubId ? 'bg-amber-50/50' : ''
                    }`}
                  >
                    <td className="px-5 py-3.5 font-semibold text-[#0b2133]">
                      {hub.name}, {hub.country}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#b28a3b] font-semibold">
                      {hub.portCode}
                    </td>
                    <td className="px-5 py-3.5 text-[#172b3a]">
                      {hub.transitFromChennai}
                    </td>
                    <td className="px-5 py-3.5 text-[#687887]">{hub.frequency}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#123c56] font-medium">
                      {hub.customsSla}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
