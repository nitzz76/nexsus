import { Anchor, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';
import type { NavPageId } from './Navbar';

interface FooterSectionProps {
  onNavigate: (id: NavPageId) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer className="bg-[#0b2133] text-slate-300 border-t border-[#D4AF37]/30">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[7px] bg-[#D4AF37] text-[#0a192f]">
                <Anchor className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="font-mono text-[11px] tracking-[0.12em] text-[#D4AF37]">
                  {COMPANY_INFO.domain}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
              International freight forwarding, licensed customs brokerage, export crating &amp; lashing, and bonded warehousing across India, Sri Lanka, and 120+ global trade gateways.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Corporate Headquarters
            </div>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{COMPANY_INFO.hqAddress}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
              <a href="tel:+919944011008" className="hover:text-white transition-colors">
                {COMPANY_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400 text-xs pt-1">
              <Globe2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
              <span>{COMPANY_INFO.colomboOffice}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <div className="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Pages
            </div>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('network')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Global Network
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Contact &amp; Quote
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <span>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </span>
          <span className="text-[#D4AF37]">Global Freight • Customs Brokerage • Export Logistics</span>
        </div>
      </div>
    </footer>
  );
}
