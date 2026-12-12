import { Link } from 'react-router-dom';
import { Check, ChevronRight, Sparkles } from 'lucide-react';
import {
  COACHING_7_SERVICES,
  COACHING_COMPARISON_ROWS,
  OFFER_WALL,
} from '../data/coaching';
import { DualTrackMonetization } from '../components/DualTrackMonetization';
import { Coaching3DShowcase } from '../components/Coaching3DShowcase';

interface CoachingPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function CoachingPage({ onOpenWeChat }: CoachingPageProps) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Apple Store 双色主标题 + 3D 陪跑服务立体舞台 */}
      <section className="pt-2 space-y-6">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
            1v1 陪跑全流程服务。
            <span className="text-[#6E6E73]">
              从简历优化、定制面经、职业资料、模拟面试、复盘、谈薪到内推的 7 大完整闭环。
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenWeChat('陪跑详情页-咨询¥699实习陪跑', '【实习陪跑】')}
              className="min-h-[46px] px-5 sm:px-6 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              咨询 ¥699 实习陪跑（0 尾款）
            </button>
            <button
              type="button"
              onClick={() => onOpenWeChat('陪跑详情页-咨询全职垂类陪跑', '【求职陪跑】')}
              className="min-h-[46px] px-5 sm:px-6 rounded-full bg-[#1D1D1F] hover:bg-[#323236] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
            >
              咨询全职垂类陪跑（定金 ¥699 + 30%）
            </button>
            <Link
              to="/resume-lab"
              className="min-h-[46px] px-5 rounded-full card-3d-light text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-1 transition-all"
            >
              看 3D 简历重构演示
              <ChevronRight className="w-4 h-4 text-[#0071E3] shrink-0" />
            </Link>
          </div>
        </div>

        {/* 陪跑 7 大核心服务 3D 立体舞台 */}
        <Coaching3DShowcase onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 1. 陪跑 7 大核心交付服务详情 */}
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          陪跑包含什么。
          <span className="text-[#6E6E73]">7 大真刀真枪的实战交付模块，拒绝纯灌鸡汤。</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {COACHING_7_SERVICES.map((item) => (
            <div
              key={item.num}
              className="card-3d-light rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                    MODULE {item.num}
                  </span>
                  <span className="text-[11px] font-medium text-[#86868B] bg-[#F5F5F7] px-2.5 py-0.5 rounded-full">
                    1v1 专属交付
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#6E6E73] mt-0.5">{item.subtitle}</p>
                <p className="mt-3 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <div className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F] flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                <span>{item.deliverable}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ¥699 实习陪跑 vs 全职垂类陪跑 交付对比表 */}
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          实习陪跑 vs 全职陪跑。
          <span className="text-[#6E6E73]">
            在读生先拿 ¥699 实习陪跑破冰，秋招升级全职陪跑直接全额抵扣 ¥699 定金。
          </span>
        </h2>

        {/* 手机端堆叠对比卡片（彻底杜绝 375px 横向滑表） */}
        <div className="md:hidden space-y-3">
          {COACHING_COMPARISON_ROWS.map((row) => (
            <div key={row.feature} className="card-3d-light rounded-[22px] p-4 space-y-3">
              <div className="text-sm font-semibold text-[#1D1D1F]">{row.feature}</div>
              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <div className="rounded-2xl bg-[#0071E3]/[0.06] border border-[#0071E3]/15 p-3 space-y-1">
                  <div className="font-semibold text-[#0071E3]">名企/出海实习陪跑（¥699 一口价）</div>
                  <div className="text-[#6E6E73] leading-relaxed">{row.internPlan}</div>
                </div>
                <div className="rounded-2xl bg-black/[0.04] border border-black/[0.06] p-3 space-y-1">
                  <div className="font-semibold text-[#1D1D1F]">全职垂类陪跑（定金 ¥699 + 首月 30%）</div>
                  <div className="text-[#1D1D1F] leading-relaxed">{row.fulltimePlan}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 桌面端对比表格 */}
        <div className="hidden md:block card-3d-light rounded-[28px] p-5 sm:p-7 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/10">
                <th className="py-3 pr-4 text-xs font-semibold text-[#86868B] w-[22%]">
                  服务维度
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-[#0071E3] w-[39%]">
                  名企 / 出海实习陪跑（¥699 一口价）
                </th>
                <th className="py-3 pl-4 text-sm font-semibold text-[#1D1D1F] w-[39%]">
                  全职垂类陪跑（定金 ¥699 + 首月 30%）
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-xs sm:text-sm">
              {COACHING_COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3.5 pr-4 font-semibold text-[#1D1D1F]">{row.feature}</td>
                  <td className="py-3.5 px-4 text-[#6E6E73] leading-relaxed">{row.internPlan}</td>
                  <td className="py-3.5 pl-4 text-[#1D1D1F] leading-relaxed">{row.fulltimePlan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 学员 Offer 战绩墙 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          学员 Offer 战绩墙。
          <span className="text-[#6E6E73]">双非、零实习与转行同学的真实参考。</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {OFFER_WALL.map((offer) => (
            <div
              key={offer.id}
              className="card-3d-light rounded-[24px] p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-medium text-[#6E6E73] bg-[#F5F5F7] px-3 py-1 rounded-full">
                    {offer.eduTag}
                  </span>
                  <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                    {offer.salaryRange}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#1D1D1F]">{offer.role}</h3>
                <p className="mt-1 text-xs text-[#86868B]">
                  {offer.city} · {offer.bgNote}
                </p>

                {offer.screenshotUrl && (
                  <img
                    src={offer.screenshotUrl}
                    alt={`${offer.role} Offer 截图`}
                    className="mt-3 w-full rounded-2xl object-cover"
                  />
                )}
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] p-4">
                <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">“{offer.quote}”</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 双轨变现方案与透明 FAQ */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          透明收费方案与 FAQ。
          <span className="text-[#6E6E73]">先沟通评估背景，合适再报名。</span>
        </h2>
        <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
