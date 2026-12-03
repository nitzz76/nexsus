import { CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';

export function VisionSection() {
  return (
    <section id="vision" className="py-16 bg-white border-b border-[#dce5eb]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Real Port Image */}
          <div className="lg:col-span-6">
            <div className="corporate-card overflow-hidden p-2">
              <img
                src={COMPANY_INFO.portImage}
                alt="Nexus Logistics maritime container port operations"
                loading="lazy"
                decoding="async"
                className="w-full h-[320px] sm:h-[380px] object-cover rounded-[6px]"
              />
            </div>
          </div>

          {/* Right Corporate Vision & Standards */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#b28a3b]">
              <span className="h-[2px] w-6 bg-[#D4AF37]" />
              <span>About Nexus Logistics &amp; Export</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2133]">
              Built for Institutional Reliability Across Borders.
            </h2>

            <p className="text-base text-[#687887] leading-relaxed">
              Headquartered in Chennai with strategic operations spanning Colombo and major international transshipment hubs, Nexus Logistics &amp; Export Pvt Ltd delivers compliant, transparent, and schedule-guaranteed cargo movement for manufacturers, exporters, and enterprise supply chains.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Licensed ICEGATE Customs Brokerage',
                'IATA-Compliant Air Cargo Desk',
                'ISPM-15 Export Crating & Lashing',
                'Bonded & General Warehousing',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-[8px] border border-[#dce5eb] bg-[#f5f8fa] px-3.5 py-3 text-sm font-semibold text-[#172b3a]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b28a3b]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-semibold text-[#0b2133]">
              <span className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#b28a3b]" />
                Chennai HQ (INMAA) &amp; Colombo (LKCMB)
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#b28a3b]" />
                Full Export Survey &amp; Compliance
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
