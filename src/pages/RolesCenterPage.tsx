import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock,
  Compass,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  LIFECYCLE_STAGES,
  getRoleBySlug,
  getRolesByStage,
  type LifecycleStage,
  type RoleData,
} from '../data/roles';
import { getRoleImmersiveExtra } from '../data/roleImmersive';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from '../components/RoleIcon';
import { SalaryBarChart } from '../components/SalaryBarChart';
import { LifecycleRolesBoard } from '../components/LifecycleRolesBoard';
import { QuizEngine } from '../components/QuizEngine';
import { BlurFade } from '../components/motion/BlurFade';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { NumberTicker } from '../components/motion/NumberTicker';

interface RolesCenterPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

const STORAGE_PREFIX = 'career_guide_checklist_v1_';

function RoleEncyclopediaDetail({
  role,
  onOpenWeChat,
}: {
  role: RoleData;
  onOpenWeChat: (source?: string, keyword?: string) => void;
}) {
  const [navStage, setNavStage] = useState<LifecycleStage>(role.stage);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openQIds, setOpenQIds] = useState<number[]>([1]);
  const [showTimeline, setShowTimeline] = useState(false);

  useEffect(() => {
    setNavStage(role.stage);
    setOpenQIds([1]);
    setShowTimeline(false);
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
  }, [role.slug, role.stage]);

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

  const toggleQuestion = (qId: number) => {
    setOpenQIds((prev) =>
      prev.includes(qId) ? prev.filter((item) => item !== qId) : [...prev, qId]
    );
  };

  const totalPrep = role.prepChecklist.length;
  const donePrep = checkedIds.length;
  const progressPct = totalPrep > 0 ? Math.round((donePrep / totalPrep) * 100) : 0;

  const anchorLinks = [
    { href: '#overview', label: '工作与前景' },
    { href: '#salary', label: '城市与薪资' },
    { href: '#skills', label: '技能与清单' },
    { href: '#interview', label: '面试 10 题' },
  ];

  const heroInner = (
    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-8 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-medium ${
              role.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
            }`}
          >
            {role.englishTitle}
          </span>
          {role.isFeaturedCoaching ? (
            <span className="text-[11px] font-semibold text-white bg-[#0071E3] px-3 py-1 rounded-full">
              主理人深耕 · 可 1v1 陪跑
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-[#0071E3] bg-[#0071E3]/10 px-3 py-1 rounded-full">
              全链路岗位百科
            </span>
          )}
        </div>

        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">{role.name}。</h2>
        <p
          className={`text-xs sm:text-base leading-relaxed ${
            role.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
          }`}
        >
          {role.heroSummary}
        </p>
      </div>

      {/* 右侧核心薪资数字快照 */}
      <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
        <div
          className={`rounded-2xl p-3.5 ${
            role.isFeaturedCoaching
              ? 'bg-white/[0.08] border border-white/10'
              : 'bg-[#F5F5F7]'
          }`}
        >
          <span
            className={`text-[11px] block ${
              role.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
            }`}
          >
            一线应届月薪范围
          </span>
          <span
            className={`text-lg sm:text-xl font-semibold tabular-nums mt-0.5 block ${
              role.isFeaturedCoaching ? 'text-[#2997FF]' : 'text-[#0071E3]'
            }`}
          >
            <NumberTicker value={role.citySalaries[0]?.minK ?? 10} suffix="k" />–
            <NumberTicker value={role.citySalaries[0]?.maxK ?? 16} suffix="k" />
          </span>
        </div>
        <div
          className={`rounded-2xl p-3.5 ${
            role.isFeaturedCoaching
              ? 'bg-white/[0.08] border border-white/10'
              : 'bg-[#F5F5F7]'
          }`}
        >
          <span
            className={`text-[11px] block ${
              role.isFeaturedCoaching ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
            }`}
          >
            3–5 年资深月薪参考
          </span>
          <span
            className={`text-lg sm:text-xl font-semibold tabular-nums mt-0.5 block ${
              role.isFeaturedCoaching ? 'text-emerald-400' : 'text-[#1D1D1F]'
            }`}
          >
            <NumberTicker value={role.expSalaries[2]?.minK ?? 25} suffix="k" />–
            <NumberTicker value={role.expSalaries[2]?.maxK ?? 40} suffix="k" />
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* 双层阶段与岗位切换栏 */}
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
                  to={`/roles/${item.slug}`}
                  className={`shrink-0 min-h-[42px] px-3.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-[#1D1D1F] text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]'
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

      {/* 吸顶分段锚点 */}
      <div className="sticky top-12 z-30 -mx-4 px-3 sm:px-4 py-2 glass-chrome border-b border-white/70">
        <div className="max-w-5xl mx-auto p-1 bg-black/[0.05] rounded-full grid grid-cols-4 gap-1">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[40px] px-1 rounded-full text-[11px] sm:text-sm font-medium text-[#1D1D1F] hover:bg-white/90 inline-flex items-center justify-center whitespace-nowrap transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Hero 名片 */}
      {role.isFeaturedCoaching ? (
        <SpotlightCard className="rounded-[28px] card-3d-dark text-white p-6 sm:p-8">
          {heroInner}
        </SpotlightCard>
      ) : (
        <div className="rounded-[28px] card-3d-light text-[#1D1D1F] p-6 sm:p-8">
          {heroInner}
        </div>
      )}

      {/* 模块 1：工作内容 & 红利劝退 */}
      <section id="overview" className="scroll-anchor space-y-5">
        <div className="card-3d-light rounded-[28px] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-[#1D1D1F]">核心日常 3 件事 & 考核 KPI</h3>
            <button
              type="button"
              onClick={() => setShowTimeline((prev) => !prev)}
              className="min-h-[38px] px-3 rounded-full bg-[#F5F5F7] text-xs font-medium text-[#0071E3] inline-flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5" />
              {showTimeline ? '收起一天时间轴' : '查看从业者真实一天'}
            </button>
          </div>

          {showTimeline && (
            <div className="space-y-2.5 pt-1">
              {immersive.typicalDay.map((slot) => (
                <div key={slot.time} className="rounded-2xl bg-[#F5F5F7] p-3.5 flex gap-3 text-xs">
                  <span className="font-bold text-[#0071E3] tabular-nums shrink-0">{slot.time}</span>
                  <div>
                    <span className="font-semibold text-[#1D1D1F]">{slot.title}：</span>
                    <span className="text-[#6E6E73]">{slot.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {role.dailyTasks.map((task, idx) => (
              <div key={task.title} className="rounded-2xl glass-panel p-4 space-y-1.5">
                <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                  0{idx + 1}
                </span>
                <h4 className="text-sm font-semibold text-[#1D1D1F]">{task.title}</h4>
                <p className="text-xs text-[#6E6E73] leading-relaxed">{task.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-black/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {role.kpis.map((kpi) => (
              <div key={kpi.name} className="rounded-2xl bg-[#F5F5F7] p-3.5">
                <div className="text-xs sm:text-sm font-semibold text-[#1D1D1F]">{kpi.name}</div>
                <p className="text-xs text-[#6E6E73] mt-0.5 leading-relaxed">{kpi.meaning}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#0071E3] mb-1">行业红利点</p>
            <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mb-3">为什么值得入行</h3>
            <ul className="space-y-2.5">
              {role.pros.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-2" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-3d-light rounded-[24px] p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#86868B] mb-1">真实劝退点</p>
            <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mb-3">入行前必须知道的坑</h3>
            <ul className="space-y-2.5">
              {role.cons.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 模块 2：城市薪资 & 年限薪资（带 NumberTicker 动态滚动） */}
      <section id="salary" className="scroll-anchor space-y-5">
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

      {/* 模块 3：技能树与备考 Checklist */}
      <section id="skills" className="scroll-anchor space-y-5">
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

        <div className="card-3d-light rounded-[28px] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F]">
                从 0 到 1 备考准备清单
              </h3>
              <p className="text-xs text-[#6E6E73] mt-0.5 tabular-nums">
                已完成 {donePrep} / {totalPrep} 项 · 进度 {progressPct}%（自动保存在本地）
              </p>
            </div>
            {donePrep > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="min-h-[44px] px-3 rounded-full text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置
              </button>
            )}
          </div>

          <div className="h-1.5 bg-[#F5F5F7] rounded-full overflow-hidden mb-4">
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
                  className="w-full text-left py-3.5 flex items-start gap-3 min-h-[48px] group transition-colors"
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
                        className={`text-sm font-semibold ${
                          checked ? 'text-[#86868B] line-through' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm mt-1 text-[#6E6E73] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 模块 4：高频面试 10 题 + 专属资料包解锁 */}
      <section id="interview" className="scroll-anchor space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            高频面试 10 题。
            <span className="text-[#6E6E73]">点击展开考察意图与答题框架。</span>
          </h3>
          <button
            type="button"
            onClick={() =>
              setOpenQIds((prev) =>
                prev.length === role.interviewQuestions.length
                  ? []
                  : role.interviewQuestions.map((q) => q.id)
              )
            }
            className="min-h-[44px] px-3 rounded-full text-xs font-medium text-[#0071E3] hover:bg-[#0071E3]/[0.08]"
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
                      <p className="text-sm sm:text-[15px] font-semibold text-[#1D1D1F] leading-snug">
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
                  <div className="pb-5 pl-7 space-y-2.5">
                    <div className="rounded-2xl glass-panel p-3.5">
                      <p className="text-[11px] font-semibold text-[#86868B] mb-1">面试官考察意图</p>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{q.intent}</p>
                    </div>
                    <div className="rounded-2xl glass-panel p-3.5">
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

        {/* 岗位资料包解锁收口卡 */}
        <SpotlightCard className="rounded-[28px] card-3d-dark text-white p-6 sm:p-8 space-y-4">
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2997FF] bg-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              {immersive.packTitle}
            </span>
            <p className="text-xs sm:text-sm text-[#A1A1A6]">
              含本岗位逐字答案、业务实战话术模板与核心工具清单，报名 ¥699 实习/全职陪跑免费赠送全套。
            </p>
            <div className="rounded-2xl bg-white/[0.08] p-3.5 text-xs text-[#D2D2D7] flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#2997FF] shrink-0 mt-0.5" />
              <span>{immersive.packTeasers[0]?.question} —— 完整解析与反问话术已收录于知识包内。</span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenWeChat(
                  `解锁《${role.name}》资料包（${siteConfig.knowledgePackPrice}）`,
                  '【全岗位知识包】'
                )
              }
              className="min-h-[46px] px-4 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5"
            >
              解锁全岗位知识包（{siteConfig.knowledgePackPrice}）
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/coaching#resources"
              className="min-h-[46px] px-4 rounded-full bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center"
            >
              先领免费试读 PDF 与简历模板 ›
            </Link>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}

export function RolesCenterPage({ onOpenWeChat }: RolesCenterPageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tabParam = searchParams.get('tab');
  const activeTab: 'map' | 'quiz' = !slug && tabParam === 'quiz' ? 'quiz' : 'map';
  const currentRole = slug ? getRoleBySlug(slug) : undefined;

  const switchTab = (next: 'map' | 'quiz') => {
    if (next === 'quiz') {
      navigate('/roles?tab=quiz');
    } else {
      setSearchParams({});
      navigate('/roles');
    }
  };

  return (
    <div className="space-y-7 sm:space-y-9">
      {/* 顶部模式切换：岗位百科 vs 30秒智能测岗 */}
      <BlurFade delay={0} inView={false}>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h1 className="text-2xl sm:text-[36px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
              {activeTab === 'quiz' ? '30 秒智能匹配岗位。' : '岗位百科与全链路图谱。'}
              <span className="text-[#6E6E73] block sm:inline">
                {activeTab === 'quiz'
                  ? '选 5 题极速推荐，或切到 30 题深度 MBTI 测评。'
                  : '按产研 → 增长 → 运营 → 变现看清行业真相，点卡直接看详细资料。'}
              </span>
            </h1>

            <div className="p-1 bg-black/[0.06] rounded-full grid grid-cols-2 gap-1 shrink-0 sm:w-[280px]">
              <button
                type="button"
                onClick={() => switchTab('map')}
                className={`min-h-[42px] px-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all ${
                  activeTab === 'map'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
                岗位百科 (18)
              </button>
              <button
                type="button"
                onClick={() => switchTab('quiz')}
                className={`min-h-[42px] px-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all ${
                  activeTab === 'quiz'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
                30秒测岗
              </button>
            </div>
          </div>
        </div>
      </BlurFade>

      {activeTab === 'quiz' ? (
        <QuizEngine
          onOpenWeChat={onOpenWeChat}
          onSelectRoleSlug={(targetSlug) => navigate(`/roles/${targetSlug}`)}
        />
      ) : currentRole ? (
        <RoleEncyclopediaDetail role={currentRole} onOpenWeChat={onOpenWeChat} />
      ) : (
        <LifecycleRolesBoard />
      )}
    </div>
  );
}
