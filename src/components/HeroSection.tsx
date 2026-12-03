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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white pt-24 pb-12"
    >
      {/* Subtle ThreeUI Light ParticleNetwork Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <ParticleNetwork mode="light" speed={0.45} className="w-full h-full" />
      </div>

      {/* Subtle Architectural Gradient Wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_42%,rgba(3,105,161,0.08),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(11,31,58,0.05),transparent_45%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Content */}
        <div className="lg:col-span-6 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 glass-pill rounded-full px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#0369A1]" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#0B1F3A] uppercase font-medium">
              Nexus Logistics &amp; Export Pvt Ltd
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.08]"
          >
            Global Freight Forwarding &amp;{' '}
            <span className="text-[#0369A1]">Export Supply Chain.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            Integrated air freight, ocean container shipping, licensed customs brokerage, and export-grade warehousing—connecting India and Sri Lanka to 120+ international ports with end-to-end accountability.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <div className="inline-block">
              <LiquidMetalButton
                variant="pill"
                text="Request Freight Quote"
                onClick={() => onNavigate('quote', 'NEXUS LOGISTICS // REQUEST QUOTATION')}
              />
            </div>

            <button
              onClick={() => onNavigate('network', 'NEXUS LOGISTICS // TRADE CORRIDORS')}
              className="glass-pill rounded-full px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:border-[#0369A1]/50 hover:text-[#0369A1] transition-all flex items-center gap-2 group"
            >
              <Compass className="h-4 w-4 text-[#0369A1] transition-transform group-hover:rotate-45" />
              <span>View Global Corridors</span>
              <ArrowDownRight className="h-4 w-4 text-slate-400 group-hover:text-[#0369A1] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </motion.div>

          {/* Core Capabilities Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-600 font-medium"
          >
            <span className="flex items-center gap-1.5">
              <Plane className="h-3.5 w-3.5 text-[#0369A1]" /> Air Freight
            </span>
            <span className="flex items-center gap-1.5">
              <Ship className="h-3.5 w-3.5 text-[#0369A1]" /> Ocean FCL &amp; LCL
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> Licensed Customs Brokerage
            </span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Earth Globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative h-[380px] sm:h-[460px] lg:h-[540px]"
        >
          <NexusGlobeCanvas
            activeHubId={activeHubId}
            scrollProgress={scrollProgress}
          />

          {/* Floating Network Card */}
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 glass-panel rounded-2xl p-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#0369A1] font-semibold">
              <span>ACTIVE TRADE NETWORK</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="font-display text-sm font-bold text-[#0B1F3A]">
                Chennai (INMAA) ↔ Colombo (LKCMB)
              </span>
              <span className="font-mono text-[11px] font-semibold text-emerald-700">
                OPERATIONAL
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Interactive global freight network across Asia, Middle East, Europe &amp; Americas.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 mt-10 lg:mt-14">
        <div className="glass-panel rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {METRICS.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + idx * 0.07, duration: 0.5 }}
              className="p-5 sm:p-6"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {m.label}
              </div>
              <div className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#0369A1]">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
