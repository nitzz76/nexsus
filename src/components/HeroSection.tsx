import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  PackageSearch,
  Plane,
  ShieldCheck,
  Ship,
  Truck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';
import type { NavSectionId } from './Navbar';

interface HeroSectionProps {
  onNavigate: (id: NavSectionId) => void;
}

const SAMPLE_TRACKING: Record<
  string,
  {
    ref: string;
    lane: string;
    mode: string;
    status: string;
    eta: string;
    steps: { label: string; done: boolean }[];
  }
> = {
  'NX-884210': {
    ref: 'NX-884210',
    lane: 'Chennai (INMAA) → Colombo (LKCMB)',
    mode: 'Ocean FCL • 40ft HC',
    status: 'In Transit — Approaching Colombo Port',
    eta: 'ETA: +14 Hours',
    steps: [
      { label: 'Booking & Gate-In', done: true },
      { label: 'ICEGATE Customs Cleared', done: true },
      { label: 'Vessel Departed INMAA', done: true },
      { label: 'Colombo Port Discharge', done: false },
    ],
  },
  'NX-410922': {
    ref: 'NX-410922',
    lane: 'Chennai (INMAA) → Dubai (AEDXB)',
    mode: 'Air Freight • Priority',
    status: 'Customs Cleared — Ready for Final Delivery',
    eta: 'Arrived AEDXB',
    steps: [
      { label: 'AWB Issued & Screened', done: true },
      { label: 'Export Customs Cleared', done: true },
      { label: 'Flight Landed DXB', done: true },
      { label: 'Final Mile Dispatch', done: true },
    ],
  },
};

const METRICS = [
  { label: 'Global Port Coverage', value: '120+', sub: 'Air & Ocean Gateways' },
  { label: 'Schedule Reliability', value: '99.2%', sub: 'Verified On-Time SLA' },
  { label: 'Customs Clearance', value: '< 6 hrs', sub: 'ICEGATE Priority Desk' },
  { label: 'Operations Desk', value: '24 / 7', sub: 'Chennai & Colombo' },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [trackingInput, setTrackingInput] = useState('NX-884210');
  const [trackedResult, setTrackedResult] = useState(SAMPLE_TRACKING['NX-884210']);
  const [notFound, setNotFound] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const key = trackingInput.trim().toUpperCase();
    if (SAMPLE_TRACKING[key]) {
      setTrackedResult(SAMPLE_TRACKING[key]);
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  };

  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Executive Positioning + Shipment Tracker */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#0369A1] font-medium">
              International Freight Forwarding &amp; Export Logistics
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3A] leading-[1.1]">
              Reliable Global Freight &amp; Customs Operations.
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Nexus Logistics &amp; Export Pvt Ltd manages end-to-end air cargo, ocean FCL/LCL container shipping, road haulage, licensed customs brokerage, and export-grade warehousing from Chennai and Colombo to 120+ international ports.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('quote')}
                className="rounded-lg bg-[#0B1F3A] hover:bg-[#132F54] px-6 py-3 text-sm font-semibold text-white transition-colors flex items-center gap-2"
              >
                <span>Request Freight Quotation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="rounded-lg border border-slate-300 bg-white hover:border-[#0B1F3A] px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors"
              >
                Explore Services
              </button>
            </div>

            {/* Real Business Utility: Shipment / AWB / B/L Tracker */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                  <PackageSearch className="h-4 w-4 text-[#0369A1]" />
                  <span>Track Shipment (AWB / B/L)</span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Try: NX-884210 or NX-410922
                </span>
              </div>

              <form onSubmit={handleTrack} className="flex gap-2">
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter Waybill or Container Ref..."
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-mono text-slate-900 focus:border-[#0369A1] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#0369A1] hover:bg-[#025683] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  Track
                </button>
              </form>

              {notFound ? (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Reference not found in demo registry. Try <span className="font-mono font-semibold">NX-884210</span> or <span className="font-mono font-semibold">NX-410922</span>, or contact our Chennai desk at +91 99440 11008.
                </p>
              ) : (
                <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#0B1F3A]">
                      {trackedResult.ref} • {trackedResult.mode}
                    </span>
                    <span className="font-mono text-emerald-700 font-medium">
                      {trackedResult.eta}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-700">
                    {trackedResult.lane} — <span className="text-[#0369A1]">{trackedResult.status}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {trackedResult.steps.map((s) => (
                      <div
                        key={s.label}
                        className={`flex items-center gap-1.5 text-[11px] ${
                          s.done ? 'text-emerald-700 font-medium' : 'text-slate-400'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Real Freight Photography + Core Modes */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-[320px] sm:h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={COMPANY_INFO.heroImage}
                alt="International container shipping port operations"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-[#0B1F3A]/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
                    Chennai (INMAA) • Colombo (LKCMB)
                  </div>
                  <div className="font-display text-lg font-bold">
                    Port-to-Port &amp; Door-to-Door Global Cargo
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('network')}
                  className="rounded-lg bg-white/95 hover:bg-white text-[#0B1F3A] px-3.5 py-1.5 text-xs font-semibold transition-colors"
                >
                  View Trade Corridors →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Plane, label: 'Air Cargo', desc: 'IATA Priority' },
                { icon: Ship, label: 'Ocean Freight', desc: 'FCL & LCL' },
                { icon: Truck, label: 'Road Haulage', desc: 'GPS Fleet' },
                { icon: ShieldCheck, label: 'Customs', desc: 'ICEGATE Desk' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex items-center gap-2.5"
                  >
                    <Icon className="h-4 w-4 text-[#0369A1] shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#0B1F3A]">{item.label}</div>
                      <div className="text-[11px] text-slate-500">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Corporate KPI Bar */}
        <div className="mt-12 rounded-xl border border-slate-200 bg-white grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {METRICS.map((m) => (
            <div key={m.label} className="p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {m.label}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                {m.value}
              </div>
              <div className="mt-0.5 text-xs text-[#0369A1] font-medium">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
