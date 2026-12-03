import { ClipboardCheck, FileCheck2, PackageCheck, Plane, ShieldCheck, Truck } from 'lucide-react';
import type { NavPageId } from './Navbar';

interface HowItWorksSectionProps {
  onNavigate: (id: NavPageId) => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: ClipboardCheck,
    title: 'Booking & Lane Allocation',
    desc: 'Submit cargo dimensions, origin/destination ports, and Incoterms. Our Chennai or Colombo desk locks vessel space or air carrier allocation within 2 hours.',
  },
  {
    step: '02',
    icon: PackageCheck,
    title: 'Packing, Crating & Factory Stuffing',
    desc: 'ISPM-15 heat-treated wooden crating, heavy machinery container lashing, palletization, and certified export fumigation performed at your plant or our bonded warehouse.',
  },
  {
    step: '03',
    icon: FileCheck2,
    title: 'ICEGATE Customs & Documentation',
    desc: 'Electronic Shipping Bill / BOE filing, HS code verification, COO / phytosanitary certificates, and duty drawback compliance handled by our licensed customs brokers.',
  },
  {
    step: '04',
    icon: Plane,
    title: 'Mainline Air or Ocean Transit',
    desc: 'Cargo departs via Chennai (INMAA), Ennore, Kattupalli, or Colombo (LKCMB) with milestone tracking from port gate-in through transshipment.',
  },
  {
    step: '05',
    icon: ShieldCheck,
    title: 'Destination Port Clearance',
    desc: 'Pre-arrival customs manifest submission (EU ICS2, US AMS/ISF, UAE Mirsal-2, SG TradeNet) ensures rapid release upon vessel or aircraft arrival.',
  },
  {
    step: '06',
    icon: Truck,
    title: 'Final-Mile Delivery & POD',
    desc: 'GPS-tracked inland haulage delivers cargo directly to the consignee warehouse with verified Proof of Delivery.',
  },
];

export function HowItWorksSection({ onNavigate }: HowItWorksSectionProps) {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#f5f8fa]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="corporate-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#0b2133] text-[#D4AF37]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#dce5eb]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0b2133]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#687887] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 corporate-card p-8 bg-[#0b2133] text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Ready to Ship?
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Schedule Your Next Export Shipment With Nexus
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Speak directly with our Chennai &amp; Colombo operations desk for priority rates.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="rounded-[7px] bg-[#D4AF37] hover:bg-[#b28a3b] px-6 py-3 text-sm font-bold text-[#0a192f] transition-colors shrink-0"
          >
            Request Freight Quote
          </button>
        </div>
      </div>
    </section>
  );
}
