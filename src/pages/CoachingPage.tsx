import { COACHING_STEPS, OFFER_WALL } from '../data/coaching';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { ServicesSection } from '../components/ServicesSection';

interface CoachingPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function CoachingPage({ onOpenWeChat }: CoachingPageProps) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Apple Store 双色主标题 */}
      <section className="pt-2">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          辅导案例与方法论。
          <span className="text-[#6E6E73]">不讲空洞鸡汤，直接看改简历前后对比与 Offer 战绩。</span>
        </h1>
      </section>

      {/* 1. 简历优化 Before / After 对比 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          简历重构对比。
          <span className="text-[#6E6E73]">一键切换修改前与 STAR 量化版。</span>
        </h2>
        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 2. 辅导 4 步法 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          辅导 4 步法。
          <span className="text-[#6E6E73]">每一步都有清晰交付物。</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COACHING_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col"
            >
              <span className="text-xs font-semibold text-[#0071E3] tabular-nums mb-2">
                STEP {item.step}
              </span>
              <h3 className="text-base font-semibold text-[#1D1D1F] mb-1.5">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{item.desc}</p>
            </div>
          ))}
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
              className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-4"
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

      {/* 4. 深度服务阶梯 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          深度求职辅导。
          <span className="text-[#6E6E73]">按需选择，结果导向。</span>
        </h2>
        <ServicesSection onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
