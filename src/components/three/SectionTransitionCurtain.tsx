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
      {/* Framo Clean Studio Boot Curtain */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            key="boot-curtain"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -12,
              transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          >
            <div className="relative w-48 h-48 rounded-full overflow-hidden border border-zinc-200 bg-[#111113] shadow-lg">
              <UplinkLoader className="w-full h-full" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="mt-6 text-center"
            >
              <p className="font-mono text-[11px] tracking-[0.26em] text-zinc-500 uppercase">
                Nexus Logistics &amp; Export Pvt Ltd
              </p>
              <p className="mt-1.5 font-display text-base font-semibold text-[#111113]">
                Chennai • Colombo • Global Trade
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Framo Radial Framed Sweep */}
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
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-white/95 backdrop-blur-md"
          >
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#111113] uppercase font-medium px-4 py-1.5 rounded-full border border-zinc-200 bg-[#f7f7f8]">
              {transitionLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
