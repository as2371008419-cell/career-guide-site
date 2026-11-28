import { useState } from 'react';
import { Check, ChevronDown, Flame, HelpCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ServicesSectionProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
  showFaq?: boolean;
}

export function ServicesSection({ onOpenWeChat, showFaq = true }: ServicesSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      {/* 3 档服务定价卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {siteConfig.services.map((service) => {
          const isHighlight = service.highlight;
          return (
            <div
              key={service.id}
              className={`rounded-2xl p-5 flex flex-col justify-between transition-shadow ${
                isHighlight
                  ? 'bg-gradient-to-b from-[#1E40AF] to-[#1E3A8A] text-white border-2 border-[#2563EB] shadow-lg'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold">{service.name}</h3>
                  {service.badge && (
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 inline-flex items-center gap-1 ${
                        isHighlight
                          ? 'bg-[#F97316] text-white'
                          : 'bg-blue-50 text-[#1E40AF] border border-blue-100'
                      }`}
                    >
                      {isHighlight && <Flame className="w-3 h-3" />}
                      {service.badge}
                    </span>
                  )}
                </div>

                <div className="mb-3">
                  <div
                    className={`text-2xl font-extrabold tracking-tight ${
                      isHighlight ? 'text-white' : 'text-[#1E40AF]'
                    }`}
                  >
                    {service.price}
                  </div>
                  {service.priceSubtext && (
                    <p
                      className={`text-xs mt-1 ${
                        isHighlight ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {service.priceSubtext}
                    </p>
                  )}
                </div>

                {service.limitedRolesNote && (
                  <div className="mb-3 rounded-xl bg-white/15 border border-white/25 px-3 py-2 text-xs font-semibold text-amber-200">
                    {service.limitedRolesNote}
                  </div>
                )}

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                    isHighlight ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isHighlight ? 'text-[#F97316]' : 'text-[#2563EB]'
                        }`}
                      />
                      <span className={isHighlight ? 'text-white/95' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const kw =
                    service.id === 'resume-polish'
                      ? '【简历精修】'
                      : service.id === 'vertical-coaching'
                        ? '【求职陪跑】'
                        : '【模拟面试】';
                  onOpenWeChat(service.name, kw);
                }}
                className={`w-full min-h-[44px] px-4 rounded-xl text-sm font-bold transition-all active:scale-[0.99] ${
                  isHighlight
                    ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-md'
                    : 'bg-blue-50 hover:bg-[#2563EB] text-[#1E40AF] hover:text-white border border-blue-200'
                }`}
              >
                {service.ctaText}
              </button>
            </div>
          );
        })}
      </div>

      {/* 透明常见问题 FAQ */}
      {showFaq && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="w-5 h-5 text-[#2563EB]" />
            <h3 className="text-base font-bold text-slate-900">透明规则与常见问题（FAQ）</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {siteConfig.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[44px] py-2 flex items-center justify-between gap-3 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-800">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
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
