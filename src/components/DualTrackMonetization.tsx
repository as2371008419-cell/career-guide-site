import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface DualTrackMonetizationProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
  showFaq?: boolean;
}

export function DualTrackMonetization({
  onOpenWeChat,
  showFaq = true,
}: DualTrackMonetizationProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const { knowledgePack, knowledgePackPrice } = siteConfig;

  return (
    <div className="space-y-8">
      {/* Apple Store 标志性双大卡片对比布局 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 变现路径 A：全岗位求职知识包（纯白大圆角卡片） */}
        <div className="bg-white rounded-[28px] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:scale-[1.01] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[#0071E3]">路径 A · 广度自学</span>
              <span className="text-[11px] font-medium text-[#86868B] bg-[#F5F5F7] px-3 py-1 rounded-full">
                覆盖全部 12 个互联网岗位
              </span>
            </div>

            <h3 className="text-2xl font-semibold text-[#1D1D1F] tracking-tight">
              {knowledgePack.name}
            </h3>
            <p className="mt-2 text-sm text-[#6E6E73] leading-relaxed">{knowledgePack.subtitle}</p>

            <div className="mt-5 pb-5 border-b border-black/5">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-[#1D1D1F] tabular-nums">
                  {knowledgePackPrice}
                </span>
                <span className="text-xs text-[#86868B]">一次买断 · 持续更新同步</span>
              </div>
            </div>

            <ul className="mt-5 space-y-3 mb-7">
              {knowledgePack.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F]">
                  <Check className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onOpenWeChat(`变现路径 A：${knowledgePack.name}`, knowledgePack.keyword)}
            className="w-full min-h-[48px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] active:scale-[0.98] text-white text-sm font-medium transition-all"
          >
            {knowledgePack.ctaText}（暗号：{knowledgePack.keyword.replace(/[【】]/g, '')}）
          </button>
        </div>

        {/* 变现路径 B：1v1 深度简历优化 + 4 大垂类求职陪跑（深黑 #1D1D1F 反色高光卡） */}
        <div className="bg-[#1D1D1F] text-white rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:scale-[1.01] transition-all duration-300 ease-out flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[#2997FF]">路径 B · 1v1 深度结果交付</span>
              <span className="text-[11px] font-medium text-[#A1A1A6] bg-white/10 px-3 py-1 rounded-full">
                高客单 · 真人手把手
              </span>
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">
              1v1 简历精修 & 4 大垂类求职陪跑
            </h3>
            <p className="mt-2 text-sm text-[#A1A1A6] leading-relaxed">
              适合投递已读不回，或目标明确、想在 1–3 个月内拿下高薪 Offer 的同学。
            </p>

            {/* 2 档核心 1v1 服务子块 */}
            <div className="mt-5 space-y-3.5 mb-6">
              {/* 档位 1：简历深度精修 */}
              <div className="rounded-2xl bg-white/[0.07] p-4 sm:p-5 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-base font-semibold text-white">简历深度精修（覆盖全岗位）</h4>
                    <p className="text-xs text-[#A1A1A6] mt-0.5">
                      1v1 经历深挖 + STAR 量化逐字重构 + 2 次免费微调 + 投递话术
                    </p>
                  </div>
                  <span className="shrink-0 text-xl font-semibold text-white tabular-nums">
                    ¥99.9
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenWeChat('变现路径 B：¥99.9 简历深度精修', '【简历精修】')}
                  className="w-full min-h-[44px] px-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  预约 ¥99.9 简历精修（暗号：简历精修）
                </button>
              </div>

              {/* 档位 2：4 大垂类求职陪跑 */}
              <div className="rounded-2xl bg-white/[0.11] border border-[#2997FF]/35 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">垂类求职 1v1 陪跑（主推）</h4>
                  <span className="text-base sm:text-lg font-semibold text-[#2997FF] tabular-nums">
                    定金 ¥699 + 首月月薪 30%
                  </span>
                </div>
                <p className="text-xs text-[#F5F5F7] bg-[#0071E3]/25 rounded-xl px-3 py-2 font-medium">
                  仅限 4 个主理人深耕岗位：海外投放、海外达人媒介运营、电商运营、商务销售
                </p>
                <p className="text-xs text-[#A1A1A6] leading-relaxed">
                  入职发放首月工资后再结清尾款（首月税后月薪的 30%）。包含精准选岗避坑、不限次简历与实操 Demo、每场面试 1v1 模拟复盘与谈薪指导。
                </p>
                <button
                  type="button"
                  onClick={() => onOpenWeChat('变现路径 B：4 大垂类 1v1 求职陪跑', '【求职陪跑】')}
                  className="w-full min-h-[46px] px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors shadow-[0_4px_16px_rgba(0,113,227,0.35)]"
                >
                  咨询 1v1 垂类陪跑（暗号：求职陪跑）
                </button>
              </div>
            </div>
          </div>

          {/* 进阶可选单次模拟面试极简注脚 */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1A6]">
            <span>另提供单次 60 分钟 1v1 模拟面试 / 求职定位（¥249 / 次）</span>
            <button
              type="button"
              onClick={() => onOpenWeChat('1v1 模拟面试 / 求职定位', '【模拟面试】')}
              className="min-h-[36px] text-[#2997FF] hover:underline font-medium"
            >
              预约单次模拟 ›
            </button>
          </div>
        </div>
      </div>

      {/* Apple 极简小号灰字注脚 FAQ */}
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
