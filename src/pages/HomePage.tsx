import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { INDUSTRY_SECTORS, PUBLIC_ROLES, getRoleTrend } from '../data/roleTrends';
import { SplitButton } from '../components/dsk/SplitButton';
import { SectionHeader } from '../components/dsk/SectionHeader';
import { HeroCorridorCanvas } from '../components/dsk/HeroCorridorCanvas';
import { RollingNumber } from '../components/dsk/RollingNumber';

interface HomePageProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

const CORE_SKILL_CARDS = [
  {
    no: '01',
    en: 'RESUME ARCHITECTURE',
    title: '单栏简历结构与 STAR 量化写法',
    desc: '剔除自我评价空话与花哨双栏表格，通过“动作 + 场景 + 量化结果”通过大厂 ATS 机筛。',
    metrics: '95%+ HR 首屏 15 秒抓取效率',
  },
  {
    no: '02',
    en: 'JD DECODING & DEMO',
    title: 'JD 关键词拆解与零实习作品集补齐',
    desc: '把学校作业、社团宣传、闲鱼卖货翻译成产品文档、竞品拆解 Demo 与漏斗数据表。',
    metrics: '跨专业与零实习破冰核心武器',
  },
  {
    no: '03',
    en: 'INTERVIEW FRAMEWORK',
    title: '通用面试 100 问底层应答模板',
    desc: '覆盖自我介绍、简历深挖、抗压冲突、情景题与反问环节，先结论后论据稳住节奏。',
    metrics: '先免费试读前 30 题 · 100 题逐字稿可打包获取',
  },
  {
    no: '04',
    en: 'POST-INTERVIEW REVIEW',
    title: '面试后 30 分钟结构化复盘 SOP',
    desc: '记录面试官高频追问原话、定位“表达失误”与“硬能力缺口”，每多面一场都肉眼可见变强。',
    metrics: '配套免费 PDF & CSV 复盘表直接下载',
  },
];

// 8x8 极简黑白建筑矩阵像素图案（ds-k.site 视觉符号）
const PIXEL_MATRIX = [
  1, 1, 1, 0, 1, 1, 0, 1,
  1, 0, 1, 1, 0, 1, 1, 0,
  0, 1, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 0, 1, 0, 0, 1,
  1, 0, 0, 1, 1, 1, 0, 1,
  0, 1, 1, 0, 1, 0, 1, 1,
  1, 1, 0, 1, 0, 1, 1, 0,
  1, 0, 1, 1, 1, 0, 0, 1,
];

export function HomePage({ onOpenPackModal }: HomePageProps) {
  const flowRailRef = useRef<HTMLDivElement | null>(null);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [guideFilter, setGuideFilter] = useState<string>('全部');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [voiceIdx, setVoiceIdx] = useState(0);

  const previewRoles = PUBLIC_ROLES.slice(0, 8);
  const guideCategories = ['全部', '行业与选岗', '简历优化', '面试突破', '面后复盘'];
  const filteredGuides =
    guideFilter === '全部'
      ? siteConfig.guideArticles
      : siteConfig.guideArticles.filter((g) => g.category === guideFilter);

  const scrollFlow = (dir: 'prev' | 'next') => {
    const el = flowRailRef.current;
    if (!el) return;
    const stepWidth = el.clientWidth < 640 ? 290 : 380;
    el.scrollBy({ left: dir === 'next' ? stepWidth : -stepWidth, behavior: 'smooth' });
  };

  const activeVoice = siteConfig.readerVoices[voiceIdx];

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-txt)]">
      {/* ============================================================
          SECTION 01: HERO (建筑感黑白透视画布 + 极简定位标题 + 分体 CTA)
      ============================================================ */}
      <section className="relative min-h-[calc(100svh-56px)] flex flex-col justify-between border-b border-[var(--color-light)] overflow-x-clip">
        <HeroCorridorCanvas />

        {/* 顶部对齐条 */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between gap-4 font-display text-[11px] uppercase tracking-[0.16em] text-[var(--color-gray)]">
          <div className="inline-flex items-center gap-2 text-[var(--color-txt)]">
            <span className="w-2 h-2 bg-[var(--color-txt)] inline-block" aria-hidden="true" />
            <span>PUBLIC WELFARE CAREER ARCHIVE · 2026</span>
          </div>
          <span className="hidden sm:inline tabular-nums">17 ROLES / GENERAL SKILLS / ¥199 PACK</span>
        </div>

        {/* 中央主体宣言 */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-5xl md:text-[64px] font-semibold tracking-tight leading-[1.12] text-[var(--color-txt)]">
              大学生互联网求职
              <br className="hidden sm:block" />
              公益知识库与实战资料档案
            </h1>
            <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-[var(--color-gray)] leading-relaxed max-w-2xl">
              把真实行业格局、岗位工作内容、城市薪资带、未来 3 年 AI 需求趋势，以及简历优化/高频面试/面后复盘方法完全免费讲透；想要省时套用，提供 {siteConfig.pack.price} 全套实战资料包。
            </p>

            {/* 双主 CTA 分体按钮 */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <SplitButton label="浏览行业与 17 岗位百科" to="/roles" variant="primary" />
              <SplitButton label="学通用求职技能与复盘" to="/skills" variant="outline" />
            </div>
          </div>
        </div>

        {/* 底部独立站点注解条（pb-24 避开底部居中悬浮 Dock，确保首屏零遮挡） */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 pb-24 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs border-t border-[var(--color-light)] bg-[var(--color-bg)]/90 backdrop-blur-[2px]">
          <div className="flex items-center gap-2 text-[var(--color-gray)] flex-wrap">
            <span className="px-1.5 py-0.5 border border-[var(--color-light)] font-display text-[10px] uppercase text-[var(--color-txt)]">
              STANDALONE
            </span>
            <span>「海外投放（Google / Meta Ads）」专项业务已拆分为独立网站运营：</span>
            <a
              href={siteConfig.overseasUa.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--color-txt)] underline underline-offset-4 hover:opacity-75"
            >
              <span>Alex 海外投放陪跑站</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-[var(--color-light)]">/</span>
            <a
              href={siteConfig.overseasUa.academy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--color-txt)] underline underline-offset-4 hover:opacity-75"
            >
              <span>535 页投放知识库</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <span className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--color-gray)]">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </section>

      {/* ============================================================
          SECTION 02: ■ ABOUT (公益定位与 ¥199 变现界线说明)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader enLabel="ABOUT · MISSION" rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">01</span>} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl md:text-[38px] font-semibold leading-[1.28] tracking-tight">
              把信息差完全免费公开，只收一份整理与模板工具包的成本价。
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm sm:text-[15px] text-[var(--color-gray)] leading-relaxed">
              校招季大多数同学不是不努力，而是“根本不知道这个岗日常在干嘛、3年后值不值钱、简历第一行该写什么关键词”。在这里，行业趋势、17 大岗位全拆解、简历诊断和前 30 道面试试读全部免费开源。
            </p>
            <div className="border-t border-[var(--color-light)] divide-y divide-[var(--color-light)] text-xs">
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--color-gray)]">适用人群</span>
                <span className="font-medium text-right">在校大学生 / 毕业 0–2 年求职新人</span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--color-gray)]">公益开放内容</span>
                <span className="font-medium text-right">行业需求趋势 · 岗位薪资 · 简历与复盘方法</span>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <span className="text-[var(--color-gray)]">完整实操资料包</span>
                <span className="font-medium text-right font-display">{siteConfig.pack.price} · Word 模板 + 100 题逐字稿 + 复盘套装</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 03: ■ INDUSTRIES & ROLES (四大行业环节 + 岗位样本表 + 独立出海引导)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="INDUSTRIES & ROLES"
          title="看清互联网四大环节与真实岗位生态"
          subtitle="涵盖 17 个主流岗位的工作日常、城市/年限薪资区间，以及 2026–2030 年 AI 重塑下的真实用人需求。"
          rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">02</span>}
        />

        {/* 四大环节建筑网格 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--color-light)]">
          {INDUSTRY_SECTORS.map((sector) => (
            <Link
              key={sector.id}
              to={`/roles?stage=${sector.id}`}
              className="group p-6 sm:p-8 border-r border-b border-[var(--color-light)] bg-[var(--color-bg)] hover:bg-[var(--color-surface)] transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-display text-xs text-[var(--color-gray)] mb-4">
                  <span className="tracking-[0.14em] uppercase">{sector.enTitle}</span>
                  <span className="tabular-nums font-semibold text-[var(--color-txt)]">
                    [{sector.no}]
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                  {sector.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[var(--color-gray)] leading-relaxed">
                  {sector.overview}
                </p>
              </div>
              <div className="pt-4 border-t border-[var(--color-light)] space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <span className="font-display uppercase text-[var(--color-gray)] shrink-0">未来需求:</span>
                  <span className="text-[var(--color-txt)]">{sector.futureDirection}</span>
                </div>
                <div className="flex items-center justify-between pt-2 font-medium text-[var(--color-txt)]">
                  <span>查看该环节全部岗位与薪资</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 代表岗位速览表（含未来趋势列） */}
        <div className="mt-10 border border-[var(--color-light)]">
          <div className="px-4 sm:px-6 py-3 bg-[var(--color-surface)] border-b border-[var(--color-light)] flex items-center justify-between text-xs font-display uppercase tracking-[0.12em] text-[var(--color-gray)]">
            <span>REPRESENTATIVE ROLES SNAPSHOT（点击任意岗位看完整百科）</span>
            <span>8 / {PUBLIC_ROLES.length} ROLES</span>
          </div>

          <div className="divide-y divide-[var(--color-light)]">
            {previewRoles.map((role) => {
              const trend = getRoleTrend(role.slug);
              return (
                <Link
                  key={role.slug}
                  to={`/roles/${role.slug}`}
                  className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-[var(--color-surface)] transition-colors min-h-[56px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-semibold text-sm sm:text-base text-[var(--color-txt)] truncate">
                      {role.name}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-gray)] shrink-0">
                      {trend.demandTrend}
                    </span>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4 text-xs">
                    <span className="text-[var(--color-gray)] truncate max-w-[240px] hidden lg:inline">
                      {trend.coreIndustryTag}
                    </span>
                    <span className="font-display font-medium text-[var(--color-txt)] tabular-nums shrink-0">
                      {role.entrySalaryBadge}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--color-gray)] shrink-0" />
                  </div>
                </Link>
              );
            })}

            {/* 独立标注栏：海外投放已拆分专题站（保留双站外链入口） */}
            <div className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--color-surface)] min-h-[56px]">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-display uppercase px-2 py-0.5 border border-[var(--color-txt)] shrink-0">
                  {siteConfig.overseasUa.badge}
                </span>
                <span className="font-semibold text-sm sm:text-base">
                  海外投放（Google Ads / Meta Ads 商业化投放）
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <a
                  href={siteConfig.overseasUa.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-75 min-h-[44px]"
                >
                  <span>Alex 海外投放陪跑站</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-[var(--color-light)]">|</span>
                <a
                  href={siteConfig.overseasUa.academy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-75 min-h-[44px]"
                >
                  <span>535 页投放知识库</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 border-t border-[var(--color-light)] flex justify-between items-center gap-4 flex-wrap">
            <span className="text-xs text-[var(--color-gray)]">
              全部 17 个站内公益岗位均含城市/年限薪资对比图、前置技能 Checklist 与 10 道真实面试题。
            </span>
            <SplitButton label="查看全部 17 个岗位" to="/roles" variant="outline" size="sm" />
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 04: ■ CORE SKILLS (全屏暗黑反色粘性展示区 — ds-k.site 灵魂段落)
          注：根元素严格使用 overflow-x-clip 保证 sticky 生效
      ============================================================ */}
      <section className="bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] py-16 sm:py-24 border-b border-white/15">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <SectionHeader
            enLabel="CORE JOB-HUNTING SKILLS"
            inverted
            rightSlot={<span className="font-display text-xs text-white/60 tabular-nums">03</span>}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* 左侧 Sticky 固定导览 */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="font-display text-xs uppercase tracking-[0.16em] text-white/55 tabular-nums">
                ACTIVE MODULE · STEP 0{activeSkillIdx + 1} / 04
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-[1.22]">
                无论你冲刺技术、产品还是运营，这 4 项底层能力决定了你能不能拿到 Offer。
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                不要用“一份简历海投 200 家”的勤奋掩盖方法论的懒惰。下面每一步都有可直接在线自测的工具和免费复盘表格。
              </p>

              {/* 快速索引条 */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {CORE_SKILL_CARDS.map((card, i) => (
                  <button
                    key={card.no}
                    type="button"
                    onClick={() => setActiveSkillIdx(i)}
                    className={`min-h-[44px] font-display text-xs border transition-colors ${
                      activeSkillIdx === i
                        ? 'bg-white text-[#141414] border-white font-semibold'
                        : 'border-white/25 text-white/70 hover:border-white/60'
                    }`}
                  >
                    {card.no}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <SplitButton label="打开求职技能完整手册" to="/skills" variant="inverted" />
              </div>
            </div>

            {/* 右侧滚动白边叠加卡片 */}
            <div className="lg:col-span-7 space-y-4">
              {CORE_SKILL_CARDS.map((card, idx) => {
                const isSelected = activeSkillIdx === idx;
                return (
                  <div
                    key={card.no}
                    onMouseEnter={() => setActiveSkillIdx(idx)}
                    onClick={() => setActiveSkillIdx(idx)}
                    className={`p-6 sm:p-8 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-white bg-white/[0.06]'
                        : 'border-white/20 bg-transparent hover:border-white/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-display text-xs uppercase tracking-[0.14em] text-white/55 mb-4">
                      <span>{card.en}</span>
                      <span className="tabular-nums text-white font-semibold">{card.no}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{card.title}</h3>
                    <p className="mt-3 text-sm text-white/75 leading-relaxed">{card.desc}</p>
                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/65">
                      <span>核心目标：{card.metrics}</span>
                      <Link
                        to={
                          idx < 2
                            ? '/skills#resume'
                            : idx === 2
                            ? '/skills#interview'
                            : '/skills#review'
                        }
                        className="underline underline-offset-4 text-white hover:opacity-80 min-h-[44px] inline-flex items-center shrink-0 ml-3"
                      >
                        立即使用 →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 05: ■ KNOWLEDGE SYSTEM (超大数字指标 + Sticky 像素矩阵 + 5 原则)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="KNOWLEDGE SYSTEM"
          rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">04</span>}
        />

        {/* 3 大等宽超大数字指标 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[var(--color-light)]">
          <div className="p-6 sm:p-8 border-r border-b border-[var(--color-light)]">
            <div className="text-5xl sm:text-6xl font-bold tracking-tight">
              <RollingNumber value={17} suffix="+" />
            </div>
            <div className="mt-3 text-sm font-semibold">站内免费互联网岗位百科</div>
            <p className="mt-1 text-xs text-[var(--color-gray)]">覆盖产研、增长、运营与商务全链条，含 170 道分岗真题</p>
          </div>
          <div className="p-6 sm:p-8 border-r border-b border-[var(--color-light)]">
            <div className="text-5xl sm:text-6xl font-bold tracking-tight">
              <RollingNumber value={100} suffix="题" />
            </div>
            <div className="mt-3 text-sm font-semibold">通用面试高频题库与逐字拆解</div>
            <p className="mt-1 text-xs text-[var(--color-gray)]">第 1–30 题全站免费试读下载，完整 100 题收录于资料包</p>
          </div>
          <div className="p-6 sm:p-8 border-r border-b border-[var(--color-light)]">
            <div className="text-5xl sm:text-6xl font-bold tracking-tight">
              <RollingNumber value={199} prefix="¥" />
            </div>
            <div className="mt-3 text-sm font-semibold">四合一全套实战资料合集</div>
            <p className="mt-1 text-xs text-[var(--color-gray)]">一次打包全部岗位资料、Word 简历模板、100 题与复盘工具</p>
          </div>
        </div>

        {/* 下部：左侧 Sticky 像素矩阵 + 右侧 5 条通用原则 */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="grid grid-cols-8 gap-1.5 w-40 p-3 border border-[var(--color-light)] bg-[var(--color-surface)]">
              {PIXEL_MATRIX.map((cell, idx) => (
                <span
                  key={idx}
                  className={`aspect-square block ${
                    cell === 1 ? 'bg-[var(--color-txt)]' : 'bg-[var(--color-light)]/50'
                  }`}
                />
              ))}
            </div>
            <h3 className="text-xl font-semibold tracking-tight">大学生求职少走弯路的 5 条基本原则</h3>
            <p className="text-xs text-[var(--color-gray)] leading-relaxed">
              校招是一场信息效率战，而不是自我感动战。把每一步做在关键点上，回报率远高于盲目投递。
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
            {siteConfig.universalPrinciples.map((item) => (
              <div key={item.no} className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6">
                <span className="font-display text-sm text-[var(--color-gray)] tabular-nums shrink-0">
                  ({item.no})
                </span>
                <div>
                  <h4 className="text-lg font-semibold tracking-tight">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-[var(--color-gray)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 06: ■ JOB HUNT FLOW (5 步横排滚动流程条)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="STANDARD WORKFLOW"
          title="从迷茫到拿 Offer 的 5 步标准求职流"
          rightSlot={
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollFlow('prev')}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--color-light)] hover:border-[var(--color-txt)] transition-colors"
                aria-label="向左滚动步骤"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollFlow('next')}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--color-light)] hover:border-[var(--color-txt)] transition-colors"
                aria-label="向右滚动步骤"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          }
        />

        <div
          ref={flowRailRef}
          className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2"
        >
          {siteConfig.jobHuntFlow.map((step) => (
            <div
              key={step.step}
              className="snap-start shrink-0 w-[80vw] sm:w-[320px] p-6 border border-[var(--color-light)] bg-[var(--color-bg)] flex flex-col justify-between gap-6"
            >
              <div>
                <div className="font-display text-3xl font-bold text-[var(--color-txt)] tabular-nums mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm text-[var(--color-gray)] leading-relaxed">{step.desc}</p>
              </div>
              <div className="pt-3 border-t border-[var(--color-light)] font-display text-[11px] uppercase tracking-[0.12em] text-[var(--color-gray)]">
                PHASE {step.step} / 05
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 07: ■ CAREER PACK · ¥199 (核心打包产品与公益界线对比)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="ALL-IN-ONE PACK · ¥199"
          title="公益免费学方法，想要省下几周整理时间就直接带走 ¥199 全套资料包"
          rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">05</span>}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[var(--color-light)]">
          {/* 左侧：全站公益免费模块 */}
          <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--color-light)] flex flex-col justify-between gap-6">
            <div>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-3">
                01 / FREE FOR ALL STUDENTS
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">全站免费公益内容（¥0）</h3>
              <ul className="mt-5 space-y-3 text-sm text-[var(--color-txt)]">
                {[
                  '17 大互联网岗位工作内容、KPI 与真实红利/劝退点',
                  '一线/新一线/二线城市与 0–5 年薪资横向对比图表',
                  '2026–2030 AI 趋势洞察与未来岗位需求预测',
                  '简历 10 项自查诊断工具 + 前 30 道面试题试读下载',
                  '面试后 30 分钟复盘 SOP + 可下载 PDF/CSV 复盘记录表',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-[var(--color-txt)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <SplitButton label="免费领取试读与表格" to="/skills#review" variant="outline" />
          </div>

          {/* 右侧：¥199 全套资料包 */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-4 font-display text-xs uppercase tracking-[0.14em] text-white/60 mb-3">
                <span>02 / COMPLETE PRACTICAL BUNDLE</span>
                <span className="text-white text-2xl font-bold tabular-nums">{siteConfig.pack.price}</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">{siteConfig.pack.name}</h3>
              <div className="mt-5 divide-y divide-white/15 border-t border-b border-white/15">
                {siteConfig.pack.parts.map((part) => (
                  <div key={part.no} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xs text-white/50 tabular-nums">{part.no}</span>
                      <div>
                        <div className="font-medium text-sm sm:text-base">{part.title}</div>
                        <div className="text-xs text-white/65 mt-0.5">{part.subtitle}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-display px-2 py-0.5 border border-white/25 text-white/80 shrink-0 self-start sm:self-center">
                      {part.deliverables[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SplitButton
                label={`获取全套资料包（${siteConfig.pack.price}）`}
                onClick={() => onOpenPackModal('首页资料包专区')}
                variant="inverted"
              />
              <Link
                to="/pack"
                className="min-h-[44px] px-3 inline-flex items-center gap-1 text-xs underline underline-offset-4 text-white/80 hover:text-white"
              >
                <span>查看完整目录与试读文件</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 08: ■ GUIDES (左过滤右列表专栏)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="PUBLIC GUIDES"
          title="求职实用文章与深度拆解"
          rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">06</span>}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 左侧筛选 */}
          <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-2">
            {guideCategories.map((cat) => {
              const active = guideFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGuideFilter(cat)}
                  className={`min-h-[44px] px-4 text-left text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] border-[var(--color-btn-bg)]'
                      : 'bg-[var(--color-bg)] text-[var(--color-txt)] border-[var(--color-light)] hover:border-[var(--color-txt)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 右侧列表 */}
          <div className="lg:col-span-8 border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
            {filteredGuides.map((article) => (
              <Link
                key={article.id}
                to={article.category === '行业与选岗' ? '/roles' : '/skills'}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3 font-display text-xs text-[var(--color-gray)]">
                    <span className="px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-txt)]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-gray)] leading-relaxed max-w-2xl">
                    {article.summary}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--color-gray)] group-hover:text-[var(--color-txt)]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 09: ■ FAQ (1px 手风琴解答)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[var(--color-light)]">
        <SectionHeader
          enLabel="FREQUENT QUESTIONS"
          title="常见问题与定位说明"
          rightSlot={<span className="font-display text-xs text-[var(--color-gray)]">07</span>}
        />

        <div className="mt-8 border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full py-5 min-h-[56px] flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-xs text-[var(--color-gray)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-base sm:text-lg font-semibold tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pl-8 sm:pl-9 pr-4 text-sm text-[var(--color-gray)] leading-relaxed max-w-3xl">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          SECTION 10: ■ VOICES (读者反馈 01 | 04 极简切换)
      ============================================================ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <SectionHeader
          enLabel="STUDENT VOICES"
          rightSlot={
            <div className="flex items-center gap-3 font-display text-xs tabular-nums">
              <span>
                0{voiceIdx + 1} <span className="text-[var(--color-gray)]">| 0{siteConfig.readerVoices.length}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setVoiceIdx((i) => (i - 1 + siteConfig.readerVoices.length) % siteConfig.readerVoices.length)
                  }
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--color-light)] hover:border-[var(--color-txt)]"
                  aria-label="上一条读者反馈"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceIdx((i) => (i + 1) % siteConfig.readerVoices.length)}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--color-light)] hover:border-[var(--color-txt)]"
                  aria-label="下一条读者反馈"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          }
        />

        <div className="mt-8 p-6 sm:p-10 border border-[var(--color-light)] bg-[var(--color-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-light)] text-xs font-display uppercase tracking-[0.12em] text-[var(--color-gray)]">
            <span>{activeVoice.tag}</span>
            <span>{activeVoice.status}</span>
          </div>
          <blockquote className="mt-6 text-lg sm:text-2xl font-medium tracking-tight leading-relaxed text-[var(--color-txt)]">
            “{activeVoice.quote}”
          </blockquote>
          <div className="mt-6 text-xs text-[var(--color-gray)]">
            <span className="font-semibold text-[var(--color-txt)]">{activeVoice.name}</span>
            <span className="mx-2">/</span>
            <span>{activeVoice.roleLabel}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
