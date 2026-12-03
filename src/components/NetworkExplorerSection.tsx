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
    <section className="py-10 lg:py-14 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="mx-auto max-w-7xl space-y-10">
        <div>
          <span className="font-mono text-xs tracking-[0.18em] text-[#0369A1] uppercase font-medium">
            02 // Global Network &amp; Schedules
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            International Trade Corridors
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          {/* Real Port / Hub Photography */}
          <div className="lg:col-span-6 h-[300px] sm:h-[360px] relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <img
              src={activeHub.imageUrl}
              alt={`${activeHub.name} freight hub operations`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                {activeHub.country} • {activeHub.portCode}
              </div>
              <div className="font-display text-xl font-bold">{activeHub.name}</div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {TRADE_HUBS.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    onClick={() => onSelectHub(hub.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {hub.name} ({hub.portCode})
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#0369A1] font-medium">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {activeHub.country} • {activeHub.portCode}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                  {activeHub.name}
                </h3>
                <p className="text-sm text-slate-600">{activeHub.role}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#0369A1]" />
                    TRANSIT FROM CHENNAI
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#0B1F3A]">
                    {activeHub.transitFromChennai}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                    <Globe className="h-3.5 w-3.5 text-[#0369A1]" />
                    FREQUENCY
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#0B1F3A]">
                    {activeHub.frequency}
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
                  <Route className="h-3.5 w-3.5 text-emerald-700" />
                  <span>CUSTOMS PROTOCOL: {activeHub.customsSla}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeHub.activeCorridors.map((c) => (
                    <span
                      key={c}
                      className="rounded-md bg-white border border-slate-200 px-2.5 py-1 text-xs font-mono text-[#0B1F3A]"
                    >
                      → {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Port-to-Port Schedule Directory Table */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-[#0B1F3A]">
              Active Port-to-Port Transit Directory (From INMAA)
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Updated Daily
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white border-b border-slate-200 text-[11px] font-mono uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Destination Hub</th>
                  <th className="px-5 py-3">UN/LOCODE</th>
                  <th className="px-5 py-3">Transit Window</th>
                  <th className="px-5 py-3">Schedule Frequency</th>
                  <th className="px-5 py-3">Customs SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {TRADE_HUBS.slice(1).map((hub) => (
                  <tr
                    key={hub.id}
                    onClick={() => onSelectHub(hub.id)}
                    className={`cursor-pointer hover:bg-slate-50 transition-colors ${
                      hub.id === activeHubId ? 'bg-sky-50/50' : ''
                    }`}
                  >
                    <td className="px-5 py-3.5 font-semibold text-[#0B1F3A]">
                      {hub.name}, {hub.country}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#0369A1]">
                      {hub.portCode}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {hub.transitFromChennai}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{hub.frequency}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-emerald-700">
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
