import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Plane, Send, Ship, Truck, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/logisticsData';

type FreightMode = 'air' | 'ocean-fcl' | 'ocean-lcl' | 'road';

interface QuoteSectionProps {
  preselectedService?: string;
}

const MODES: { id: FreightMode; label: string; icon: typeof Plane; etaBase: string }[] = [
  { id: 'air', label: 'Air Freight', icon: Plane, etaBase: '24–72 Hours' },
  { id: 'ocean-fcl', label: 'Ocean FCL', icon: Ship, etaBase: '5–22 Days' },
  { id: 'ocean-lcl', label: 'Ocean LCL', icon: Ship, etaBase: '7–26 Days' },
  { id: 'road', label: 'Road Haulage', icon: Truck, etaBase: '12–48 Hours' },
];

export function QuoteSection({ preselectedService }: QuoteSectionProps) {
  const [mode, setMode] = useState<FreightMode>('air');
  const [origin, setOrigin] = useState('Chennai (INMAA)');
  const [destination, setDestination] = useState('Colombo (LKCMB)');
  const [weight, setWeight] = useState('1,250 kg / 4.2 CBM');
  const [cargoType, setCargoType] = useState(
    preselectedService || 'Industrial Machinery & Precision Parts'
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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden bg-slate-50/70"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(14,165,233,0.08),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="font-mono text-xs tracking-[0.28em] text-sky-600 uppercase font-medium">
            03 // Instant Dispatch &amp; Estimation
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight">
            Request a{' '}
            <span className="bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
              Freight Quote
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Configure your shipment lane and receive a customs-ready rate sheet from our Chennai &amp; Colombo operations desk.
          </p>
        </motion.div>

        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          {/* Mode Selector Tabs */}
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
                  className={`relative px-5 py-2.5 rounded-full text-xs font-medium transition-colors flex items-center gap-2 ${
                    isSelected
                      ? 'text-white font-semibold'
                      : 'text-slate-700 bg-slate-100 border border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="quote-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-600 to-blue-700 shadow-[0_6px_18px_rgba(2,132,199,0.3)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="quote-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Origin Port / City
                  </label>
                  <select
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    <option>Chennai (INMAA)</option>
                    <option>Colombo (LKCMB)</option>
                    <option>Ennore / Kattupalli Port</option>
                    <option>Bengaluru ICD (INWFD)</option>
                    <option>Dubai Jebel Ali (AEDXB)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Destination Port / City
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    <option>Colombo (LKCMB)</option>
                    <option>Singapore (SGSIN)</option>
                    <option>Dubai Jebel Ali (AEDXB)</option>
                    <option>Rotterdam (NLRTM)</option>
                    <option>Los Angeles (USLAX)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Gross Weight / Volume
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Work Email or Phone
                  </label>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com or +91..."
                    required
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Cargo Commodity &amp; Special Handling (Crates / Lashing / Customs)
                  </label>
                  <input
                    type="text"
                    value={cargoType}
                    onChange={(e) => setCargoType(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                {/* Live Estimator Bar */}
                <div className="md:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-sky-50 border border-sky-200 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                      <Zap className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] text-sky-700 uppercase font-medium">
                        Estimated Corridor Window ({activeMode.label})
                      </div>
                      <div className="font-display text-base font-bold text-slate-900">
                        {origin} → {destination} • {activeMode.etaBase}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(2,132,199,0.3)] hover:brightness-110 transition-all flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Dispatch Quote Request</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="quote-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center space-y-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  Corridor Quote Logged
                </h3>
                <p className="max-w-md mx-auto text-sm text-slate-600">
                  Our Chennai Operations Desk ({COMPANY_INFO.phone}) has received your{' '}
                  <span className="text-sky-700 font-semibold">{activeMode.label}</span> request for{' '}
                  <span className="text-slate-950 font-semibold">
                    {origin} → {destination}
                  </span>
                  . Expect a customs-ready rate sheet shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-full border border-slate-300 px-5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:border-sky-400 transition-colors"
                >
                  Submit Another Lane
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
