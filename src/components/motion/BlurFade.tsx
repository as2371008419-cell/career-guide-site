import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function BlurFade({
  children,
  className = '',
  delay = 0,
  duration = 0.42,
  yOffset = 12,
  inView = true,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenState = {
    opacity: 0,
    y: yOffset,
    filter: 'blur(6px)',
  };

  const visibleState = {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  };

  if (!inView) {
    return (
      <motion.div
        initial={hiddenState}
        animate={visibleState}
        transition={{ duration, delay, ease: APPLE_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
