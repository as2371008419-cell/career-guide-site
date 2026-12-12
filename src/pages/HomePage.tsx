import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, FolderDown, Layers, Play, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BlurFade } from '../components/motion/BlurFade';
import { OpeningReveal } from '../components/motion/OpeningReveal';
import { HeroVisualStage } from '../components/HeroVisualStage';
import { OfferMarquee } from '../components/OfferMarquee';
import { StickyShowcase } from '../components/StickyShowcase';
import { LifecycleRolesBoard } from '../components/LifecycleRolesBoard';
import { DualTrackMonetization } from '../components/DualTrackMonetization';

interface HomePageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function HomePage({ onOpenWeChat }: HomePageProps) {
  const [replayTrigger, setReplayTrigger] = useState(0);

  return (
    <>
      {/* 首次进入 15 秒 60fps 动漫短片（支持随时跳过与首页点击重播） */}
      <OpeningReveal replayTrigger={replayTrigger} />

      <div className="space-y-14 sm:space-y-20">
        {/* 1. 横屏高冲击力首屏：左锋利价值主张 + 右 3D 视觉驾驶舱 */}
        <section className="pt-1 sm:pt-4 min-h-[calc(100svh-9.5rem)] flex flex-col justify-center gap-6 sm:gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <BlurFade delay={0.05} inView={false}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-[#0071E3]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{siteConfig.targetAudience} · 2026 求职破局指南</span>
                </div>
              </BlurFade>

              <BlurFade delay={0.12} inView={false}>
                <h1 className="text-3xl sm:text-[42px] lg:text-[48px] font-semibold tracking-tight leading-[1.14] text-[#1D1D1F]">
                  别再用流水账简历瞎海投，
                  <span className="block mt-1 bg-gradient-to-r from-[#0071E3] via-[#2563EB] to-[#4F46E5] bg-clip-text text-transparent">
                    30 秒看懂 18 岗真相，
                    <span className="text-[#1D1D1F]">直接拿高薪 Offer。</span>
                  </span>
                </h1>
              </BlurFade>

              <BlurFade delay={0.18} inView={false}>
                <p className="text-sm sm:text-base text-[#424245] leading-relaxed max-w-2xl">
                  打破大学生与职场新人的求职信息差：看清
                  <strong className="font-semibold text-[#1D1D1F]"> 产研 / 增长 / 运营 / 商务 </strong>
                  真实薪资与劝退点、免费领取面试题库与简历模板，支持
                  <strong className="font-semibold text-[#0071E3]"> ¥99.9 简历重构 </strong>与
                  <strong className="font-semibold text-[#1D1D1F]"> 1v1 陪跑内推</strong>。
                </p>
              </BlurFade>

              <BlurFade delay={0.24} inView={false}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                  <Link
                    to="/roles?tab=quiz"
                    className="min-h-[46px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all"
                  >
                    <Compass className="w-4 h-4 shrink-0" />
                    30 秒测出适配岗位
                  </Link>
                  <Link
                    to="/roles"
                    className="min-h-[46px] px-5 rounded-full glass-pill text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all"
                  >
                    <Layers className="w-4 h-4 text-[#0071E3] shrink-0" />
                    18 岗全链路百科
                  </Link>
                  <Link
                    to="/coaching"
                    className="min-h-[46px] px-4 rounded-full glass-pill text-[#0071E3] text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all"
                  >
                    <FolderDown className="w-4 h-4 shrink-0" />
                    领资料 & 看案例
                  </Link>
                </div>
              </BlurFade>

              {/* 关键量化背书微条 */}
              <BlurFade delay={0.28} inView={false}>
                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6E6E73]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
                    <strong className="text-[#1D1D1F] font-semibold">180 道</strong> 真实高频面试题库
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <strong className="text-[#1D1D1F] font-semibold">双非 / 零实习</strong> 真实上岸案例
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    <strong className="text-[#1D1D1F] font-semibold">¥699</strong> 实习陪跑零尾款
                  </span>
                  <button
                    type="button"
                    onClick={() => setReplayTrigger((c) => c + 1)}
                    className="inline-flex items-center gap-1 text-[#0071E3] font-medium hover:underline min-h-[32px]"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    重看 15s 动漫导览
                  </button>
                </div>
              </BlurFade>
            </div>

            {/* 右侧 3D 视觉驾驶舱 */}
            <BlurFade delay={0.18} inView={false} className="lg:col-span-5">
              <HeroVisualStage onOpenWeChat={onOpenWeChat} />
            </BlurFade>
          </div>

          {/* 脱敏战报与亮点动态横流条 */}
          <OfferMarquee />
        </section>

        {/* 2. Sticky 滚动叙事：下滑页面不动，内容顺畅切换 4 幕能力演示 */}
        <StickyShowcase onOpenWeChat={onOpenWeChat} />

        {/* 3. 互联网全链路岗位图谱（01 产研 → 02 增长 → 03 运营 → 04 变现） */}
        <section id="core-roles" className="scroll-anchor space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
              互联网全链路 18 岗图谱。
              <span className="text-[#6E6E73]">
                深黑 Spotlight 卡片支持 1v1 陪跑，点击任一岗位看工作日常与面试 10 题。
              </span>
            </h2>
            <Link
              to="/roles?tab=quiz"
              className="shrink-0 self-start sm:self-auto min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
            >
              不知道投哪个？30 秒测一测 ›
            </Link>
          </div>

          <LifecycleRolesBoard />
        </section>

        {/* 4. 免费资源 & 双轨服务落地（完整案例与资源在 /coaching） */}
        <section id="services" className="scroll-anchor space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
              免费资源与结果导向辅导。
              <span className="text-[#6E6E73]">
                先免登录下载试读 PDF 与简历模板，再按需选精修或陪跑。
              </span>
            </h2>
            <Link
              to="/coaching"
              className="shrink-0 self-start sm:self-auto min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
            >
              领免费资料 & 看改造前后对比 ›
            </Link>
          </div>

          <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
        </section>
      </div>
    </>
  );
}
