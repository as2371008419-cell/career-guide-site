import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Briefcase,
  Target,
  ThumbsUp,
  AlertTriangle,
  CheckSquare,
  Square,
  ChevronDown,
  MessageCircle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { ROLES, getRoleBySlug } from '../data/roles';
import { RoleIcon } from '../components/RoleIcon';
import { SalaryBarChart } from '../components/SalaryBarChart';

interface RoleDetailPageProps {
  onOpenWeChat: (source?: string) => void;
}

const STORAGE_PREFIX = 'career_guide_checklist_v1_';

export function RoleDetailPage({ onOpenWeChat }: RoleDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const role = getRoleBySlug(slug);

  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openQIds, setOpenQIds] = useState<number[]>([1]);

  // 切换岗位时读取对应 localStorage 勾选进度
  useEffect(() => {
    if (!role) return;
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}${role.slug}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed);
        } else {
          setCheckedIds([]);
        }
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
        // 忽略隐私模式下 localStorage 写入异常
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

  const difficultyBadge = (diff: '基础' | '高频' | '进阶') => {
    if (diff === '高频') return 'bg-orange-50 text-[#F97316] border-orange-200';
    if (diff === '进阶') return 'bg-purple-50 text-purple-700 border-purple-200';
    return 'bg-blue-50 text-[#1E40AF] border-blue-200';
  };

  const anchorLinks = [
    { href: '#overview', label: '工作内容' },
    { href: '#salary', label: '薪资前景' },
    { href: '#skills', label: '技能备考' },
    { href: '#interview', label: '面试 10 题' },
  ];

  return (
    <div className="space-y-6">
      {/* 顶部岗位快速切换条 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {ROLES.map((item) => {
            const active = item.slug === role.slug;
            return (
              <Link
                key={item.slug}
                to={`/role/${item.slug}`}
                className={`shrink-0 min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-[#1E40AF] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <RoleIcon name={item.iconName} className="w-4 h-4 shrink-0" />
                <span>{item.shortName}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 吸顶锚点子导航 */}
      <div className="sticky top-14 z-30 -mx-4 px-4 py-2 bg-[#F8FAFC]/95 backdrop-blur border-b border-slate-200/80">
        <div className="grid grid-cols-4 gap-1.5 max-w-5xl mx-auto">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] hover:text-[#1E40AF] text-slate-700 text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* 岗位头图概要卡 */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E40AF] to-[#2563EB] text-white p-5 sm:p-7 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
            <RoleIcon name={role.iconName} className="w-3.5 h-3.5" />
            {role.englishTitle}
          </span>
          <span className="text-xs font-bold bg-[#F97316] text-white px-3 py-1 rounded-full">
            {role.entrySalaryBadge} · 可 1v1 陪跑
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{role.name}全景百科</h1>
        <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">{role.heroSummary}</p>
      </section>

      {/* 模块一：工作内容与未来前景 */}
      <section id="overview" className="scroll-anchor space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-lg font-extrabold text-slate-900">核心日常 3 件事（拒绝官话）</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {role.dailyTasks.map((task, idx) => (
              <div
                key={task.title}
                className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1E40AF] text-white text-xs font-bold">
                  {idx + 1}
                </span>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">{task.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {task.description}
                </p>
              </div>
            ))}
          </div>

          {/* 核心考核 KPI */}
          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-[#F97316]" />
              <h3 className="text-sm font-bold text-slate-900">入职后老板最看重的核心考核 KPI</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {role.kpis.map((kpi) => (
                <div
                  key={kpi.name}
                  className="rounded-xl bg-blue-50/50 border border-blue-100 p-3"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#1E40AF]">{kpi.name}</div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{kpi.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 行业红利点 vs 真实劝退点 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-emerald-200 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ThumbsUp className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">行业红利点</h3>
                <p className="text-xs text-slate-500">为什么 2026 年依然值得入行</p>
              </div>
            </div>
            <ul className="space-y-2.5">
              {role.pros.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-amber-200 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">真实劝退点</h3>
                <p className="text-xs text-slate-500">入行前必须知道的坑</p>
              </div>
            </div>
            <ul className="space-y-2.5">
              {role.cons.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 模块二：城市薪资 & 年限薪资（可视化横向区间条） */}
      <section id="salary" className="scroll-anchor space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            薪资行情透视（2026 市场参考）
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            口径说明：人民币税前月薪参考区间，实际受公司规模与绩效/提成结构影响
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SalaryBarChart
            title="不同城市应届/新人薪资对比"
            subtitle="按城市梯队与典型雇主类型划分"
            items={role.citySalaries}
            maxScaleK={20}
            variant="blue"
          />
          <SalaryBarChart
            title="不同工作年限薪资阶梯"
            subtitle="从 0–1 年新人到 3–5 年资深/主管的涨幅轨迹"
            items={role.expSalaries}
            maxScaleK={55}
            variant="orange"
          />
        </div>
      </section>

      {/* 模块三：技能树与交互式备考准备清单 */}
      <section id="skills" className="scroll-anchor space-y-4">
        {/* 必会硬技能标签云 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3">
            必会硬技能与工具清单
          </h2>
          <div className="flex flex-wrap gap-2">
            {role.hardSkills.map((skill) => (
              <span
                key={skill}
                className="text-xs sm:text-sm font-medium bg-blue-50/80 text-[#1E40AF] border border-blue-200/70 px-3 py-1.5 rounded-xl"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 从 0 到 1 交互式备考 Checklist（自动存入 localStorage） */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                从 0 到 1 备考准备清单（点击勾选，自动保存进度）
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                已完成 {donePrep} / {totalPrep} 项 · 准备进度 {progressPct}%
              </p>
            </div>
            {donePrep > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置勾选
              </button>
            )}
          </div>

          {/* 顶部进度条 */}
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] to-[#F97316] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {role.prepChecklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-all flex items-start gap-3 min-h-[44px] ${
                    checked
                      ? 'bg-emerald-50/60 border-emerald-200'
                      : 'bg-slate-50/60 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          checked ? 'text-emerald-900 line-through' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 模块四：高频面试 10 题（手风琴折叠交互） */}
      <section id="interview" className="scroll-anchor space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {role.name} · 真实高频面试 10 题
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              点击任意题目，展开查看“面试官考察意图 + 高分答题框架”
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setOpenQIds((prev) =>
                prev.length === role.interviewQuestions.length
                  ? []
                  : role.interviewQuestions.map((q) => q.id)
              )
            }
            className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#2563EB] hover:bg-blue-50"
          >
            {openQIds.length === role.interviewQuestions.length ? '全部收起' : '全部展开'}
          </button>
        </div>

        <div className="space-y-2.5">
          {role.interviewQuestions.map((q) => {
            const isOpen = openQIds.includes(q.id);
            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(q.id)}
                  className="w-full min-h-[52px] px-4 py-3.5 flex items-start justify-between gap-3 text-left hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-[#1E40AF] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {q.id}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 leading-snug">{q.question}</p>
                      <span
                        className={`inline-block mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${difficultyBadge(
                          q.difficulty
                        )}`}
                      >
                        {q.difficulty}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 mt-0.5 transition-transform ${
                      isOpen ? 'rotate-180 text-[#2563EB]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3 bg-slate-50/50">
                    <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3">
                      <div className="text-xs font-bold text-amber-800 mb-1">面试官考察意图</div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {q.intent}
                      </p>
                    </div>

                    <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-3">
                      <div className="text-xs font-bold text-[#1E40AF] mb-1">高分答题框架</div>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {q.framework}
                      </p>
                    </div>

                    {/* 第 6–10 题底部轻量引导条 */}
                    {q.id >= 6 && (
                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white border border-dashed border-blue-300 px-3.5 py-2.5">
                        <span className="text-xs text-slate-600 flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-[#F97316] shrink-0" />
                          想要【{role.name}】10 题完整逐字稿 + 面试反问清单？
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenWeChat(`领取《${role.name}》10 题完整逐字稿与反问清单`)}
                          className="shrink-0 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          加微信免费领取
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
