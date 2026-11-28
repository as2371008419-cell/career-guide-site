import { Award, MapPin, Quote, ShieldCheck } from 'lucide-react';
import { COACHING_STEPS, OFFER_WALL } from '../data/coaching';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { ServicesSection } from '../components/ServicesSection';

interface CoachingPageProps {
  onOpenWeChat: (source?: string) => void;
}

export function CoachingPage({ onOpenWeChat }: CoachingPageProps) {
  return (
    <div className="space-y-10">
      {/* 头部说明 */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E40AF] to-[#2563EB] text-white p-5 sm:p-8 shadow-md">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          实战派 1v1 辅导 · 只接自己跑通的 4 个垂类岗位
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          简历优化案例、辅导方法论与学员 Offer 墙
        </h1>
        <p className="mt-2.5 text-sm text-blue-100 leading-relaxed max-w-2xl">
          不讲空洞大道理，直接看“普通经历怎么改出高回复率简历”，以及从选岗、简历、模拟面试到谈薪避坑的完整 4 步实战体系。
        </p>
      </section>

      {/* 1. 简历优化 Before / After 对比 */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-slate-900">
            3 组真实感简历改造对比（Before / After）
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            点击上方标签切换不同背景案例，支持手机端一键切换修改前/后对照
          </p>
        </div>
        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 2. 我的求职辅导 4 步法 */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-slate-900">我的求职辅导 4 步法</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            每一步都有清晰交付物，不让你在迷茫海投中消耗信心
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {COACHING_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col"
            >
              <span className="text-2xl font-black text-[#2563EB]/25 font-mono leading-none mb-2">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 学员战绩墙（预留真实微信截图字段） */}
      <section>
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full mb-2">
            <Award className="w-3.5 h-3.5" />
            脱敏学员战绩参考
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">学员上岸 Offer 墙</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            涵盖双非本科、零实习跨专业及毕业 1 年转岗同学的真实上岸路径
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OFFER_WALL.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                    {offer.eduTag}
                  </span>
                  <span className="text-xs font-bold bg-orange-50 text-[#F97316] border border-orange-200 px-2.5 py-1 rounded-md">
                    {offer.salaryRange}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900">{offer.role}</h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    {offer.city}
                  </span>
                  <span>·</span>
                  <span>{offer.bgNote}</span>
                </div>

                {offer.screenshotUrl && (
                  <img
                    src={offer.screenshotUrl}
                    alt={`${offer.role} Offer 截图`}
                    className="mt-3 w-full rounded-xl border border-slate-200 object-cover"
                  />
                )}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-start gap-2">
                <Quote className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{offer.quote}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 深度服务与透明 FAQ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-slate-900">服务方案与透明收费</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            所有服务均在沟通评估后自愿报名，不强行推销
          </p>
        </div>
        <ServicesSection onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
