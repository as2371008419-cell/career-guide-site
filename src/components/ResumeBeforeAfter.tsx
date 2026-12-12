import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { RESUME_CASES } from '../data/coaching';
import { SpotlightCard } from './motion/SpotlightCard';

interface ResumeBeforeAfterProps {
  onOpenWeChat?: (source?: string, keyword?: string) => void;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function ResumeBeforeAfter({ onOpenWeChat }: ResumeBeforeAfterProps) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after');
  const prefersReduced = useReducedMotion();

  const currentCase = RESUME_CASES[activeCaseIdx];

  return (
    <SpotlightCard className="card-3d-dark text-white rounded-[28px] overflow-hidden">
      {/* 案例切换横向胶囊 */}
      <div className="relative z-10 px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-white/10">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {RESUME_CASES.map((c, idx) => {
            const active = idx === activeCaseIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setViewMode('after');
                }}
                className={`shrink-0 min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-white text-[#1D1D1F] shadow-[0_4px_14px_rgba(255,255,255,0.2)]'
                    : 'bg-white/10 text-[#A1A1A6] hover:text-white'
                }`}
              >
                {c.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 学员背景摘要 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#A1A1A6]">{currentCase.studentBg}</span>
          <span className="text-xs font-semibold text-white bg-[#0071E3] px-3 py-1 rounded-full">
            {currentCase.resultBadge}
          </span>
        </div>
        <p className="text-base sm:text-lg font-semibold text-white mt-2">
          目标岗位：{currentCase.targetRole}
        </p>
        <p className="text-xs sm:text-sm text-[#A1A1A6] mt-1 leading-relaxed">
          {currentCase.summary}
        </p>
      </div>

      {/* iOS Segmented Control 丝滑分段控制器 */}
      <div className="relative z-10 px-5 sm:px-7 pt-4">
        <div className="grid grid-cols-2 p-1 bg-white/10 border border-white/10 rounded-full gap-1">
          <button
            type="button"
            onClick={() => setViewMode('before')}
            className={`min-h-[44px] px-2 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              viewMode === 'before'
                ? 'bg-white text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.25)]'
                : 'text-[#A1A1A6] hover:text-white'
            }`}
          >
            修改前 · 原简历痛点
          </button>
          <button
            type="button"
            onClick={() => setViewMode('after')}
            className={`min-h-[44px] px-2 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              viewMode === 'after'
                ? 'bg-[#0071E3] text-white shadow-[0_4px_14px_rgba(0,113,227,0.45)]'
                : 'text-[#A1A1A6] hover:text-white'
            }`}
          >
            修改后 · STAR 量化版
          </button>
        </div>
      </div>

      {/* 对比展示区（AnimatePresence 轻柔和切换） */}
      <div className="relative z-10 p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentCase.id}-${viewMode}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
          >
            {viewMode === 'before' ? (
              <div className="space-y-3">
                {currentCase.beforeBullets.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/[0.07] border border-white/10 p-4 space-y-2"
                  >
                    <p className="text-sm text-[#A1A1A6] leading-relaxed line-through decoration-white/30">
                      “{item.text}”
                    </p>
                    <p className="text-xs text-[#F5F5F7] bg-black/30 rounded-xl p-3 leading-relaxed">
                      <span className="font-semibold text-rose-400 mr-1">痛点诊断：</span>
                      {item.issue}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {currentCase.afterBullets.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/[0.09] border border-white/15 p-4 text-sm text-[#F5F5F7] leading-relaxed"
                  >
                    <span className="font-semibold text-[#2997FF]">{item.tag}</span>
                    <span>{item.text}</span>
                    <span className="bg-[#0071E3]/30 text-white font-semibold px-1.5 py-0.5 rounded-md">
                      {item.highlight}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* 导师极简批注 */}
        <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3.5 text-xs sm:text-sm text-[#D2D2D7] leading-relaxed">
          <span className="font-semibold text-[#2997FF]">重构思路：</span>
          {currentCase.mentorTakeaway}
        </div>

        {onOpenWeChat && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(`简历精修咨询（参考案例：${currentCase.tabLabel}）`, '【简历精修】')
              }
              className="w-full sm:w-auto min-h-[46px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-1 transition-all"
            >
              预约 ¥99.9 简历深度精修
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
