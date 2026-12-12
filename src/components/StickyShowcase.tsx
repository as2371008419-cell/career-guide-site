import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  Compass,
  FileText,
  FolderDown,
  Layers,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { NumberTicker } from './motion/NumberTicker';
import { SpotlightCard } from './motion/SpotlightCard';

interface StickyShowcaseProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface ShowcaseStage {
  id: string;
  stepNo: string;
  badge: string;
  label: string;
  title: string;
  subTitle: string;
  desc: string;
  ctaLabel: string;
  ctaTo?: string;
  ctaAction?: () => void;
}

export function StickyShowcase({ onOpenWeChat }: StickyShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.08', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    if (next !== activeIdx) {
      setActiveIdx(next);
    }
  });

  const stages: ShowcaseStage[] = [
    {
      id: 'stage-map',
      stepNo: '01',
      badge: '打破职场信息差',
      label: '看清全链路岗位',
      title: '别凭专业名称猜工作，',
      subTitle: '按公司真实生命周期选高潜方向。',
      desc: '按「01 产研 → 02 增长 → 03 运营 → 04 变现」全景拆解 18 岗真实一天、老板 KPI、一二线起薪与真实劝退点。',
      ctaLabel: '进入 18 岗全链路百科',
      ctaTo: '/roles',
    },
    {
      id: 'stage-quiz',
      stepNo: '02',
      badge: '告别盲目海投',
      label: '30 秒智能匹配',
      title: '5 道直觉选择题，',
      subTitle: '锁定胜率最高的入行切入口。',
      desc: '综合你的外语基础、数据/表达偏好与求职紧迫度，实时给出 Top 1 匹配岗与破冰方案（支持切换 30 题深度 MBTI）。',
      ctaLabel: '开始 30 秒提问测岗',
      ctaTo: '/roles?tab=quiz',
    },
    {
      id: 'stage-resume',
      stepNo: '03',
      badge: '从已读不回到约面翻倍',
      label: '简历重构与免费资料',
      title: '把学生会干事经历，',
      subTitle: '改写成主管抢着约面的量化战绩。',
      desc: '实景对比双非/跨专业 Before & After 改造逻辑，直接下载面试前 30 题 PDF、单栏简历与面经复盘表。',
      ctaLabel: '领免费资料 & 看改造案例',
      ctaTo: '/coaching',
    },
    {
      id: 'stage-coaching',
      stepNo: '04',
      badge: '结果导向 · 发薪再结清',
      label: '1v1 陪跑拿 Offer',
      title: '不卖空洞鸡汤课，',
      subTitle: '从改简历到模拟谈薪陪你拿结果。',
      desc: '在读生 ¥699 实习陪跑（0 尾款，秋招全额抵扣定金）；全职深耕 4 大高薪垂类，定金 ¥699 + 首月发薪后再结清 30%。',
      ctaLabel: '加微信匹配个人方案',
      ctaAction: () => onOpenWeChat('首页Sticky叙事第4幕', '【求职陪跑】'),
    },
  ];

  const currentStage = stages[activeIdx];

  const jumpToStage = (idx: number) => {
    setActiveIdx(idx);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    if (totalScrollable > 0) {
      const targetRatio = (idx + 0.35) / stages.length;
      window.scrollTo({
        top: Math.max(0, docTop + totalScrollable * targetRatio),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="滚动导览：了解职路指南能帮你做什么"
      className="relative h-[280vh] sm:h-[320vh]"
    >
      {/* 固定粘性舞台：页面框定在视口内不动，内部内容随滚动切换 */}
      <div className="sticky top-16 sm:top-20 py-2 sm:py-3">
        <div className="relative overflow-hidden card-3d-light rounded-[28px] sm:rounded-[34px] p-4 sm:p-8 lg:p-10 min-h-[430px] sm:min-h-[500px] flex flex-col justify-between gap-4 sm:gap-7 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]">
          {/* 右上柔和背景光感 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0071E3]/[0.08] blur-3xl"
          />

          {/* 顶部：进度追踪与 4 步导航 */}
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#0071E3] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                向下滑动屏幕，舞台自动切换核心能力
              </span>
              <span className="text-xs font-semibold text-[#1D1D1F] bg-black/[0.05] px-2.5 py-0.5 rounded-full tabular-nums">
                {currentStage.stepNo} / 04
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-black/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#0071E3] via-[#3B82F6] to-[#6366F1] origin-left"
                style={
                  prefersReduced
                    ? { width: `${((activeIdx + 1) / stages.length) * 100}%` }
                    : { scaleX: scrollYProgress }
                }
              />
            </div>

            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
              {stages.map((st, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`min-h-[40px] px-1.5 sm:px-3 rounded-2xl text-[11px] sm:text-xs font-semibold transition-all text-center sm:text-left truncate ${
                      active
                        ? 'bg-[#1D1D1F] text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]'
                        : 'bg-white/75 text-[#6E6E73] hover:text-[#1D1D1F] border border-white'
                    }`}
                  >
                    <span className={active ? 'text-[#60A5FA] mr-1' : 'text-[#0071E3] mr-1'}>
                      {st.stepNo}
                    </span>
                    <span className="hidden sm:inline">{st.label}</span>
                    <span className="sm:hidden">{st.label.slice(0, 4)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 核心固定视窗切换区 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center"
            >
              {/* 左栏：叙事文案 + CTA */}
              <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0071E3] bg-[#0071E3]/10 px-3 py-1 rounded-full">
                  {currentStage.badge}
                </span>
                <h2 className="text-xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
                  {currentStage.title}
                  <span className="text-[#6E6E73] block">{currentStage.subTitle}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {currentStage.desc}
                </p>
                <div className="pt-1">
                  {currentStage.ctaTo ? (
                    <Link
                      to={currentStage.ctaTo}
                      className="min-h-[44px] px-5 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.98] transition-all"
                    >
                      <span>{currentStage.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={currentStage.ctaAction}
                      className="min-h-[44px] px-5 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.98] transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{currentStage.ctaLabel}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 右栏：每一幕专属高视觉信息密度画面 */}
              <div className="lg:col-span-7">
                {activeIdx === 0 && (
                  <div className="rounded-[26px] bg-gradient-to-br from-[#F8FAFC] to-[#EEF2F7] p-4 sm:p-5 border border-black/5 space-y-3 shadow-inner">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-[#0071E3]" />
                        互联网产品全生命周期 4 阶段图谱
                      </span>
                      <span className="text-[11px] bg-[#0071E3]/10 text-[#0071E3] px-2.5 py-0.5 rounded-full">
                        18 岗真实薪资条
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { no: '01', name: '产研设计', detail: 'PM / 研发 / 设计 / 测试', pay: '12k–22k', dark: false },
                        { no: '02', name: '增长获客 ★', detail: '海外投放 / 海外达人媒介', pay: '10k–18k', dark: true },
                        { no: '03', name: '运营转化 ★', detail: '电商运营 / 直播 / 用户', pay: '8k–16k', dark: true },
                        { no: '04', name: '商业变现 ★', detail: '商务销售 / KA / CSM', pay: '10k+提成', dark: true },
                      ].map((item) => (
                        <div
                          key={item.no}
                          className={`rounded-2xl p-3.5 text-xs flex flex-col justify-between gap-2 ${
                            item.dark
                              ? 'card-3d-dark text-white'
                              : 'bg-white text-[#1D1D1F] border border-black/5 shadow-sm'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-semibold truncate">
                              <span className="text-[#0071E3] mr-1">{item.no}</span>
                              {item.name}
                            </span>
                            <span
                              className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                                item.dark ? 'bg-white/15 text-[#60A5FA]' : 'bg-[#F5F5F7] text-[#1D1D1F]'
                              }`}
                            >
                              {item.pay}
                            </span>
                          </div>
                          <div
                            className={`text-[11px] truncate ${
                              item.dark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                            }`}
                          >
                            {item.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeIdx === 1 && (
                  <SpotlightCard className="rounded-[26px] card-3d-dark text-white p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#60A5FA] inline-flex items-center gap-1.5">
                        <Compass className="w-4 h-4" />
                        智能算法 + MBTI 双引擎演示
                      </span>
                      <span className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">
                        30 秒出结果
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.07] border border-white/10 p-4">
                      <div>
                        <span className="text-[11px] text-[#A1A1A6]">最佳匹配推荐方向</span>
                        <div className="text-lg sm:text-2xl font-semibold mt-0.5">
                          海外投放 · Media Buyer
                        </div>
                        <span className="inline-block mt-1.5 text-[10px] font-semibold bg-[#0071E3] text-white px-2.5 py-0.5 rounded-full">
                          主理人一线深耕 · 可 1v1 陪跑
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-3xl sm:text-4xl font-bold text-[#60A5FA]">
                          <NumberTicker value={94} suffix="%" />
                        </div>
                        <div className="text-[10px] text-[#A1A1A6]">综合契合度</div>
                      </div>
                    </div>

                    {/* 3 维模拟能力雷达条 */}
                    <div className="space-y-2 text-[11px]">
                      {[
                        { k: '数据 ROI 敏感度', v: 95 },
                        { k: '出海英语与跨文化沟通', v: 88 },
                        { k: '商业拿结果抗压力', v: 91 },
                      ].map((bar) => (
                        <div key={bar.k} className="space-y-1">
                          <div className="flex justify-between text-[#D2D2D7]">
                            <span>{bar.k}</span>
                            <span className="tabular-nums text-[#60A5FA] font-semibold">{bar.v}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0071E3] to-[#60A5FA]"
                              style={{ width: `${bar.v}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                )}

                {activeIdx === 2 && (
                  <div className="rounded-[26px] bg-gradient-to-br from-[#F8FAFC] to-[#EEF2F7] p-4 sm:p-5 border border-black/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#0071E3]" />
                        简历痛点改写对比 & 3 份实体资料包
                      </span>
                      <span className="text-[11px] text-[#0071E3] inline-flex items-center gap-1 font-medium">
                        <FolderDown className="w-3.5 h-3.5" />
                        PDF / CSV 直下
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="rounded-2xl bg-white border border-rose-200/70 p-3 flex items-start gap-2 text-[#86868B]">
                        <span className="text-[10px] font-bold bg-rose-50 text-rose-500 px-2 py-0.5 rounded-md shrink-0">
                          改前
                        </span>
                        <span className="line-through">
                          “负责院宣传部公众号排版，工作认真仔细，完成日常统计。”
                        </span>
                      </div>
                      <div className="rounded-2xl bg-[#1D1D1F] text-white p-3.5 flex items-start gap-2.5 shadow-md">
                        <span className="text-[10px] font-bold bg-[#0071E3] text-white px-2 py-0.5 rounded-md shrink-0">
                          改后
                        </span>
                        <span className="leading-relaxed">
                          “独立拆解 <strong className="text-[#60A5FA]">25+</strong> 出海工具素材钩子，测试 12 组脚本使点击率由 3.2% 跃升至{' '}
                          <strong className="text-emerald-400">6.8%</strong>。”
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-0.5">
                      {['高频面试30题 PDF', '单栏高效简历参考', '面经复盘表 CSV'].map((doc) => (
                        <div
                          key={doc}
                          className="rounded-xl bg-white border border-black/5 px-2.5 py-2 text-[10px] font-medium text-[#1D1D1F] text-center truncate shadow-sm"
                        >
                          {doc}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeIdx === 3 && (
                  <SpotlightCard className="rounded-[26px] card-3d-dark text-white p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#60A5FA] inline-flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4" />
                        7 大闭环陪跑路径 · 透明契约
                      </span>
                      <span className="text-[#A1A1A6]">零风险阶梯试错</span>
                    </div>

                    {/* 5 步拿结果路径节点 */}
                    <div className="grid grid-cols-5 gap-1.5 text-center">
                      {['1.定位', '2.简历Demo', '3.定制押题', '4.实战模拟', '5.谈薪内推'].map(
                        (step, idx) => (
                          <div
                            key={step}
                            className={`rounded-xl py-2 px-1 text-[10px] font-semibold border ${
                              idx === 4
                                ? 'bg-[#0071E3] text-white border-[#60A5FA]'
                                : 'bg-white/[0.08] text-[#D2D2D7] border-white/10'
                            }`}
                          >
                            {step}
                          </div>
                        )
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[#60A5FA] font-semibold">在读生 · 实习陪跑</span>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div className="text-xl font-bold tabular-nums">¥699 一口价</div>
                        <p className="text-[11px] text-[#A1A1A6] leading-relaxed">
                          0 尾款 · 含 1 份实操 Demo + 3 次模拟 + 秋招全额抵定金
                        </p>
                      </div>
                      <div className="rounded-2xl bg-gradient-to-br from-[#0071E3]/25 to-[#4F46E5]/20 border border-[#60A5FA]/35 p-3.5 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-white font-semibold">全职 · 4 岗垂类陪跑</span>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        </div>
                        <div className="text-xl font-bold tabular-nums text-[#60A5FA]">
                          ¥699 + 首月 30%
                        </div>
                        <p className="text-[11px] text-[#E2E8F0] leading-relaxed">
                          发首月工资后结清税后 30%，陪跑到拿高薪 Offer
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
