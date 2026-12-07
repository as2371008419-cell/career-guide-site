import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Tilt3DCard } from './Tilt3DCard';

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
      {/* Apple Store 标志性双大卡片对比布局（3D 立体景深 + 视差倾斜） */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 变现路径 A：广度自学 + 单点破局（3D 纯白大圆角卡片） */}
        <Tilt3DCard maxTilt={4} className="rounded-[28px] h-full">
        <div className="h-full card-3d-light rounded-[28px] p-6 sm:p-8 transition-all duration-300 ease-out flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[#0071E3]">路径 A · 广度自学 & 首单破局</span>
              <span className="text-[11px] font-medium text-[#86868B] bg-[#F5F5F7] px-3 py-1 rounded-full">
                覆盖全部 18 个互联网岗位
              </span>
            </div>

            <h3 className="text-2xl font-semibold text-[#1D1D1F] tracking-tight">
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
                to="/resources"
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
                className="flex-1 min-h-[42px] px-4 rounded-full bg-[#1D1D1F] hover:bg-[#323236] text-white text-xs sm:text-sm font-medium transition-colors"
              >
                预约 ¥99.9 简历精修
              </button>
              <Link
                to="/resume-lab"
                className="min-h-[42px] px-3.5 rounded-full bg-white text-[#0071E3] text-xs font-medium inline-flex items-center gap-0.5"
              >
                看改造实录
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
        </Tilt3DCard>

        {/* 变现路径 B：实习陪跑 ¥699 + 全职垂类陪跑（3D 深黑反色高光卡） */}
        <Tilt3DCard maxTilt={4} className="rounded-[28px] h-full">
        <div className="h-full card-3d-dark text-white rounded-[28px] p-6 sm:p-8 transition-all duration-300 ease-out flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[#2997FF]">路径 B · 1v1 深度陪跑（7 大闭环）</span>
              <Link
                to="/coaching"
                className="text-[11px] font-medium text-[#2997FF] hover:underline"
              >
                看 7 大详细服务 ›
              </Link>
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              实习 1v1 陪跑 & 全职垂类陪跑
            </h3>
            <p className="mt-2 text-sm text-[#A1A1A6] leading-relaxed">
              包含简历优化、定制面经、职业资料、模拟面试、复盘总结、谈薪沟通与内推机会推荐。
            </p>

            <div className="mt-5 space-y-3.5 mb-6">
              {/* 新增档位 1：¥699 实习陪跑（0 尾款 + 秋招抵扣钩子） */}
              <div className="rounded-2xl bg-white/[0.08] p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-semibold bg-[#0071E3] text-white px-2.5 py-0.5 rounded-full mb-1">
                      {internshipCoaching.badge}
                    </span>
                    <h4 className="text-base font-semibold text-white">{internshipCoaching.name}</h4>
                  </div>
                  <span className="shrink-0 text-2xl font-semibold text-white tabular-nums">
                    {internshipCoaching.price}
                  </span>
                </div>
                <p className="text-xs text-[#2997FF] font-medium">
                  {internshipCoaching.priceSubtext}
                </p>
                <p className="text-xs text-[#A1A1A6] leading-relaxed">
                  {internshipCoaching.description}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenWeChat('变现路径 B：¥699 实习 1v1 陪跑', internshipCoaching.keyword)}
                  className="w-full min-h-[44px] px-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  {internshipCoaching.ctaText}（暗号：实习陪跑）
                </button>
              </div>

              {/* 档位 2：全职垂类求职陪跑 */}
              <div className="rounded-2xl bg-white/[0.11] border border-[#2997FF]/35 p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">全职垂类 1v1 陪跑（旗舰）</h4>
                  <span className="text-base sm:text-lg font-semibold text-[#2997FF] tabular-nums">
                    定金 ¥699 + 首月月薪 30%
                  </span>
                </div>
                <p className="text-xs text-[#F5F5F7] bg-[#0071E3]/25 rounded-xl px-3 py-2 font-medium">
                  仅限 4 个主理人深耕岗位：海外投放、海外达人媒介运营、电商运营、商务销售
                </p>
                <p className="text-xs text-[#A1A1A6] leading-relaxed">
                  入职发放首月工资后再结清首月税后月薪 30%，全程不限次模拟面试、复盘迭代、谈薪博弈与持续内推推荐。
                </p>
                <button
                  type="button"
                  onClick={() => onOpenWeChat('变现路径 B：4 大垂类全职 1v1 陪跑', '【求职陪跑】')}
                  className="w-full min-h-[46px] px-4 rounded-full btn-3d-blue text-white text-sm font-medium transition-all active:scale-[0.98]"
                >
                  咨询全职垂类陪跑（暗号：求职陪跑）
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1A6]">
            <span>另提供单次 60 分钟 1v1 模拟面试 / 求职定位（{siteConfig.mockInterviewPrice}）</span>
            <button
              type="button"
              onClick={() => onOpenWeChat('1v1 模拟面试 / 求职定位', '【模拟面试】')}
              className="min-h-[36px] text-[#2997FF] hover:underline font-medium"
            >
              预约单次模拟 ›
            </button>
          </div>
        </div>
        </Tilt3DCard>
      </div>

      {/* Apple 极简 FAQ */}
      {showFaq && (
        <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#86868B] tracking-wide mb-3">
            透明规则与常见问题
          </p>
          <div className="divide-y divide-black/5">
            {siteConfig.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[46px] py-2.5 flex items-center justify-between gap-3 text-left"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#1D1D1F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#86868B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0071E3]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3.5 text-xs text-[#6E6E73] leading-relaxed">
                      {faq.answer.replace(/\*\*/g, '')}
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
