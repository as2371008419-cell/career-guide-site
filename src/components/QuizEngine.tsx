import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { QUIZ_QUESTIONS, calculateQuizResult } from '../data/quiz';
import { MBTI_30_QUESTIONS, calculateMbtiResult } from '../data/mbtiQuiz';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from './RoleIcon';
import { NumberTicker } from './motion/NumberTicker';
import { BorderBeam } from './motion/BorderBeam';
import { SpotlightCard } from './motion/SpotlightCard';

interface QuizEngineProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
  onSelectRoleSlug?: (slug: string) => void;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const MBTI_STORAGE_KEY = 'career_guide_mbti30_v2';

export function QuizEngine({ onOpenWeChat, onSelectRoleSlug }: QuizEngineProps) {
  // 默认先展示精简顺手的 5 题快速定位（支持一键切换至 30 题深度 MBTI 版）
  const [mode, setMode] = useState<'quick5' | 'mbti30'>('quick5');
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pendingOptionId, setPendingOptionId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // 切换到 30 题模式时自动恢复进度
  useEffect(() => {
    if (mode !== 'mbti30') return;
    try {
      const raw = localStorage.getItem(MBTI_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.answers) {
          setAnswers(parsed.answers);
          const count = Object.keys(parsed.answers).length;
          if (count >= MBTI_30_QUESTIONS.length) {
            setFinished(true);
            setStepIdx(MBTI_30_QUESTIONS.length - 1);
          } else {
            setStepIdx(count);
          }
        }
      }
    } catch {
      // ignore
    }
  }, [mode]);

  const switchMode = (nextMode: 'quick5' | 'mbti30') => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPendingOptionId(null);
    setMode(nextMode);
    setAnswers({});
    setStepIdx(0);
    setFinished(false);
  };

  const totalSteps = mode === 'quick5' ? QUIZ_QUESTIONS.length : MBTI_30_QUESTIONS.length;
  const progressPct = finished ? 100 : Math.round(((stepIdx + 1) / totalSteps) * 100);

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (pendingOptionId) return; // 防止 220ms 过渡期重复点击
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);
    setPendingOptionId(optionId);

    if (mode === 'mbti30') {
      try {
        localStorage.setItem(MBTI_STORAGE_KEY, JSON.stringify({ answers: nextAnswers }));
      } catch {
        // ignore
      }
    }

    timerRef.current = window.setTimeout(() => {
      setPendingOptionId(null);
      if (stepIdx < totalSteps - 1) {
        setStepIdx((prev) => prev + 1);
      } else {
        setFinished(true);
      }
    }, 220);
  };

  const handleReset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPendingOptionId(null);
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
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2400);
  };

  const quickQ = mode === 'quick5' ? QUIZ_QUESTIONS[stepIdx] : null;
  const mbtiQ = mode === 'mbti30' ? MBTI_30_QUESTIONS[stepIdx] : null;
  const quickResult = finished && mode === 'quick5' ? calculateQuizResult(answers) : null;
  const mbtiResult = finished && mode === 'mbti30' ? calculateMbtiResult(answers) : null;

  const activeTop1 = mbtiResult ? mbtiResult.top1 : quickResult?.top1;
  const matchScore = mbtiResult
    ? Math.min(
        97,
        Math.max(
          89,
          Math.round(
            mbtiResult.axisStats.reduce((sum, a) => sum + Math.max(a.leftPct, a.rightPct), 0) /
              mbtiResult.axisStats.length +
              24
          )
        )
      )
    : (quickResult?.matchPercent ?? 94);

  const isInternTarget =
    answers['q4-background'] === 'q4-d'
      ? false
      : mbtiResult
        ? mbtiResult.isInternshipSeeker
        : answers['q5-urgency'] === 'q5-c';

  const currentQuestionId = quickQ ? quickQ.id : mbtiQ?.id ?? '';

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* 模式切换栏 */}
      <div className="p-1 bg-black/[0.05] rounded-full grid grid-cols-2 gap-1">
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
          <span className="sm:hidden">30秒5题推荐</span>
          <span className="hidden sm:inline">30 秒提问推荐（5 题极速）</span>
        </button>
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
          <span className="hidden sm:inline">MBTI 30 题深度测评</span>
        </button>
      </div>

      {/* 顶部 Apple 蓝平滑进度条 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0071E3] tracking-wide">
            {finished
              ? '专属岗位匹配报告已生成'
              : mode === 'mbti30' && mbtiQ
                ? mbtiQ.axisLabel
                : '30 秒智能匹配定位'}
          </span>
          <span className="text-xs font-medium text-[#86868B] tabular-nums">
            {finished ? '100%' : `第 ${stepIdx + 1} / ${totalSteps} 题`}
          </span>
        </div>

        <div className="h-1.5 bg-black/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#0071E3] rounded-full"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.32, ease: APPLE_EASE }}
          />
        </div>
      </div>

      {/* 答题中：AnimatePresence 横向轻量淡入滑切 */}
      {!finished && (quickQ || mbtiQ) && (
        <div className="card-3d-light rounded-[28px] p-5 sm:p-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${currentQuestionId}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="space-y-5 sm:space-y-6"
            >
              <div>
                <h2 className="text-xl sm:text-[26px] font-semibold tracking-tight text-[#1D1D1F] leading-snug">
                  {quickQ ? quickQ.title : mbtiQ?.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6E6E73]">
                  {quickQ
                    ? quickQ.subtitle
                    : '凭第一直觉选择最贴近你的真实状态，刷新自动保留进度'}
                </p>
              </div>

              <div className="space-y-3">
                {(quickQ ? quickQ.options : mbtiQ!.options).map((opt) => {
                  const qId = currentQuestionId;
                  const isJustSelected = pendingOptionId === opt.id;
                  const isPreviouslySelected = !pendingOptionId && answers[qId] === opt.id;

                  return (
                    <button
                      key={`${qId}-${opt.id}`}
                      type="button"
                      onClick={(e) => {
                        e.currentTarget.blur();
                        handleSelectOption(qId, opt.id);
                      }}
                      className={`w-full text-left rounded-[20px] p-4 sm:p-5 min-h-[60px] flex items-center justify-between gap-3 select-none active:scale-[0.98] transition-all duration-150 ${
                        isJustSelected
                          ? 'border-2 border-[#0071E3] bg-[#0071E3]/5 shadow-[0_6px_18px_rgba(0,113,227,0.12)]'
                          : isPreviouslySelected
                            ? 'glass-panel border border-[#1D1D1F]/25'
                            : 'glass-panel border border-white/80 hover:bg-white/90'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-sm sm:text-base font-semibold text-[#1D1D1F] leading-snug">
                          {opt.label}
                        </div>
                        {'sublabel' in opt && opt.sublabel && (
                          <div className="text-xs text-[#6E6E73] mt-1 leading-relaxed">
                            {opt.sublabel}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isJustSelected ? (
                          <motion.span
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.16, ease: APPLE_EASE }}
                            className="w-6 h-6 rounded-full bg-[#0071E3] text-white inline-flex items-center justify-center"
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </motion.span>
                        ) : (
                          <>
                            {isPreviouslySelected && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white">
                                已选
                              </span>
                            )}
                            <ChevronRight className="w-5 h-5 text-[#86868B] shrink-0" />
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1 flex items-center justify-between">
                {stepIdx > 0 ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      if (timerRef.current) window.clearTimeout(timerRef.current);
                      setPendingOptionId(null);
                      setStepIdx((prev) => prev - 1);
                    }}
                    className="min-h-[44px] px-3 -ml-3 rounded-full text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] inline-flex items-center gap-1 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    返回上一题
                  </button>
                ) : (
                  <span className="text-[11px] text-[#86868B]">点选任意一项自动进入下一题</span>
                )}
                <span className="text-[11px] text-[#86868B]">纯前端计算 · 不收集隐私</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* 匹配结果页 */}
      {finished && activeTop1 && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: APPLE_EASE }}
          className="space-y-6"
        >
          {/* 顶部结果标题 + 匹配度 NumberTicker */}
          <div className="card-3d-light rounded-[26px] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#0071E3]">
                {mbtiResult ? `${mbtiResult.mbtiCode} · ${mbtiResult.profile.archetype}` : '30 秒测岗综合匹配度'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                你的最佳匹配度：
                <NumberTicker value={matchScore} suffix="%" className="text-[#0071E3]" />
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 min-h-[44px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-xs font-medium text-[#1D1D1F] inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              重新测试
            </button>
          </div>

          {/* 30 题 MBTI 四维报告卡 */}
          {mbtiResult && (
            <div className="card-3d-light rounded-[24px] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#1D1D1F]">
                  MBTI 人格特质诊断（{mbtiResult.mbtiCode}）
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyShare(mbtiResult.shareText)}
                  className="min-h-[38px] px-3.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-xs font-medium inline-flex items-center gap-1.5"
                >
                  {copiedShare ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      已复制结果
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#0071E3]" />
                      复制分享给主理人
                    </>
                  )}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="rounded-2xl bg-[#F5F5F7] p-3.5">
                  <span className="font-semibold text-[#0071E3] block mb-1">核心优势</span>
                  <span className="text-[#1D1D1F]">{mbtiResult.profile.superpower}</span>
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-3.5">
                  <span className="font-semibold text-[#6E6E73] block mb-1">避坑提醒</span>
                  <span className="text-[#6E6E73]">{mbtiResult.profile.blindspot}</span>
                </div>
              </div>
            </div>
          )}

          {/* Top 1 最佳匹配岗位卡片（全站第 1 处 BorderBeam 极细流光描边） */}
          <SpotlightCard
            className={`rounded-[28px] p-6 sm:p-8 space-y-5 ${
              activeTop1.isFeaturedCoaching
                ? 'card-3d-dark text-white'
                : 'card-3d-light text-[#1D1D1F]'
            }`}
          >
            <BorderBeam />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#0071E3] text-white px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Top 1 最佳匹配{activeTop1.isFeaturedCoaching ? ' · 可 1v1 陪跑' : ''}
              </span>
              <span
                className={`text-sm font-semibold tabular-nums ${
                  activeTop1.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
                }`}
              >
                {activeTop1.entrySalaryBadge}
              </span>
            </div>

            <div className="relative z-10 flex items-start gap-3.5">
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
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  {activeTop1.name}
                </h3>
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
              className={`relative z-10 rounded-2xl p-4 space-y-2.5 ${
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

            <div className="relative z-10">
              {onSelectRoleSlug ? (
                <button
                  type="button"
                  onClick={() => onSelectRoleSlug(activeTop1.slug)}
                  className="w-full min-h-[48px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  查看《{activeTop1.name}》工作日常、薪资与面试 10 题
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <Link
                  to={`/roles/${activeTop1.slug}`}
                  className="w-full min-h-[48px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  查看《{activeTop1.name}》工作日常、薪资与面试 10 题
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </SpotlightCard>

          {/* 智能转化 CTA 分流 */}
          {isInternTarget ? (
            <div className="card-3d-light rounded-[24px] p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">在读生破局建议</p>
                <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  推荐「¥699 名企 / 出海实习 1v1 陪跑」（0 尾款 · 秋招抵扣定金）
                </h4>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  用 3–6 周拿下第一段「{activeTop1.shortName}」相关垂直实习：含改简历 + 实操 Demo + 3 次模拟 + 内推渠道。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测岗命中${activeTop1.name}-咨询¥699实习陪跑`, '【实习陪跑】')
                  }
                  className="min-h-[46px] px-4 rounded-full btn-3d-blue text-white text-sm font-medium transition-all"
                >
                  咨询 ¥699 实习陪跑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测岗命中${activeTop1.name}-领全岗位知识包`, '【全岗位知识包】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  先领全岗位知识包（{siteConfig.knowledgePackPrice}）
                </button>
              </div>
            </div>
          ) : activeTop1.isFeaturedCoaching ? (
            <div className="card-3d-light rounded-[24px] p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">主理人一线深耕方向</p>
                <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  「{activeTop1.name}」支持 ¥99.9 简历精修 & 1v1 全职陪跑（定金 ¥699 + 30%）
                </h4>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  覆盖简历重构、定制面经、模拟押题、谈薪与内推机会推荐，入职发放首月工资后再结清尾款。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(
                      `测岗命中${activeTop1.name}-咨询1v1全职陪跑`,
                      `【${activeTop1.shortName}陪跑】`
                    )
                  }
                  className="min-h-[46px] px-4 rounded-full btn-3d-blue text-white text-sm font-medium transition-all"
                >
                  咨询 1v1 垂类陪跑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测岗命中${activeTop1.name}-预约¥99.9简历精修`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  先预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          ) : (
            <div className="card-3d-light rounded-[24px] p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">高效备考推荐</p>
                <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mt-0.5">
                  领取全岗位知识包（{siteConfig.knowledgePackPrice}）+ ¥99.9 简历精修
                </h4>
                <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                  含「{activeTop1.name}」高频真题逐字解析、可编辑 Word 简历合集与 100 道通用校招逐字稿。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测岗命中${activeTop1.name}-领全岗位知识包`, '【全岗位知识包】')
                  }
                  className="min-h-[46px] px-4 rounded-full btn-3d-blue text-white text-sm font-medium transition-all"
                >
                  领取知识包（{siteConfig.knowledgePackPrice}）
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWeChat(`测岗命中${activeTop1.name}-预约¥99.9简历精修`, '【简历精修】')
                  }
                  className="min-h-[46px] px-4 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-medium transition-colors"
                >
                  预约 ¥99.9 简历精修
                </button>
              </div>
            </div>
          )}

          {/* 备选 Top 2 / Top 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[mbtiResult ? mbtiResult.top2 : quickResult!.top2, ...(mbtiResult ? [mbtiResult.top3] : [])].map(
              (alt, i) => (
                <button
                  key={alt.slug}
                  type="button"
                  onClick={() => onSelectRoleSlug?.(alt.slug)}
                  className="text-left card-3d-light rounded-[22px] p-5 transition-all active:scale-[0.98] flex flex-col justify-between gap-3"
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
                    <h4 className="text-base font-semibold text-[#1D1D1F]">{alt.name}</h4>
                    <p className="text-xs text-[#6E6E73] mt-1 line-clamp-2">{alt.tagline}</p>
                  </div>
                  <span className="text-xs font-medium text-[#0071E3] inline-flex items-center gap-0.5">
                    查看该岗位百科 <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              )
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
