import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 极简克制的开幕视效动画：首次挂载时约 0.8s 柔和光脉揭幕，随后自动退场，不阻塞交互
 */
export function OpeningReveal() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 820);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16, transition: { duration: 0.42, ease: APPLE_EASE } }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F5F7]/96 backdrop-blur-2xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.44, ease: APPLE_EASE }}
            className="text-center space-y-3 px-6"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#0071E3] uppercase">
              2026 CAREER GUIDE
            </div>
            <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]">
              职路指南<span className="text-[#6E6E73]"> · 看清方向再出发</span>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: APPLE_EASE }}
              className="mx-auto h-[2px] w-40 origin-center rounded-full bg-gradient-to-r from-transparent via-[#0071E3] to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
