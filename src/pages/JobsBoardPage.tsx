import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Search,
  CheckCircle2,
  Building2,
  MapPin,
  Sparkles,
  BookmarkCheck,
} from 'lucide-react';
import { JOB_COMPANIES, type CompanyCategory } from '../data/jobBoard';

interface JobsBoardPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

type TrackStatus = 'none' | 'applied' | 'interview' | 'offer';

const STATUS_STORAGE_KEY = 'career_guide_job_tracker_v1';

const STATUS_META: Record<TrackStatus, { label: string; pillStyle: string; next: TrackStatus }> = {
  none: {
    label: '标记投递',
    pillStyle: 'bg-[#F5F5F7] text-[#6E6E73] hover:bg-[#E8E8ED]',
    next: 'applied',
  },
  applied: {
    label: '已投递',
    pillStyle: 'bg-[#0071E3]/[0.12] text-[#0071E3]',
    next: 'interview',
  },
  interview: {
    label: '面试中',
    pillStyle: 'bg-[#1D1D1F] text-white',
    next: 'offer',
  },
  offer: {
    label: '已拿 Offer',
    pillStyle: 'bg-emerald-600 text-white',
    next: 'none',
  },
};

const CATEGORIES: ('全部赛道' | CompanyCategory)[] = [
  '全部赛道',
  '大厂综合',
  '出海工具 & AI',
  '跨境电商 & DTC',
  '游戏 & 泛娱乐',
  '出海代理 & 企服',
];

export function JobsBoardPage({ onOpenWeChat }: JobsBoardPageProps) {
  const [category, setCategory] = useState<'全部赛道' | CompanyCategory>('全部赛道');
  const [typeFilter, setTypeFilter] = useState<'all' | 'campus' | 'intern'>('all');
  const [query, setQuery] = useState('');
  const [statuses, setStatuses] = useState<Record<string, TrackStatus>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STATUS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setStatuses(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const cycleStatus = (id: string) => {
    setStatuses((prev) => {
      const cur: TrackStatus = prev[id] || 'none';
      const next = STATUS_META[cur].next;
      const updated = { ...prev, [id]: next };
      try {
        localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOB_COMPANIES.filter((c) => {
      if (category !== '全部赛道' && c.category !== category) return false;
      if (typeFilter === 'intern' && c.hiringType === 'campus') return false;
      if (typeFilter === 'campus' && c.hiringType === 'intern') return false;
      if (q) {
        const haystack = [c.name, c.category, c.highlight, ...c.cities, ...c.hotRoles]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [category, typeFilter, query]);

  const stats = useMemo(() => {
    let applied = 0;
    let interview = 0;
    let offer = 0;
    for (const s of Object.values(statuses)) {
      if (s === 'applied') applied++;
      if (s === 'interview') interview++;
      if (s === 'offer') offer++;
    }
    return { applied: applied + interview + offer, interview, offer };
  }, [statuses]);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* 顶部双色主标题 */}
      <section className="pt-2 space-y-5">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          2026 校招与实习直投库。
          <span className="text-[#6E6E73]">
            精选 32 家大厂、出海独角兽与跨境品牌官方入口，边投递边打卡追踪。
          </span>
        </h1>

        {/* 个人投递进度打卡栏（自动存 localStorage，核心 DAU 复访工具） */}
        <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/[0.08] text-[#0071E3] flex items-center justify-center shrink-0">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">我的个人投递打卡统计</p>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                点击下方任意公司右上角状态标签，即可自动保存到本机（支持收藏每天回来更新）
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-[#F5F5F7] px-3.5 py-2 text-center">
              <div className="text-lg font-bold text-[#1D1D1F] tabular-nums">{stats.applied}</div>
              <div className="text-[11px] text-[#86868B]">已投递</div>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] px-3.5 py-2 text-center">
              <div className="text-lg font-bold text-[#0071E3] tabular-nums">{stats.interview}</div>
              <div className="text-[11px] text-[#86868B]">面试中</div>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] px-3.5 py-2 text-center">
              <div className="text-lg font-bold text-emerald-600 tabular-nums">{stats.offer}</div>
              <div className="text-[11px] text-[#86868B]">已拿 Offer</div>
            </div>
          </div>
        </div>
      </section>

      {/* 搜索框 + 校招/实习切换 + 赛道筛选 */}
      <section className="space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#86868B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜公司名、城市（深圳/杭州/上海）或岗位（海外投放/产品/测试）..."
              className="w-full min-h-[46px] pl-11 pr-4 rounded-full bg-white text-sm text-[#1D1D1F] placeholder:text-[#86868B] shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            />
          </div>

          <div className="p-1 bg-black/[0.05] rounded-full grid grid-cols-3 gap-1 shrink-0 sm:w-[270px]">
            {[
              { id: 'all' as const, label: '全部' },
              { id: 'campus' as const, label: '校招全职' },
              { id: 'intern' as const, label: '日常/暑期实习' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeFilter(t.id)}
                className={`min-h-[38px] px-2 rounded-full text-xs font-medium transition-all ${
                  typeFilter === t.id
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
                    : 'text-[#6E6E73]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 赛道横向胶囊筛选 */}
        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 w-max py-0.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[11px] text-[#86868B] px-1">
          共筛选出 {filtered.length} 家企业（均直达企业官方招聘页面，具体在招职位与截止日期以官网实时信息为准）
        </p>
      </section>

      {/* 企业直投卡片网格 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filtered.map((company) => {
          const st: TrackStatus = statuses[company.id] || 'none';
          const meta = STATUS_META[st];

          return (
            <div
              key={company.id}
              className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#1D1D1F] truncate">
                        {company.name}
                      </h3>
                      <span className="text-[11px] text-[#86868B]">{company.category}</span>
                    </div>
                  </div>

                  {/* 一键循环打卡按钮 */}
                  <button
                    type="button"
                    onClick={() => cycleStatus(company.id)}
                    className={`shrink-0 min-h-[34px] px-3 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${meta.pillStyle}`}
                  >
                    {st !== 'none' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {meta.label}
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {company.highlight}
                </p>

                {/* 城市与热招岗位标签 */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[#86868B]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{company.cities.join(' / ')}</span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {company.hotRoles.map((r) => (
                    <span
                      key={r}
                      className="text-[11px] font-medium bg-[#F5F5F7] text-[#1D1D1F] px-2.5 py-0.5 rounded-full"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-black/5 flex flex-wrap items-center gap-2">
                <a
                  href={company.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-h-[42px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  官方校招 / 投递入口
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {company.internUrl && (
                  <a
                    href={company.internUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[42px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs font-medium inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    实习专区
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* 底部高转化承接：投递不回 -> 简历体检 / 实习陪跑 / 内推 */}
      <section className="rounded-[28px] bg-[#1D1D1F] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2997FF]">
            <Sparkles className="w-3.5 h-3.5" />
            别白白消耗大厂简历冷却期
          </span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mt-1">
            投了 10 家以上全是已读不回？或想获取出海/跨境内推直推渠道？
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1A6] mt-1.5 leading-relaxed">
            大厂和头部出海公司通常有 3–6 个月简历冷却期。投递前建议先做好简历体检与 STAR 量化精修；在读零实习同学可直接选「¥699 实习 1v1 陪跑」同步拿精准内推机会。
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <Link
            to="/resume-lab"
            className="min-h-[46px] px-5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
          >
            先做免费简历体检
          </Link>
          <button
            type="button"
            onClick={() => onOpenWeChat('校招实习直投库-咨询¥699实习陪跑与内推', '【实习陪跑】')}
            className="min-h-[46px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
          >
            咨询 ¥699 实习陪跑 / 内推
          </button>
        </div>
      </section>
    </div>
  );
}
