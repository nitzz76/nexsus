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
      {/* Initial ThreeUI Uplink Boot Sequence */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            key="boot-curtain"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.03,
              filter: 'blur(12px)',
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          >
            <div className="relative w-64 h-64 rounded-full overflow-hidden border border-sky-500/20 bg-slate-950 shadow-[0_20px_70px_rgba(14,165,233,0.18)]">
              <UplinkLoader className="w-full h-full" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-6 text-center"
            >
              <p className="font-mono text-xs tracking-[0.35em] text-sky-600 uppercase">
                Nexus Global Uplink
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-slate-900 tracking-wide">
                INMAA • LKCMB • 120+ Ports
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Radial White-Glass Sweep for Navigation Transitions */}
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
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-gradient-to-br from-white/95 via-sky-50/90 to-slate-100/95 backdrop-blur-md"
          >
            <span className="font-mono text-xs tracking-[0.4em] text-sky-700 uppercase">
              {transitionLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
