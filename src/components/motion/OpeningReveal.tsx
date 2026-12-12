import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const TOTAL_DURATION_MS = 14000;

interface CinemaBeat {
  id: string;
  label: string;
  startMs: number;
  endMs: number;
  kicker: string;
  headline: string;
  accent: string;
  subline: string;
}

const BEATS: CinemaBeat[] = [
  {
    id: 'beat-brand',
    label: '定位',
    startMs: 0,
    endMs: 3200,
    kicker: '2026 CAREER ENGINE',
    headline: '职路指南 PRO',
    accent: '专为大学生与毕业 2 年内新人',
    subline: '告别信息差与盲目海投，一站看清互联网真实求职路径',
  },
  {
    id: 'beat-roles',
    label: '看岗测岗',
    startMs: 3200,
    endMs: 6800,
    kicker: 'STEP 01 · 全链路真相 + 智能匹配',
    headline: '18 岗全链路百科，',
    accent: '30 秒精准测出你的高薪适配岗。',
    subline: '产研 · 增长 · 运营 · 变现 —— 每天干什么、拿多少钱、有哪些坑一目了然',
  },
  {
    id: 'beat-resume',
    label: '资料改简历',
    startMs: 6800,
    endMs: 10400,
    kicker: 'STEP 02 · 免费资料 × STAR 简历重构',
    headline: '免登录直下 3 份资料包，',
    accent: '把校园流水账改成主管秒约面的战绩。',
    subline: '通用面试 30 题 PDF + 单栏高效简历参考 + 真实 Before & After 改造实录',
  },
  {
    id: 'beat-coaching',
    label: '陪跑上岸',
    startMs: 10400,
    endMs: 14000,
    kicker: 'STEP 03 · 零套路结果导向 1v1 陪跑',
    headline: '在读 ¥699 拿实习，',
    accent: '全职 4 岗发首月工资再结尾款。',
    subline: '聚焦海外投放 / 海外达人媒介 / 电商 / 商务 —— 改简历 · 模拟 · 谈薪 · 内推',
  },
];

/**
 * 14 秒酷炫轻量剧场级开场动画（参考上一版纯粹光影与自绘线条美学）：
 * 无沉重盒子边框，用呼吸极光 + 动态矢量路径 + 极简大字讲清定位与功能，支持点击圆点切换与随时跳过
 */
export function OpeningReveal() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [elapsedMs, setElapsedMs] = useState(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReduced || !visible) {
      setVisible(false);
      return;
    }

    startTimeRef.current = performance.now();
    const interval = window.setInterval(() => {
      const next = performance.now() - startTimeRef.current;
      if (next >= TOTAL_DURATION_MS) {
        setElapsedMs(TOTAL_DURATION_MS);
        setVisible(false);
        window.clearInterval(interval);
      } else {
        setElapsedMs(next);
      }
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReduced, visible]);

  const jumpToBeat = (startMs: number) => {
    startTimeRef.current = performance.now() - startMs;
    setElapsedMs(startMs);
  };

  if (prefersReduced) return null;

  let beatIdx = BEATS.findIndex((b) => elapsedMs >= b.startMs && elapsedMs < b.endMs);
  if (beatIdx === -1) beatIdx = BEATS.length - 1;
  const currentBeat = BEATS[beatIdx];
  const progressPct = Math.min(100, (elapsedMs / TOTAL_DURATION_MS) * 100);
  const remainingSec = Math.max(1, Math.ceil((TOTAL_DURATION_MS - elapsedMs) / 1000));

  const overlay = (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="职路指南开场动画"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(12px)',
            transition: { duration: 0.55, ease: APPLE_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070910] text-white overflow-hidden px-5 py-6 sm:px-10 sm:py-9 select-none"
        >
          {/* 动态深空流动极光背景（延续上一版最受好评的炫酷氛围） */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                x: [-30, 40, -20],
                y: [-20, 30, -10],
                scale: [1, 1.18, 0.96, 1],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[12%] left-[12%] w-[420px] sm:w-[560px] h-[420px] sm:h-[560px] rounded-full bg-gradient-to-tr from-[#0071E3]/40 via-[#3B82F6]/25 to-transparent blur-[110px]"
            />
            <motion.div
              animate={{
                x: [30, -40, 20],
                y: [20, -30, 15],
                scale: [1.05, 0.92, 1.15, 1.05],
              }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[10%] right-[10%] w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] rounded-full bg-gradient-to-bl from-[#6366F1]/35 via-[#38BDF8]/25 to-transparent blur-[115px]"
            />
            {/* 中心微脉冲星环 */}
            <motion.div
              animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.18, 0.38, 0.18] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[520px] h-[300px] sm:h-[520px] rounded-full border border-[#60A5FA]/15"
            />
          </div>

          {/* 极简顶栏：微小跳过入口，完全融入暗空背景 */}
          <div className="relative z-10 max-w-4xl w-full mx-auto flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-white/45 uppercase">
              PATHFINDER 2026
            </span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="min-h-[44px] px-4 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md text-xs font-medium text-white/90 inline-flex items-center gap-1.5 transition-all active:scale-[0.96]"
            >
              <span>跳过</span>
              <span className="text-[#60A5FA] tabular-nums">{remainingSec}s</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 中央剧场焦点：完全居中、轻盈生动、无笨重框体 */}
          <div className="relative z-10 max-w-3xl w-full mx-auto flex-1 flex flex-col items-center justify-center text-center px-2">
            {/* 上方随幕变换的动态矢量主视觉（第 1 幕 Logo、第 2 幕四节点链、第 3 幕跃迁曲线、第 4 幕结果双徽） */}
            <div className="h-24 sm:h-28 flex items-center justify-center mb-6 sm:mb-8">
              <AnimatePresence mode="wait">
                {beatIdx === 0 && (
                  <motion.div
                    key="v-brand"
                    initial={{ scale: 0.78, opacity: 0, filter: 'blur(8px)' }}
                    animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ scale: 1.08, opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: APPLE_EASE }}
                    className="relative"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[22px] sm:rounded-[26px] bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#4F46E5] shadow-[0_14px_45px_rgba(0,113,227,0.65),inset_0_1.5px_1.5px_rgba(255,255,255,0.5)] flex items-center justify-center">
                      <svg viewBox="0 0 32 32" fill="none" className="w-10 h-10 sm:w-12 sm:h-12">
                        <motion.path
                          d="M6 24.5L13.5 17L17.5 20.5L25.5 9.5"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.7, ease: APPLE_EASE }}
                        />
                        <motion.path
                          d="M19.5 9H26V15.5"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4, delay: 0.4, ease: APPLE_EASE }}
                        />
                        <motion.circle
                          cx="9.5"
                          cy="9.5"
                          r="2.2"
                          fill="#93C5FD"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.35, ease: APPLE_EASE }}
                        />
                      </svg>
                    </div>
                  </motion.div>
                )}

                {beatIdx === 1 && (
                  <motion.div
                    key="v-roles"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    {['产研', '增长', '运营', '变现'].map((node, i) => (
                      <motion.div
                        key={node}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.1, ease: APPLE_EASE }}
                        className="flex items-center gap-2 sm:gap-3"
                      >
                        <div className="px-3.5 sm:px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,113,227,0.28)]">
                          {node}
                        </div>
                        {i < 3 && (
                          <span className="w-3 sm:w-5 h-[1.5px] bg-gradient-to-r from-[#0071E3] to-[#60A5FA]" />
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {beatIdx === 2 && (
                  <motion.div
                    key="v-curve"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="w-64 sm:w-80 flex flex-col items-center gap-2"
                  >
                    <svg viewBox="0 0 240 54" className="w-full h-14 overflow-visible">
                      <defs>
                        <linearGradient id="introBeamLine" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#60A5FA" />
                          <stop offset="100%" stopColor="#34D399" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M10 44 Q 90 42, 230 38"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        fill="none"
                      />
                      <motion.path
                        d="M10 44 C 65 40, 120 26, 230 8"
                        stroke="url(#introBeamLine)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, ease: APPLE_EASE }}
                      />
                      <motion.circle
                        cx="230"
                        cy="8"
                        r="5"
                        fill="#34D399"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.65, duration: 0.25 }}
                      />
                    </svg>
                    <span className="text-[11px] font-semibold text-emerald-300 tracking-wide">
                      STAR 量化改写 + 免费资料包 → 约面率翻倍
                    </span>
                  </motion.div>
                )}

                {beatIdx === 3 && (
                  <motion.div
                    key="v-offer"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
                  >
                    <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-semibold text-white">
                      实习陪跑 <strong className="text-[#60A5FA] ml-1">¥699 一口价</strong>
                    </span>
                    <span className="px-4 py-2 rounded-full bg-[#0071E3]/30 border border-[#60A5FA]/50 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,113,227,0.45)]">
                      全职 4 岗 <strong className="text-emerald-300 ml-1">发薪再结 30%</strong>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 核心文字流畅溶入（大字直击要点，干脆利落） */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBeat.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                transition={{ duration: 0.42, ease: APPLE_EASE }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#60A5FA] uppercase">
                  {currentBeat.kicker}
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.2]">
                  {currentBeat.headline}
                  <span className="block mt-1 bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#C7D2FE] bg-clip-text text-transparent">
                    {currentBeat.accent}
                  </span>
                </h2>

                <p className="text-xs sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
                  {currentBeat.subline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 底部轻盈流光进度条 + 极简圆点文字切换（不呆板、绝无生硬方块感） */}
          <div className="relative z-10 max-w-md w-full mx-auto space-y-3.5">
            <div className="h-[2px] w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0071E3] via-[#38BDF8] to-[#818CF8] transition-[width] duration-75 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-1">
              {BEATS.map((b, idx) => {
                const active = idx === beatIdx;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => jumpToBeat(b.startMs)}
                    className={`min-h-[40px] px-2.5 rounded-full text-[11px] sm:text-xs font-medium inline-flex items-center gap-1.5 transition-all ${
                      active ? 'text-white bg-white/10' : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        active ? 'bg-[#60A5FA] scale-125' : 'bg-white/30'
                      }`}
                    />
                    <span>{b.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(overlay, document.body);
}
