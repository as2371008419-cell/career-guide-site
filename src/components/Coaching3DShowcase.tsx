import { useEffect, useState } from 'react';
import {
  FileText,
  BookMarked,
  FolderKanban,
  Mic,
  ClipboardList,
  BadgeDollarSign,
  Send,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface Coaching3DShowcaseProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

interface StagePillar {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  badge: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
  mockupLines: string[];
  icon: typeof FileText;
}

const PILLARS: StagePillar[] = [
  {
    id: 'resume',
    num: '01',
    shortTitle: '简历优化',
    title: '1v1 简历深度重构 + 实操 Demo',
    badge: '破除已读不回',
    metricLabel: '平均初筛通过率提升',
    metricValue: '3.2×',
    summary: '不套空洞模板，深挖校园与零散经历，按 STAR 量化重写并指导 1 份专属行业拆解 Demo。',
    mockupLines: ['✓ Word + PDF 单栏极简双版本交付', '✓ 按目标岗位定制多份投递侧重版', '✓ 附 1 页竞品拆解/红人表作品集'],
    icon: FileText,
  },
  {
    id: 'questions',
    num: '02',
    shortTitle: '定制面经',
    title: '按目标公司定制高频押题面经',
    badge: '直击 2026 真实追问',
    metricLabel: '核心追问命中率',
    metricValue: '85%+',
    summary: '拒绝网上过时八股，针对你约面的具体公司与 JD 输出业务官最爱问的实战排查题与反问清单。',
    mockupLines: ['✓ 岗位高频 30 题逐字高分框架', '✓ 针对目标公司业务线专项押题', '✓ 5 句高情商面试反问加分话术'],
    icon: BookMarked,
  },
  {
    id: 'materials',
    num: '03',
    shortTitle: '职业资料',
    title: '全站 18 岗职业资料库免费解锁',
    badge: '陪跑免费全套赠送',
    metricLabel: '实战模板与文档',
    metricValue: '全套解锁',
    summary: '包含完整 100 道通用面试逐字稿、英文开发信模板、ROI 测算表与优质公司避坑白名单。',
    mockupLines: ['✓ 100 道通用面试完整逐字解析', '✓ 海外投放 ROI 看板 / 英文开发信库', '✓ 避开血汗电销与皮包代理白名单'],
    icon: FolderKanban,
  },
  {
    id: 'mock',
    num: '04',
    shortTitle: '模拟面试',
    title: '高频 1v1 实战语音模拟面试',
    badge: '全真高压演练',
    metricLabel: '单场深度实战时长',
    metricValue: '60 min',
    summary: '1:1 还原一线业务主管连环追问与压力测试，把紧张和卡壳全留在模拟里，真实面试游刃有余。',
    mockupLines: ['✓ 40 分钟全真业务面 / HR 面追问', '✓ 20 分钟逐题拆解失分点与话术重构', '✓ 实习陪跑含 3 次 / 全职陪跑不限次'],
    icon: Mic,
  },
  {
    id: 'review',
    num: '05',
    shortTitle: '复盘总结',
    title: '每场真实面试后 24h 逐题复盘',
    badge: '快速迭代拿结果',
    metricLabel: '平均拿 Offer 周期',
    metricValue: '3–6 周',
    summary: '每面完一场立刻书面复盘：揪出暴露学生气的回答与隐形扣分点，下一场面试立刻翻盘。',
    mockupLines: ['✓ 24 小时内书面《失分诊断清单》', '✓ 针对卡壳问题直接给重构逐字稿', '✓ 动态更新投递策略与公司梯队'],
    icon: ClipboardList,
  },
  {
    id: 'salary',
    num: '06',
    shortTitle: '谈薪沟通',
    title: 'Offer 评估对比与谈薪博弈指导',
    badge: '稳稳多谈 1k–3k/月',
    metricLabel: '谈薪安全溢价参考',
    metricValue: '+15%',
    summary: '核清无责底薪/绩效/提成与年终口径，识破画饼 Offer，手把手教你多 Offer 温和博弈谈薪。',
    mockupLines: ['✓ 核查公司真实业务盘子与风险', '✓ 算清税前/税后与提成真实到手', '✓ 定制 HR 谈薪与延缓签字话术'],
    icon: BadgeDollarSign,
  },
  {
    id: 'referral',
    num: '07',
    shortTitle: '内推机会',
    title: '精选出海与大厂内推渠道同步',
    badge: '打破招聘信息差',
    metricLabel: '覆盖优质企业池',
    metricValue: '32+ 家',
    summary: '定期同步靠谱的日常实习、暑期转正及校招/社招直推与内推机会，配合高回复率直投话术。',
    mockupLines: ['✓ 深圳/广州/上海/杭州核心出海圈', '✓ 优先同步内部急招实习与校招坑', '✓ 持续跟进入职前 30 天稳过试用期'],
    icon: Send,
  },
];

/**
 * 陪跑 7 大核心服务 3D 立体空间舞台
 */
export function Coaching3DShowcase({ onOpenWeChat }: Coaching3DShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PILLARS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = PILLARS[activeIdx];
  const Icon = current.icon;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <div
      className="relative overflow-hidden rounded-[32px] card-3d-dark text-white p-5 sm:p-8 lg:p-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ rx: 0, ry: 0 });
      }}
    >
      {/* 空间极光弥散光晕 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 w-80 h-80 rounded-full bg-[#0071E3]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <div className="relative z-10 space-y-6">
        {/* 顶栏说明 + 7 步交互式立体胶囊选择条 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[#2997FF]">
              <Sparkles className="w-3.5 h-3.5" />
              3D 全流程陪跑闭环 · 点击切换每一步交付建模
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2.5">
              从 0 到拿高薪 Offer 的 7 大实战交付。
            </h2>
          </div>

          <div className="text-xs text-[#A1A1A6] shrink-0">
            实习陪跑 <strong className="text-white">¥699 一口价</strong> ｜ 全职陪跑{' '}
            <strong className="text-[#2997FF]">定金 ¥699 + 首月 30%</strong>
          </div>
        </div>

        {/* 7 大服务胶囊导航（自动轮播高亮，支持随时点击切换） */}
        <div className="-mx-2 px-2 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 w-max py-1">
            {PILLARS.map((p, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                  className={`shrink-0 min-h-[42px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all duration-300 ${
                    active
                      ? 'bg-[#0071E3] text-white shadow-[0_6px_18px_rgba(0,113,227,0.45)] scale-[1.03]'
                      : 'bg-white/10 text-[#A1A1A6] hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span className="tabular-nums opacity-75">{p.num}</span>
                  <span>{p.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D 悬浮交付物建模舞台 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-1">
          {/* 左侧：当前模块立体悬浮主模型 */}
          <div
            onPointerMove={handlePointerMove}
            className="lg:col-span-7 perspective-1200 flex items-center justify-center py-2"
          >
            <div
              className="relative w-full max-w-[440px] preserve-3d transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx + 4}deg) rotateY(${tilt.ry - 4}deg)`,
              }}
            >
              {/* 底层堆叠卡片（营造 3D 多层卡片叠放景深） */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 -bottom-3 h-full rounded-[24px] bg-white/[0.06] border border-white/10"
                style={{ transform: 'translateZ(-24px) scale(0.94)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-1.5 h-full rounded-[24px] bg-white/[0.09] border border-white/15"
                style={{ transform: 'translateZ(-12px) scale(0.97)' }}
              />

              {/* 主前景 3D 磨砂玻璃交付卡 */}
              <div className="relative rounded-[24px] bg-gradient-to-br from-white/[0.16] via-white/[0.1] to-white/[0.05] backdrop-blur-xl border border-white/20 p-5 sm:p-6 shadow-[0_24px_54px_rgba(0,0,0,0.45)]">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#0071E3] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,113,227,0.45)] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-[#2997FF]">
                        STEP {current.num} · {current.badge}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                        {current.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* 动态可视化数据小组件（模拟面试展示声波，其余展示核心指标） */}
                <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5 mb-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-[#A1A1A6] block">{current.metricLabel}</span>
                    <span className="text-2xl font-bold text-[#2997FF] tabular-nums">
                      {current.metricValue}
                    </span>
                  </div>

                  {current.id === 'mock' ? (
                    <div className="flex items-end gap-1 h-8">
                      {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.95].map((h, i) => (
                        <span
                          key={i}
                          className="w-1.5 rounded-full bg-[#2997FF]"
                          style={{
                            height: `${Math.round(h * 100)}%`,
                            animation: `eqPulse ${0.8 + (i % 3) * 0.25}s ease-in-out ${i * 0.1}s infinite`,
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
                      1v1 真人交付
                    </span>
                  )}
                </div>

                {/* 交付物 checklist */}
                <div className="space-y-2">
                  {current.mockupLines.map((line) => (
                    <div
                      key={line}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F5F7] bg-white/[0.06] rounded-xl px-3 py-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2997FF] shrink-0" />
                      <span>{line.replace(/^✓\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：详细说明 + 双路径转化按钮 */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#A1A1A6]">
                当前聚焦：第 {current.num} / 07 步服务交付
              </p>
              <p className="text-sm sm:text-base text-[#F5F5F7] leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-4 text-xs text-[#A1A1A6] leading-relaxed">
              <strong className="text-white block mb-1">💡 商业化升级抵扣权益：</strong>
              大二 / 大三同学先报 <strong className="text-[#2997FF]">¥699 实习陪跑（0 尾款）</strong>
              拿下第一段名企/出海实习，后续秋招若升级【全职垂类陪跑】，可直接全额抵扣 ¥699 定金。
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenWeChat('3D 陪跑舞台-咨询 ¥699 实习陪跑', '【实习陪跑】')}
                className="w-full min-h-[46px] px-5 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
              >
                咨询 ¥699 实习 1v1 陪跑（0 尾款）
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenWeChat('3D 陪跑舞台-咨询全职垂类陪跑', '【求职陪跑】')}
                className="w-full min-h-[46px] px-5 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
              >
                咨询全职垂类陪跑（定金 ¥699 + 首月 30%）
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
