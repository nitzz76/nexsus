import { AnimatePresence, motion } from 'framer-motion';
import { UplinkLoader } from '@designcodeio/threeui';

interface SectionTransitionCurtainProps {
  isBooting: boolean;
  transitionLabel: string | null;
}

export function SectionTransitionCurtain({
  isBooting,
  transitionLabel,
}: SectionTransitionCurtainProps) {
  return (
    <>
      {/* Initial Brand Loader */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            key="boot-curtain"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.02,
              filter: 'blur(10px)',
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          >
            <div className="relative w-52 h-52 rounded-full overflow-hidden border border-slate-200 bg-[#0B1F3A] shadow-[0_20px_60px_rgba(11,31,58,0.16)]">
              <UplinkLoader className="w-full h-full" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-6 text-center"
            >
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#0369A1] uppercase font-medium">
                Nexus Logistics &amp; Export Pvt Ltd
              </p>
              <p className="mt-1.5 font-display text-base font-semibold text-[#0B1F3A] tracking-tight">
                Chennai • Colombo • Global Trade
              </p>
            </motion.div>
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
              opacity: [0, 0.94, 0],
              clipPath: [
                'circle(0% at 50% 50%)',
                'circle(120% at 50% 50%)',
                'circle(150% at 50% 50%)',
              ],
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-gradient-to-br from-white/95 via-slate-50/92 to-sky-50/95 backdrop-blur-md"
          >
            <span className="font-mono text-xs tracking-[0.32em] text-[#0B1F3A] uppercase font-medium">
              {transitionLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
