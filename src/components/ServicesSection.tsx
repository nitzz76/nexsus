import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AmberHalftone,
  ConstellationField,
  FlowField,
  FluxVortex,
  ParticleNetwork,
  TopoField,
} from '@designcodeio/threeui';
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

function ServiceShaderBackdrop({ shaderKey }: { shaderKey: ServiceItem['shaderKey'] }) {
  switch (shaderKey) {
    case 'constellation':
      return <ConstellationField mode="light" speed={0.55} opacity={0.35} className="w-full h-full" />;
    case 'flow':
      return <FlowField mode="light" speed={0.6} opacity={0.35} className="w-full h-full" />;
    case 'topo':
      return <TopoField className="w-full h-full opacity-20" />;
    case 'particle':
      return <ParticleNetwork mode="light" speed={0.55} opacity={0.35} className="w-full h-full" />;
    case 'vortex':
      return <FluxVortex mode="light" speed={0.55} opacity={0.35} className="w-full h-full" />;
    case 'amber':
      return <AmberHalftone mode="light" speed={0.55} opacity={0.3} className="w-full h-full" />;
  }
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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden bg-slate-50/75"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#0369A1] uppercase font-medium">
              01 // Core Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3A] tracking-tight">
              Comprehensive{' '}
              <span className="text-[#0369A1]">Freight &amp; Export</span> Solutions
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
            Six specialized logistics divisions engineered for regulatory compliance, cargo security, and predictable global transit schedules.
          </p>
        </motion.div>

        {/* 6 Interactive Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1200">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              layoutId={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 28, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => setSelectedService(service)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl glass-panel p-7 flex flex-col justify-between min-h-[340px] transition-all hover:border-[#0369A1]/40 hover:shadow-[0_22px_50px_-15px_rgba(11,31,58,0.14)]"
            >
              {/* Subtle Atmospheric Backdrop */}
              <div className="pointer-events-none absolute inset-0 opacity-12 group-hover:opacity-45 transition-opacity duration-500">
                <ServiceShaderBackdrop shaderKey={service.shaderKey} />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/60" />

              {/* Top Row */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 border border-slate-200 text-[#0B1F3A] group-hover:bg-[#0B1F3A] group-hover:text-white group-hover:border-[#0B1F3A] transition-all">
                  <ServiceIcon id={service.id} />
                </span>
                <span className="font-mono text-[11px] tracking-widest text-slate-400 group-hover:text-[#0369A1] transition-colors">
                  {service.code}
                </span>
              </div>

              {/* Body */}
              <div className="relative z-10 mt-8">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#0369A1] font-medium">
                  {service.sla}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1F3A] group-hover:text-[#0369A1] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>

              {/* Footer */}
              <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-[#0B1F3A]">
                <span>View Service Scope</span>
                <ArrowUpRight className="h-4 w-4 text-[#0369A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Shared-Layout Modal Transition */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0B1F3A]/35 backdrop-blur-md"
          >
            <motion.div
              layoutId={`service-card-${selectedService.id}`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-2xl p-7 sm:p-9"
            >
              <div className="pointer-events-none absolute inset-0 opacity-20">
                <ServiceShaderBackdrop shaderKey={selectedService.shaderKey} />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/95 to-white" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white">
                      <ServiceIcon id={selectedService.id} />
                    </span>
                    <div>
                      <span className="font-mono text-xs text-[#0369A1] font-medium">
                        {selectedService.code} • {selectedService.sla}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                        {selectedService.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    aria-label="Close service specifications"
                    className="rounded-full p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedService.description}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                    Operational Scope &amp; Standards
                  </div>
                  {selectedService.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="rounded-full px-5 py-2.5 text-xs font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceQuote(title, 'quote');
                    }}
                    className="rounded-full bg-[#0B1F3A] hover:bg-[#132F54] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <span>Request Quotation</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
