import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Anchor } from 'lucide-react';

interface SectionTransitionCurtainProps {
  isBooting: boolean;
  transitionLabel: string | null;
}

export function SectionTransitionCurtain({
  isBooting,
  transitionLabel,
}: SectionTransitionCurtainProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isBooting) return;
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isBooting]);

  return (
    <>
      {/* Executive Framo Architectural Preloader */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            key="boot-curtain"
            initial={{ opacity: 1 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B111E] text-white px-6 sm:px-12 py-10 overflow-hidden"
          >
            {/* Subtle Architectural Grid Lines */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

            {/* Top Header Row */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0B111E]">
                  <Anchor className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs tracking-[0.22em] text-slate-300 uppercase">
                  Nexus Logistics &amp; Export
                </span>
              </div>
              <span className="font-mono text-xs text-slate-400">
                INMAA • LKCMB • GLOBAL
              </span>
            </div>

            {/* Center Animated Meridian & Brand Reveal */}
            <div className="relative z-10 mx-auto max-w-2xl w-full flex flex-col items-center text-center">
              {/* Precision Animated Globe Rings */}
              <div className="relative h-28 w-28 flex items-center justify-center mb-8">
                <motion.svg
                  viewBox="0 0 120 120"
                  className="w-full h-full"
                  initial={{ rotate: -20, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="rgba(56,189,248,0.25)"
                    strokeWidth="1"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.ellipse
                    cx="60"
                    cy="60"
                    rx="26"
                    ry="52"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.line
                    x1="8"
                    y1="60"
                    x2="112"
                    y2="60"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.85, delay: 0.15 }}
                  />
                </motion.svg>
                <span className="absolute h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_16px_#38bdf8]" />
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Connecting Global Trade Corridors
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-2.5 text-xs sm:text-sm text-slate-400 font-mono tracking-wider uppercase"
              >
                Air Freight • Ocean FCL/LCL • Customs Brokerage
              </motion.p>
            </div>

            {/* Bottom Progress Bar & Tabular Counter */}
            <div className="relative z-10 w-full max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-3">
                <span className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                  Initializing Freight Network
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-white">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
              <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-gradient-to-r from-sky-400 to-blue-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Radial Sweep for Navigation Transitions */}
      <AnimatePresence>
        {transitionLabel && (
          <motion.div
            key={transitionLabel}
            initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
            animate={{
              opacity: [0, 0.96, 0],
              clipPath: [
                'circle(0% at 50% 50%)',
                'circle(120% at 50% 50%)',
                'circle(150% at 50% 50%)',
              ],
            }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-white/95 backdrop-blur-md"
          >
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#111113] uppercase font-medium px-4 py-1.5 rounded-full border border-zinc-200 bg-[#f7f7f8]">
              {transitionLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
