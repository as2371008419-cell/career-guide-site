import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BlurFade } from './motion/BlurFade';
import { SpotlightCard } from './motion/SpotlightCard';
import { BorderBeam } from './motion/BorderBeam';

interface DualTrackMonetizationProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
  showFaq?: boolean;
}

export function DualTrackMonetization({
  onOpenWeChat,
  showFaq = true,
}: DualTrackMonetizationProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const { knowledgePack, knowledgePackPrice, internshipCoaching } = siteConfig;

  return (
    <div className="space-y-8">
      {/* 双轨对比卡片：纯白知识包 & 精修卡 vs 深黑 Spotlight + BorderBeam 主推陪跑卡 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* 路径 A：¥39.9 知识包 + ¥99.9 简历精修（纯白大圆角卡片） */}
        <BlurFade delay={0} className="h-full">
          <div className="h-full card-3d-light rounded-[28px] p-6 sm:p-8 transition-all duration-300 ease-out flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#0071E3]">
                  路径 A · 自学知识包 & 简历单点破局
                </span>
                <span className="text-[11px] font-medium text-[#86868B] bg-[#F5F5F7] px-3 py-1 rounded-full">
                  覆盖全部 18 个互联网岗位
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] tracking-tight">
                {knowledgePack.name}
              </h3>
              <p className="mt-2 text-sm text-[#6E6E73] leading-relaxed">{knowledgePack.subtitle}</p>

              <div className="mt-5 pb-5 border-b border-black/5 flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-[#1D1D1F] tabular-nums">
                    {knowledgePackPrice}
                  </span>
                  <span className="text-xs text-[#86868B]">一次买断 · 持续更新同步</span>
                </div>
                <Link
                  to="/coaching#resources"
                  className="text-xs font-medium text-[#0071E3] hover:underline shrink-0"
                >
                  先领免费试读版 ›
                </Link>
              </div>

              <ul className="mt-5 space-y-2.5 mb-6">
                {knowledgePack.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F]">
                    <Check className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenWeChat(`变现路径 A：${knowledgePack.name}`, knowledgePack.keyword)}
                className="w-full min-h-[48px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white text-sm font-medium transition-all"
              >
                {knowledgePack.ctaText}（暗号：{knowledgePack.keyword.replace(/[【】]/g, '')}）
              </button>
            </div>

            {/* 简历深度精修首单承接 */}
            <div className="mt-6 pt-5 border-t border-black/5 rounded-2xl bg-[#F5F5F7] p-4 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#1D1D1F]">
                    1v1 简历深度精修（覆盖全 18 岗）
                  </h4>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    1v1 经历深挖 + STAR 逐字重构 + 2 次免费微调 + 投递开场白
                  </p>
                </div>
                <span className="shrink-0 text-xl font-semibold text-[#1D1D1F] tabular-nums">
                  ¥99.9
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenWeChat('¥99.9 1v1 简历深度精修', '【简历精修】')}
                  className="flex-1 min-h-[44px] px-4 rounded-full bg-[#1D1D1F] hover:bg-[#323236] active:scale-[0.98] text-white text-xs sm:text-sm font-medium transition-all"
                >
                  预约 ¥99.9 简历精修
                </button>
                <Link
                  to="/coaching#resume-cases"
                  className="min-h-[44px] px-3.5 rounded-full bg-white text-[#0071E3] text-xs font-medium inline-flex items-center gap-0.5"
                >
                  看改造实录
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* 路径 B：深黑反色主推陪跑卡（SpotlightCard 桌面微光 + BorderBeam 极细流光描边） */}
        <BlurFade delay={0.08} className="h-full">
          <SpotlightCard className="h-full card-3d-dark text-white rounded-[28px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ease-out">
            <BorderBeam />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#2997FF]">
                  路径 B · 1v1 深度陪跑（旗舰主推）
                </span>
                <span className="text-[11px] font-medium text-[#A1A1A6]">
                  简历 → 面经 → 模拟 → 谈薪内推
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                实习 1v1 陪跑 & 全职垂类陪跑
              </h3>
              <p className="mt-2 text-sm text-[#A1A1A6] leading-relaxed">
                结果导向交付：从 0 打造实操 Demo，陪你直到拿下理想实习或全职 Offer。
              </p>

              <div className="mt-5 space-y-3.5 mb-5">
                {/* 档位 1：¥699 实习陪跑 */}
                <div className="rounded-2xl bg-white/[0.08] p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-semibold bg-[#0071E3] text-white px-2.5 py-0.5 rounded-full mb-1">
                        {internshipCoaching.badge}
                      </span>
                      <h4 className="text-base font-semibold text-white">
                        {internshipCoaching.name}
                      </h4>
                    </div>
                    <span className="shrink-0 text-2xl font-semibold text-white tabular-nums">
                      {internshipCoaching.price}
                    </span>
                  </div>
                  <p className="text-xs text-[#2997FF] font-medium">
                    {internshipCoaching.priceSubtext}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenWeChat('变现路径 B：¥699 实习 1v1 陪跑', internshipCoaching.keyword)
                    }
                    className="w-full min-h-[44px] px-4 rounded-full bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-[0.98] text-xs sm:text-sm font-semibold transition-all"
                  >
                    {internshipCoaching.ctaText}（暗号：实习陪跑）
                  </button>
                </div>

                {/* 档位 2：4 大高潜垂类全职陪跑 */}
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-semibold bg-white/15 text-white px-2.5 py-0.5 rounded-full mb-1">
                        仅限 4 大深耕高潜岗 · 结清后再付尾款
                      </span>
                      <h4 className="text-base font-semibold text-white">
                        全职垂类 1v1 陪跑
                      </h4>
                    </div>
                    <span className="shrink-0 text-xl sm:text-2xl font-semibold text-[#2997FF] tabular-nums">
                      定金 ¥699 + 30%
                    </span>
                  </div>
                  <p className="text-xs text-[#D2D2D7] leading-relaxed">
                    仅开放：<strong className="text-white">{siteConfig.coachingRoles.join(' / ')}</strong>
                    。入职发放首月工资后，结清首月税后月薪的 30%。
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWeChat('变现路径 B：全职垂类求职陪跑', '【求职陪跑】')}
                    className="w-full min-h-[44px] px-4 rounded-full btn-3d-blue active:scale-[0.98] text-white text-xs sm:text-sm font-medium transition-all"
                  >
                    咨询全职垂类陪跑（暗号：求职陪跑）
                  </button>
                </div>
              </div>
            </div>

            <div className="relative z-10 rounded-2xl bg-white/[0.05] px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#A1A1A6]">
              <span>单次 1v1 实战模拟 / 求职定位诊断</span>
              <button
                type="button"
                onClick={() => onOpenWeChat('1v1 模拟面试（¥249/次）', '【模拟面试】')}
                className="text-[#2997FF] font-semibold hover:underline shrink-0 tabular-nums"
              >
                {siteConfig.mockInterviewPrice} 预约 ›
              </button>
            </div>
          </SpotlightCard>
        </BlurFade>
      </div>

      {/* 极简 FAQ 折叠区 */}
      {showFaq && (
        <div className="card-3d-light rounded-[24px] p-5 sm:p-7">
          <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] mb-3">
            常见顾虑与计费透明度说明
          </h4>
          <div className="divide-y divide-black/5">
            {siteConfig.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#86868B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0071E3]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                      {faq.answer.split(/(\*\*.*?\*\*)/g).map((part, partIdx) =>
                        part.startsWith('**') && part.endsWith('**') ? (
                          <strong key={partIdx} className="font-semibold text-[#1D1D1F]">
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          <span key={partIdx}>{part}</span>
                        )
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
