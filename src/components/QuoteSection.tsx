import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Plane, Send, Ship, Truck } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';

type FreightMode = 'air' | 'ocean-fcl' | 'ocean-lcl' | 'road';

interface QuoteSectionProps {
  preselectedService?: string;
}

const MODES: { id: FreightMode; label: string; icon: typeof Plane; etaBase: string }[] = [
  { id: 'air', label: 'Air Freight', icon: Plane, etaBase: '24–72 Hours' },
  { id: 'ocean-fcl', label: 'Ocean FCL', icon: Ship, etaBase: '5–22 Days' },
  { id: 'ocean-lcl', label: 'Ocean LCL', icon: Ship, etaBase: '7–26 Days' },
  { id: 'road', label: 'Road Transport', icon: Truck, etaBase: '12–48 Hours' },
];

export function QuoteSection({ preselectedService }: QuoteSectionProps) {
  const [mode, setMode] = useState<FreightMode>('air');
  const [origin, setOrigin] = useState('Chennai (INMAA)');
  const [destination, setDestination] = useState('Colombo (LKCMB)');
  const [incoterm, setIncoterm] = useState('FOB (Free On Board)');
  const [weight, setWeight] = useState('1,250 kg / 4.2 CBM');
  const [cargoType, setCargoType] = useState(
    preselectedService || 'Industrial Machinery & Export Cargo'
  );
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeMode = useMemo(
    () => MODES.find((m) => m.id === mode) ?? MODES[0],
    [mode]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="quote"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-slate-50 border-b border-slate-200"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-mono text-xs tracking-[0.18em] text-[#0369A1] uppercase font-medium">
            03 // Freight Quotation Desk
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            Request a Freight Quotation
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Specify your trade lane, Incoterms, and cargo profile to receive a customs-cleared rate schedule from our Chennai &amp; Colombo operations desk.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {MODES.map((m) => {
              const Icon = m.icon;
              const isSelected = m.id === mode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMode(m.id);
                    setSubmitted(false);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Origin Port / City
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-none"
                >
                  <option>Chennai (INMAA)</option>
                  <option>Colombo (LKCMB)</option>
                  <option>Ennore / Kattupalli Port</option>
                  <option>Bengaluru ICD (INWFD)</option>
                  <option>Dubai Jebel Ali (AEDXB)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Destination Port / City
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-none"
                >
                  <option>Colombo (LKCMB)</option>
                  <option>Singapore (SGSIN)</option>
                  <option>Dubai Jebel Ali (AEDXB)</option>
                  <option>Rotterdam (NLRTM)</option>
                  <option>Los Angeles (USLAX)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Incoterm
                </label>
                <select
                  value={incoterm}
                  onChange={(e) => setIncoterm(e.target.value)}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-none"
                >
                  <option>FOB (Free On Board)</option>
                  <option>CIF (Cost, Insurance &amp; Freight)</option>
                  <option>EXW (Ex Works)</option>
                  <option>DDP (Delivered Duty Paid)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Gross Weight / Volume
                </label>
                <input
                  type="text"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Corporate Email or Phone
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com or +91..."
                  required
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0369A1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                  Commodity &amp; Handling Requirements
                </label>
                <input
                  type="text"
                  value={cargoType}
                  onChange={(e) => setCargoType(e.target.value)}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-none"
                />
              </div>

              <div className="md:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono text-[11px] text-[#0369A1] uppercase font-medium">
                      Estimated Transit ({activeMode.label} • {incoterm.split(' ')[0]})
                    </div>
                    <div className="font-display text-sm sm:text-base font-bold text-[#0B1F3A]">
                      {origin} → {destination} • {activeMode.etaBase}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-[#0B1F3A] hover:bg-[#132F54] px-6 py-3 text-sm font-semibold text-white transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Submit Quote Request</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Quotation Request Received
              </h3>
              <p className="max-w-md mx-auto text-sm text-slate-600">
                Our Chennai Operations Desk ({COMPANY_INFO.phone}) has logged your{' '}
                <span className="text-[#0369A1] font-semibold">{activeMode.label}</span> inquiry for{' '}
                <span className="text-[#0B1F3A] font-semibold">
                  {origin} → {destination}
                </span>{' '}
                ({incoterm}). A tailored freight and customs schedule will follow shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-lg border border-slate-300 px-5 py-2 text-xs font-medium text-slate-700 hover:border-[#0B1F3A] transition-colors"
              >
                Submit Another Shipment
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
