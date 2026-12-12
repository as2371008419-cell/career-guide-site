import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Clock,
  Lock,
  Sparkles,
  FolderDown,
  ArrowRight,
} from 'lucide-react';
import {
  LIFECYCLE_STAGES,
  ROLES,
  getRoleBySlug,
  getRolesByStage,
  type LifecycleStage,
} from '../data/roles';
import { getRoleImmersiveExtra } from '../data/roleImmersive';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from '../components/RoleIcon';
import { SalaryBarChart } from '../components/SalaryBarChart';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface RoleDetailPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const STORAGE_PREFIX = 'career_guide_checklist_v1_';

export function RoleDetailPage({ onOpenWeChat }: RoleDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const role = getRoleBySlug(slug);

  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openQIds, setOpenQIds] = useState<number[]>([1]);
  const [navStage, setNavStage] = useState<LifecycleStage>(role?.stage ?? 'growth');

  useEffect(() => {
    if (!role) return;
    setNavStage(role.stage);
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}${role.slug}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        setCheckedIds(Array.isArray(parsed) ? parsed : []);
      } else {
        setCheckedIds([]);
      }
    } catch {
      setCheckedIds([]);
    }
    setOpenQIds([1]);
  }, [role?.slug]);

  if (!role) {
    return <Navigate to={`/role/${ROLES[0].slug}`} replace />;
  }

  const immersive = getRoleImmersiveExtra(role);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(`${STORAGE_PREFIX}${role.slug}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedIds([]);
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}${role.slug}`);
    } catch {
      // ignore
    }
  };

  const toggleQuestion = (id: number) => {
    setOpenQIds((prev) => (prev.includes(id) ? prev.filter((q) => q !== id) : [...prev, id]));
  };

  const totalPrep = role.prepChecklist.length;
  const donePrep = checkedIds.filter((id) => role.prepChecklist.some((p) => p.id === id)).length;
  const progressPct = totalPrep > 0 ? Math.round((donePrep / totalPrep) * 100) : 0;

  const anchorLinks = [
    { href: '#overview', label: '沉浸日常' },
    { href: '#salary', label: '薪资前景' },
    { href: '#skills', label: '学习备考' },
    { href: '#interview', label: '面试与资料' },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* 顶部双层结构化切换器：阶段分类（01产研→02增长→03运营→04变现） + 当前阶段岗位 */}
      <div className="space-y-2.5">
        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 w-max py-0.5">
            <Link
              to="/roles"
              className="shrink-0 min-h-[38px] px-3 rounded-full glass-pill text-xs font-medium text-[#0071E3] inline-flex items-center gap-1 transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              全链路图谱
            </Link>
            {LIFECYCLE_STAGES.map((st) => {
              const active = navStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setNavStage(st.id)}
                  className={`shrink-0 min-h-[38px] px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-all ${
                    active
                      ? 'bg-[#0071E3] text-white shadow-[0_4px_12px_rgba(0,113,227,0.28)]'
                      : 'bg-white/75 text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  <span className={active ? 'text-white/85' : 'text-[#0071E3]'}>{st.stepNo}</span>
                  <span>{st.shortTitle.replace(/^\d+\s*/, '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 w-max py-0.5">
            {getRolesByStage(navStage).map((item) => {
              const active = item.slug === role.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/role/${item.slug}`}
                  className={`shrink-0 min-h-[42px] px-3.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-[#1D1D1F]/90 backdrop-blur-md text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] border border-white/15'
                      : 'glass-pill text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  <RoleIcon name={item.iconName} className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.shortName}</span>
                  {item.isFeaturedCoaching && !active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Apple 液态玻璃分段吸顶条 */}
      <div className="sticky top-12 z-30 -mx-4 px-3 sm:px-4 py-2 glass-chrome border-b border-white/70">
        <div className="max-w-5xl mx-auto p-1 bg-black/[0.05] rounded-full grid grid-cols-4 gap-1">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[40px] px-1 rounded-full text-[11px] sm:text-sm font-medium text-[#1D1D1F] hover:bg-white/90 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] inline-flex items-center justify-center whitespace-nowrap transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Apple Spatial 3D 岗位全息名片 Hero */}
      <section className="relative overflow-hidden rounded-[32px] card-3d-dark text-white p-6 sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0071E3]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#A1A1A6]">{role.englishTitle}</span>
              {role.isFeaturedCoaching ? (
                <span className="text-[11px] font-semibold text-white bg-[#0071E3] px-3 py-1 rounded-full">
                  主理人深耕 · 可 1v1 陪跑
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-[#2997FF] bg-white/10 px-3 py-1 rounded-full">
                  18 岗全链路百科 · 含专属资料包
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{role.name}。</h1>
            <p className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed">
              {role.heroSummary}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row flex-wrap gap-2.5">
              <a
                href="#pack-teaser"
                className="min-h-[44px] px-5 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
              >
                <FolderDown className="w-4 h-4 shrink-0" />
                直达本岗位资料包剧透与下载
              </a>
              <Link
                to="/jobs"
                className="min-h-[44px] px-4 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
              >
                查看在招校招/实习公司
                <ChevronRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 右侧：3D 悬浮岗位全息数据棱镜卡 */}
          <div className="lg:col-span-5 perspective-1200">
            <Tilt3DCard maxTilt={7} className="rounded-[24px]">
              <div className="relative rounded-[24px] bg-gradient-to-br from-white/[0.16] via-white/[0.1] to-white/[0.04] backdrop-blur-xl border border-white/20 p-5 shadow-[0_24px_48px_rgba(0,0,0,0.4)] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-[#0071E3] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,113,227,0.45)]">
                    <RoleIcon name={role.iconName} className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#A1A1A6] block">应届起薪参考</span>
                    <span className="text-lg font-bold text-[#2997FF] tabular-nums">
                      {role.entrySalaryBadge}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-black/30 border border-white/10 p-3">
                    <span className="text-[10px] text-[#A1A1A6] block">一线城市月薪</span>
                    <span className="text-sm font-semibold text-white tabular-nums mt-0.5 block">
                      {role.citySalaries[0]?.minK}k–{role.citySalaries[0]?.maxK}k
                    </span>
                  </div>
                  <div className="rounded-xl bg-black/30 border border-white/10 p-3">
                    <span className="text-[10px] text-[#A1A1A6] block">3–5 年资深月薪</span>
                    <span className="text-sm font-semibold text-emerald-400 tabular-nums mt-0.5 block">
                      {role.expSalaries[2]?.minK}k–{role.expSalaries[2]?.maxK}k
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.07] px-3 py-2.5 text-[11px] text-[#F5F5F7]">
                  <span className="text-[#2997FF] font-semibold">核心考核 KPI：</span>
                  {role.kpis[0]?.name} · {role.kpis[1]?.name}
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* 模块一：沉浸式工作日常（真实一天时间轴 + 核心 3 件事 + KPI + 红利/劝退点） */}
      <section id="overview" className="scroll-anchor space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          沉浸式工作实景。
          <span className="text-[#6E6E73]">带入一线从业者的真实一天，看清值不值得入行。</span>
        </h2>

        {/* 沉浸式一天时间轴 */}
        <div className="card-3d-light rounded-[28px] p-5 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-[#0071E3]" />
            <p className="text-xs font-semibold text-[#0071E3]">
              沉浸式体验 · {role.shortName} 的真实一天（09:30 – 18:30）
            </p>
          </div>

          <div className="space-y-3.5">
            {immersive.typicalDay.map((slot, idx) => (
              <div
                key={slot.time}
                className="flex items-start gap-3.5 sm:gap-4 rounded-2xl glass-panel p-4"
              >
                <div className="shrink-0 w-14 text-center">
                  <span className="inline-block text-xs font-bold text-[#0071E3] bg-white px-2 py-1 rounded-lg tabular-nums shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                    {slot.time}
                  </span>
                  <span className="block text-[10px] text-[#86868B] mt-1">时段 0{idx + 1}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#1D1D1F]">{slot.title}</h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                    {slot.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 核心日常 3 件事 + 核心考核 KPI */}
        <div className="card-3d-light rounded-[28px] p-5 sm:p-7 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#86868B] mb-3">核心日常 3 件事（拒绝官话）</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {role.dailyTasks.map((task, idx) => (
                <div key={task.title} className="rounded-2xl glass-panel p-4 sm:p-5 space-y-2">
                  <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-[#1D1D1F] leading-snug">
                    {task.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    {task.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-black/5">
            <p className="text-xs font-semibold text-[#86868B] mb-3">老板最看重的核心考核 KPI</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {role.kpis.map((kpi) => (
                <div key={kpi.name} className="rounded-2xl glass-panel p-4">
                  <div className="text-sm font-semibold text-[#1D1D1F]">{kpi.name}</div>
                  <p className="text-xs text-[#6E6E73] mt-1 leading-relaxed">{kpi.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 行业红利点 vs 真实劝退点 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#0071E3] mb-1">行业红利点</p>
            <h3 className="text-lg font-semibold text-[#1D1D1F] mb-4">为什么值得入行</h3>
            <ul className="space-y-3">
              {role.pros.map((p, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F] leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-2" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#86868B] mb-1">反滤镜 · 真实劝退点</p>
            <h3 className="text-lg font-semibold text-[#1D1D1F] mb-4">入行前必须知道的坑</h3>
            <ul className="space-y-3">
              {role.cons.map((c, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6E6E73] leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 模块二：未来晋升路线 + 城市薪资 & 年限薪资 */}
      <section id="salary" className="scroll-anchor space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          薪资与未来前景。
          <span className="text-[#6E6E73]">2026 市场参考区间与 5 年成长路径。</span>
        </h2>

        {/* 5 年晋升路线图 */}
        <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#86868B] mb-3">典型晋升与涨薪阶梯</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {immersive.careerPath.map((node, idx) => (
              <div
                key={node}
                className="rounded-2xl glass-panel p-3.5 flex flex-col justify-between"
              >
                <span className="text-[11px] font-semibold text-[#0071E3] tabular-nums">
                  STAGE 0{idx + 1}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#1D1D1F] mt-1 leading-snug">
                  {node}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SalaryBarChart
            title="不同城市应届 / 新人薪资对比"
            subtitle="按城市梯队与典型雇主类型划分"
            items={role.citySalaries}
            maxScaleK={28}
            variant="blue"
          />
          <SalaryBarChart
            title="不同工作年限薪资阶梯"
            subtitle="0–1 年新人至 3–5 年资深 / 主管涨幅"
            items={role.expSalaries}
            maxScaleK={60}
            variant="dark"
          />
        </div>
      </section>

      {/* 模块三：3 周学习路线 + 技能树 + Apple Reminders 备考清单 */}
      <section id="skills" className="scroll-anchor space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          需要学习的技能与路线。
          <span className="text-[#6E6E73]">按 3 周冲刺路径逐项打卡，自动保存进度。</span>
        </h2>

        {/* 3 周冲刺学习路线图 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {immersive.learningRoadmap.map((phase) => (
            <div
              key={phase.week}
              className="card-3d-light rounded-[24px] p-5 space-y-2"
            >
              <span className="text-xs font-semibold text-[#0071E3]">{phase.week}</span>
              <h3 className="text-base font-semibold text-[#1D1D1F]">{phase.title}</h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                核心产出：{phase.deliverable}
              </p>
            </div>
          ))}
        </div>

        {/* 必会硬技能标签云 */}
        <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#86868B] mb-3">必会硬技能与工具</p>
          <div className="flex flex-wrap gap-2">
            {role.hardSkills.map((skill) => (
              <span
                key={skill}
                className="text-xs sm:text-sm font-medium bg-[#F5F5F7] text-[#1D1D1F] px-3.5 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Apple Reminders 极简圆圈勾选清单 */}
        <div className="card-3d-light rounded-[28px] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
                从 0 到 1 备考提醒事项
              </h3>
              <p className="text-xs text-[#6E6E73] mt-0.5 tabular-nums">
                已完成 {donePrep} / {totalPrep} 项 · 进度 {progressPct}%
              </p>
            </div>
            {donePrep > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="min-h-[44px] px-3.5 rounded-full text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置进度
              </button>
            )}
          </div>

          <div className="h-1.5 bg-[#F5F5F7] rounded-full overflow-hidden mb-5">
            <div
              className="h-full bg-[#0071E3] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="divide-y divide-black/5">
            {role.prepChecklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className="w-full text-left py-3.5 flex items-start gap-3.5 min-h-[48px] group transition-colors"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      checked
                        ? 'bg-[#0071E3] text-white'
                        : 'border-2 border-[#C7C7CC] group-hover:border-[#0071E3]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          checked ? 'text-[#86868B] line-through' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73]">
                        {item.tag}
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                        checked ? 'text-[#86868B]' : 'text-[#6E6E73]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 模块四：高频面试 10 题 + 专属资料包内容剧透与解锁转化卡 */}
      <section id="interview" className="scroll-anchor space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            高频面试 10 题。
            <span className="text-[#6E6E73]">点击展开考察意图与高分框架。</span>
          </h2>
          <button
            type="button"
            onClick={() =>
              setOpenQIds((prev) =>
                prev.length === role.interviewQuestions.length
                  ? []
                  : role.interviewQuestions.map((q) => q.id)
              )
            }
            className="min-h-[44px] px-3 rounded-full text-xs font-medium text-[#0071E3] hover:bg-[#0071E3]/[0.08] transition-colors"
          >
            {openQIds.length === role.interviewQuestions.length ? '全部收起' : '全部展开'}
          </button>
        </div>

        <div className="card-3d-light rounded-[28px] px-5 sm:px-7 py-2 divide-y divide-black/5">
          {role.interviewQuestions.map((q) => {
            const isOpen = openQIds.includes(q.id);
            return (
              <div key={q.id}>
                <button
                  type="button"
                  onClick={() => toggleQuestion(q.id)}
                  className="w-full min-h-[56px] py-4 flex items-start justify-between gap-3 text-left group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="text-xs font-semibold text-[#86868B] tabular-nums pt-0.5 shrink-0">
                      {String(q.id).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug">
                        {q.question}
                      </p>
                      <span className="inline-block mt-1.5 text-[11px] font-medium text-[#6E6E73] bg-[#F5F5F7] px-2.5 py-0.5 rounded-full">
                        {q.difficulty}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#86868B] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0071E3]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pl-7 space-y-3">
                    <div className="rounded-2xl glass-panel p-4">
                      <p className="text-[11px] font-semibold text-[#86868B] mb-1">面试官考察意图</p>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{q.intent}</p>
                    </div>

                    <div className="rounded-2xl glass-panel p-4">
                      <p className="text-[11px] font-semibold text-[#0071E3] mb-1">高分答题框架</p>
                      <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                        {q.framework}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 核心商业化转化模块：本岗位资料包实景目录 + 真题高分答案半隐藏剧透 */}
        <div
          id="pack-teaser"
          className="scroll-anchor rounded-[28px] card-3d-dark text-white p-6 sm:p-8 space-y-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2997FF] bg-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              先看干货质量，觉得值再解锁
            </span>
            <h3 className="text-2xl font-semibold tracking-tight mt-3">{immersive.packTitle}</h3>
            <p className="text-xs sm:text-sm text-[#A1A1A6] mt-1">
              以下为完整资料包内实录内容与部分真题剧透，助你少走 3 个月弯路：
            </p>
          </div>

          {/* 资料包实景交付清单 */}
          <div className="rounded-2xl bg-white/[0.07] p-4 sm:p-5 space-y-2.5">
            <p className="text-xs font-semibold text-[#A1A1A6]">资料包内含 4 大核心交付物：</p>
            {immersive.packContents.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F5F7]">
                <Check className="w-4 h-4 text-[#2997FF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* 2 道核心真题半隐藏剧透预览卡 */}
          <div className="space-y-3.5">
            {immersive.packTeasers.map((teaser) => (
              <div
                key={teaser.question}
                className="rounded-2xl bg-white text-[#1D1D1F] p-4 sm:p-5 space-y-2.5"
              >
                <p className="text-sm font-semibold text-[#1D1D1F] leading-snug">
                  {teaser.question}
                </p>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {teaser.visibleSnippet}
                </p>
                {/* 半遮罩锁定提示条 */}
                <div className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 flex items-start gap-2 text-xs text-[#1D1D1F]">
                  <Lock className="w-3.5 h-3.5 text-[#0071E3] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0071E3]">后续逐字解析已折叠：</strong>
                    {teaser.lockedHint}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 高转化多路径胶囊按钮 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(
                  `解锁《${role.name}》专属资料包（全岗位知识包 ${siteConfig.knowledgePackPrice}）`,
                  '【全岗位知识包】'
                )
              }
              className="min-h-[48px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              解锁完整资料包（{siteConfig.knowledgePackPrice}）
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenWeChat(
                  `《${role.name}》-咨询 ${role.isFeaturedCoaching ? '1v1 垂类/实习陪跑' : '¥699 实习陪跑（免费送全套资料）'}`,
                  role.isFeaturedCoaching ? `【${role.shortName}陪跑】` : '【实习陪跑】'
                )
              }
              className="min-h-[48px] px-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center transition-colors"
            >
              {role.isFeaturedCoaching ? '1v1 陪跑（免费全套赠资料）' : '¥699 实习陪跑（免费赠资料）'}
            </button>

            <Link
              to="/resources"
              className="min-h-[48px] px-4 rounded-full bg-white/10 hover:bg-white/20 text-[#F5F5F7] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
            >
              先领免费试读 PDF
              <ChevronRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
