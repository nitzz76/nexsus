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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(3,105,161,0.06),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-[0.22em] text-[#0369A1] uppercase font-medium">
            02 // International Trade Network
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3A] tracking-tight">
            Chennai to Colombo &amp;{' '}
            <span className="text-[#0369A1]">Global Gateways</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
          {/* Interactive 3D Earth Viewport */}
          <div className="lg:col-span-6 h-[340px] sm:h-[420px] relative rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-200/80 overflow-hidden">
            <NexusGlobeCanvas activeHubId={activeHubId} />
            <div className="pointer-events-none absolute top-4 left-4 glass-pill rounded-full px-3.5 py-1.5 flex items-center gap-2 text-[11px] font-mono text-[#0B1F3A] font-medium">
              <Radio className="h-3.5 w-3.5 text-emerald-600" />
              <span>PORT HUB: {activeHub.portCode}</span>
            </div>
          </div>

          {/* Hub Selector & Animated Telemetry */}
          <div className="lg:col-span-6 space-y-6">
            {/* Hub Pill Selector with Framer Motion layoutId */}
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
                        : 'text-slate-700 bg-slate-100 border border-slate-200 hover:border-[#0369A1]/50'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hub-selector-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0B1F3A] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{hub.name}</span>
                      <span className="font-mono text-[10px] opacity-80">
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
                initial={{ opacity: 0, x: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0369A1] font-medium">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {activeHub.country} • {activeHub.portCode}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                    {activeHub.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{activeHub.role}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#0369A1]" />
                      TRANSIT FROM CHENNAI
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-[#0B1F3A]">
                      {activeHub.transitFromChennai}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                      <Globe className="h-3.5 w-3.5 text-[#0369A1]" />
                      SAILING &amp; FLIGHT SCHEDULE
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-[#0B1F3A]">
                      {activeHub.frequency}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-600">
                    <span className="flex items-center gap-2">
                      <Route className="h-3.5 w-3.5 text-emerald-700" />
                      CUSTOMS PROTOCOL: {activeHub.customsSla}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeHub.activeCorridors.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-mono text-[#0B1F3A]"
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
