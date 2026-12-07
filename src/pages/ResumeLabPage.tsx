import { useState } from 'react';
import { Check, AlertCircle, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { RESUME_HEALTH_CHECKS, RESUME_OPTIMIZATION_SOP } from '../data/coaching';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { Resume3DShowcase } from '../components/Resume3DShowcase';

interface ResumeLabPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function ResumeLabPage({ onOpenWeChat }: ResumeLabPageProps) {
  const [checkedIssues, setCheckedIssues] = useState<string[]>(['rh-3', 'rh-5']);

  const toggleIssue = (id: string) => {
    setCheckedIssues((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalDeduct = RESUME_HEALTH_CHECKS.reduce(
    (acc, item) => (checkedIssues.includes(item.id) ? acc + item.deduct : acc),
    0
  );
  const score = Math.max(0, 100 - totalDeduct);

  const scoreVerdict =
    score >= 85
      ? {
          label: '状态不错 · 细节微调即可冲刺高薪面邀',
          advice: '你的简历底座较扎实，建议对照目标岗位 JD 再打磨 1–2 个量化指标并附带专属 Demo。',
        }
      : score >= 60
        ? {
            label: '中等风险 · 大概率停留在“已读不回”边缘',
            advice: '目前存在明显业务关键词缺失或量化不足问题，强烈建议用 STAR 法则逐字重构一次再大面积投递。',
          }
        : {
            label: '高危预警 · 海投 100 份也很难过 HR 初筛',
            advice: '别再继续盲目海投消耗优质公司冷却期了！立刻停下来重构简历 + 补 1 份实操 Demo，约面率能提升 3–5 倍。',
          };

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 头部双色大标题 */}
      <section className="pt-2 space-y-6">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          简历优化实验室。
          <span className="text-[#6E6E73]">
            3D 动态演示简历重构前后效果，再做 10 项 HR 初筛体检打分。
          </span>
        </h1>

        {/* 3D 悬浮简历建模动态对比舞台 */}
        <Resume3DShowcase onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 模块 1：10 项 HR 筛查红线体检打分器（拉日活 + 激发精修转化） */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 card-3d-light rounded-[28px] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <p className="text-xs font-semibold text-[#0071E3]">交互式简历自测</p>
              <h2 className="text-lg sm:text-xl font-semibold text-[#1D1D1F] mt-0.5">
                勾选你当前简历中存在的痛点（点击切换）
              </h2>
            </div>
            {checkedIssues.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIssues([])}
                className="shrink-0 min-h-[40px] px-3 rounded-full text-xs font-medium text-[#6E6E73] hover:bg-[#F5F5F7] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                清空
              </button>
            )}
          </div>

          <div className="divide-y divide-black/5">
            {RESUME_HEALTH_CHECKS.map((item) => {
              const hit = checkedIssues.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleIssue(item.id)}
                  className="w-full text-left py-3.5 flex items-start gap-3 min-h-[48px] group"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      hit
                        ? 'bg-[#1D1D1F] text-white'
                        : 'border-2 border-[#C7C7CC] group-hover:border-[#0071E3]'
                    }`}
                  >
                    {hit && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-xs sm:text-sm font-medium leading-snug ${
                          hit ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold text-[#86868B] tabular-nums">
                        -{item.deduct}分
                      </span>
                    </div>
                    {hit && (
                      <p className="mt-1.5 text-xs text-[#0071E3] bg-[#0071E3]/[0.06] rounded-xl px-3 py-2 leading-relaxed">
                        改进建议：{item.fixTip}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 右侧实时诊断结果卡（吸顶） */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 card-3d-dark text-white rounded-[28px] p-6 sm:p-7 space-y-5">
          <div>
            <span className="text-xs font-semibold text-[#2997FF]">HR 初筛通过力实时评分</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight tabular-nums">{score}</span>
              <span className="text-sm text-[#86868B]">/ 100 分</span>
            </div>
            <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2997FF] rounded-full transition-all duration-300"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white/[0.08] p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
              <AlertCircle className="w-4 h-4 text-[#2997FF] shrink-0" />
              <span>{scoreVerdict.label}</span>
            </div>
            <p className="text-xs text-[#A1A1A6] leading-relaxed">{scoreVerdict.advice}</p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(`简历体检得分 ${score} 分-预约 ¥99.9 简历精修`, '【简历精修】')
              }
              className="w-full min-h-[48px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              预约 ¥99.9 1v1 简历深度精修
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(`简历体检得分 ${score} 分-免费领 Word 简历模板`, '【简历模板】')
              }
              className="w-full min-h-[44px] px-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
            >
              先加微免费领可编辑 Word 简历模板
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 模块 2：简历到底是怎么优化出来的？（4 步拆解 SOP） */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          1v1 简历精修是怎么做的。
          <span className="text-[#6E6E73]">拒绝套模板敷衍，严格按 4 步逐字重构。</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESUME_OPTIMIZATION_SOP.map((s) => (
            <div
              key={s.step}
              className="card-3d-light rounded-[24px] p-5 sm:p-6 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                STEP {s.step}
              </span>
              <h3 className="text-base font-semibold text-[#1D1D1F] mt-1.5 mb-2">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 模块 3：5 组跨岗位真实感 Before / After 深度对照 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          5 组多岗位简历改造实录。
          <span className="text-[#6E6E73]">
            涵盖双非零实习、跨专业、毕业转行、大三找实习与理工科课程作业。
          </span>
        </h2>
        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />
      </section>
    </div>
  );
}
