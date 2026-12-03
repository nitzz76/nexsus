import { motion } from 'framer-motion';
import { Anchor, ArrowUpRight, Globe2 } from 'lucide-react';

export type NavSectionId = 'hero' | 'services' | 'network' | 'quote';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId, label: string) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'network', label: 'Global Network' },
  { id: 'quote', label: 'Quote & Track' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        {/* Brand Pill */}
        <button
          onClick={() => onNavigate('hero', 'NEXUS // OVERVIEW')}
          className="pointer-events-auto glass-pill rounded-full px-4 py-2 flex items-center gap-3 group transition-transform hover:scale-[1.02]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-[0_4px_14px_rgba(2,132,199,0.35)]">
            <Anchor className="h-4 w-4" />
          </span>
          <div className="text-left">
            <div className="font-display text-sm font-bold tracking-wider text-slate-900 leading-none">
              NEXUS
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-sky-600 mt-0.5">
              LOGISTICS & EXPORT
            </div>
          </div>
        </button>

        {/* Center Floating Dock with Framer Motion layoutId */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-1 glass-pill rounded-full p-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id, `NEXUS // ${item.label.toUpperCase()}`)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-sky-950 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-sky-100 border border-sky-300/80 shadow-[0_2px_10px_rgba(14,165,233,0.16)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Telemetry + CTA */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 glass-pill rounded-full px-3.5 py-2 text-[11px] font-mono text-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <Globe2 className="h-3.5 w-3.5 text-sky-600" />
            <span>MAA • CMB • GLOBAL</span>
          </div>

          <button
            onClick={() => onNavigate('quote', 'NEXUS // INSTANT QUOTE')}
            className="glass-pill rounded-full px-4 py-2 text-xs font-semibold text-sky-700 hover:text-sky-950 hover:border-sky-400 transition-all flex items-center gap-1.5 group"
          >
            <span>Get Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
