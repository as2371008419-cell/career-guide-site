import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ServicesSectionProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
  showFaq?: boolean;
}

export function ServicesSection({ onOpenWeChat, showFaq = true }: ServicesSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="space-y-8">
      {/* Apple 对比卡片风格：纯白卡 + 主推深黑反色卡 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {siteConfig.services.map((service) => {
          const isDark = Boolean(service.highlight);
          const kw =
            service.id === 'resume-polish'
              ? '【简历精修】'
              : service.id === 'vertical-coaching'
                ? '【求职陪跑】'
                : '【模拟面试】';

          return (
            <div
              key={service.id}
              className={`rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ease-out shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:scale-[1.015] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] ${
                isDark ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F]'
              }`}
            >
              <div>
                <p
                  className={`text-[11px] font-semibold tracking-wide uppercase mb-2 ${
                    isDark ? 'text-[#86868B]' : 'text-[#86868B]'
                  }`}
                >
                  {service.badge || '1v1 辅导'}
                </p>

                <h3 className="text-xl font-semibold tracking-tight">{service.name}</h3>

                <div className="mt-4 mb-3">
                  <div className="text-2xl sm:text-[26px] font-semibold tracking-tight tabular-nums">
                    {service.price}
                  </div>
                  {service.priceSubtext && (
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        isDark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                      }`}
                    >
                      {service.priceSubtext}
                    </p>
                  )}
                </div>

                {service.limitedRolesNote && (
                  <div className="mb-4 rounded-2xl bg-white/10 px-3.5 py-2.5 text-xs font-medium text-[#F5F5F7]">
                    {service.limitedRolesNote}
                  </div>
                )}

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                    isDark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                  }`}
                >
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                        }`}
                      />
                      <span className={isDark ? 'text-[#F5F5F7]' : 'text-[#1D1D1F]'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenWeChat(service.name, kw)}
                className={`w-full min-h-[46px] px-5 rounded-full text-sm font-medium transition-all active:scale-[0.98] ${
                  isDark
                    ? 'bg-[#0071E3] hover:bg-[#0077ED] text-white'
                    : 'bg-[#F5F5F7] hover:bg-[#0071E3] text-[#0071E3] hover:text-white'
                }`}
              >
                {service.ctaText}
              </button>
            </div>
          );
        })}
      </div>

      {/* Apple 经典极简小号灰字注脚 FAQ */}
      {showFaq && (
        <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#86868B] tracking-wide mb-3">
            透明说明与常见问题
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
