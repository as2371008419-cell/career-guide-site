import { useState } from 'react';
import { AlertCircle, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { RESUME_CASES } from '../data/coaching';

interface ResumeBeforeAfterProps {
  onOpenWeChat?: (source?: string) => void;
}

export function ResumeBeforeAfter({ onOpenWeChat }: ResumeBeforeAfterProps) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after');

  const currentCase = RESUME_CASES[activeCaseIdx];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* 案例切换 Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 p-2.5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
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
                className={`shrink-0 min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? 'bg-[#1E40AF] text-white border-[#1E40AF] shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#1E40AF]'
                }`}
              >
                {c.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 学员背景摘要 */}
      <div className="p-4 sm:p-5 border-b border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
            {currentCase.studentBg}
          </span>
          <span className="text-xs font-bold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-md">
            {currentCase.resultBadge}
          </span>
        </div>
        <p className="text-sm font-bold text-slate-900">目标岗位：{currentCase.targetRole}</p>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{currentCase.summary}</p>
      </div>

      {/* 手机端一键切换：修改前 vs 修改后 */}
      <div className="px-4 sm:px-5 pt-4">
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('before')}
            className={`min-h-[44px] rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'before'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            修改前（原简历痛点）
          </button>
          <button
            type="button"
            onClick={() => setViewMode('after')}
            className={`min-h-[44px] rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'after'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            修改后（STAR 量化版）
          </button>
        </div>
      </div>

      {/* 对比展示区 */}
      <div className="p-4 sm:p-5">
        {viewMode === 'before' ? (
          <div className="space-y-3">
            {currentCase.beforeBullets.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3.5 space-y-2"
              >
                <p className="text-sm text-slate-800 leading-relaxed line-through decoration-rose-400/70">
                  “{item.text}”
                </p>
                <div className="flex items-start gap-1.5 text-xs text-rose-700 bg-white/80 rounded-lg p-2.5 border border-rose-100">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>
                    <strong>痛点诊断：</strong>
                    {item.issue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {currentCase.afterBullets.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-3.5 text-sm text-slate-800 leading-relaxed"
              >
                <span className="font-bold text-[#1E40AF]">{item.tag}</span>
                <span>{item.text}</span>
                <span className="bg-emerald-100/90 text-emerald-950 font-semibold px-1 rounded">
                  {item.highlight}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 导师批注思路 */}
        <div className="mt-4 rounded-xl bg-blue-50/80 border border-blue-100 p-3.5 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#1E40AF]">我的修改思路：</strong>
            {currentCase.mentorTakeaway}
          </p>
        </div>

        {onOpenWeChat && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => onOpenWeChat(`简历精修咨询（参考案例：${currentCase.tabLabel}）`)}
              className="w-full sm:w-auto min-h-[44px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              想让你的简历也这样重构？预约 ¥99.9 精修
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
