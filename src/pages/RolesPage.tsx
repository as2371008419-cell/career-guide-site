import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckSquare,
  ChevronDown,
  Search,
  Square,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LIFECYCLE_STAGES, LifecycleStage, getRoleBySlug } from '../data/roles';
import {
  INDUSTRY_SECTORS,
  PUBLIC_ROLES,
  getRoleTrend,
  isStandaloneRole,
} from '../data/roleTrends';
import { SectionHeader } from '../components/dsk/SectionHeader';
import { SplitButton } from '../components/dsk/SplitButton';
import { SalaryBarChart } from '../components/SalaryBarChart';

interface RolesPageProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

export function RolesPage({ onOpenPackModal }: RolesPageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialStage = (searchParams.get('stage') as LifecycleStage | 'all') || 'all';
  const [stageFilter, setStageFilter] = useState<LifecycleStage | 'all'>(initialStage);
  const [zeroInternOnly, setZeroInternOnly] = useState(false);
  const [keyword, setKeyword] = useState('');

  // 详情页状态
  const [checkedPrepIds, setCheckedPrepIds] = useState<string[]>([]);
  const [openQuestionIds, setOpenQuestionIds] = useState<number[]>([1]);

  useEffect(() => {
    const paramStage = (searchParams.get('stage') as LifecycleStage | 'all') || 'all';
    setStageFilter(paramStage);
  }, [searchParams]);

  // 载入该岗位的本地 Checklist 状态
  useEffect(() => {
    if (!slug) return;
    try {
      const saved = window.localStorage.getItem(`career-prep-${slug}`);
      setCheckedPrepIds(saved ? JSON.parse(saved) : []);
    } catch {
      setCheckedPrepIds([]);
    }
    setOpenQuestionIds([1]);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const togglePrep = (id: string) => {
    if (!slug) return;
    setCheckedPrepIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(`career-prep-${slug}`, JSON.stringify(next));
      } catch {
        // 忽略无痕模式存储限制
      }
      return next;
    });
  };

  const toggleQuestion = (qid: number) => {
    setOpenQuestionIds((prev) =>
      prev.includes(qid) ? prev.filter((x) => x !== qid) : [...prev, qid]
    );
  };

  const filteredRoles = useMemo(() => {
    return PUBLIC_ROLES.filter((r) => {
      if (stageFilter !== 'all' && r.stage !== stageFilter) return false;
      if (zeroInternOnly && !r.zeroInternFriendly) return false;
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const hit =
          r.name.toLowerCase().includes(q) ||
          r.englishTitle.toLowerCase().includes(q) ||
          r.tagline.toLowerCase().includes(q) ||
          r.hardSkills.some((s) => s.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [stageFilter, zeroInternOnly, keyword]);

  // =========================================================================
  // 视图 A：独立海外投放专题站引导页（当用户访问 /roles/overseas-media-buying）
  // =========================================================================
  if (slug && isStandaloneRole(slug)) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <Link
          to="/roles"
          className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.12em] text-[var(--color-gray)] hover:text-[var(--color-txt)] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回 17 大行业岗位百科</span>
        </Link>

        <div className="mt-6 border border-[var(--color-txt)] bg-[var(--color-surface)] p-6 sm:p-10 space-y-6">
          <div className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] px-2.5 py-1 border border-[var(--color-txt)]">
            <span>{siteConfig.overseasUa.badge}</span>
            <span>/ STANDALONE SITE</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight">
            {siteConfig.overseasUa.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-gray)] leading-relaxed max-w-2xl">
            {siteConfig.overseasUa.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <SplitButton
              label={siteConfig.overseasUa.ctaLabel}
              href={siteConfig.overseasUa.url}
              external
              variant="primary"
            />
            <SplitButton
              label={siteConfig.overseasUa.academy.ctaLabel}
              href={siteConfig.overseasUa.academy.url}
              external
              variant="outline"
            />
            <SplitButton label="继续查看其他 17 个岗位" to="/roles" variant="outline" />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 视图 B：单个岗位全景详情页 (/roles/:slug)
  // =========================================================================
  if (slug) {
    const role = getRoleBySlug(slug);
    if (!role) {
      return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16 space-y-4">
          <h1 className="text-2xl font-semibold">未找到对应岗位</h1>
          <SplitButton label="返回岗位列表" to="/roles" variant="primary" />
        </div>
      );
    }

    const trend = getRoleTrend(role.slug);
    const stageMeta = LIFECYCLE_STAGES.find((s) => s.id === role.stage);
    const prepProgress =
      role.prepChecklist.length > 0
        ? Math.round((checkedPrepIds.length / role.prepChecklist.length) * 100)
        : 0;

    return (
      <div className="pb-16">
        {/* 顶部面包屑与跨岗快速下拉/切换 */}
        <div className="border-b border-[var(--color-light)] bg-[var(--color-bg)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/roles"
              className="inline-flex items-center gap-2 text-xs text-[var(--color-gray)] hover:text-[var(--color-txt)] min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回全部岗位对比表</span>
            </Link>

            <div className="flex items-center gap-2">
              <label htmlFor="quick-role-select" className="text-xs text-[var(--color-gray)]">
                快速切换岗位：
              </label>
              <select
                id="quick-role-select"
                value={role.slug}
                onChange={(e) => navigate(`/roles/${e.target.value}`)}
                className="min-h-[44px] px-3 text-xs border border-[var(--color-light)] bg-[var(--color-bg)] text-[var(--color-txt)] rounded-[2px]"
              >
                {PUBLIC_ROLES.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 岗位 Hero 与 2026-2030 需求面板 */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-14 border-b border-[var(--color-light)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)]">
                <span className="px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-txt)]">
                  {stageMeta?.stepNo} · {stageMeta?.title}
                </span>
                <span>{role.englishTitle}</span>
                {role.zeroInternFriendly && (
                  <span className="px-2 py-0.5 bg-[var(--color-txt)] text-[var(--color-bg)]">
                    零实习友好入门
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">{role.name}</h1>
              <p className="text-base sm:text-lg font-medium text-[var(--color-txt)]">
                {role.tagline}
              </p>
              <p className="text-sm text-[var(--color-gray)] leading-relaxed">{role.heroSummary}</p>
            </div>

            {/* 右侧：未来需求 & AI 影响方盒 */}
            <div className="lg:col-span-5 border border-[var(--color-txt)] bg-[var(--color-surface)] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--color-light)]">
                <span className="font-display text-xs uppercase tracking-[0.14em] font-semibold">
                  ■ 2026–2030 DEMAND & AI IMPACT
                </span>
                <span className="px-2 py-0.5 bg-[var(--color-txt)] text-[var(--color-bg)] text-xs font-medium">
                  {trend.demandTrend}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[var(--color-gray)]">行业用人景气度参考</span>
                <span className="font-display text-2xl font-bold tabular-nums">
                  {trend.demandScore} / 100
                </span>
              </div>
              <div className="h-2 bg-[var(--color-bg)] border border-[var(--color-light)]">
                <div
                  className="h-full bg-[var(--color-txt)]"
                  style={{ width: `${trend.demandScore}%` }}
                />
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed pt-1">
                <div>
                  <span className="font-semibold text-[var(--color-txt)]">未来需求走势：</span>
                  <span className="text-[var(--color-gray)]">{trend.outlookSummary}</span>
                </div>
                <div>
                  <span className="font-semibold text-[var(--color-txt)]">AI 工具影响：</span>
                  <span className="text-[var(--color-gray)]">{trend.aiImpact}</span>
                </div>
                <div className="p-3 bg-[var(--color-bg)] border border-[var(--color-light)]">
                  <span className="font-semibold text-[var(--color-txt)]">应届破局建议：</span>
                  <span className="text-[var(--color-gray)]">{trend.freshGradAdvice}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 吸顶页面锚点条 */}
        <div className="sticky top-14 z-20 bg-[var(--color-bg)]/95 backdrop-blur-sm border-b border-[var(--color-light)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center gap-2 overflow-x-auto scrollbar-none py-1.5">
            {[
              { href: '#work', label: '01 工作内容与KPI' },
              { href: '#salary', label: '02 城市与年限薪资' },
              { href: '#outlook', label: '03 红利与劝退点' },
              { href: '#skills', label: `04 技能备考(${prepProgress}%)` },
              { href: '#questions', label: '05 高频面试 10 题' },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="min-h-[44px] px-3 inline-flex items-center text-xs font-medium whitespace-nowrap border border-transparent hover:border-[var(--color-light)] transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-16 pt-12">
          {/* 01 工作内容与 KPI */}
          <section id="work" className="scroll-mt-32 space-y-6">
            <SectionHeader enLabel="DAILY WORK & KPI" title="核心日常工作与真实考核指标" />
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--color-light)]">
              {role.dailyTasks.map((task, idx) => (
                <div
                  key={task.title}
                  className="p-6 border-r border-b border-[var(--color-light)] space-y-2.5"
                >
                  <div className="font-display text-xs text-[var(--color-gray)] tabular-nums">
                    TASK 0{idx + 1}
                  </div>
                  <h3 className="text-base font-semibold">{task.title}</h3>
                  <p className="text-sm text-[var(--color-gray)] leading-relaxed">
                    {task.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-[var(--color-light)] bg-[var(--color-surface)] p-6">
              <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-4">
                CORE KPI BENCHMARKS（用人部门最看重的结果指标）
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {role.kpis.map((kpi) => (
                  <div key={kpi.name} className="p-4 bg-[var(--color-bg)] border border-[var(--color-light)]">
                    <div className="font-semibold text-sm">{kpi.name}</div>
                    <p className="text-xs text-[var(--color-gray)] mt-1 leading-relaxed">
                      {kpi.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 02 薪资可视化区间图 */}
          <section id="salary" className="scroll-mt-32 space-y-6">
            <SectionHeader
              enLabel="COMPENSATION DATA"
              title="不同城市与工作年限薪资透视"
              subtitle={`应届参考范围：${role.entrySalaryBadge}（含月薪结构与典型公司层级说明）`}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SalaryBarChart
                title="按城市梯度对比（税前月薪 / RMB）"
                subtitle="一线（北上广深）vs 新一线 vs 二线"
                items={role.citySalaries}
                maxScaleK={45}
                variant="dark"
              />
              <SalaryBarChart
                title="按工作年限进阶阶梯（税前月薪 / RMB）"
                subtitle="0–1 年应届 / 1–3 年熟手 / 3–5 年资深与主管"
                items={role.expSalaries}
                maxScaleK={55}
                variant="blue"
              />
            </div>
          </section>

          {/* 03 红利点与真实劝退点 */}
          <section id="outlook" className="scroll-mt-32 space-y-6">
            <SectionHeader enLabel="PROS VS CONS" title="行业红利点 vs 真实劝退反滤镜" />
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--color-light)]">
              <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[var(--color-light)]">
                <div className="font-display text-xs uppercase tracking-[0.14em] mb-4">
                  + WHY ENTER / 为什么值得选这个岗
                </div>
                <ul className="space-y-3 text-sm leading-relaxed">
                  {role.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="font-display font-bold shrink-0">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8 bg-[var(--color-surface)]">
                <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-4">
                  − REALITY CHECK / 入行前必须接受的压力与坑
                </div>
                <ul className="space-y-3 text-sm text-[var(--color-gray)] leading-relaxed">
                  {role.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <span className="font-display font-bold text-[var(--color-txt)] shrink-0">−</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 04 技能树与可持久化备考 Checklist */}
          <section id="skills" className="scroll-mt-32 space-y-6">
            <SectionHeader
              enLabel="SKILLS & CHECKLIST"
              title="前置硬技能与从 0 到 1 备考打卡清单"
              rightSlot={
                <span className="font-display text-xs tabular-nums">
                  PROGRESS {checkedPrepIds.length}/{role.prepChecklist.length} ({prepProgress}%)
                </span>
              }
            />

            <div className="flex flex-wrap gap-2">
              {role.hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs font-medium border border-[var(--color-light)] bg-[var(--color-surface)]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
              {role.prepChecklist.map((item) => {
                const checked = checkedPrepIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePrep(item.id)}
                    className="w-full py-4 px-2 flex items-start justify-between gap-4 text-left hover:bg-[var(--color-surface)] transition-colors min-h-[56px]"
                  >
                    <div className="flex items-start gap-3">
                      {checked ? (
                        <CheckSquare className="w-5 h-5 shrink-0 mt-0.5 text-[var(--color-txt)]" />
                      ) : (
                        <Square className="w-5 h-5 shrink-0 mt-0.5 text-[var(--color-gray)]" />
                      )}
                      <div>
                        <div
                          className={`text-sm font-medium ${
                            checked ? 'line-through text-[var(--color-gray)]' : 'text-[var(--color-txt)]'
                          }`}
                        >
                          {item.title}
                        </div>
                        <p className="text-xs text-[var(--color-gray)] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-display px-2 py-0.5 border border-[var(--color-light)] shrink-0">
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 05 高频面试 10 题 + 资料包承接 */}
          <section id="questions" className="scroll-mt-32 space-y-6">
            <SectionHeader
              enLabel="TOP 10 INTERVIEW QUESTIONS"
              title={`${role.name} 高频面试 10 题（免费公开完整版）`}
              subtitle="点击题目展开面试官核心考察意图与高分应答骨架。"
            />

            <div className="border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
              {role.interviewQuestions.map((q) => {
                const isOpen = openQuestionIds.includes(q.id);
                return (
                  <div key={q.id}>
                    <button
                      type="button"
                      onClick={() => toggleQuestion(q.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left min-h-[56px]"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                        <span className="font-display text-xs text-[var(--color-gray)] tabular-nums shrink-0">
                          Q{String(q.id).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[var(--color-txt)]">
                          {q.question}
                        </span>
                        <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-gray)] shrink-0">
                          {q.difficulty}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-8 sm:pl-10 space-y-3 text-xs sm:text-sm">
                        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-light)]">
                          <span className="font-semibold text-[var(--color-txt)]">考察意图：</span>
                          <span className="text-[var(--color-gray)]">{q.intent}</span>
                        </div>
                        <div className="p-4 border border-[var(--color-light)]">
                          <span className="font-semibold text-[var(--color-txt)]">高分答题框架：</span>
                          <span className="text-[var(--color-txt)] leading-relaxed">{q.framework}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 资料包承接条 */}
            <div className="p-6 sm:p-8 bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-display text-xs uppercase tracking-[0.14em] text-white/60">
                  ■ NEED MORE TEMPLATES & 100 Q&A SCRIPTS?
                </div>
                <p className="text-base sm:text-lg font-semibold mt-1">
                  需要全岗位逐字答案、可编辑 Word 单栏简历模板与面试复盘SOP？
                </p>
              </div>
              <SplitButton
                label={`¥199 全套资料包`}
                onClick={() => onOpenPackModal(`岗位详情：${role.name}`)}
                variant="inverted"
              />
            </div>
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 视图 C：17 大行业岗位全景列表 (/roles)
  // =========================================================================
  const currentSector =
    stageFilter !== 'all' ? INDUSTRY_SECTORS.find((s) => s.id === stageFilter) : null;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
      <SectionHeader
        enLabel="INDUSTRIES / ROLES / TRENDS"
        title="互联网 4 大环节 × 17 个主流岗位全景百科"
        subtitle="帮你一次性横向对比岗位薪资上限、入行门槛、日常工作，以及 AI 时代下的真实未来用人需求。"
        rightSlot={<span className="font-display text-xs tabular-nums">{filteredRoles.length} ROLES</span>}
      />

      {/* 独立海外投放站置顶提示条（提供陪跑站与 535 页知识库双入口） */}
      <div className="border border-[var(--color-txt)] bg-[var(--color-surface)] p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
            <span className="px-2 py-0.5 font-display text-[11px] uppercase border border-[var(--color-txt)] shrink-0">
              {siteConfig.overseasUa.badge}
            </span>
            <span className="font-semibold">找「海外广告投放（Google Ads / Meta Ads）」专项资料？</span>
            <span className="text-[var(--color-gray)] hidden xl:inline">
              该板块已拆分为独立网站运营，可直接跳转：
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium shrink-0">
            <a
              href={siteConfig.overseasUa.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 border border-[var(--color-txt)] bg-[var(--color-bg)] hover:bg-[var(--color-txt)] hover:text-[var(--color-bg)] inline-flex items-center gap-1 transition-colors"
            >
              <span>Alex 海外投放陪跑站</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={siteConfig.overseasUa.academy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 border border-[var(--color-light)] bg-[var(--color-bg)] hover:border-[var(--color-txt)] inline-flex items-center gap-1 transition-colors"
            >
              <span>535 页海外投放知识库</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 筛选控制条 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--color-light)] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all' as const, label: '全部 17 岗' },
            ...LIFECYCLE_STAGES.map((s) => ({ id: s.id, label: `${s.stepNo} ${s.shortTitle}` })),
          ].map((tab) => {
            const active = stageFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStageFilter(tab.id);
                  if (tab.id === 'all') {
                    searchParams.delete('stage');
                    setSearchParams(searchParams);
                  } else {
                    setSearchParams({ stage: tab.id });
                  }
                }}
                className={`min-h-[44px] px-3.5 text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] border-[var(--color-btn-bg)]'
                    : 'border-[var(--color-light)] text-[var(--color-txt)] hover:border-[var(--color-txt)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <button
            type="button"
            onClick={() => setZeroInternOnly((prev) => !prev)}
            className={`min-h-[44px] px-3.5 text-xs border transition-colors ${
              zeroInternOnly
                ? 'bg-[var(--color-txt)] text-[var(--color-bg)] border-[var(--color-txt)]'
                : 'border-[var(--color-light)] text-[var(--color-gray)] hover:text-[var(--color-txt)]'
            }`}
          >
            {zeroInternOnly ? '✓ 仅看零实习友好' : '筛选：适合零实习'}
          </button>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray)]" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜岗位 / 技能（如 SQL、抖音）"
              className="w-full sm:w-56 min-h-[44px] pl-9 pr-3 text-xs border border-[var(--color-light)] bg-[var(--color-bg)] text-[var(--color-txt)] focus:outline-none focus:border-[var(--color-txt)]"
            />
          </div>
        </div>
      </div>

      {/* 若选中特定环节，展示该行业板块未来趋势说明 */}
      {currentSector && (
        <div className="border border-[var(--color-light)] bg-[var(--color-surface)] p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-2">
            <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)]">
              {currentSector.no} / {currentSector.enTitle}
            </div>
            <h2 className="text-xl font-semibold">{currentSector.title}</h2>
            <p className="text-xs text-[var(--color-gray)] leading-relaxed">
              {currentSector.overview}
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[var(--color-bg)] border border-[var(--color-light)]">
              <div className="font-semibold mb-1.5">2026–2030 行业需求变化</div>
              <p className="text-[var(--color-gray)] leading-relaxed">
                {currentSector.futureDirection}
              </p>
            </div>
            <div className="p-4 bg-[var(--color-bg)] border border-[var(--color-light)]">
              <div className="font-semibold mb-1.5">入门门槛与加分项</div>
              <p className="text-[var(--color-gray)] leading-relaxed">
                {currentSector.entryThreshold}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 桌面端 1px 严谨对比表 */}
      <div className="hidden md:block border border-[var(--color-light)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--color-light)] bg-[var(--color-surface)] font-display text-[11px] uppercase tracking-[0.12em] text-[var(--color-gray)]">
              <th className="py-3.5 px-5 font-medium">岗位名称与定位</th>
              <th className="py-3.5 px-4 font-medium">应届起薪</th>
              <th className="py-3.5 px-4 font-medium">3–5 年薪资</th>
              <th className="py-3.5 px-4 font-medium">未来需求 / AI 趋势</th>
              <th className="py-3.5 px-5 font-medium text-right">详情百科</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-light)] text-sm">
            {filteredRoles.map((role) => {
              const trend = getRoleTrend(role.slug);
              const exp35 = role.expSalaries[role.expSalaries.length - 1];
              return (
                <tr
                  key={role.slug}
                  onClick={() => navigate(`/roles/${role.slug}`)}
                  className="hover:bg-[var(--color-surface)] cursor-pointer transition-colors"
                >
                  <td className="py-4 px-5 max-w-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{role.name}</span>
                      {role.zeroInternFriendly && (
                        <span className="text-[10px] px-1.5 py-0.5 border border-[var(--color-light)] text-[var(--color-gray)]">
                          零实习可冲
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[var(--color-gray)] mt-1 line-clamp-1">
                      {role.tagline}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-display tabular-nums text-xs font-medium whitespace-nowrap">
                    {role.entrySalaryBadge}
                  </td>
                  <td className="py-4 px-4 font-display tabular-nums text-xs text-[var(--color-gray)] whitespace-nowrap">
                    {exp35 ? `${exp35.minK}k–${exp35.maxK}k/月` : '20k–35k/月'}
                  </td>
                  <td className="py-4 px-4 max-w-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] px-2 py-0.5 bg-[var(--color-txt)] text-[var(--color-bg)] shrink-0">
                        {trend.demandTrend}
                      </span>
                      <span className="text-xs text-[var(--color-gray)] line-clamp-1">
                        {trend.outlookSummary}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      <span>进入百科</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 手机端 375px 单列清晰卡片流（零横向溢出） */}
      <div className="md:hidden border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
        {filteredRoles.map((role) => {
          const trend = getRoleTrend(role.slug);
          return (
            <Link
              key={role.slug}
              to={`/roles/${role.slug}`}
              className="block py-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-base">{role.name}</span>
                <span className="text-[11px] px-2 py-0.5 bg-[var(--color-txt)] text-[var(--color-bg)] shrink-0">
                  {trend.demandTrend}
                </span>
              </div>
              <p className="text-xs text-[var(--color-gray)] leading-relaxed">{role.tagline}</p>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-display tabular-nums font-medium">{role.entrySalaryBadge}</span>
                <span className="inline-flex items-center gap-1 font-medium">
                  <span>查看薪资与 10 题</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {filteredRoles.length === 0 && (
        <div className="py-12 text-center border border-[var(--color-light)] text-sm text-[var(--color-gray)]">
          当前筛选条件下暂无岗位，请清空搜索词或切换「全部 17 岗」。
        </div>
      )}
    </div>
  );
}
