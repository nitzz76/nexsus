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
  { id: 'network', label: 'Network' },
  { id: 'quote', label: 'Quote' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/88 backdrop-blur-md border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => onNavigate('hero', 'NEXUS // OVERVIEW')}
          className="flex items-center gap-3 group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111113] text-white group-hover:bg-blue-600 transition-colors">
            <Anchor className="h-4 w-4" />
          </span>
          <div className="text-left">
            <div className="font-display text-sm font-bold tracking-tight text-[#111113] leading-none">
              NEXUS
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-zinc-500 mt-0.5 uppercase">
              Logistics &amp; Export
            </div>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#f7f7f8] border border-zinc-200 p-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id, `NEXUS // ${item.label.toUpperCase()}`)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-zinc-600 hover:text-[#111113]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111113]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Regional Indicator + Primary Action */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-zinc-600 pr-2 border-r border-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <Globe2 className="h-3.5 w-3.5 text-blue-600" />
            <span>INMAA • LKCMB</span>
          </div>

          <button
            onClick={() => onNavigate('quote', 'NEXUS // REQUEST QUOTATION')}
            className="rounded-full bg-[#111113] hover:bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors flex items-center gap-1.5 group"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
