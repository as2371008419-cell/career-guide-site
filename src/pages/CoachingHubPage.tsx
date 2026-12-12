import { useState } from 'react';
import { BookOpen, Check, ChevronDown, Download, Lock, Sparkles } from 'lucide-react';
import { FREE_RESOURCES, INTERVIEW_PREVIEW_30 } from '../data/resources';
import { COACHING_COMPARISON_ROWS, OFFER_WALL } from '../data/coaching';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { DualTrackMonetization } from '../components/DualTrackMonetization';
import { BlurFade } from '../components/motion/BlurFade';
import { NumberTicker } from '../components/motion/NumberTicker';
import { SpotlightCard } from '../components/motion/SpotlightCard';

interface CoachingHubPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function CoachingHubPage({ onOpenWeChat }: CoachingHubPageProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 顶部深色高质感视觉招贴 + 3 块锚点快捷入口 */}
      <BlurFade delay={0} inView={false}>
        <SpotlightCard className="rounded-[28px] sm:rounded-[32px] card-3d-dark text-white p-6 sm:p-8 space-y-5 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0071E3]/30 blur-3xl"
          />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] bg-white/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              零套路试读下载 · 真实上岸案例 · 结果导向陪跑
            </span>
            <h1 className="text-2xl sm:text-[38px] font-semibold tracking-tight leading-tight">
              别让平庸的简历埋没你。
              <span className="text-[#A1A1A6] block sm:inline">
                先领免费高清资料包，再看双非是怎么把流水账改成高薪 Offer 的。
              </span>
            </h1>
          </div>

          <div className="relative z-10 flex flex-wrap gap-2">
            {[
              { href: '#resources', label: '01 免费资源包 (3份)' },
              { href: '#resume-cases', label: '02 简历改造与战绩' },
              { href: '#services', label: '03 精修与 1v1 陪跑方案' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="min-h-[42px] px-4 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-medium text-white inline-flex items-center transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
        </SpotlightCard>
      </BlurFade>

      {/* 区块 1：免费求职资源包（BlurFade 依次浮现 + 前 30 题在线试读 + 真实下载） */}
      <section id="resources" className="scroll-anchor space-y-5">
        <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
          免费求职资源包。
          <span className="text-[#6E6E73]">免登录直接下载高清 A4 PDF 与 Excel，加微信解锁完整版。</span>
        </h2>

        <div className="space-y-5">
          {FREE_RESOURCES.map((res, idx) => (
            <BlurFade key={res.id} delay={idx * 0.06}>
              <div className="card-3d-light rounded-[28px] p-5 sm:p-7 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#86868B]">{res.formatBadge}</span>
                  </div>
                  <span className="text-xs text-[#86868B] tabular-nums">{res.fileSizeTip}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-[#1D1D1F] tracking-tight">
                  {res.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  {res.subtitle}
                </p>

                <ul className="mt-4 space-y-2 rounded-2xl bg-[#F5F5F7] p-4">
                  {res.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F]"
                    >
                      <Check className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-2.5">
                  {res.downloads.map((dl) => (
                    <a
                      key={dl.fileName}
                      href={dl.url}
                      download={dl.fileName}
                      className={`sm:flex-1 min-h-[46px] px-5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                        dl.variant === 'primary'
                          ? 'bg-[#1D1D1F] hover:bg-[#323236] text-white'
                          : 'bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F]'
                      }`}
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span className="truncate">{dl.label}</span>
                    </a>
                  ))}

                  {res.hasOnlinePreview30 && (
                    <button
                      type="button"
                      onClick={() => setPreviewOpen((prev) => !prev)}
                      className="min-h-[46px] px-5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#0071E3] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>{previewOpen ? '收起在线试读' : '在线试读前 30 题'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          previewOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* 前 30 题在线展开试读面板 */}
                {res.hasOnlinePreview30 && previewOpen && (
                  <div className="mt-5 rounded-[22px] bg-[#F5F5F7] p-4 sm:p-5 space-y-5">
                    {INTERVIEW_PREVIEW_30.map((group) => (
                      <div key={group.groupTitle}>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <h4 className="text-sm font-semibold text-[#1D1D1F]">
                            {group.groupTitle}
                          </h4>
                          <span className="text-[11px] font-medium text-[#86868B] tabular-nums">
                            {group.rangeLabel}
                          </span>
                        </div>
                        <div className="bg-white rounded-2xl px-4 divide-y divide-black/5">
                          {group.questions.map((q) => (
                            <div
                              key={q.num}
                              className="py-2.5 text-xs sm:text-sm text-[#1D1D1F] flex items-start gap-2.5"
                            >
                              <span className="text-xs font-semibold text-[#86868B] tabular-nums pt-0.5 shrink-0">
                                {String(q.num).padStart(2, '0')}
                              </span>
                              <span>{q.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="rounded-2xl bg-[#1D1D1F] text-white p-5 text-center space-y-3">
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1A6]">
                        <Lock className="w-3.5 h-3.5 text-[#2997FF]" />
                        第 31–100 题完整版已锁定
                      </div>
                      <p className="text-sm font-semibold">
                        第 31–100 题（数据实操、抗压冲突、情景压力、谈薪反问）完整版
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenWeChat('解锁第 31–100 题完整版', '【面试100题】')}
                        className="w-full sm:w-auto min-h-[44px] px-6 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center"
                      >
                        加微信回复【面试100题】免费领取
                      </button>
                    </div>
                  </div>
                )}

                {res.unlockPrompt && res.unlockButtonText && (
                  <div className="mt-5 pt-4 border-t border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-[#6E6E73] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#86868B] shrink-0" />
                      <span>{res.unlockPrompt}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenWeChat(res.title, res.unlockKeyword)}
                      className="shrink-0 min-h-[44px] px-5 rounded-full btn-3d-blue text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center transition-all active:scale-[0.98]"
                    >
                      {res.unlockButtonText}
                    </button>
                  </div>
                )}
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 区块 2：简历优化 Before / After 对比（SpotlightCard）+ 战绩量化墙（NumberTicker） */}
      <section id="resume-cases" className="scroll-anchor space-y-6">
        <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
          简历优化前后对比与战绩墙。
          <span className="text-[#6E6E73]">双非、零实习同学是怎么把流水账改成高薪 Offer 的。</span>
        </h2>

        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />

        {/* 战绩核心量化指标条（NumberTicker） */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {[
            { num: 100, suffix: '+', label: '高频面试真题精析' },
            { num: 18, suffix: '岗', label: '全链路岗位百科' },
            { num: 4, suffix: '大类', label: '重点垂类1v1陪跑' },
          ].map((stat) => (
            <div key={stat.label} className="card-3d-light rounded-[20px] sm:rounded-[22px] p-3.5 sm:p-5 text-center">
              <div className="text-xl sm:text-3xl font-semibold text-[#0071E3] tabular-nums whitespace-nowrap">
                <NumberTicker value={stat.num} suffix={stat.suffix} />
              </div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] mt-1 font-medium leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* 脱敏学员 Offer 战绩 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {OFFER_WALL.map((offer, idx) => (
            <BlurFade key={offer.id} delay={idx * 0.06}>
              <div className="h-full card-3d-light rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-3.5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-medium bg-[#F5F5F7] text-[#6E6E73] px-2.5 py-1 rounded-full">
                      {offer.eduTag} · {offer.city}
                    </span>
                    <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                      {offer.salaryRange}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F]">
                    {offer.role}
                  </h3>
                  <p className="text-xs text-[#0071E3] font-medium mt-0.5">{offer.bgNote}</p>
                </div>
                <p className="rounded-2xl bg-[#F5F5F7] p-3.5 text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                  “{offer.quote}”
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 区块 3：双轨服务方案（含深黑 Spotlight + BorderBeam 陪跑主推卡） */}
      <section id="services" className="scroll-anchor space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
            辅导与陪跑服务。
            <span className="text-[#6E6E73]">透明收费，结果导向。</span>
          </h2>
          <button
            type="button"
            onClick={() => setCompareOpen((prev) => !prev)}
            className="shrink-0 self-start sm:self-auto min-h-[42px] px-4 rounded-full glass-pill text-xs font-medium text-[#0071E3] inline-flex items-center gap-1"
          >
            {compareOpen ? '收起实习/全职详细对比' : '展开实习陪跑 vs 全职陪跑 7 维对比'}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${compareOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {compareOpen && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {COACHING_COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="card-3d-light rounded-[22px] p-4 space-y-2">
                <div className="text-sm font-semibold text-[#1D1D1F]">{row.feature}</div>
                <div className="text-xs space-y-1.5">
                  <div className="rounded-xl bg-[#0071E3]/[0.06] p-2.5">
                    <span className="font-semibold text-[#0071E3] mr-1">实习陪跑 (¥699)：</span>
                    <span className="text-[#1D1D1F]">{row.internPlan}</span>
                  </div>
                  <div className="rounded-xl bg-[#1D1D1F]/[0.05] p-2.5">
                    <span className="font-semibold text-[#1D1D1F] mr-1">全职陪跑 (¥699+30%)：</span>
                    <span className="text-[#1D1D1F]">{row.fulltimePlan}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
      </section>
    </div>
  );
}
