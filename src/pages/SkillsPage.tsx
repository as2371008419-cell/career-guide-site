import { useState } from 'react';
import { CheckSquare, ChevronDown, Download, Lock, Square } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  RESUME_CASES,
  RESUME_HEALTH_CHECKS,
  RESUME_OPTIMIZATION_SOP,
} from '../data/coaching';
import { INTERVIEW_PREVIEW_30 } from '../data/resources';
import { POST_INTERVIEW_REVIEW_SOP } from '../data/roleTrends';
import { SectionHeader } from '../components/dsk/SectionHeader';
import { SplitButton } from '../components/dsk/SplitButton';

const BASE = import.meta.env.BASE_URL;

interface SkillsPageProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

const UNIVERSAL_CASES = RESUME_CASES.filter((c) => c.id !== 'case-ua');

export function SkillsPage({ onOpenPackModal }: SkillsPageProps) {
  // 1. 简历健康自查勾选状态
  const [checkedIssueIds, setCheckedIssueIds] = useState<string[]>([]);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [caseViewMode, setCaseViewMode] = useState<'after' | 'before'>('after');

  // 2. 前 30 道面试题分组展开
  const [openGroups, setOpenGroups] = useState<string[]>(['第 1–10 题']);

  const toggleIssue = (id: string) => {
    setCheckedIssueIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalDeduct = checkedIssueIds.reduce((acc, id) => {
    const item = RESUME_HEALTH_CHECKS.find((x) => x.id === id);
    return acc + (item ? item.deduct : 0);
  }, 0);
  const resumeScore = Math.max(0, 100 - totalDeduct);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  const currentCase = UNIVERSAL_CASES[activeCaseIdx] || UNIVERSAL_CASES[0];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-20">
      {/* 顶部大标题 + 页内锚点跳转 */}
      <section className="space-y-6">
        <SectionHeader
          enLabel="UNIVERSAL JOB-HUNTING SKILLS"
          title="公益开放：通用简历优化、面试拆解与面后复盘SOP"
          subtitle="不限专业背景与年级。先看懂为什么简历投出去没音讯、为什么一面老挂，再去针对性修改与复盘。"
        />

        <div className="flex flex-wrap gap-2">
          <a
            href="#resume"
            className="min-h-[44px] px-4 inline-flex items-center text-xs font-medium border border-[var(--color-txt)] bg-[var(--color-txt)] text-[var(--color-bg)]"
          >
            01 简历自我诊断与 STAR 改法
          </a>
          <a
            href="#interview"
            className="min-h-[44px] px-4 inline-flex items-center text-xs font-medium border border-[var(--color-light)] hover:border-[var(--color-txt)]"
          >
            02 面试逻辑与前 30 题免费试读
          </a>
          <a
            href="#review"
            className="min-h-[44px] px-4 inline-flex items-center text-xs font-medium border border-[var(--color-light)] hover:border-[var(--color-txt)]"
          >
            03 面后 30 分钟复盘SOP与免费表
          </a>
        </div>
      </section>

      {/* ============================================================
          MODULE 01: 简历优化方法论 + 10项交互自检表 + Before/After 对比
      ============================================================ */}
      <section id="resume" className="scroll-mt-24 space-y-10">
        <SectionHeader
          enLabel="01 / RESUME OPTIMIZATION"
          title="简历怎么改？先用 10 秒查出你被系统直接刷掉的硬伤"
        />

        {/* 10 项自检计算器 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--color-light)]">
          <div className="lg:col-span-4 p-6 sm:p-8 bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] flex flex-col justify-between gap-6">
            <div>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-white/60">
                RESUME HEALTH SCORE
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-6xl font-bold tabular-nums">{resumeScore}</span>
                <span className="text-sm text-white/60">/ 100 分</span>
              </div>
              <p className="mt-3 text-xs text-white/75 leading-relaxed">
                勾选右侧你当前简历存在的情况，系统实时扣除对应的筛选权重并给出针对性修改动作。
              </p>
            </div>
            <div className="pt-4 border-t border-white/15 text-xs space-y-1">
              <div className="font-medium">
                {resumeScore >= 85
                  ? '● 当前版面达标，建议补充岗位关键词与个人 Demo。'
                  : resumeScore >= 65
                  ? '◐ 存在明显扣分项，投递前请对照下方修复建议逐条清理。'
                  : '○ 高危踩雷简历：继续海投大概率石沉大海，请立刻按单栏 STAR 重构。'}
              </div>
              <div className="text-white/55">已命中 {checkedIssueIds.length} 条常见问题</div>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--color-light)]">
            {RESUME_HEALTH_CHECKS.map((item) => {
              const checked = checkedIssueIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleIssue(item.id)}
                  className="w-full p-4 sm:px-6 text-left hover:bg-[var(--color-surface)] transition-colors flex items-start gap-3 min-h-[54px]"
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 shrink-0 mt-0.5 text-[var(--color-txt)]" />
                  ) : (
                    <Square className="w-5 h-5 shrink-0 mt-0.5 text-[var(--color-gray)]" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs sm:text-sm font-medium">{item.title}</span>
                      <span className="font-display text-xs text-[var(--color-gray)] shrink-0">
                        -{item.deduct}
                      </span>
                    </div>
                    {checked && (
                      <p className="mt-2 text-xs p-2.5 bg-[var(--color-bg)] border border-[var(--color-light)] text-[var(--color-txt)]">
                        修改建议：{item.fixTip}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 改简历 4 步通用 SOP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--color-light)]">
          {RESUME_OPTIMIZATION_SOP.map((s) => (
            <div key={s.step} className="p-5 sm:p-6 border-r border-b border-[var(--color-light)] space-y-2">
              <div className="font-display text-xs text-[var(--color-gray)] tabular-nums">
                STEP {s.step}
              </div>
              <h3 className="text-base font-semibold">{s.title}</h3>
              <p className="text-xs text-[var(--color-gray)] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Before / After 对比实验室 */}
        {currentCase && (
          <div className="border border-[var(--color-light)]">
            <div className="p-4 sm:p-6 border-b border-[var(--color-light)] bg-[var(--color-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {UNIVERSAL_CASES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCaseIdx(idx)}
                    className={`min-h-[44px] px-3 text-xs font-medium border transition-colors ${
                      activeCaseIdx === idx
                        ? 'bg-[var(--color-txt)] text-[var(--color-bg)] border-[var(--color-txt)]'
                        : 'bg-[var(--color-bg)] border-[var(--color-light)] hover:border-[var(--color-txt)]'
                    }`}
                  >
                    {c.tabLabel}
                  </button>
                ))}
              </div>

              {/* 手机端便捷切换修改前/修改后 */}
              <div className="flex md:hidden border border-[var(--color-light)]">
                <button
                  type="button"
                  onClick={() => setCaseViewMode('before')}
                  className={`flex-1 min-h-[44px] px-3 text-xs font-medium ${
                    caseViewMode === 'before'
                      ? 'bg-[var(--color-txt)] text-[var(--color-bg)]'
                      : 'bg-[var(--color-bg)] text-[var(--color-gray)]'
                  }`}
                >
                  修改前原句
                </button>
                <button
                  type="button"
                  onClick={() => setCaseViewMode('after')}
                  className={`flex-1 min-h-[44px] px-3 text-xs font-medium ${
                    caseViewMode === 'after'
                      ? 'bg-[var(--color-txt)] text-[var(--color-bg)]'
                      : 'bg-[var(--color-bg)] text-[var(--color-gray)]'
                  }`}
                >
                  修改后量化版
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 border-b border-[var(--color-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-semibold text-[var(--color-txt)]">{currentCase.studentBg}</span>
                <span className="mx-2 text-[var(--color-gray)]">→</span>
                <span className="text-[var(--color-gray)]">目标：{currentCase.targetRole}</span>
              </div>
              <span className="font-display px-2.5 py-1 border border-[var(--color-txt)] font-medium self-start sm:self-center">
                {currentCase.resultBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--color-light)]">
              {/* Before */}
              <div
                className={`p-5 sm:p-6 space-y-4 ${
                  caseViewMode === 'before' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)]">
                  BEFORE / 原版简历痛点
                </div>
                {currentCase.beforeBullets.map((b, i) => (
                  <div key={i} className="p-4 border border-[var(--color-light)] bg-[var(--color-surface)] space-y-2 text-xs">
                    <p className="text-[var(--color-txt)] leading-relaxed line-through decoration-[var(--color-gray)]">
                      {b.text}
                    </p>
                    <p className="text-[var(--color-gray)]">痛点剖析：{b.issue}</p>
                  </div>
                ))}
              </div>

              {/* After */}
              <div
                className={`p-5 sm:p-6 space-y-4 ${
                  caseViewMode === 'after' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="font-display text-xs uppercase tracking-[0.14em] font-semibold">
                  AFTER / STAR 法则重构版
                </div>
                {currentCase.afterBullets.map((a, i) => (
                  <div key={i} className="p-4 border border-[var(--color-txt)] space-y-2 text-xs">
                    <div className="font-semibold">{a.tag}</div>
                    <p className="text-[var(--color-gray)] leading-relaxed">
                      {a.text}
                      <strong className="text-[var(--color-txt)] font-semibold">{a.highlight}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 sm:px-6 bg-[var(--color-surface)] border-t border-[var(--color-light)] text-xs leading-relaxed">
              <span className="font-semibold">核心改写思路总结：</span>
              <span className="text-[var(--color-gray)]">{currentCase.mentorTakeaway}</span>
            </div>
          </div>
        )}
      </section>

      {/* ============================================================
          MODULE 02: 面试拆解框架 + 通用面试 100 题（前 30 道免费公开）
      ============================================================ */}
      <section id="interview" className="scroll-mt-24 space-y-10">
        <SectionHeader
          enLabel="02 / INTERVIEW BREAKDOWN"
          title="面试怎么提升？先掌握 3 套万能答题骨架 + 试读高频前 30 问"
          rightSlot={
            <a
              href={`${BASE}downloads/互联网求职通用面试高频问题-前30道精选版.pdf`}
              download
              className="min-h-[44px] px-4 inline-flex items-center gap-2 text-xs font-medium border border-[var(--color-txt)] hover:bg-[var(--color-txt)] hover:text-[var(--color-bg)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载前 30 题 PDF</span>
            </a>
          }
        />

        {/* 三大通用应答逻辑 */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--color-light)]">
          {[
            {
              code: 'STAR',
              name: '项目/经历深挖结构',
              formula: '背景 (15%) → 目标 (15%) → 行动 (50%) → 量化结果 (20%)',
              tip: '切忌背景铺垫 3 分钟，重点讲清楚你做了哪一步判断、踩过什么坑。',
            },
            {
              code: 'PREP',
              name: '观点/业务问题结论前置法',
              formula: '直接给结论 → 2–3 条核心理由 → 1 个案例印证 → 重申结论',
              tip: '面试官每天听很多人车轱辘话，先说核心观点就能立刻拉开差距。',
            },
            {
              code: 'MECE',
              name: '指标波动与突发情景拆解法',
              formula: '内部原因 vs 外部原因 / 流量端 vs 转化端 vs 复购端',
              tip: '被问“点击率突然掉了怎么办”时，按漏斗拆维度比瞎猜具体原因更专业。',
            },
          ].map((fw) => (
            <div key={fw.code} className="p-6 border-r border-b border-[var(--color-light)] space-y-2.5">
              <div className="font-display text-xl font-bold tracking-wider">{fw.code}</div>
              <div className="text-sm font-semibold">{fw.name}</div>
              <div className="text-xs font-medium py-1.5 px-2.5 bg-[var(--color-surface)] border border-[var(--color-light)]">
                {fw.formula}
              </div>
              <p className="text-xs text-[var(--color-gray)] leading-relaxed">{fw.tip}</p>
            </div>
          ))}
        </div>

        {/* 免费展开前 30 题 */}
        <div className="border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
          {INTERVIEW_PREVIEW_30.map((group) => {
            const isOpen = openGroups.includes(group.rangeLabel);
            return (
              <div key={group.rangeLabel}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.rangeLabel)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left min-h-[56px]"
                >
                  <div>
                    <div className="text-base sm:text-lg font-semibold">{group.groupTitle}</div>
                    <p className="text-xs text-[var(--color-gray)] mt-1">{group.rangeLabel}</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {group.questions.map((item) => (
                      <div
                        key={item.num}
                        className="p-3.5 border border-[var(--color-light)] bg-[var(--color-surface)] flex items-baseline gap-3 text-xs sm:text-sm"
                      >
                        <span className="font-display text-[var(--color-gray)] tabular-nums shrink-0">
                          {String(item.num).padStart(2, '0')}
                        </span>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 31-100 题承接提示 */}
        <div className="p-6 sm:p-8 border border-[var(--color-txt)] bg-[var(--color-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base sm:text-lg font-semibold">
                第 31–100 题完整版（抗压冲突 / 情景业务 / 谈薪反问）+ 每题逐字参考回答
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-gray)] mt-1">
                已完整收录至《{siteConfig.pack.name}》（{siteConfig.pack.price}），附带可直接编辑的 Word 单栏简历模板。
              </p>
            </div>
          </div>
          <SplitButton
            label={`查看 ${siteConfig.pack.price} 资料包`}
            to="/pack"
            variant="primary"
            className="shrink-0"
          />
        </div>
      </section>

      {/* ============================================================
          MODULE 03: 面后 30 分钟复盘 SOP + 免费复盘表直接下载
      ============================================================ */}
      <section id="review" className="scroll-mt-24 space-y-8">
        <SectionHeader
          enLabel="03 / POST-INTERVIEW REVIEW"
          title="面试后如何科学复盘？照着这 4 个时间节点做"
          subtitle="附带免费开源的《个人求职投递与面经复盘记录表》，不用注册即可直接下载。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--color-light)]">
          {POST_INTERVIEW_REVIEW_SOP.map((block) => (
            <div key={block.step} className="p-6 sm:p-8 border-r border-b border-[var(--color-light)] space-y-4">
              <div className="flex items-center justify-between font-display text-xs text-[var(--color-gray)]">
                <span>STEP {block.step}</span>
                <span className="px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-txt)]">
                  {block.timing}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{block.title}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-gray)] leading-relaxed">
                {block.checklist.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="text-[var(--color-txt)] font-bold shrink-0">·</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3 bg-[var(--color-surface)] border border-[var(--color-light)] text-xs">
                {block.outputTip}
              </div>
            </div>
          ))}
        </div>

        {/* 直接免费下载卡片组 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`${BASE}downloads/个人求职投递与面经复盘记录表.pdf`}
            download
            className="p-5 border border-[var(--color-light)] hover:border-[var(--color-txt)] transition-colors flex items-center justify-between gap-3 min-h-[68px]"
          >
            <div>
              <div className="font-semibold text-sm">面经复盘表（A4 横向打印 PDF）</div>
              <div className="text-xs text-[var(--color-gray)] mt-0.5">含深圳/广州示范案例 + 12 行空格</div>
            </div>
            <Download className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={`${BASE}downloads/个人求职投递与面经复盘记录表.csv`}
            download
            className="p-5 border border-[var(--color-light)] hover:border-[var(--color-txt)] transition-colors flex items-center justify-between gap-3 min-h-[68px]"
          >
            <div>
              <div className="font-semibold text-sm">面经复盘表（Excel / CSV 表格版）</div>
              <div className="text-xs text-[var(--color-gray)] mt-0.5">UTF-8 BOM 防乱码，可直接导入表格</div>
            </div>
            <Download className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={`${BASE}downloads/互联网求职简洁高效简历模板-PDF参考版.pdf`}
            download
            className="p-5 border border-[var(--color-light)] hover:border-[var(--color-txt)] transition-colors flex items-center justify-between gap-3 min-h-[68px]"
          >
            <div>
              <div className="font-semibold text-sm">单栏极简简历排版参考（PDF）</div>
              <div className="text-xs text-[var(--color-gray)] mt-0.5">看清标准排版与 Before/After 示范</div>
            </div>
            <Download className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="pt-2 flex justify-start sm:justify-end">
          <SplitButton
            label="获取 ¥199 全套工具包"
            onClick={() => onOpenPackModal('技能指南页底部')}
            variant="primary"
          />
        </div>
      </section>
    </div>
  );
}
