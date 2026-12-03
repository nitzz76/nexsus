import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Globe, MapPin, Radio, Route } from 'lucide-react';
import { TRADE_HUBS } from '../data/logisticsData';
import { NexusGlobeCanvas } from './three/NexusGlobeCanvas';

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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden bg-white border-b border-zinc-200/80"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-[11px] tracking-[0.2em] text-blue-600 uppercase font-medium">
            02 // International Trade Network
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111113] tracking-tight">
            Chennai to Colombo &amp;{' '}
            <span className="text-blue-600">Global Gateways</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center framo-frame rounded-2xl p-6 sm:p-8 lg:p-10">
          {/* Interactive 3D Earth Viewport */}
          <div className="lg:col-span-6 h-[340px] sm:h-[420px] relative rounded-xl bg-[#f7f7f8] border border-zinc-200 overflow-hidden">
            <NexusGlobeCanvas activeHubId={activeHubId} />
            <div className="pointer-events-none absolute top-4 left-4 framo-pill rounded-full px-3.5 py-1.5 flex items-center gap-2 text-[11px] font-mono text-[#111113] font-medium">
              <Radio className="h-3.5 w-3.5 text-emerald-600" />
              <span>PORT HUB: {activeHub.portCode}</span>
            </div>
          </div>

          {/* Hub Selector & Animated Telemetry */}
          <div className="lg:col-span-6 space-y-6">
            {/* Hub Pill Selector */}
            <div className="flex flex-wrap gap-2">
              {TRADE_HUBS.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    onClick={() => onSelectHub(hub.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                      isSelected
                        ? 'text-white font-semibold'
                        : 'text-zinc-700 bg-[#f7f7f8] border border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hub-selector-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#111113]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{hub.name}</span>
                      <span className="font-mono text-[10px] opacity-75">
                        {hub.portCode}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Hub Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHub.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-blue-600 font-medium">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {activeHub.country} • {activeHub.portCode}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                    {activeHub.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{activeHub.role}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#f7f7f8] border border-zinc-200 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                      <Clock className="h-3.5 w-3.5 text-blue-600" />
                      TRANSIT FROM CHENNAI
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-[#111113] tabular-nums">
                      {activeHub.transitFromChennai}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#f7f7f8] border border-zinc-200 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                      <Globe className="h-3.5 w-3.5 text-blue-600" />
                      SAILING &amp; FLIGHT SCHEDULE
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-[#111113]">
                      {activeHub.frequency}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#f7f7f8] border border-zinc-200 p-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600">
                    <span className="flex items-center gap-2">
                      <Route className="h-3.5 w-3.5 text-emerald-600" />
                      CUSTOMS PROTOCOL: {activeHub.customsSla}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeHub.activeCorridors.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-white border border-zinc-200 px-3 py-1 text-xs font-mono text-[#111113]"
                      >
                        → {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
