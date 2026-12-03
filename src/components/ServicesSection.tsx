import { useState } from 'react';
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
      return <Plane className="h-5 w-5" />;
    case 'ocean-freight':
      return <Ship className="h-5 w-5" />;
    case 'road-trucking':
      return <Truck className="h-5 w-5" />;
    case 'customs-clearance':
      return <FileCheck2 className="h-5 w-5" />;
    case 'warehousing':
      return <Box className="h-5 w-5" />;
    default:
      return <PackageCheck className="h-5 w-5" />;
  }
}

export function ServicesSection({ onSelectServiceQuote }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-slate-50 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#0369A1] uppercase font-medium">
              01 // Core Logistics Divisions
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
              Comprehensive Freight &amp; Export Services
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 leading-relaxed">
            Six specialized divisions engineered for regulatory compliance, cargo integrity, and predictable international transit schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-[#0369A1] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0B1F3A] group-hover:bg-[#0B1F3A] group-hover:text-white transition-colors">
                    <ServiceIcon id={service.id} />
                  </span>
                  <span className="font-mono text-xs text-slate-400">{service.code}</span>
                </div>

                <div className="mt-5 font-mono text-[11px] uppercase tracking-wider text-[#0369A1] font-medium">
                  {service.sla}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1F3A]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B1F3A]">
                <span>View Operational Scope</span>
                <ArrowUpRight className="h-4 w-4 text-[#0369A1]" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Instant Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
                  <ServiceIcon id={selectedService.id} />
                </span>
                <div>
                  <div className="font-mono text-xs text-[#0369A1] font-medium">
                    {selectedService.code} • {selectedService.sla}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {selectedService.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {selectedService.description}
            </p>

            <div className="mt-5 space-y-2">
              {selectedService.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="rounded-lg px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceQuote(title, 'quote');
                }}
                className="rounded-lg bg-[#0B1F3A] hover:bg-[#132F54] px-5 py-2 text-xs font-semibold text-white"
              >
                Request Quotation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
