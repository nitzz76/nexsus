import { ParticleDrift } from '@designcodeio/threeui';
import { Anchor, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';
import type { NavSectionId } from './Navbar';

interface FooterSectionProps {
  onNavigate: (id: NavSectionId, label: string) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer className="relative border-t border-slate-200 bg-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <ParticleDrift mode="light" speed={0.5} className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-md">
                <Anchor className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-lg font-bold text-slate-950">
                  {COMPANY_INFO.name}
                </div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-sky-600">
                  {COMPANY_INFO.domain}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              Global freight forwarding, customs brokerage, export crating &amp; lashing, and bonded warehousing across India, Sri Lanka, and 120+ international trade corridors.
            </p>
          </div>

          {/* Chennai HQ */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-600 font-semibold">
              Chennai Headquarters
            </div>
            <div className="flex items-start gap-2.5 text-slate-700">
              <MapPin className="h-4 w-4 text-sky-600 shrink-0 mt-1" />
              <span>{COMPANY_INFO.hqAddress}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Phone className="h-4 w-4 text-sky-600 shrink-0" />
              <a href="tel:+919944011008" className="hover:text-sky-700 transition-colors">
                {COMPANY_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Mail className="h-4 w-4 text-sky-600 shrink-0" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-sky-700 transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-500 text-xs pt-1">
              <Globe2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>{COMPANY_INFO.colomboOffice}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-600 font-semibold">
              Navigation
            </div>
            <ul className="space-y-2 text-slate-600">
              <li>
                <button
                  onClick={() => onNavigate('hero', 'NEXUS // OVERVIEW')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Overview &amp; 3D Earth
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services', 'NEXUS // SERVICES')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Freight &amp; Export Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('network', 'NEXUS // GLOBAL NETWORK')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Global Corridor Explorer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quote', 'NEXUS // INSTANT QUOTE')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Request Freight Quote
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </span>
          <span>Powered by Three.js &amp; ThreeUI WebGL</span>
        </div>
      </div>
    </footer>
  );
}
