import { Clock, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';

export function ContactSection() {
  return (
    <section className="py-12 px-4 sm:px-6 bg-white border-b border-[#dce5eb]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="corporate-card p-6 space-y-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#0b2133] text-[#D4AF37]">
              <MapPin className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#0b2133]">
              Chennai Headquarters
            </h3>
            <p className="text-sm text-[#687887] leading-relaxed">
              {COMPANY_INFO.hqAddress}
            </p>
          </div>

          <div className="corporate-card p-6 space-y-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#0b2133] text-[#D4AF37]">
              <Phone className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#0b2133]">
              Operations &amp; Dispatch Desk
            </h3>
            <div className="space-y-1.5 text-sm text-[#172b3a]">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#b28a3b]" />
                <a href="tel:+919944011008" className="font-semibold hover:text-[#b28a3b]">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#b28a3b]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#b28a3b]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="corporate-card p-6 space-y-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#0b2133] text-[#D4AF37]">
              <Globe2 className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#0b2133]">
              Colombo &amp; Hours
            </h3>
            <p className="text-sm text-[#687887]">{COMPANY_INFO.colomboOffice}</p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#123c56] font-semibold">
              <Clock className="h-3.5 w-3.5 text-[#b28a3b]" />
              <span>Mon–Sat: 08:30 – 20:00 IST • 24/7 Cargo Desk</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
