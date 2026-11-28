import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles, Check, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS, calculateQuizResult } from '../data/quiz';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from '../components/RoleIcon';

interface QuizPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function QuizPage({ onOpenWeChat }: QuizPageProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const totalSteps = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[stepIdx];
  const progressPct = finished ? 100 : Math.round(((stepIdx + 1) / totalSteps) * 100);

  const handleSelectOption = (questionId: string, optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (stepIdx < totalSteps - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIdx(0);
    setFinished(false);
  };

  const result = finished ? calculateQuizResult(answers) : null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* 顶部标题与进度条 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0071E3] tracking-wide">
            30 秒岗位匹配 · HELP ME CHOOSE
          </span>
          <span className="text-xs font-medium text-[#86868B] tabular-nums">
            {finished ? '已完成匹配' : `第 ${stepIdx + 1} / ${totalSteps} 题`}
          </span>
        </div>

        {/* Apple 蓝极细进度条 */}
        <div className="h-1 bg-black/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0071E3] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 问答进行中：单屏一题，点击平滑进入下一题 */}
      {!finished && currentQ && (
        <div className="bg-white rounded-[28px] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6">
          <div>
            <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F] leading-snug">
              {currentQ.title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6E6E73]">{currentQ.subtitle}</p>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const selected = answers[currentQ.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={`w-full text-left rounded-[20px] p-4 sm:p-5 min-h-[60px] transition-all duration-200 flex items-center justify-between gap-3 group ${
                    selected
                      ? 'bg-[#0071E3]/[0.08] ring-2 ring-[#0071E3]'
                      : 'bg-[#F5F5F7] hover:bg-[#ECECF0]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                      {opt.label}
                    </div>
                    <div className="text-xs text-[#6E6E73] mt-1 leading-relaxed">
                      {opt.sublabel}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#86868B] group-hover:text-[#0071E3] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              );
            })}
          </div>

          {/* 底部返回上一题 */}
          <div className="pt-2 flex items-center justify-between">
            {stepIdx > 0 ? (
              <button
                type="button"
                onClick={() => setStepIdx((prev) => prev - 1)}
                className="min-h-[44px] px-3 -ml-3 rounded-full text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] inline-flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                上一题
              </button>
            ) : (
              <Link
                to="/"
                className="min-h-[44px] px-3 -ml-3 rounded-full text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] inline-flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                返回首页
              </Link>
            )}
            <span className="text-[11px] text-[#86868B]">纯前端计算 · 不收集个人隐私</span>
          </div>
        </div>
      )}

      {/* 匹配结果页 */}
      {finished && result && (
        <div className="space-y-6">
          <div className="flex items-end justify-between gap-3">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
              你的专属推荐结果。
              <span className="text-[#6E6E73]">基于你的 5 项偏好生成。</span>
            </h1>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 min-h-[44px] px-3.5 rounded-full bg-white text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.04)] inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              重测
            </button>
          </div>

          {/* 最匹配 Top 1 大卡片 */}
          <div
            className={`rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.08)] space-y-5 ${
              result.top1.isFeaturedCoaching
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#1D1D1F]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#0071E3] text-white px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                最匹配 Top 1{result.top1.isFeaturedCoaching ? ' · 主理人深耕可 1v1 陪跑' : ''}
              </span>
              <span
                className={`text-sm font-semibold tabular-nums ${
                  result.top1.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
                }`}
              >
                {result.top1.entrySalaryBadge}
              </span>
            </div>

            <div className="flex items-start gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  result.top1.isFeaturedCoaching
                    ? 'bg-white/10 text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                <RoleIcon name={result.top1.iconName} className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  {result.top1.name}
                </h2>
                <p
                  className={`mt-1 text-sm leading-relaxed ${
                    result.top1.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                  }`}
                >
                  {result.top1.tagline}
                </p>
              </div>
            </div>

            {/* 3 条个性化匹配理由 */}
            <div
              className={`rounded-2xl p-4 space-y-2.5 ${
                result.top1.isFeaturedCoaching ? 'bg-white/[0.08]' : 'bg-[#F5F5F7]'
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  result.top1.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#86868B]'
                }`}
              >
                为什么这个岗位最适合你
              </p>
              {result.reasons.map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed">
                  <Check
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      result.top1.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
                    }`}
                  />
                  <span>{r}</span>
                </div>
              ))}
            </div>

            {/* 城市起薪摘要 + 紧迫度行动建议 */}
            <div
              className={`text-xs leading-relaxed ${
                result.top1.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
              }`}
            >
              <span
                className={`font-semibold ${
                  result.top1.isFeaturedCoaching ? 'text-white' : 'text-[#1D1D1F]'
                }`}
              >
                一线 / 新一线参考起薪：
              </span>
              {result.top1.citySalaries[0].minK}k–{result.top1.citySalaries[0].maxK}k（一线） /{' '}
              {result.top1.citySalaries[1].minK}k–{result.top1.citySalaries[1].maxK}k（新一线）。
              {result.urgencyAdvice}
            </div>

            <Link
              to={`/role/${result.top1.slug}`}
              className="w-full min-h-[48px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              立即查看《{result.top1.name}》全景百科与面试 10 题
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 智能分流变现 CTA 卡片 */}
          {result.top1.isFeaturedCoaching ? (
            <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">主理人一线深耕方向</p>
                <h3 className="text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  「{result.top1.name}」支持 ¥99.9 简历精修与 1v1 垂类陪跑
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  该岗位正是我亲自在一线跑通的 4 大垂类方向之一。陪跑采用「定金 ¥699 + 入职发首月工资后结清首月月薪 30%」，帮你从选公司、做 Demo、改简历到模拟面试全程拿 Offer。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `岗位测一测命中：${result.top1.name}（1v1 陪跑）`,
                      `【${result.top1.shortName}陪跑】`
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
                >
                  咨询 1v1 垂类陪跑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`岗位测一测命中：${result.top1.name}（简历精修）`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  先预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">高效备考组合推荐</p>
                <h3 className="text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  领取全岗位求职知识包（{siteConfig.knowledgePackPrice}）+ ¥99.9 通用简历深度精修
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  覆盖全部 12 个互联网岗位深度资料、完整 100 道面试逐字稿与可编辑 Word 简历合集；若正在投递已读不回，建议直接叠加 1v1 简历深度精修。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `岗位测一测命中：${result.top1.name}（全岗位知识包）`,
                      '【全岗位知识包】'
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
                >
                  领取全岗位知识包（{siteConfig.knowledgePackPrice}）
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`岗位测一测命中：${result.top1.name}（简历精修）`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          )}

          {/* 备选 Top 2 岗位卡片 */}
          <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center shrink-0">
                <RoleIcon name={result.top2.iconName} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#86868B]">备选 Top 2</span>
                  {result.top2.isFeaturedCoaching && (
                    <span className="text-[11px] font-semibold text-[#0071E3]">可 1v1 陪跑</span>
                  )}
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F] mt-0.5">
                  {result.top2.name} ·{' '}
                  <span className="text-sm font-medium text-[#6E6E73] tabular-nums">
                    {result.top2.entrySalaryBadge}
                  </span>
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">{result.top2.tagline}</p>
              </div>
            </div>

            <Link
              to={`/role/${result.top2.slug}`}
              className="shrink-0 min-h-[44px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#0071E3] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
            >
              查看百科
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
