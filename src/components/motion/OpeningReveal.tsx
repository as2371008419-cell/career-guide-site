import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 仪式感开幕特效（约 1.15s）：
 * 深邃微光幕布 + 定制 SVG 跃迁轨迹逐笔绘制（pathLength 0->1）+ 双色主题字揭幕，不阻塞点击与滚动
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
    }, 1150);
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
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(10px)',
            transition: { duration: 0.45, ease: APPLE_EASE },
          }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D14] text-white overflow-hidden"
        >
          {/* 开幕深空极光光晕 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.1 }}
            transition={{ duration: 0.8, ease: APPLE_EASE }}
            className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#0071E3]/40 via-[#4F46E5]/30 to-[#38BDF8]/25 blur-[95px]"
          />

          <div className="relative z-10 flex flex-col items-center text-center px-6 space-y-5">
            {/* 品牌图标 SVG 轨迹逐笔绘制动画 */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.38, ease: APPLE_EASE }}
              className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#4F46E5] shadow-[0_12px_40px_rgba(0,113,227,0.6),inset_0_1px_1px_rgba(255,255,255,0.45)] flex items-center justify-center"
            >
              <svg viewBox="0 0 32 32" fill="none" className="w-10 h-10">
                <motion.path
                  d="M6 24.5L13.5 17L17.5 20.5L25.5 9.5"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: APPLE_EASE }}
                />
                <motion.path
                  d="M19.5 9H26V15.5"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: 0.42, ease: APPLE_EASE }}
                />
                <motion.circle
                  cx="9.5"
                  cy="9.5"
                  r="2.2"
                  fill="#93C5FD"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.25, delay: 0.35, ease: APPLE_EASE }}
                />
              </svg>
            </motion.div>

            {/* 品牌标语阶梯揭幕 */}
            <div className="space-y-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18, ease: APPLE_EASE }}
                className="text-[11px] font-semibold tracking-[0.28em] text-[#60A5FA] uppercase"
              >
                PATHFINDER · 2026 CAREER ENGINE
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, delay: 0.26, ease: APPLE_EASE }}
                className="text-2xl sm:text-4xl font-semibold tracking-tight"
              >
                职路指南
                <span className="bg-gradient-to-r from-[#60A5FA] to-[#A5B4FC] bg-clip-text text-transparent">
                  {' '}
                  · 破局拿 Offer
                </span>
              </motion.div>
            </div>

            {/* 极细光流进度线 */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0.4 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.12, ease: APPLE_EASE }}
              className="h-[2px] w-48 origin-center rounded-full bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
