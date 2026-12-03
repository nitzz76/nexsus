import { Anchor, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';

export type NavSectionId = 'hero' | 'services' | 'network' | 'quote';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'network', label: 'Global Network' },
  { id: 'quote', label: 'Request Quote' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      {/* Top Corporate Utility Strip */}
      <div className="bg-[#0B1F3A] text-slate-200 text-xs py-1.5 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wide">
            NEXUS LOGISTICS &amp; EXPORT PVT LTD • CHENNAI (INMAA) • COLOMBO (LKCMB)
          </span>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919944011008"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3 w-3 text-sky-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3 w-3 text-sky-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
            <Anchor className="h-4 w-4" />
          </span>
          <div>
            <div className="font-display text-base font-bold text-[#0B1F3A] leading-none">
              NEXUS LOGISTICS
            </div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-slate-500 mt-0.5 uppercase">
              &amp; Export Pvt Ltd
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white font-semibold'
                    : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => onNavigate('quote')}
          className="rounded-lg bg-[#0369A1] hover:bg-[#025683] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
        >
          Get Freight Quote
        </button>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-1.5 overflow-x-auto bg-slate-50">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                isActive
                  ? 'bg-[#0B1F3A] text-white font-semibold'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
