import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FolderDown,
  FileEdit,
  UserRound,
  Lock,
} from 'lucide-react';
import { ROLES } from '../data/roles';
import { FREE_RESOURCES } from '../data/resources';
import { COACHING_STEPS, OFFER_WALL } from '../data/coaching';
import { RoleIcon } from '../components/RoleIcon';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { ServicesSection } from '../components/ServicesSection';

interface HomePageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function HomePage({ onOpenWeChat }: HomePageProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* 1. Apple Store 经典双栏开场 + Specialist 专家咨询小组件 */}
      <section className="pt-2 sm:pt-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* 左侧超大号双色主标题 */}
          <div className="max-w-2xl">
            <h1 className="text-[32px] sm:text-[44px] font-semibold tracking-tight leading-[1.14] text-[#1D1D1F]">
              职路指南。
              <span className="text-[#6E6E73]">
                帮在读大学生与毕业 2 年内，打破互联网求职信息差。
              </span>
            </h1>
          </div>

          {/* 右侧 Specialist 专家咨询小组件 */}
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
              <UserRound className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm leading-snug">
              <p className="font-semibold text-[#1D1D1F]">需要选岗或改简历建议？</p>
              <button
                type="button"
                onClick={() => onOpenWeChat('首页 Specialist 专家咨询')}
                className="min-h-[44px] -my-2 inline-flex items-center text-[#0071E3] hover:text-[#0077ED] hover:underline font-medium"
              >
                加微信找我聊聊 ›
              </button>
            </div>
          </div>
        </div>

        {/* 横向快捷入口货架（模仿 Apple Store 顶部产品分类条） */}
        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
          <div className="flex items-stretch gap-3 sm:gap-4 w-max py-1">
            {ROLES.map((role) => (
              <Link
                key={role.slug}
                to={`/role/${role.slug}`}
                className="group w-[92px] sm:w-[108px] flex flex-col items-center text-center gap-2 py-2.5 px-2 rounded-2xl hover:bg-white/80 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#1D1D1F] group-hover:text-[#0071E3] group-hover:scale-105 transition-all">
                  <RoleIcon name={role.iconName} className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                  {role.shortName}
                </span>
              </Link>
            ))}

            <Link
              to="/resources"
              className="group w-[92px] sm:w-[108px] flex flex-col items-center text-center gap-2 py-2.5 px-2 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#0071E3] group-hover:scale-105 transition-all">
                <FolderDown className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                免费资源包
              </span>
            </Link>

            <button
              type="button"
              onClick={() => onOpenWeChat('首页快捷货架-简历精修', '【简历精修】')}
              className="group w-[92px] sm:w-[108px] flex flex-col items-center text-center gap-2 py-2.5 px-2 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F] shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center text-white group-hover:scale-105 transition-all">
                <FileEdit className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                简历精修
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 区块 A：4 大核心岗位大卡片轮播（Apple Store "The latest" Snap Carousel） */}
      <section id="core-roles" className="scroll-anchor space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            岗位全景库。
            <span className="text-[#6E6E73]">看清真实薪资、技能与面试真题。</span>
          </h2>

          {/* 桌面端左右圆形毛玻璃切换箭头 */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="向左滑动岗位卡片"
              className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:bg-white text-[#1D1D1F] inline-flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="向右滑动岗位卡片"
              className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:bg-white text-[#1D1D1F] inline-flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 横向 Snap 轮播容器：手机端 82vw 露出下一张边缘 */}
        <div
          ref={carouselRef}
          className="-mx-4 px-4 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-3 pt-1"
        >
          {ROLES.map((role, idx) => {
            const isDark = idx === 0;
            return (
              <Link
                key={role.slug}
                to={`/role/${role.slug}`}
                className={`snap-start shrink-0 w-[82vw] max-w-[340px] sm:w-[320px] rounded-[28px] p-6 flex flex-col justify-between transition-all duration-300 ease-out shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:scale-[1.015] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] ${
                  isDark ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-semibold tracking-wide ${
                        isDark ? 'text-[#86868B]' : 'text-[#86868B]'
                      }`}
                    >
                      可 1v1 陪跑
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        isDark ? 'bg-white/10 text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
                      }`}
                    >
                      <RoleIcon name={role.iconName} className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight">{role.name}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                    }`}
                  >
                    {role.tagline}
                  </p>
                  <p
                    className={`mt-3 text-sm font-semibold tabular-nums ${
                      isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                    }`}
                  >
                    {role.entrySalaryBadge}
                  </p>
                </div>

                {/* 底部简洁视觉数据预览：城市薪资微条 */}
                <div
                  className={`mt-6 pt-4 border-t space-y-2.5 ${
                    isDark ? 'border-white/10' : 'border-black/5'
                  }`}
                >
                  {role.citySalaries.slice(0, 2).map((city) => {
                    const widthPct = Math.min(100, Math.round((city.maxK / 18) * 100));
                    return (
                      <div key={city.label} className="space-y-1">
                        <div className="flex justify-between text-[11px] tabular-nums">
                          <span className={isDark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'}>
                            {city.label}
                          </span>
                          <span className="font-medium">
                            {city.minK}k–{city.maxK}k
                          </span>
                        </div>
                        <div
                          className={`h-1.5 rounded-full overflow-hidden ${
                            isDark ? 'bg-white/10' : 'bg-[#F5F5F7]'
                          }`}
                        >
                          <div
                            className={`h-full rounded-full ${
                              isDark ? 'bg-[#2997FF]' : 'bg-[#0071E3]'
                            }`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div
                    className={`pt-2 text-xs font-medium inline-flex items-center gap-0.5 ${
                      isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                    }`}
                  >
                    查看完整百科与面试 10 题
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. 区块 B：免费求职资源包（3 张精致纯白大圆角卡片） */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            免费求职资源包。
            <span className="text-[#6E6E73]">先试读下载，加微信解锁完整版。</span>
          </h2>
          <Link
            to="/resources"
            className="shrink-0 min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
          >
            展开试读与全部下载 ›
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FREE_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:scale-[1.015] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-[#86868B]">
                    {res.formatBadge}
                  </span>
                  <span className="text-[11px] text-[#86868B] tabular-nums">
                    {res.downloads[0].size}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#1D1D1F] leading-snug tracking-tight">
                  {res.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {res.subtitle}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex flex-col gap-2">
                  {res.downloads.map((dl) => (
                    <a
                      key={dl.fileName}
                      href={dl.url}
                      download={dl.fileName}
                      className="w-full min-h-[44px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Download className="w-4 h-4 text-[#0071E3] shrink-0" />
                      <span className="truncate">{dl.label}</span>
                    </a>
                  ))}
                </div>

                {res.unlockButtonText && (
                  <button
                    type="button"
                    onClick={() => onOpenWeChat(res.title, res.unlockKeyword)}
                    className="w-full min-h-[44px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{res.unlockButtonText}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 区块 C：辅导案例与方法论（Apple Bento 网格） */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            辅导案例与方法论。
            <span className="text-[#6E6E73]">普通经历，也能改出高回复率。</span>
          </h2>
          <Link
            to="/coaching"
            className="shrink-0 min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
          >
            完整案例与 Offer 墙 ›
          </Link>
        </div>

        {/* Bento 主体：简历修改 Before / After */}
        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />

        {/* Bento 下排：4 步方法论 + 精选 Offer 战绩卡 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <p className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wide mb-1">
              Coaching System
            </p>
            <h3 className="text-xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
              我的求职辅导 4 步法
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {COACHING_STEPS.map((s) => (
                <div key={s.step} className="rounded-2xl bg-[#F5F5F7] p-4">
                  <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                    STEP {s.step}
                  </span>
                  <h4 className="text-sm font-semibold text-[#1D1D1F] mt-1">{s.title}</h4>
                  <p className="text-xs text-[#6E6E73] mt-1 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-[28px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wide mb-1">
                Student Offers
              </p>
              <h3 className="text-xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
                脱敏学员上岸参考
              </h3>
              <div className="space-y-3">
                {OFFER_WALL.slice(0, 2).map((offer) => (
                  <div key={offer.id} className="rounded-2xl bg-[#F5F5F7] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[#6E6E73]">{offer.eduTag}</span>
                      <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                        {offer.salaryRange}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1D1D1F] mt-1">
                      {offer.role} · {offer.city}
                    </p>
                    <p className="text-xs text-[#6E6E73] mt-1.5 leading-relaxed line-clamp-2">
                      “{offer.quote}”
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/coaching"
              className="mt-4 min-h-[44px] inline-flex items-center text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
            >
              查看全部学员战绩 ›
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 区块 D：深度服务阶梯（Apple 对比卡片风格） */}
      <section id="services" className="scroll-anchor space-y-5">
        <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
          深度求职辅导。
          <span className="text-[#6E6E73]">按需选择，结果导向。</span>
        </h2>

        <ServicesSection onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
