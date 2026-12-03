import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  FileCheck2,
  PackageCheck,
  Plane,
  Ship,
  Truck,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/logisticsData';
import type { NavSectionId } from './Navbar';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceTitle: string, target: NavSectionId) => void;
}

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'air-freight':
      return <Plane className="h-4 w-4" />;
    case 'ocean-freight':
      return <Ship className="h-4 w-4" />;
    case 'road-trucking':
      return <Truck className="h-4 w-4" />;
    case 'customs-clearance':
      return <FileCheck2 className="h-4 w-4" />;
    case 'warehousing':
      return <Box className="h-4 w-4" />;
    default:
      return <PackageCheck className="h-4 w-4" />;
  }
}

export function ServicesSection({ onSelectServiceQuote }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section
      id="services"
      className="py-16 px-4 sm:px-6 bg-[#f5f8fa] border-b border-[#dce5eb]"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#b28a3b]">
              <span className="h-[2px] w-6 bg-[#D4AF37]" />
              <span>Core Logistics Divisions</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0b2133]">
              Comprehensive Freight &amp; Export Services
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#687887] leading-relaxed">
            Six specialized divisions engineered for regulatory compliance, cargo integrity, and predictable international transit schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer corporate-card overflow-hidden flex flex-col justify-between hover:border-[#D4AF37] transition-colors"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 rounded-[6px] bg-[#0b2133] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#D4AF37]">
                    {service.code}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#b28a3b] font-semibold">
                    <ServiceIcon id={service.id} />
                    <span>{service.sla}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0b2133]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#687887] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#0b2133] group-hover:bg-[#123c56] text-white flex items-center justify-between text-xs font-semibold transition-colors">
                <span>View Operational Scope</span>
                <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/65"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl corporate-card overflow-hidden"
          >
            <div className="relative h-48 w-full bg-slate-100">
              <img
                src={selectedService.imageUrl}
                alt={selectedService.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedService(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 rounded-full bg-white p-2 text-[#0b2133] shadow-sm hover:bg-[#D4AF37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="font-mono text-xs text-[#b28a3b] font-semibold">
                {selectedService.code} • {selectedService.sla}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0b2133]">
                {selectedService.title}
              </h3>

              <p className="mt-3 text-sm text-[#687887] leading-relaxed">
                {selectedService.description}
              </p>

              <div className="mt-5 space-y-2">
                {selectedService.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-[8px] bg-[#f5f8fa] border border-[#dce5eb] px-3.5 py-2.5 text-sm text-[#172b3a]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b28a3b]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="rounded-[7px] px-4 py-2 text-xs font-semibold text-[#687887] hover:text-[#0b2133]"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onSelectServiceQuote(title, 'quote');
                  }}
                  className="rounded-[7px] bg-[#0b2133] hover:bg-[#123c56] px-5 py-2 text-xs font-semibold text-white"
                >
                  Request Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
