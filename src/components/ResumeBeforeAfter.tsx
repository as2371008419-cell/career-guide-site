import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { RESUME_CASES } from '../data/coaching';

interface ResumeBeforeAfterProps {
  onOpenWeChat?: (source?: string, keyword?: string) => void;
}

export function ResumeBeforeAfter({ onOpenWeChat }: ResumeBeforeAfterProps) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after');

  const currentCase = RESUME_CASES[activeCaseIdx];

  return (
    <div className="bg-white rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
      {/* 案例切换横向胶囊 */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-black/5">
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
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {c.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 学员背景摘要 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#6E6E73]">{currentCase.studentBg}</span>
          <span className="text-xs font-semibold text-[#0071E3] bg-[#0071E3]/[0.08] px-3 py-1 rounded-full">
            {currentCase.resultBadge}
          </span>
        </div>
        <p className="text-base font-semibold text-[#1D1D1F] mt-1.5">
          目标岗位：{currentCase.targetRole}
        </p>
        <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
          {currentCase.summary}
        </p>
      </div>

      {/* iOS Segmented Control 丝滑分段控制器 */}
      <div className="px-5 sm:px-6 pt-4">
        <div className="relative grid grid-cols-2 p-1 bg-[#F5F5F7] rounded-full">
          <button
            type="button"
            onClick={() => setViewMode('before')}
            className={`min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              viewMode === 'before'
                ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            修改前 · 原简历痛点
          </button>
          <button
            type="button"
            onClick={() => setViewMode('after')}
            className={`min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              viewMode === 'after'
                ? 'bg-white text-[#0071E3] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            修改后 · STAR 量化版
          </button>
        </div>
      </div>

      {/* 对比展示区 */}
      <div className="p-5 sm:p-6">
        {viewMode === 'before' ? (
          <div className="space-y-3">
            {currentCase.beforeBullets.map((item, idx) => (
              <div key={idx} className="rounded-2xl bg-[#F5F5F7] p-4 space-y-2">
                <p className="text-sm text-[#6E6E73] leading-relaxed line-through decoration-black/25">
                  “{item.text}”
                </p>
                <p className="text-xs text-[#1D1D1F] bg-white rounded-xl p-3 leading-relaxed">
                  <span className="font-semibold text-[#86868B] mr-1">痛点诊断：</span>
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
                className="rounded-2xl bg-[#F5F5F7] p-4 text-sm text-[#1D1D1F] leading-relaxed"
              >
                <span className="font-semibold text-[#0071E3]">{item.tag}</span>
                <span>{item.text}</span>
                <span className="bg-[#0071E3]/[0.1] text-[#1D1D1F] font-semibold px-1.5 py-0.5 rounded-md">
                  {item.highlight}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 导师极简批注 */}
        <div className="mt-4 rounded-2xl bg-[#F5F5F7]/70 px-4 py-3.5 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
          <span className="font-semibold text-[#1D1D1F]">重构思路：</span>
          {currentCase.mentorTakeaway}
        </div>

        {onOpenWeChat && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(`简历精修咨询（参考案例：${currentCase.tabLabel}）`, '【简历精修】')
              }
              className="w-full sm:w-auto min-h-[44px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
            >
              预约 ¥99.9 简历深度精修
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
