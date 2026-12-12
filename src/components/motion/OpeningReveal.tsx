import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  FileText,
  FolderDown,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const TOTAL_DURATION_MS = 15000;

interface OpeningScene {
  id: string;
  stepNo: string;
  tabLabel: string;
  startMs: number;
  endMs: number;
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
}

const SCENES: OpeningScene[] = [
  {
    id: 'scene-positioning',
    stepNo: '01',
    tabLabel: '网站定位',
    startMs: 0,
    endMs: 3750,
    eyebrow: '职路指南 PRO · 面向在读大学生 & 毕业 2 年内新人',
    titleLine1: '别再用流水账简历瞎海投，',
    titleHighlight: '先看清行业真相，再精准拿下 Offer。',
    description:
      '打破校招与转行信息差的一站式实战平台：从看懂岗位、测出方向、改好简历到 1v1 陪跑上岸。',
  },
  {
    id: 'scene-roles-quiz',
    stepNo: '02',
    tabLabel: '看岗与测岗',
    startMs: 3750,
    endMs: 7500,
    eyebrow: '核心功能 01 · 全链路岗位百科 × 30 秒智能匹配',
    titleLine1: '按「产研→增长→运营→变现」',
    titleHighlight: '看透 18 岗真相，30 秒算出你的高薪切口。',
    description:
      '拆解每天具体做什么、一二线真实薪资与劝退坑点；支持 5 题极速推荐与 30 题深度 MBTI 测岗。',
  },
  {
    id: 'scene-resume-resources',
    stepNo: '03',
    tabLabel: '资料与改简历',
    startMs: 7500,
    endMs: 11250,
    eyebrow: '核心功能 02 · 免费求职资源 × STAR 简历重构',
    titleLine1: '免登录直下 3 份实战资料包，',
    titleHighlight: '把校内打杂经历改写为约面利器。',
    description:
      '直接下载通用面试前 30 题 PDF、单栏简历模板与复盘表；看双非零实习真实简历 Before & After 改造逻辑。',
  },
  {
    id: 'scene-coaching',
    stepNo: '04',
    tabLabel: '陪跑拿结果',
    startMs: 11250,
    endMs: 15000,
    eyebrow: '核心功能 03 · 零套路陪跑体系与内推通道',
    titleLine1: '在读 ¥699 拿实习，',
    titleHighlight: '全职 4 大高薪垂类发首月工资再结尾款。',
    description:
      '聚焦海外投放、海外达人媒介、电商运营、商务销售：简历精修、定制押题、模拟复盘到谈薪全闭环。',
  },
];

/**
 * 15 秒电影级四幕叙事开场动画：
 * 系统讲清网站定位（面向谁 / 解决什么问题）与 4 大核心功能，支持底部点选切换与右上随时跳过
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
    }, 80);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [prefersReduced, visible]);

  const jumpToScene = (startMs: number) => {
    startTimeRef.current = performance.now() - startMs;
    setElapsedMs(startMs);
  };

  if (prefersReduced) return null;

  const sceneIdx = Math.min(
    SCENES.length - 1,
    Math.max(0, Math.floor((elapsedMs / TOTAL_DURATION_MS) * SCENES.length))
  );
  const currentScene = SCENES[sceneIdx];
  const progressPct = Math.min(100, (elapsedMs / TOTAL_DURATION_MS) * 100);
  const remainingSec = Math.max(1, Math.ceil((TOTAL_DURATION_MS - elapsedMs) / 1000));

  const overlay = (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="职路指南网站定位与功能介绍开场"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            filter: 'blur(10px)',
            transition: { duration: 0.5, ease: APPLE_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#090B12] text-white overflow-hidden px-4 py-5 sm:px-8 sm:py-8"
        >
          {/* 背景深空极光氛围光球 */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.35, 0.5, 0.35],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#0071E3]/35 blur-[120px]"
            />
            <motion.div
              animate={{
                scale: [1.05, 0.95, 1.05],
                opacity: [0.25, 0.42, 0.25],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-24 -right-20 w-[440px] h-[440px] rounded-full bg-[#4F46E5]/35 blur-[120px]"
            />
          </div>

          {/* 顶栏：左侧定制 Logo 图标 + 右侧 15 秒倒计时 & 随时跳过按钮 */}
          <div className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#4F46E5] shadow-[0_6px_20px_rgba(0,113,227,0.5)] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" aria-hidden="true">
                  <motion.path
                    d="M6 24.5L13.5 17L17.5 20.5L25.5 9.5"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, ease: APPLE_EASE }}
                  />
                  <motion.path
                    d="M19.5 9H26V15.5"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.4, ease: APPLE_EASE }}
                  />
                  <circle cx="9.5" cy="9.5" r="2.2" fill="#93C5FD" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm sm:text-base font-semibold tracking-tight">
                    职路指南
                  </span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/15 text-[#60A5FA] uppercase">
                    PRO
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#A1A1A6] truncate">
                  2026 互联网求职实战领航
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="min-h-[44px] px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-medium text-white inline-flex items-center gap-1.5 transition-all active:scale-[0.98] shrink-0"
            >
              <span>跳过导览</span>
              <span className="text-[11px] text-[#60A5FA] tabular-nums">({remainingSec}s)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 中央核心四幕动态演播舞台 */}
          <div className="relative z-10 max-w-5xl w-full mx-auto flex-1 flex items-center py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                transition={{ duration: 0.42, ease: APPLE_EASE }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
              >
                {/* 左侧：清晰讲透该幕定位与功能文案 */}
                <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-semibold text-[#60A5FA]">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{currentScene.eyebrow}</span>
                  </div>

                  <h2 className="text-2xl sm:text-[38px] lg:text-[42px] font-semibold tracking-tight leading-[1.18]">
                    {currentScene.titleLine1}
                    <span className="block mt-1 bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#A5B4FC] bg-clip-text text-transparent">
                      {currentScene.titleHighlight}
                    </span>
                  </h2>

                  <p className="text-xs sm:text-base text-[#D2D2D7] leading-relaxed max-w-xl">
                    {currentScene.description}
                  </p>
                </div>

                {/* 右侧：随幕切换的高辨识度视觉画板 */}
                <div className="lg:col-span-5">
                  {sceneIdx === 0 && (
                    <div className="rounded-[26px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 space-y-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between text-xs text-[#A1A1A6]">
                        <span>网站四大核心模块</span>
                        <span className="text-[#60A5FA] font-semibold">纯干货 · 零门槛</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        {[
                          { icon: Layers, title: '18 岗百科', sub: '日常 / 薪资 / 劝退' },
                          { icon: Compass, title: '30 秒测岗', sub: '5 题速配 & MBTI' },
                          { icon: FolderDown, title: '免费资源', sub: 'PDF 题库 & 简历表' },
                          { icon: TrendingUp, title: '1v1 陪跑', sub: '改简历 / 模拟 / 内推' },
                        ].map((m) => (
                          <div
                            key={m.title}
                            className="rounded-2xl bg-black/30 border border-white/10 p-3.5 space-y-1.5"
                          >
                            <m.icon className="w-4 h-4 text-[#60A5FA]" />
                            <div className="font-semibold text-white">{m.title}</div>
                            <div className="text-[11px] text-[#A1A1A6]">{m.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sceneIdx === 1 && (
                    <div className="rounded-[26px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 space-y-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#60A5FA]">
                          01 产研 → 02 增长 → 03 运营 → 04 变现
                        </span>
                        <span className="text-xs font-bold text-emerald-400 tabular-nums">
                          匹配度 94%
                        </span>
                      </div>
                      <div className="space-y-2 text-xs">
                        {[
                          { name: '海外投放（UA）', tag: '一线 10k–16k', bar: '92%' },
                          { name: '海外达人媒介运营', tag: '一线 9k–15k', bar: '88%' },
                          { name: '电商运营 & 商务 BD', tag: '高提成高天花板', bar: '85%' },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="rounded-xl bg-black/30 border border-white/10 p-3 space-y-1.5"
                          >
                            <div className="flex justify-between font-semibold">
                              <span>{row.name}</span>
                              <span className="text-[#60A5FA] tabular-nums">{row.tag}</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                initial={{ width: '0%' }}
                                animate={{ width: row.bar }}
                                transition={{ duration: 0.7, ease: APPLE_EASE }}
                                className="h-full rounded-full bg-gradient-to-r from-[#0071E3] to-[#34D399]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sceneIdx === 2 && (
                    <div className="rounded-[26px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 space-y-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#60A5FA] inline-flex items-center gap-1.5">
                          <FileText className="w-4 h-4" />
                          STAR 量化前后改写实景
                        </span>
                        <span className="text-[#A1A1A6]">约面率显著提升</span>
                      </div>
                      <div className="rounded-xl bg-black/35 border border-rose-400/25 p-3 text-xs text-[#A1A1A6] line-through">
                        改前：“负责学院公众号推文排版，完成日常活动统计，获老师好评。”
                      </div>
                      <div className="rounded-xl bg-[#0071E3]/25 border border-[#60A5FA]/40 p-3 text-xs text-white leading-relaxed">
                        改后：“独立拆解 25+ 出海工具素材钩子，点击率 3.2%→6.8%，获 4 场终面 Offer。”
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-[10px] text-center">
                        {['面试前30题 PDF', '单栏简历 PDF', '复盘表 CSV'].map((item) => (
                          <div
                            key={item}
                            className="rounded-lg bg-white/10 py-1.5 px-1 text-[#E2E8F0] font-medium truncate"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sceneIdx === 3 && (
                    <div className="rounded-[26px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 space-y-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-emerald-400 inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" />
                          透明收费 · 陪你拿真结果
                        </span>
                        <span className="text-[#A1A1A6]">马上进入首页</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        <div className="rounded-2xl bg-black/30 border border-white/10 p-3.5 space-y-1">
                          <span className="text-[10px] text-[#60A5FA] font-semibold">在读生实习</span>
                          <div className="text-lg font-bold">¥699 一口价</div>
                          <p className="text-[10px] text-[#A1A1A6]">0尾款 · 秋招抵定金</p>
                        </div>
                        <div className="rounded-2xl bg-[#0071E3]/25 border border-[#60A5FA]/40 p-3.5 space-y-1">
                          <span className="text-[10px] text-white font-semibold">全职 4 岗陪跑</span>
                          <div className="text-lg font-bold text-[#60A5FA]">¥699 + 30%</div>
                          <p className="text-[10px] text-[#E2E8F0]">发首月薪后再结清</p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white/[0.06] px-3 py-2 text-[11px] text-[#D2D2D7] text-center">
                        简历精修 ¥99.9 起 · 加微信即可免费领取试读资料
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 底栏：15 秒连续进度条 + 4 幕进度指示器 */}
          <div className="relative z-10 max-w-5xl w-full mx-auto space-y-3">
            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0071E3] via-[#38BDF8] to-[#818CF8] transition-[width] duration-100 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
              {SCENES.map((s, idx) => {
                const active = idx === sceneIdx;
                const passed = idx < sceneIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToScene(s.startMs)}
                    className={`min-h-[42px] rounded-xl px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-medium border transition-colors flex items-center justify-between gap-1 text-left ${
                      active
                        ? 'bg-white/15 border-[#60A5FA]/60 text-white'
                        : passed
                          ? 'bg-white/[0.06] border-white/10 text-[#A1A1A6] hover:text-white'
                          : 'bg-transparent border-white/10 text-[#86868B] hover:text-white'
                    }`}
                  >
                    <span className="truncate">
                      <span className={active ? 'text-[#60A5FA] mr-1 font-semibold' : 'mr-1'}>
                        {s.stepNo}
                      </span>
                      {s.tabLabel}
                    </span>
                    {active && (
                      <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse shrink-0" />
                    )}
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
