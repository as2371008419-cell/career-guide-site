import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Compass, Flame, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { NumberTicker } from './motion/NumberTicker';
import { SpotlightCard } from './motion/SpotlightCard';

interface HeroVisualStageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 首页首屏右侧视觉驾驶舱：
 * 用动态薪资跃迁曲线、悬浮微卡片与快捷入口，让页面一进门就有鲜活画面与可感知价值
 */
export function HeroVisualStage({ onOpenWeChat }: HeroVisualStageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative perspective-1200">
      {/* 右上角浮动高频认证微卡（仅 sm 以上宽屏悬浮，移动端收束在内部免遮挡） */}
      <div
        className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-pill shadow-[0_12px_28px_rgba(15,23,42,0.1)] absolute -top-4 -right-2 z-20 animate-float-chip"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-semibold text-[#1D1D1F] tabular-nums">
          双非零实习 · 2周拿 4 场面试
        </span>
      </div>

      {/* 主驾驶舱：深空苹果玻璃态 + Spotlight 桌面端冷蓝聚焦光晕 */}
      <SpotlightCard className="rounded-[30px] card-3d-dark text-white p-5 sm:p-6 space-y-5 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.45)]">
        {/* 顶部环境装饰光晕 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#0071E3]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-12 w-52 h-52 rounded-full bg-indigo-500/20 blur-3xl"
        />

        {/* 驾驶舱顶栏 */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#60A5FA]">
              <Flame className="w-3.5 h-3.5" />
              2026 求职效率引擎
            </span>
          </div>
          <span className="text-[11px] text-[#A1A1A6] bg-white/10 px-2.5 py-0.5 rounded-full tabular-nums">
            覆盖 18 岗真实薪资
          </span>
        </div>

        {/* 核心数据仪表盘：面邀与起薪跃迁曲线 */}
        <div className="relative z-10 rounded-2xl bg-white/[0.06] border border-white/10 p-4 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] text-[#A1A1A6] block">精准选岗 + STAR 简历重构效果参考</span>
              <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                <span className="text-2xl sm:text-[28px] font-bold tracking-tight text-white tabular-nums whitespace-nowrap">
                  <NumberTicker value={11} suffix=".5k–16k+" />
                </span>
                <span className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-0.5 whitespace-nowrap shrink-0">
                  <TrendingUp className="w-3.5 h-3.5" />
                  一线新人起薪
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[10px] text-[#A1A1A6] block">核心垂类陪跑</span>
              <span className="text-xs font-semibold text-[#60A5FA]">入职发薪再结尾款</span>
            </div>
          </div>

          {/* SVG 跃迁对比曲线 */}
          <div className="relative h-20 w-full">
            <svg viewBox="0 0 320 76" className="w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="heroCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="55%" stopColor="#0071E3" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
                <linearGradient id="heroAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0071E3" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 网格参考线 */}
              <line x1="0" y1="60" x2="320" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <line x1="0" y1="30" x2="320" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

              {/* 传统海投低效参考虚线 */}
              <path
                d="M8 62 Q 95 60, 175 56 T 312 52"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* 面积渐变 */}
              <path
                d="M8 60 C 80 58, 130 42, 185 28 C 235 15, 275 12, 312 8 L 312 72 L 8 72 Z"
                fill="url(#heroAreaGrad)"
              />

              {/* 高光跃迁主曲线 */}
              <motion.path
                d="M8 60 C 80 58, 130 42, 185 28 C 235 15, 275 12, 312 8"
                fill="none"
                stroke="url(#heroCurveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.35, ease: APPLE_EASE }}
              />

              {/* 终点发光锚点 */}
              <circle cx="312" cy="8" r="4.5" fill="#34D399" />
              <circle cx="312" cy="8" r="9" fill="#34D399" fillOpacity="0.25" />
            </svg>
            <div className="flex justify-between text-[10px] text-[#86868B] pt-1">
              <span>流水账海投：已读不回</span>
              <span className="text-[#34D399] font-medium">STAR 重构 + 垂直投递：拿下 Offer</span>
            </div>
          </div>
        </div>

        {/* 3 枚直达功能视觉入口 */}
        <div className="relative z-10 grid grid-cols-1 gap-2">
          {[
            {
              no: '01',
              icon: Layers,
              title: '看懂 4 阶段 18 岗真相',
              tag: '避坑劝退',
              to: '/roles',
            },
            {
              no: '02',
              icon: Compass,
              title: '30 秒智能匹配高薪方向',
              tag: '5题 / MBTI',
              to: '/roles?tab=quiz',
            },
          ].map((item) => (
            <Link
              key={item.no}
              to={item.to}
              className="group rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-3 flex items-center justify-between gap-2 transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#0071E3]/25 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-[10px] text-[#A1A1A6]">含薪资区间与高频面试 10 题</div>
                </div>
              </div>
              <span className="shrink-0 text-[10px] font-semibold bg-white/10 text-[#60A5FA] px-2.5 py-1 rounded-full inline-flex items-center gap-0.5">
                {item.tag}
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </Link>
          ))}

          <button
            type="button"
            onClick={() => onOpenWeChat('首屏视觉舱-预约1v1咨询', '【求职咨询】')}
            className="w-full rounded-2xl bg-gradient-to-r from-[#0071E3]/30 to-[#4F46E5]/30 hover:from-[#0071E3]/40 hover:to-[#4F46E5]/40 border border-[#60A5FA]/30 p-3 flex items-center justify-between gap-2 transition-all active:scale-[0.98] text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-white/15 text-emerald-300 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-white truncate">
                  免费领 3 份资料 / 1v1 简历诊断
                </div>
                <div className="text-[10px] text-[#D2D2D7]">
                  支持 ¥99.9 精修 · ¥699 实习 · 发薪再付尾款
                </div>
              </div>
            </div>
            <span className="shrink-0 text-[11px] font-semibold bg-[#0071E3] text-white px-2.5 py-1 rounded-full">
              加微信 ›
            </span>
          </button>
        </div>
      </SpotlightCard>
    </div>
  );
}
