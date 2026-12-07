import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Download,
  FolderDown,
  FileEdit,
  UserRound,
  Lock,
  Sparkles,
  Compass,
  Building2,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';
import { FEATURED_ROLES, ROLES } from '../data/roles';
import { FREE_RESOURCES } from '../data/resources';
import { COACHING_7_SERVICES, OFFER_WALL } from '../data/coaching';
import { JOB_COMPANIES } from '../data/jobBoard';
import { RoleIcon } from '../components/RoleIcon';
import { LifecycleRolesBoard } from '../components/LifecycleRolesBoard';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { Resume3DShowcase } from '../components/Resume3DShowcase';
import { Coaching3DShowcase } from '../components/Coaching3DShowcase';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { DualTrackMonetization } from '../components/DualTrackMonetization';

interface HomePageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function HomePage({ onOpenWeChat }: HomePageProps) {
  return (
    <div className="space-y-14 sm:space-y-20">
      {/* 1. Apple Store 双栏开场 + Specialist 小组件 + 快捷图标货架 */}
      <section className="pt-2 sm:pt-4 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-[32px] sm:text-[44px] font-semibold tracking-tight leading-[1.14] text-[#1D1D1F]">
              职路指南。
              <span className="text-[#6E6E73]">
                帮在读大学生与毕业 2 年内，看懂互联网 18 岗全链路与真实校招机会。
              </span>
            </h1>
          </div>

          {/* 右侧 Specialist 专家咨询小组件 */}
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
              <UserRound className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm leading-snug">
              <p className="font-semibold text-[#1D1D1F]">需要选岗、改简历或实习陪跑建议？</p>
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

        {/* 横向快捷入口货架（高日活核心工具直达） */}
        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
          <div className="flex items-stretch gap-3 sm:gap-4 w-max py-1">
            <Link
              to="/quiz"
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0071E3] shadow-[0_4px_16px_rgba(0,113,227,0.28)] flex items-center justify-center text-white group-hover:scale-105 transition-all">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-[#0071E3] leading-tight">
                MBTI 测岗
              </span>
            </Link>

            <Link
              to="/jobs"
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F] shadow-[0_4px_16px_rgba(0,0,0,0.12)] flex items-center justify-center text-white group-hover:scale-105 transition-all">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                校招实习库
              </span>
            </Link>

            <Link
              to="/resume-lab"
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#0071E3] group-hover:scale-105 transition-all">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                简历体检
              </span>
            </Link>

            <Link
              to="/coaching"
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#1D1D1F] group-hover:text-[#0071E3] group-hover:scale-105 transition-all">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                陪跑7大服务
              </span>
            </Link>

            {FEATURED_ROLES.map((role) => (
              <Link
                key={role.slug}
                to={`/role/${role.slug}`}
                className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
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
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#0071E3] group-hover:scale-105 transition-all">
                <FolderDown className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                免费资料包
              </span>
            </Link>

            <button
              type="button"
              onClick={() => onOpenWeChat('首页快捷货架-简历精修', '【简历精修】')}
              className="group w-[90px] sm:w-[100px] flex flex-col items-center text-center gap-2 py-2.5 px-1.5 rounded-2xl hover:bg-white/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#1D1D1F] group-hover:text-[#0071E3] group-hover:scale-105 transition-all">
                <FileEdit className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0071E3] leading-tight">
                简历精修
              </span>
            </button>
          </div>
        </div>

        {/* 高日活双引擎 Bento 3D 立体入口卡 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <Tilt3DCard maxTilt={5} className="rounded-[28px]">
            <Link
              to="/quiz"
              className="group h-full card-3d-light rounded-[28px] p-6 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/[0.1] text-[#0071E3] flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#0071E3]">
                    30 题 MBTI × 互联网职业深度测评
                  </span>
                  <h2 className="text-lg font-semibold text-[#1D1D1F] mt-0.5 tracking-tight">
                    测出你的 16 型职场人格与命定岗位 Top 3
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                    融合 MBTI 四维与英语/硬技能校准，自动存进度，生成可分享的专属职业报告与备考路径。
                  </p>
                </div>
              </div>
              <span className="text-sm font-medium text-[#0071E3] inline-flex items-center gap-0.5">
                开始 30 题深度测评（也支持 30 秒极速版）
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-[28px]">
            <Link
              to="/jobs"
              className="group h-full card-3d-dark text-white rounded-[28px] p-6 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-white/10 text-[#2997FF] flex items-center justify-center shrink-0 border border-white/10">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#2997FF]">
                    2026 校招 & 日常实习官方直投导航
                  </span>
                  <h2 className="text-lg font-semibold text-white mt-0.5 tracking-tight">
                    {JOB_COMPANIES.length} 家大厂 / 出海独角兽 / 跨境品牌直投库
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A1A1A6] mt-1 leading-relaxed">
                    按赛道与城市一键检索直达官网投递，内置个人投递/面试/Offer 进度打卡看板。
                  </p>
                </div>
              </div>
              <span className="text-sm font-medium text-[#2997FF] inline-flex items-center gap-0.5">
                进入校招实习直投库 & 每日打卡
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </Tilt3DCard>
        </div>
      </section>

      {/* 2. 区块 A：互联网产品全链路 18 岗位图谱 */}
      <section id="core-roles" className="scroll-anchor space-y-5">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            互联网产品全链路 {ROLES.length} 岗图谱。
            <span className="text-[#6E6E73]">
              点击任意岗位沉浸式体验真实一天、薪资前景、面试 10 题与资料剧透。
            </span>
          </h2>
        </div>

        <LifecycleRolesBoard />
      </section>

      {/* 3. 区块 B：免费求职资源包（分层钩子） */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            免费求职资源包。
            <span className="text-[#6E6E73]">先试读下载高清 PDF，加微信解锁完整版。</span>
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
              className="card-3d-light rounded-[24px] p-6 hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between"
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

      {/* 4. 区块 C：3D 悬浮简历重构演示 + 陪跑 7 大核心交付 3D 舞台 */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            简历是怎么改出高回复率的。
            <span className="text-[#6E6E73]">3D 悬浮建模动态对比 + 5 组跨岗位改造实录。</span>
          </h2>
          <Link
            to="/resume-lab"
            className="shrink-0 min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
          >
            免费做简历体检打分 ›
          </Link>
        </div>

        {/* 3D 悬浮简历动态建模演示 */}
        <Resume3DShowcase onOpenWeChat={onOpenWeChat} />

        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />

        {/* 3D 陪跑 7 大核心服务交互舞台 */}
        <Coaching3DShowcase onOpenWeChat={onOpenWeChat} />

        {/* 陪跑 7 大服务缩略总览 + Offer 战绩 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 card-3d-light rounded-[28px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-[11px] font-semibold text-[#0071E3] uppercase tracking-wide">
                  7-Step Coaching Delivery
                </p>
                <Link
                  to="/coaching"
                  className="text-xs font-medium text-[#0071E3] hover:underline"
                >
                  查看完整服务详情 ›
                </Link>
              </div>
              <h3 className="text-xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
                1v1 陪跑包含的 7 大核心交付服务
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COACHING_7_SERVICES.map((item) => (
                  <div key={item.num} className="rounded-2xl bg-[#F5F5F7] p-3.5">
                    <span className="text-[11px] font-semibold text-[#0071E3] tabular-nums">
                      {item.num}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#1D1D1F] mt-0.5">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#6E6E73] mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 card-3d-light rounded-[28px] p-6 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wide mb-1">
                Student Offers
              </p>
              <h3 className="text-xl font-semibold text-[#1D1D1F] tracking-tight mb-4">
                脱敏学员上岸参考
              </h3>
              <div className="space-y-3">
                {OFFER_WALL.slice(0, 3).map((offer) => (
                  <div key={offer.id} className="rounded-2xl bg-[#F5F5F7] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#6E6E73]">{offer.eduTag}</span>
                      <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                        {offer.salaryRange}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5">
                      {offer.role} · {offer.city}
                    </p>
                    <p className="text-xs text-[#6E6E73] mt-1 leading-relaxed line-clamp-2">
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
              查看实习 vs 全职陪跑对比表 ›
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 区块 D：双轨变现落地模块（含 ¥39.9 知识包 / ¥99.9 精修 / ¥699 实习陪跑 / 全职陪跑） */}
      <section id="services" className="scroll-anchor space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
            双轨求职服务。
            <span className="text-[#6E6E73]">
              从 ¥39.9 资料包、¥99.9 简历精修到 ¥699 实习陪跑与全职陪跑。
            </span>
          </h2>
          <Link
            to="/services"
            className="shrink-0 min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
          >
            服务详情页 ›
          </Link>
        </div>

        <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
