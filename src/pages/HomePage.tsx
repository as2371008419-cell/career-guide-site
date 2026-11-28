import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Download,
  Sparkles,
  CheckCircle2,
  Award,
  FolderDown,
} from 'lucide-react';
import { ROLES } from '../data/roles';
import { FREE_RESOURCES } from '../data/resources';
import { siteConfig } from '../config/siteConfig';
import { RoleIcon } from '../components/RoleIcon';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { ServicesSection } from '../components/ServicesSection';

interface HomePageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function HomePage({ onOpenWeChat }: HomePageProps) {
  return (
    <div className="space-y-10 sm:space-y-14">
      {/* 1. Hero 首屏 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#1D4ED8] text-white p-5 sm:p-8 md:p-10 shadow-lg">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full text-xs font-semibold text-blue-50 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            {siteConfig.targetAudience}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug">
            普通本科/零实习，也能拿下
            <span className="text-amber-300">高薪互联网与出海 Offer</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
            拒绝空泛鸡汤和信息差。这里汇总了 4 大高需求业务岗的真实工作日常、城市薪资区间、0–1 备考清单与 40 道高频面试拆解，免费自取资料，亦可预约 1v1 简历精修与垂类陪跑。
          </p>

          {/* 2 个并排 CTA 按钮 */}
          <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
            <a
              href="#core-roles"
              className="min-h-[46px] px-3 sm:px-6 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-md transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>浏览岗位百科</span>
            </a>

            <Link
              to="/resources"
              className="min-h-[46px] px-3 sm:px-6 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <FolderDown className="w-4 h-4 shrink-0" />
              <span>免费领资源包</span>
            </Link>
          </div>

          <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-blue-100">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              4 大垂类实战岗位百科
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              3 份免费资料点击即下
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              ¥99.9 起 1v1 简历精修
            </span>
          </div>
        </div>
      </section>

      {/* 2. 核心岗位入口（移动端 2 列网格，桌面端 4 列） */}
      <section id="core-roles" className="scroll-anchor">
        <div className="flex items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              4 大高薪垂类岗位百科
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              点击任意岗位，查看真实日常、薪资区间、备考清单与高频面试 10 题
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {ROLES.map((role) => (
            <Link
              key={role.slug}
              to={`/role/${role.slug}`}
              className="group relative bg-white rounded-2xl border border-slate-200 hover:border-[#2563EB] p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-w-0"
            >
              <div>
                {/* 顶行：图标 + 右上角“可 1v1 陪跑”徽章 */}
                <div className="flex items-start justify-between gap-1.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E40AF] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <RoleIcon name={role.iconName} className="w-5 h-5" />
                  </div>
                  {role.coachingAvailable && (
                    <span className="text-[10px] sm:text-[11px] font-bold bg-orange-50 text-[#F97316] border border-orange-200 px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap">
                      可 1v1 陪跑
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                  {role.name}
                </h3>

                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {role.tagline}
                </p>
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-1">
                <span className="text-[11px] sm:text-xs font-bold text-[#F97316] bg-orange-50 px-2 py-0.5 rounded-md truncate">
                  {role.entrySalaryBadge}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. 免费资源包预览 */}
      <section>
        <div className="flex items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              免费求职资源包（点击即下）
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              无需转发集赞，基础自用版直接下载
            </p>
          </div>
          <Link
            to="/resources"
            className="shrink-0 min-h-[44px] inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-[#1E40AF]"
          >
            全部资源
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {FREE_RESOURCES.map((res) => {
            const primaryDownload = res.downloads[0];
            return (
              <div
                key={res.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block text-[11px] font-semibold text-[#1E40AF] bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {res.formatBadge}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{primaryDownload.size}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {res.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                    {res.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={primaryDownload.url}
                    download={primaryDownload.fileName}
                    className="flex-1 min-h-[44px] px-3 rounded-xl bg-slate-900 hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    立即免费下载
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. 简历优化 Before / After 对比精选 */}
      <section>
        <div className="flex items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              简历优化真实对比精选
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              一键切换修改前/后，看普通经历如何用 STAR 法则重构出高回复率
            </p>
          </div>
          <Link
            to="/coaching"
            className="shrink-0 min-h-[44px] inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-[#1E40AF]"
          >
            看学员 Offer 墙
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 5. 深度辅导服务卡片 */}
      <section id="services" className="scroll-anchor">
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full mb-2">
            <Award className="w-3.5 h-3.5" />
            透明定价 · 不卖天价焦虑课
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            1v1 简历精修与垂类求职陪跑
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            从 ¥99.9 简历重构到入职拿结果陪跑，按需选择
          </p>
        </div>

        <ServicesSection onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
