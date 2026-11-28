import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import { ROLES, getRoleBySlug } from '../data/roles';
import { RoleIcon } from '../components/RoleIcon';
import { SalaryBarChart } from '../components/SalaryBarChart';

interface RoleDetailPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const STORAGE_PREFIX = 'career_guide_checklist_v1_';

export function RoleDetailPage({ onOpenWeChat }: RoleDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const role = getRoleBySlug(slug);

  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openQIds, setOpenQIds] = useState<number[]>([1]);

  useEffect(() => {
    if (!role) return;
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
    { href: '#overview', label: '工作内容' },
    { href: '#salary', label: '薪资前景' },
    { href: '#skills', label: '技能备考' },
    { href: '#interview', label: '面试 10 题' },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* 顶部岗位横向胶囊切换 */}
      <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
        <div className="flex gap-2 w-max py-0.5">
          {ROLES.map((item) => {
            const active = item.slug === role.slug;
            return (
              <Link
                key={item.slug}
                to={`/role/${item.slug}`}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-[#1D1D1F] text-white shadow-[0_4px_14px_rgba(0,0,0,0.12)]'
                    : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.03)]'
                }`}
              >
                <RoleIcon name={item.iconName} className="w-4 h-4 shrink-0" />
                <span>{item.shortName}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* iOS 风格毛玻璃分段吸顶条 */}
      <div className="sticky top-12 z-30 -mx-4 px-4 py-2.5 bg-[#F5F5F7]/85 backdrop-blur-md border-b border-black/5">
        <div className="max-w-5xl mx-auto p-1 bg-black/[0.05] rounded-full grid grid-cols-4 gap-1">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[40px] rounded-full text-xs sm:text-sm font-medium text-[#1D1D1F] hover:bg-white/90 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] inline-flex items-center justify-center transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Apple 极简头图概要卡（4 大深耕陪跑岗采用深黑反色焦点，其余 8 岗采用纯白极简卡） */}
      <section
        className={`rounded-[28px] p-6 sm:p-8 ${
          role.isFeaturedCoaching
            ? 'bg-[#1D1D1F] text-white shadow-[0_12px_32px_rgba(0,0,0,0.1)]'
            : 'bg-white text-[#1D1D1F] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#86868B]">{role.englishTitle}</span>
          {role.isFeaturedCoaching ? (
            <span className="text-xs font-semibold text-white bg-[#0071E3] px-3 py-1 rounded-full tabular-nums">
              {role.entrySalaryBadge} · 主理人深耕 · 可 1v1 陪跑
            </span>
          ) : (
            <span className="text-xs font-semibold text-[#0071E3] bg-[#0071E3]/[0.08] px-3 py-1 rounded-full tabular-nums">
              {role.entrySalaryBadge} · 含全岗位知识包
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{role.name}。</h1>
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed max-w-3xl ${
            role.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
          }`}
        >
          {role.heroSummary}
        </p>
      </section>

      {/* 模块一：工作内容与未来前景 */}
      <section id="overview" className="scroll-anchor space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          工作内容与前景。
          <span className="text-[#6E6E73]">看清日常真相，不盲目入行。</span>
        </h2>

        <div className="bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#86868B] mb-3">核心日常 3 件事</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {role.dailyTasks.map((task, idx) => (
                <div key={task.title} className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5 space-y-2">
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
            <p className="text-xs font-semibold text-[#86868B] mb-3">核心考核 KPI</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {role.kpis.map((kpi) => (
                <div key={kpi.name} className="rounded-2xl bg-[#F5F5F7] p-4">
                  <div className="text-sm font-semibold text-[#1D1D1F]">{kpi.name}</div>
                  <p className="text-xs text-[#6E6E73] mt-1 leading-relaxed">{kpi.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 行业红利点 vs 真实劝退点 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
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

          <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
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

      {/* 模块二：城市薪资 & 年限薪资 */}
      <section id="salary" className="scroll-anchor space-y-5">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            薪资行情透视。
            <span className="text-[#6E6E73]">2026 市场参考区间（人民币税前月薪）。</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SalaryBarChart
            title="不同城市应届 / 新人薪资对比"
            subtitle="按城市梯队与典型雇主类型划分"
            items={role.citySalaries}
            maxScaleK={20}
            variant="blue"
          />
          <SalaryBarChart
            title="不同工作年限薪资阶梯"
            subtitle="0–1 年新人至 3–5 年资深 / 主管涨幅"
            items={role.expSalaries}
            maxScaleK={55}
            variant="dark"
          />
        </div>
      </section>

      {/* 模块三：技能树 + 仿 Apple Reminders 备考清单 */}
      <section id="skills" className="scroll-anchor space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          技能树与备考清单。
          <span className="text-[#6E6E73]">按清单逐项打卡，自动保存进度。</span>
        </h2>

        {/* 必会硬技能标签云 */}
        <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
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
        <div className="bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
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

          {/* 平滑进度条 */}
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
                  {/* 仿 Apple Reminders 圆圈勾选控件 */}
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

      {/* 模块四：高频面试 10 题（极简细分割线手风琴） */}
      <section id="interview" className="scroll-anchor space-y-5">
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

        <div className="bg-white rounded-[28px] px-5 sm:px-7 py-2 shadow-[0_4px_24px_rgba(0,0,0,0.04)] divide-y divide-black/5">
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
                    <div className="rounded-2xl bg-[#F5F5F7] p-4">
                      <p className="text-[11px] font-semibold text-[#86868B] mb-1">面试官考察意图</p>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{q.intent}</p>
                    </div>

                    <div className="rounded-2xl bg-[#F5F5F7] p-4">
                      <p className="text-[11px] font-semibold text-[#0071E3] mb-1">高分答题框架</p>
                      <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                        {q.framework}
                      </p>
                    </div>

                    {/* 第 6–10 题底部轻量加微引导 */}
                    {q.id >= 6 && (
                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6E73]">
                        <span>想要【{role.name}】10 题完整逐字稿与反问话术？</span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenWeChat(
                              `领取《${role.name}》10 题完整逐字稿`,
                              `【${role.shortName}面经】`
                            )
                          }
                          className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-0.5 text-[#0071E3] hover:text-[#0077ED] font-medium"
                        >
                          加微信免费领取
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
