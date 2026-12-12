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
  Compass,
  FileText,
  FolderDown,
  Layers,
  MessageCircle,
  Sparkles,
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
      label: '看清全链路岗位',
      title: '按互联网真实生命周期选方向，',
      subTitle: '不再靠想象盲目海投。',
      desc: '按「01 产研设计 → 02 增长获客 → 03 运营转化 → 04 商业变现」全景拆解 18 个主流岗位的日常 KPI、真实薪资阶梯与劝退坑点。',
      ctaLabel: '进入 18 岗全链路百科',
      ctaTo: '/roles',
    },
    {
      id: 'stage-quiz',
      stepNo: '02',
      label: '30 秒智能匹配',
      title: '回答 5 道直觉选择题，',
      subTitle: '算出最适合你的入行切口。',
      desc: '根据你的成就感来源、数据/沟通偏好与外语基础，实时匹配 Top 1 核心岗位并生成入行突破口（也支持切换 30 题深度 MBTI）。',
      ctaLabel: '立即做 30 秒测岗',
      ctaTo: '/roles?tab=quiz',
    },
    {
      id: 'stage-resume',
      stepNo: '03',
      label: '简历重构与免费资料',
      title: '把学生会打杂经历改写为，',
      subTitle: '业务主管一眼看中的量化成果。',
      desc: '直接对比双非/零实习真实简历 Before & After 改写逻辑，并可免费下载面试前 30 题 PDF、单栏简历模板与投递复盘表。',
      ctaLabel: '领免费资料 & 看改造案例',
      ctaTo: '/coaching',
    },
    {
      id: 'stage-coaching',
      stepNo: '04',
      label: '1v1 陪跑拿结果',
      title: '先拿 Offer 再结清尾款，',
      subTitle: '实实在在把结果跑通。',
      desc: '在读生可选 ¥699 实习陪跑（0 尾款，秋招可全额抵扣定金）；应届/转行聚焦 4 大高薪垂类全职陪跑，定金 ¥699 + 首月发薪后结清 30%。',
      ctaLabel: '加微信聊聊选岗方案',
      ctaAction: () => onOpenWeChat('首页Sticky叙事第4幕', '【求职陪跑】'),
    },
  ];

  const currentStage = stages[activeIdx];

  // 点击左侧/顶部标签时平滑滚到对应进度位置，同步触发视觉切换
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
      {/* 固定粘性舞台：外框随滚动固定在视口内不动，内部内容按滚动进度平滑切换 */}
      <div className="sticky top-14 sm:top-16 py-2 sm:py-4">
        <div className="card-3d-light rounded-[28px] sm:rounded-[32px] p-4 sm:p-8 lg:p-10 min-h-[420px] sm:min-h-[480px] flex flex-col justify-between gap-4 sm:gap-7">
          {/* 顶部进度追踪与 4 步切换指示栏 */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#0071E3] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                向下滚动 · 四步看懂你能在这里收获什么
              </span>
              <span className="text-xs font-semibold text-[#86868B] tabular-nums">
                {currentStage.stepNo} / 04
              </span>
            </div>

            {/* 连续 Apple 蓝滚动进度轨 */}
            <div className="h-1 w-full rounded-full bg-black/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#0071E3] origin-left"
                style={
                  prefersReduced
                    ? { width: `${((activeIdx + 1) / stages.length) * 100}%` }
                    : { scaleX: scrollYProgress }
                }
              />
            </div>

            {/* 4 步切换胶囊（兼顾滚动触发与直接点按跳转） */}
            <div className="grid grid-cols-4 gap-1 sm:gap-2">
              {stages.map((st, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`min-h-[40px] px-1.5 sm:px-3 rounded-2xl text-[11px] sm:text-xs font-semibold transition-all text-center sm:text-left truncate ${
                      active
                        ? 'bg-[#1D1D1F] text-white shadow-[0_4px_12px_rgba(0,0,0,0.16)]'
                        : 'bg-white/65 text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    <span className={active ? 'text-[#2997FF] mr-1' : 'text-[#0071E3] mr-1'}>
                      {st.stepNo}
                    </span>
                    <span className="hidden sm:inline">{st.label}</span>
                    <span className="sm:hidden">{st.label.slice(0, 4)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 核心固定展示视窗：左栏叙述文案 + 右栏内容演示卡 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center"
            >
              {/* 左栏：文字叙事与明确动作 */}
              <div className="lg:col-span-6 space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
                  {currentStage.title}
                  <span className="text-[#6E6E73] block sm:inline">{currentStage.subTitle}</span>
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

              {/* 右栏：随着阶段切换的精密视觉面板 */}
              <div className="lg:col-span-6">
                {activeIdx === 0 && (
                  <div className="rounded-[24px] bg-[#F5F5F7] p-4 sm:p-5 border border-black/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-[#0071E3]" />
                        互联网产品全链路 18 岗全景
                      </span>
                      <span className="text-[#0071E3]">10k–18k+ 起</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { no: '01', name: '产研设计', detail: 'PM / 研发 / UI / 测试' },
                        { no: '02', name: '增长获客 ★', detail: '海外投放 / 达人媒介' },
                        { no: '03', name: '运营转化 ★', detail: '电商运营 / 直播 / 用户' },
                        { no: '04', name: '商业变现 ★', detail: '商务销售 / KA / CSM' },
                      ].map((item, idx) => (
                        <div
                          key={item.no}
                          className={`rounded-2xl p-3 text-xs ${
                            idx > 0
                              ? 'bg-[#1D1D1F] text-white'
                              : 'bg-white text-[#1D1D1F] border border-black/5'
                          }`}
                        >
                          <div className="font-semibold">
                            <span className="text-[#0071E3] mr-1">{item.no}</span>
                            {item.name}
                          </div>
                          <div
                            className={`text-[11px] mt-1 ${
                              idx > 0 ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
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
                  <SpotlightCard className="rounded-[24px] card-3d-dark text-white p-5 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#2997FF] inline-flex items-center gap-1.5">
                        <Compass className="w-4 h-4" />
                        30 秒提问匹配演示
                      </span>
                      <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-full text-white/90">
                        支持 30 题深度 MBTI
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-1">
                      <div>
                        <div className="text-xs text-[#A1A1A6]">最佳匹配推荐方向</div>
                        <div className="text-xl sm:text-2xl font-semibold mt-0.5">
                          海外投放 · Media Buyer
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl sm:text-3xl font-semibold text-[#2997FF]">
                          <NumberTicker value={94} suffix="%" />
                        </div>
                        <div className="text-[10px] text-[#A1A1A6]">能力契合度</div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.08] p-3 text-xs text-[#D2D2D7] leading-relaxed">
                      匹配理由：对 ROI 与数据波动敏感、具备外语读写优势，适合先以实操拆解 Demo 破局。
                    </div>
                  </SpotlightCard>
                )}

                {activeIdx === 2 && (
                  <div className="rounded-[24px] bg-[#F5F5F7] p-4 sm:p-5 border border-black/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#0071E3]" />
                        STAR 量化改造 & 免费资料包
                      </span>
                      <span className="text-[#0071E3] inline-flex items-center gap-1">
                        <FolderDown className="w-3.5 h-3.5" />
                        3 份免登录下载
                      </span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-xl bg-white p-2.5 text-[#86868B] line-through">
                        改前：负责校内活动宣传与日常推文排版，协助统计报名。
                      </div>
                      <div className="rounded-xl bg-[#0071E3]/[0.08] border border-[#0071E3]/20 p-2.5 text-[#1D1D1F] font-medium">
                        改后：独立跑通 12 组社媒素材 AB 测试，点击率从 1.1% 提至 2.4%，单条获客成本降 31%。
                      </div>
                    </div>
                  </div>
                )}

                {activeIdx === 3 && (
                  <SpotlightCard className="rounded-[24px] card-3d-dark text-white p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#2997FF]">双阶梯 1v1 陪伴交付</span>
                      <span className="text-[#A1A1A6]">透明契约 · 无套路</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl bg-white/[0.08] p-3.5 space-y-1">
                        <div className="text-[#2997FF] font-semibold">在读生实习陪跑</div>
                        <div className="text-xl font-semibold">¥699 一口价</div>
                        <p className="text-[11px] text-[#A1A1A6]">
                          0 尾款 · 含不限次改简历 + Demo + 3 次模拟 + 秋招全额抵定金
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.12] border border-white/15 p-3.5 space-y-1">
                        <div className="text-white font-semibold">全职 4 岗陪跑</div>
                        <div className="text-xl font-semibold">¥699 + 首月 30%</div>
                        <p className="text-[11px] text-[#D2D2D7]">
                          入职发首月工资后结清税后 30%，覆盖改简历至谈薪内推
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
