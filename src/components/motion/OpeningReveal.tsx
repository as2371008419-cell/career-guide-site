import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, FileText, Layers, TrendingUp } from 'lucide-react';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const TOTAL_SEC = 14;

const PILLARS = [
  {
    icon: Layers,
    no: '01',
    title: '18 岗全链路百科',
    desc: '产研/增长/运营/变现，薪资劝退全透明',
    delay: 2.3,
  },
  {
    icon: Compass,
    no: '02',
    title: '30 秒智能测岗',
    desc: '5 题速配 / 30 题 MBTI，精准定位入行方向',
    delay: 4.5,
  },
  {
    icon: FileText,
    no: '03',
    title: '免费资料改简历',
    desc: '免登录下 3 份资料，STAR 改写告别已读不回',
    delay: 6.8,
  },
  {
    icon: TrendingUp,
    no: '04',
    title: '1v1 结果陪跑',
    desc: '¥699 实习零尾款 · 全职发薪再结尾款',
    delay: 9.1,
  },
];

/**
 * 一镜到底 14 秒电影级流畅开场动画：
 * 零轮播切屏、零定时器重渲染、零动态 blur 掉帧，全程仅使用 GPU transform / opacity / pathLength 连续流畅演绎
 */
export function OpeningReveal() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced || !visible) {
      setVisible(false);
      return;
    }

    const closeTimer = window.setTimeout(() => {
      setVisible(false);
    }, TOTAL_SEC * 1000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(closeTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReduced, visible]);

  if (prefersReduced) return null;

  const overlay = (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="职路指南开场介绍"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            transition: { duration: 0.55, ease: APPLE_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070910] text-white overflow-hidden px-4 py-5 sm:px-8 sm:py-8 select-none"
        >
          {/* 静态预设极光氛围底光（零每帧模糊重绘，丝滑 60/120fps） */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(0,113,227,0.45) 0%, rgba(37,99,235,0.18) 45%, transparent 72%)',
              }}
            />
            <div
              className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(99,102,241,0.42) 0%, rgba(56,189,248,0.16) 45%, transparent 72%)',
              }}
            />
          </div>

          {/* 极简顶栏 */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="relative z-10 max-w-4xl w-full mx-auto flex items-center justify-between gap-3"
          >
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#60A5FA] uppercase">
              PATHFINDER · 2026
            </span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="min-h-[44px] px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors active:scale-[0.97]"
            >
              <span>跳过开场 · 进入官网</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* 中央一镜到底叙事主舞台（画面只汇聚生长，不切屏不闪断） */}
          <div className="relative z-10 max-w-4xl w-full mx-auto flex-1 flex flex-col items-center justify-center py-2">
            {/* 1. 品牌棱镜 SVG Logo 自绘出场（0.0s） */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: APPLE_EASE }}
              className="mb-4 sm:mb-5"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#4F46E5] shadow-[0_12px_36px_rgba(0,113,227,0.55),inset_0_1px_1px_rgba(255,255,255,0.5)] flex items-center justify-center">
                <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
                  <motion.path
                    d="M6 24.5L13.5 17L17.5 20.5L25.5 9.5"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: APPLE_EASE }}
                  />
                  <motion.path
                    d="M19.5 9H26V15.5"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.7, ease: APPLE_EASE }}
                  />
                  <motion.circle
                    cx="9.5"
                    cy="9.5"
                    r="2.2"
                    fill="#93C5FD"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.55, ease: APPLE_EASE }}
                  />
                </svg>
              </div>
            </motion.div>

            {/* 2. 网站定位核心宣言（0.7s – 2.2s） */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: APPLE_EASE }}
              className="text-center space-y-2 sm:space-y-2.5 max-w-2xl"
            >
              <div className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                职路指南 PRO · 面向在读大学生与毕业 2 年内新人
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.18]">
                告别盲目海投，
                <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#A5B4FC] bg-clip-text text-transparent">
                  一站看懂行业真相并拿下 Offer。
                </span>
              </h2>
            </motion.div>

            {/* 3. 核心路径跃迁流光连线（1.9s – 2.8s） */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.0, delay: 1.6, ease: APPLE_EASE }}
              className="my-5 sm:my-7 h-[1.5px] w-full max-w-2xl origin-center bg-gradient-to-r from-transparent via-[#0071E3] to-transparent"
            />

            {/* 4. 四大核心功能按电影节奏依次优雅亮起（2.3s → 4.5s → 6.8s → 9.1s），全屏同台聚齐 */}
            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3.5">
              {PILLARS.map((item) => (
                <motion.div
                  key={item.no}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: item.delay, ease: APPLE_EASE }}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 sm:p-4 text-left space-y-1 sm:space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#0071E3]/25 text-[#60A5FA] flex items-center justify-center">
                      <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-[#60A5FA] tabular-nums">
                      {item.no}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white">{item.title}</div>
                  <p className="text-[11px] text-[#A1A1A6] leading-snug sm:leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* 5. 高潮收尾引导按钮（11.2s 浮现，随时也可点上面跳过进入） */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 11.2, ease: APPLE_EASE }}
              className="mt-5 sm:mt-7 flex flex-col items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="min-h-[44px] px-7 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 active:scale-[0.97] transition-transform"
              >
                <span>立即开启求职破局之旅</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* 底部 GPU 硬件加速 14s 平滑连续进度条（scaleX 一次性丝滑走完，绝不触发 React 重渲染） */}
          <div className="relative z-10 max-w-md w-full mx-auto space-y-2">
            <div className="h-[2.5px] w-full rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: TOTAL_SEC, ease: 'linear' }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0071E3] via-[#38BDF8] to-[#818CF8]"
              />
            </div>
            <p className="text-center text-[10px] text-white/45 tracking-wide">
              14 秒概览 · 可随时点击右上角立即进入网站
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(overlay, document.body);
}
