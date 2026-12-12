import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Check,
  ArrowRight,
  Copy,
  CheckCircle2,
  Zap,
  Compass,
} from 'lucide-react';
import { QUIZ_QUESTIONS, calculateQuizResult } from '../data/quiz';
import { MBTI_30_QUESTIONS, calculateMbtiResult } from '../data/mbtiQuiz';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from '../components/RoleIcon';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface QuizPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const MBTI_STORAGE_KEY = 'career_guide_mbti30_v1';

export function QuizPage({ onOpenWeChat }: QuizPageProps) {
  // 默认进入 30 题深度 MBTI 职业测评，同时保留 5 题快速模式切换
  const [mode, setMode] = useState<'mbti30' | 'quick5'>('mbti30');
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // 自动恢复 30 题进度，避免刷新白答
  useEffect(() => {
    if (mode !== 'mbti30') return;
    try {
      const raw = localStorage.getItem(MBTI_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.answers) {
          setAnswers(parsed.answers);
          const answeredCount = Object.keys(parsed.answers).length;
          if (answeredCount >= MBTI_30_QUESTIONS.length) {
            setFinished(true);
            setStepIdx(MBTI_30_QUESTIONS.length - 1);
          } else {
            setStepIdx(answeredCount);
          }
        }
      }
    } catch {
      // ignore
    }
  }, [mode]);

  const switchMode = (nextMode: 'mbti30' | 'quick5') => {
    setMode(nextMode);
    setAnswers({});
    setStepIdx(0);
    setFinished(false);
  };

  const totalSteps = mode === 'mbti30' ? MBTI_30_QUESTIONS.length : QUIZ_QUESTIONS.length;
  const progressPct = finished ? 100 : Math.round(((stepIdx + 1) / totalSteps) * 100);

  const handleSelectOption = (questionId: string, optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (mode === 'mbti30') {
      try {
        localStorage.setItem(MBTI_STORAGE_KEY, JSON.stringify({ answers: nextAnswers }));
      } catch {
        // ignore
      }
    }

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
    if (mode === 'mbti30') {
      try {
        localStorage.removeItem(MBTI_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  };

  const handleCopyShare = async (text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // ignore
    }
  };

  const mbtiQ = mode === 'mbti30' ? MBTI_30_QUESTIONS[stepIdx] : null;
  const quickQ = mode === 'quick5' ? QUIZ_QUESTIONS[stepIdx] : null;

  const mbtiResult = finished && mode === 'mbti30' ? calculateMbtiResult(answers) : null;
  const quickResult = finished && mode === 'quick5' ? calculateQuizResult(answers) : null;

  const activeTop1 = mbtiResult?.top1 || quickResult?.top1 || null;
  const isInternTarget = mbtiResult?.isInternshipSeeker ?? false;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* 模式切换分段器（默认 30 题 MBTI 深度版，可选 5 题极速版） */}
      <div className="p-1 bg-black/[0.05] rounded-full grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            switchMode('mbti30');
          }}
          className={`min-h-[42px] px-2 rounded-full text-[11px] sm:text-sm font-semibold inline-flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-all ${
            mode === 'mbti30'
              ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
          }`}
        >
          <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0071E3] shrink-0" />
          <span className="sm:hidden">MBTI 30题深度版</span>
          <span className="hidden sm:inline">MBTI 30 题深度测评（推荐）</span>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            switchMode('quick5');
          }}
          className={`min-h-[42px] px-2 rounded-full text-[11px] sm:text-sm font-semibold inline-flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-all ${
            mode === 'quick5'
              ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
          }`}
        >
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0071E3] shrink-0" />
          <span className="sm:hidden">5题极速版</span>
          <span className="hidden sm:inline">30 秒 5 题极速版</span>
        </button>
      </div>

      {/* 顶部进度条 */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0071E3] tracking-wide">
            {finished
              ? '专属职业匹配报告已生成'
              : mode === 'mbti30' && mbtiQ
                ? mbtiQ.axisLabel
                : '30 秒快速选岗匹配'}
          </span>
          <span className="text-xs font-medium text-[#86868B] tabular-nums">
            {finished ? '100%' : `第 ${stepIdx + 1} / ${totalSteps} 题`}
          </span>
        </div>

        <div className="h-1.5 bg-black/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0071E3] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 答题进行中（3D 悬浮卡片质感） */}
      {!finished && (mbtiQ || quickQ) && (
        <div
          key={`card-${mode}-${mbtiQ ? mbtiQ.id : quickQ!.id}`}
          className="card-3d-light rounded-[28px] p-5 sm:p-8 space-y-5 sm:space-y-6 transition-all duration-300"
        >
          <div>
            <h1 className="text-xl sm:text-[26px] font-semibold tracking-tight text-[#1D1D1F] leading-snug">
              {mbtiQ ? mbtiQ.title : quickQ?.title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6E6E73]">
              {mbtiQ
                ? '凭第一直觉选择最贴近你的真实状态，刷新页面会自动保留答题进度'
                : quickQ?.subtitle}
            </p>
          </div>

          <div key={`${mode}-${mbtiQ ? mbtiQ.id : quickQ!.id}`} className="space-y-3">
            {(mbtiQ ? mbtiQ.options : quickQ!.options).map((opt) => {
              const qId = mbtiQ ? mbtiQ.id : quickQ!.id;
              const selected = answers[qId] === opt.id;
              return (
                <button
                  key={`${qId}-${opt.id}`}
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    if (document.activeElement instanceof HTMLElement) {
                      document.activeElement.blur();
                    }
                    handleSelectOption(qId, opt.id);
                  }}
                  className={`w-full text-left rounded-[20px] p-4 sm:p-5 min-h-[60px] transition-colors duration-150 flex items-center justify-between gap-3 group select-none ${
                    selected
                      ? 'bg-white/95 border border-[#1D1D1F]/25 ring-1 ring-[#1D1D1F]/15 shadow-[0_4px_16px_rgba(0,0,0,0.06)]'
                      : 'glass-panel hover:bg-white/85'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm sm:text-base font-semibold text-[#1D1D1F] transition-colors leading-snug">
                      {opt.label}
                    </div>
                    {'sublabel' in opt && opt.sublabel && (
                      <div className="text-xs text-[#6E6E73] mt-1 leading-relaxed">
                        {opt.sublabel}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {selected && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white">
                        已选
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-[#86868B] group-hover:text-[#1D1D1F] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between">
            {stepIdx > 0 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setStepIdx((prev) => prev - 1);
                }}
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
            <span className="text-[11px] text-[#86868B]">
              {mode === 'mbti30' ? '纯前端计算 · 覆盖 16 型人格 × 18 个岗位' : '纯前端计算 · 不收集隐私'}
            </span>
          </div>
        </div>
      )}

      {/* 匹配结果页 */}
      {finished && activeTop1 && (
        <div className="space-y-6">
          <div className="flex items-end justify-between gap-3">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
              你的专属匹配报告。
              <span className="text-[#6E6E73]">
                {mbtiResult ? `30 题 MBTI × 18 岗深度测算。` : `基于 5 项偏好生成。`}
              </span>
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

          {/* 30 题专属：3D 全息 MBTI 职场人格棱镜卡 + 四维百分比平衡条 */}
          {mbtiResult && (
            <Tilt3DCard maxTilt={5} className="rounded-[28px]">
              <div className="relative overflow-hidden card-3d-dark text-white rounded-[28px] p-6 sm:p-7 space-y-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#0071E3]/30 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-indigo-500/20 blur-3xl"
                />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-[#2997FF] uppercase tracking-wider">
                      3D 全息职场人格棱镜 · MBTI
                    </span>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-[#E0F2FE] to-[#2997FF] bg-clip-text text-transparent tabular-nums">
                        {mbtiResult.mbtiCode}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#F5F5F7]">
                        {mbtiResult.profile.archetype}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyShare(mbtiResult.shareText)}
                    className="min-h-[42px] px-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    {copiedShare ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        已复制结果文案
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#2997FF]" />
                        复制报告发给好友 / 主理人
                      </>
                    )}
                  </button>
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5">
                    <span className="font-semibold text-[#2997FF] block mb-1">核心职场优势</span>
                    <span className="text-[#F5F5F7]">{mbtiResult.profile.superpower}</span>
                  </div>
                  <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5">
                    <span className="font-semibold text-[#A1A1A6] block mb-1">求职避坑提醒</span>
                    <span className="text-[#D2D2D7]">{mbtiResult.profile.blindspot}</span>
                  </div>
                </div>

                {/* MBTI 四维度发光百分比平衡条 */}
                <div className="relative z-10 space-y-3 pt-1">
                  {mbtiResult.axisStats.map((axis) => (
                    <div key={axis.leftCode} className="space-y-1">
                      <div className="flex justify-between text-xs tabular-nums">
                        <span
                          className={
                            axis.winner === axis.leftCode
                              ? 'font-semibold text-white'
                              : 'text-[#86868B]'
                          }
                        >
                          {axis.leftCode} {axis.leftName} {axis.leftPct}%
                        </span>
                        <span
                          className={
                            axis.winner === axis.rightCode
                              ? 'font-semibold text-white'
                              : 'text-[#86868B]'
                          }
                        >
                          {axis.rightPct}% {axis.rightName} {axis.rightCode}
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden flex">
                        <div
                          className={`h-full transition-all ${
                            axis.winner === axis.leftCode ? 'bg-[#2997FF]' : 'bg-white/20'
                          }`}
                          style={{ width: `${axis.leftPct}%` }}
                        />
                        <div
                          className={`h-full transition-all ${
                            axis.winner === axis.rightCode ? 'bg-white' : 'bg-white/15'
                          }`}
                          style={{ width: `${axis.rightPct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          )}

          {/* 最匹配 Top 1 3D 玻璃大卡片 */}
          <div
            className={`rounded-[28px] p-6 sm:p-8 space-y-5 ${
              activeTop1.isFeaturedCoaching
                ? 'card-3d-dark text-white'
                : 'card-3d-light text-[#1D1D1F]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#0071E3] text-white px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                命定匹配 Top 1{activeTop1.isFeaturedCoaching ? ' · 主理人深耕可 1v1 陪跑' : ''}
              </span>
              <span
                className={`text-sm font-semibold tabular-nums ${
                  activeTop1.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
                }`}
              >
                {activeTop1.entrySalaryBadge}
              </span>
            </div>

            <div className="flex items-start gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  activeTop1.isFeaturedCoaching
                    ? 'bg-white/10 text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                <RoleIcon name={activeTop1.iconName} className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  {activeTop1.name}
                </h2>
                <p
                  className={`mt-1 text-sm leading-relaxed ${
                    activeTop1.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                  }`}
                >
                  {activeTop1.tagline}
                </p>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 space-y-2.5 ${
                activeTop1.isFeaturedCoaching ? 'bg-white/[0.08]' : 'bg-[#F5F5F7]'
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  activeTop1.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#86868B]'
                }`}
              >
                为什么这个岗位最适合你
              </p>
              {(mbtiResult ? mbtiResult.reasons : quickResult!.reasons).map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed">
                  <Check
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      activeTop1.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
                    }`}
                  />
                  <span>{r}</span>
                </div>
              ))}
            </div>

            <Link
              to={`/role/${activeTop1.slug}`}
              className="w-full min-h-[48px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              沉浸式查看《{activeTop1.name}》工作日常、薪资与资料剧透
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 智能商业化分流 CTA：优先识别实习生 -> 推荐 ¥699 实习陪跑；否则按是否命中 4 大高光岗分流 */}
          {isInternTarget ? (
            <div className="card-3d-light rounded-[24px] p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">在读生专属破局推荐</p>
                <h3 className="text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  推荐「¥699 名企 / 出海实习 1v1 陪跑」（0 尾款 · 秋招可全额抵扣定金）
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  你正处在拿下第一段垂直实习的黄金窗口！带你用 3–6 周完成「简历重构 + 1 份 {activeTop1.shortName} 实操 Demo + 3 次模拟面试 + 内推实习机会」，拿到高含金量实习直接为秋招铺路。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `MBTI测评(${mbtiResult?.mbtiCode})命中${activeTop1.name}-咨询¥699实习陪跑`,
                      '【实习陪跑】'
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
                >
                  咨询 ¥699 实习 1v1 陪跑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `MBTI测评命中${activeTop1.name}-领取全岗位知识包`,
                      '【全岗位知识包】'
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  先领全岗位知识包（{siteConfig.knowledgePackPrice}）
                </button>
              </div>
            </div>
          ) : activeTop1.isFeaturedCoaching ? (
            <div className="card-3d-light rounded-[24px] p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">主理人一线深耕方向</p>
                <h3 className="text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  「{activeTop1.name}」支持 ¥99.9 简历精修与 1v1 垂类全职陪跑
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  包含简历优化、定制面经、职业资料、模拟面试、复盘总结、谈薪沟通与内推推荐 7 大闭环，入职发放首月工资后再结清首月月薪 30%。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `MBTI测评(${mbtiResult?.mbtiCode || '快测'})命中${activeTop1.name}-咨询1v1陪跑`,
                      `【${activeTop1.shortName}陪跑】`
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
                >
                  咨询 1v1 全职垂类陪跑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测评命中${activeTop1.name}-预约¥99.9简历精修`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  先预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          ) : (
            <div className="card-3d-light rounded-[24px] p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">高效备考组合推荐</p>
                <h3 className="text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  领取 18 岗全套知识包（{siteConfig.knowledgePackPrice}）+ ¥99.9 简历深度精修
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  涵盖「{activeTop1.name}」高频面试逐字解析、可编辑 Word 简历合集与 100 道通用校招逐字稿；如需冲刺实习也可直接选 ¥699 实习陪跑。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `MBTI测评命中${activeTop1.name}-领取全岗位知识包`,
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
                    onOpenWeChat(`MBTI测评命中${activeTop1.name}-预约¥99.9简历精修`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          )}

          {/* 备选 Top 2 & Top 3 岗位卡片 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[mbtiResult ? mbtiResult.top2 : quickResult!.top2, ...(mbtiResult ? [mbtiResult.top3] : [])].map(
              (alt, i) => (
                <Link
                  key={alt.slug}
                  to={`/role/${alt.slug}`}
                  className="card-3d-light rounded-[22px] p-5 hover:scale-[1.015] transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-[#86868B]">
                        备选 Top {i + 2}
                      </span>
                      <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                        {alt.entrySalaryBadge}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#1D1D1F]">{alt.name}</h3>
                    <p className="text-xs text-[#6E6E73] mt-1 line-clamp-2">{alt.tagline}</p>
                  </div>
                  <span className="text-xs font-medium text-[#0071E3] inline-flex items-center gap-0.5">
                    查看全景百科 <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
