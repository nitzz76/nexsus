import { motion } from 'framer-motion';
import { LiquidMetalButton, ParticleNetwork } from '@designcodeio/threeui';
import { ArrowDownRight, Compass, Plane, Ship, ShieldCheck } from 'lucide-react';
import { NexusGlobeCanvas } from './three/NexusGlobeCanvas';
import type { NavSectionId } from './Navbar';

interface HeroSectionProps {
  activeHubId: string;
  scrollProgress: number;
  onNavigate: (id: NavSectionId, label: string) => void;
}

const METRICS = [
  { label: 'Global Port Coverage', value: '120+', sub: 'Air & Ocean Gateways' },
  { label: 'Schedule Reliability', value: '99.2%', sub: 'Verified On-Time SLA' },
  { label: 'Customs Clearance', value: '< 6 hrs', sub: 'ICEGATE Priority Desk' },
  { label: 'Regional Headquarters', value: 'INMAA • LKCMB', sub: 'Chennai & Colombo' },
];

export function HeroSection({
  activeHubId,
  scrollProgress,
  onNavigate,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white pt-24 pb-14 border-b border-zinc-200/80"
    >
      {/* Subtle ThreeUI Light ParticleNetwork Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <ParticleNetwork mode="light" speed={0.4} className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Main Framo Framed Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#f7f7f8] px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-700 uppercase font-medium">
                Nexus Logistics &amp; Export Pvt Ltd
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#111113] leading-[1.06]"
            >
              Global Freight Forwarding &amp;{' '}
              <span className="text-blue-600">Export Supply Chain.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed"
            >
              Integrated air freight, ocean container shipping, licensed customs brokerage, and export-grade warehousing—connecting India and Sri Lanka to 120+ international ports with end-to-end accountability.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <div className="inline-block">
                <LiquidMetalButton
                  variant="pill"
                  text="Request Freight Quote"
                  onClick={() => onNavigate('quote', 'NEXUS // REQUEST QUOTATION')}
                />
              </div>

              <button
                onClick={() => onNavigate('network', 'NEXUS // TRADE CORRIDORS')}
                className="rounded-full border border-zinc-300 bg-white hover:border-[#111113] px-6 py-3.5 text-sm font-semibold text-[#111113] transition-colors flex items-center gap-2 group"
              >
                <Compass className="h-4 w-4 text-blue-600 transition-transform group-hover:rotate-45" />
                <span>View Global Corridors</span>
                <ArrowDownRight className="h-4 w-4 text-zinc-400 group-hover:text-[#111113] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>

            {/* Core Capabilities Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.6 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs text-zinc-600 font-medium"
            >
              <span className="flex items-center gap-1.5">
                <Plane className="h-3.5 w-3.5 text-blue-600" /> Air Freight
              </span>
              <span className="flex items-center gap-1.5">
                <Ship className="h-3.5 w-3.5 text-blue-600" /> Ocean FCL &amp; LCL
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Licensed Customs Brokerage
              </span>
            </motion.div>
          </div>

          {/* Right Framed 3D Earth Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl border border-zinc-200 bg-[#f7f7f8]/70 overflow-hidden"
          >
            <NexusGlobeCanvas
              activeHubId={activeHubId}
              scrollProgress={scrollProgress}
            />

            {/* Floating Framed Network Card */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 rounded-xl border border-zinc-200 bg-white/95 backdrop-blur-md p-4 shadow-sm">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                <span>Active Trade Network</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-display text-sm font-bold text-[#111113]">
                  Chennai (INMAA) ↔ Colombo (LKCMB)
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-700">
                  OPERATIONAL
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Interactive global freight network across Asia, Middle East, Europe &amp; Americas.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Framo Hairline Grid Metrics */}
        <div className="mt-12 lg:mt-16 rounded-2xl border border-zinc-200 bg-white grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 overflow-hidden">
          {METRICS.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.06, duration: 0.45 }}
              className="p-5 sm:p-6 hover:bg-[#f7f7f8] transition-colors"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {m.label}
              </div>
              <div className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111113] tabular-nums">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-medium text-blue-600">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
