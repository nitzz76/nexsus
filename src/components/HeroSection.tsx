import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PackageSearch,
} from 'lucide-react';
import type { NavPageId } from './Navbar';

interface HeroSectionProps {
  onNavigate: (id: NavPageId) => void;
}

const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=75&fm=webp',
    alt: 'Container port terminal cranes and vessel operations',
    tag: 'Chennai (INMAA) • Colombo (LKCMB)',
    title: 'Port-to-Port Global Cargo',
  },
  {
    url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=75&fm=webp',
    alt: 'Deep-sea container vessel in transit',
    tag: 'Ocean Freight • FCL & LCL',
    title: '120+ International Gateways',
  },
  {
    url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75&fm=webp',
    alt: 'Commercial air cargo freighter',
    tag: 'Air Freight • IATA Priority',
    title: '24–72h Express Global Airlift',
  },
  {
    url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=75&fm=webp',
    alt: 'Heavy road container haulage fleet',
    tag: 'Road Transport • GPS Fleet',
    title: 'Pan-India & Port Drayage',
  },
  {
    url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=75&fm=webp',
    alt: 'Bonded warehousing and export palletization',
    tag: 'Warehousing • Export Crating',
    title: 'Bonded Storage & Lashing',
  },
];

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
      { label: 'ICEGATE Cleared', done: true },
      { label: 'Vessel Departed', done: true },
      { label: 'Colombo Discharge', done: false },
    ],
  },
  'NX-410922': {
    ref: 'NX-410922',
    lane: 'Chennai (INMAA) → Dubai (AEDXB)',
    mode: 'Air Freight • Priority',
    status: 'Customs Cleared — Ready for Delivery',
    eta: 'Arrived AEDXB',
    steps: [
      { label: 'AWB Issued', done: true },
      { label: 'Customs Cleared', done: true },
      { label: 'Flight Landed', done: true },
      { label: 'Final Dispatch', done: true },
    ],
  },
};

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [trackingInput, setTrackingInput] = useState('NX-884210');
  const [trackedResult, setTrackedResult] = useState(SAMPLE_TRACKING['NX-884210']);
  const [notFound, setNotFound] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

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

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 bg-[#0b2133] text-white overflow-hidden"
    >
      {/* Corporate Maritime Background Image with Semi-Transparent Navy Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-45"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=70&fm=webp')",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a192f]/85 via-[#0b2133]/65 to-[#123c56]/50" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Executive Content */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[1.5px] text-[#D4AF37] font-semibold">
              Nexus Logistics &amp; Export Pvt Ltd
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.15]">
              Global Freight Forwarding &amp;{' '}
              <span className="text-[#D4AF37]">Export Excellence.</span>
            </h1>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Integrated air cargo, ocean FCL/LCL shipping, road transport, licensed customs brokerage, and bonded warehousing—connecting Chennai and Colombo to 120+ international ports.
            </p>

            {/* Primary Gold & Outline Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => onNavigate('contact')}
                className="rounded-[7px] bg-[#D4AF37] hover:bg-[#b28a3b] px-6 py-3 text-sm font-bold text-[#0a192f] transition-colors flex items-center gap-2"
              >
                <span>Request Freight Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="rounded-[7px] border border-white/30 hover:border-[#D4AF37] hover:text-[#D4AF37] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Our Services
              </button>
            </div>

            {/* Compact Shipment Tracker */}
            <div className="rounded-[8px] border border-white/15 bg-[#0a192f]/80 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#D4AF37]">
                  <PackageSearch className="h-4 w-4" />
                  Track Shipment (AWB / B/L)
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Demo: NX-884210 / NX-410922
                </span>
              </div>

              <form onSubmit={handleTrack} className="flex gap-2">
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter Waybill or Container Ref..."
                  className="flex-1 rounded-[7px] border border-white/20 bg-white px-3.5 py-2 text-sm font-mono text-[#172b3a] focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-[7px] bg-[#D4AF37] hover:bg-[#b28a3b] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0a192f] transition-colors"
                >
                  Track
                </button>
              </form>

              {notFound ? (
                <p className="text-xs text-amber-300">
                  Reference not found. Try <span className="font-mono font-semibold">NX-884210</span> or <span className="font-mono font-semibold">NX-410922</span>.
                </p>
              ) : (
                <div className="rounded-[7px] bg-white/5 border border-white/10 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-white">
                      {trackedResult.ref} • {trackedResult.mode}
                    </span>
                    <span className="font-mono text-[#D4AF37] font-semibold">
                      {trackedResult.eta}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">
                    {trackedResult.lane} — <span className="text-white font-medium">{trackedResult.status}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {trackedResult.steps.map((s) => (
                      <div
                        key={s.label}
                        className={`flex items-center gap-1 text-[11px] ${
                          s.done ? 'text-emerald-400 font-medium' : 'text-slate-500'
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

          {/* Right Column: Freight Operations Slideshow */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-[340px] sm:h-[400px] rounded-[8px] overflow-hidden border border-white/15 bg-[#0a192f] shadow-2xl">
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.url}
                  src={slide.url}
                  alt={slide.alt}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/90 via-[#0a192f]/20 to-transparent" />

              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-[#D4AF37] p-2 text-[#0a192f] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-[#D4AF37] p-2 text-[#0a192f] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                    {currentSlide.tag}
                  </div>
                  <div className="font-display text-lg font-bold text-white">
                    {currentSlide.title}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.url}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === slideIndex ? 'w-5 bg-[#D4AF37]' : 'w-1.5 bg-white/45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Corporate KPI Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { val: '120+', label: 'Global Ports' },
                { val: '99.2%', label: 'On-Time SLA' },
                { val: '< 6 hrs', label: 'Customs Desk' },
                { val: '24 / 7', label: 'Operations' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-[8px] border border-white/15 bg-white/5 px-3.5 py-3 text-center"
                >
                  <div className="font-display text-lg font-bold text-[#D4AF37]">{m.val}</div>
                  <div className="text-[11px] text-slate-300 uppercase tracking-wider">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
