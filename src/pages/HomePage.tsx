import { Link } from 'react-router-dom';
import { Compass, FolderDown, Layers, MessageCircle, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BlurFade } from '../components/motion/BlurFade';
import { OpeningReveal } from '../components/motion/OpeningReveal';
import { StickyShowcase } from '../components/StickyShowcase';
import { LifecycleRolesBoard } from '../components/LifecycleRolesBoard';
import { DualTrackMonetization } from '../components/DualTrackMonetization';

interface HomePageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function HomePage({ onOpenWeChat }: HomePageProps) {
  return (
    <>
      {/* 首次进入极简 Apple 光脉揭幕开幕动画 */}
      <OpeningReveal />

      <div className="space-y-16 sm:space-y-24">
        {/* 1. 横屏首屏（Direct Value Hero：进门一眼看懂我们能做什么、你能了解什么） */}
        <section className="pt-2 sm:pt-4 min-h-[calc(100svh-8.5rem)] flex flex-col justify-center gap-7 sm:gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <BlurFade delay={0.05} inView={false}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-medium text-[#0071E3]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  {siteConfig.targetAudience}
                </div>
              </BlurFade>

              <BlurFade delay={0.12} inView={false}>
                <h1 className="text-3xl sm:text-[42px] lg:text-[48px] font-semibold tracking-tight leading-[1.14] text-[#1D1D1F]">
                  职路指南。
                  <span className="text-[#6E6E73] block sm:inline">
                    看懂互联网岗位真相、改出高回复简历、直接拿下 Offer。
                  </span>
                </h1>
              </BlurFade>

              <BlurFade delay={0.18} inView={false}>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed max-w-2xl">
                  专为在读大学生与毕业 2 年内职场新人打造：从「01 产研 → 02 增长 → 03 运营 → 04 变现」18 岗真实薪资与面试题，到 30 秒智能匹配、免费资料包与 1v1 陪跑闭环。
                </p>
              </BlurFade>

              <BlurFade delay={0.24} inView={false}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  <Link
                    to="/roles?tab=quiz"
                    className="min-h-[48px] px-6 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <Compass className="w-4 h-4 shrink-0" />
                    30 秒测出适合岗位
                  </Link>
                  <Link
                    to="/roles"
                    className="min-h-[48px] px-6 rounded-full glass-pill text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <Layers className="w-4 h-4 text-[#0071E3] shrink-0" />
                    浏览 18 岗全链路百科
                  </Link>
                  <Link
                    to="/coaching"
                    className="min-h-[48px] px-5 rounded-full glass-pill text-[#0071E3] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FolderDown className="w-4 h-4 shrink-0" />
                    免费资料 & 陪跑
                  </Link>
                </div>
              </BlurFade>
            </div>

            {/* 右侧横向价值速览卡（横屏直观展示能做什么 / 了解什么） */}
            <BlurFade delay={0.2} inView={false} className="lg:col-span-5">
              <div className="card-3d-light rounded-[28px] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/5">
                  <span className="text-xs font-semibold text-[#1D1D1F]">在这个网站你能解决什么？</span>
                  <button
                    type="button"
                    onClick={() => onOpenWeChat('首屏右卡-加微信聊聊')}
                    className="text-xs font-medium text-[#0071E3] hover:underline inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    1v1 聊聊 ›
                  </button>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      no: '01',
                      title: '搞懂 18 岗日常与真实薪资',
                      desc: '一眼看清产研/增长/运营/商务做什么、避开哪些劝退坑。',
                      to: '/roles',
                    },
                    {
                      no: '02',
                      title: '30 秒定位最适配入行岗位',
                      desc: '支持 5 题速测与 30 题 MBTI 深度版，告别盲目海投。',
                      to: '/roles?tab=quiz',
                    },
                    {
                      no: '03',
                      title: '领免费 PDF 资料 & 预约陪跑',
                      desc: '免费下前 30 题+简历模板，可预约 ¥99.9 改简历与 1v1 陪跑。',
                      to: '/coaching',
                    },
                  ].map((item) => (
                    <Link
                      key={item.no}
                      to={item.to}
                      className="block rounded-2xl bg-[#F5F5F7]/85 hover:bg-white p-3.5 transition-all active:scale-[0.98]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[#1D1D1F]">
                          <span className="text-[#0071E3] mr-1.5 tabular-nums">{item.no}</span>
                          {item.title}
                        </span>
                        <span className="text-xs text-[#0071E3] shrink-0">›</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#6E6E73] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>
        </section>

        {/* 2. 核心滚动叙事：往下滑外框固定不动，内部 4 幕核心能力平滑切换 */}
        <StickyShowcase onOpenWeChat={onOpenWeChat} />

        {/* 3. 互联网全链路岗位图谱（01 产研 → 02 增长 → 03 运营 → 04 变现） */}
        <section id="core-roles" className="scroll-anchor space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
              互联网全链路岗位图谱。
              <span className="text-[#6E6E73]">
                深黑卡牌支持 1v1 陪跑，点击任一岗位看日常、薪资与面试 10 题。
              </span>
            </h2>
            <Link
              to="/roles?tab=quiz"
              className="shrink-0 self-start sm:self-auto min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
            >
              不知道选哪个？30 秒测一测 ›
            </Link>
          </div>

          <LifecycleRolesBoard />
        </section>

        {/* 4. 免费资源 & 双轨服务落地（完整案例与资源在 /coaching） */}
        <section id="services" className="scroll-anchor space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[#1D1D1F]">
              免费资料与深度辅导。
              <span className="text-[#6E6E73]">
                先免费领取资料与看简历案例，再按需选择精修或陪跑。
              </span>
            </h2>
            <Link
              to="/coaching"
              className="shrink-0 self-start sm:self-auto min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#0071E3] hover:text-[#0077ED]"
            >
              展开免费资料与案例墙 ›
            </Link>
          </div>

          <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
        </section>
      </div>
    </>
  );
}
