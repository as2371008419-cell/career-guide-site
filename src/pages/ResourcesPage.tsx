import { useState } from 'react';
import { Download, Lock, ChevronDown, BookOpen, Check } from 'lucide-react';
import { FREE_RESOURCES, INTERVIEW_PREVIEW_30 } from '../data/resources';
import { Resource3DShowcase } from '../components/Resource3DShowcase';

interface ResourcesPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function ResourcesPage({ onOpenWeChat }: ResourcesPageProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div className="space-y-10">
      {/* Apple Store 双色主标题 + 3D 悬浮实体手册展台 */}
      <section className="pt-2 space-y-6">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          免费求职资源包。
          <span className="text-[#6E6E73]">先试读下载高清 A4 PDF，加微信回复暗号解锁完整版。</span>
        </h1>

        <Resource3DShowcase onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 3 张 3D 立体大圆角资源卡片 */}
      <section className="space-y-6">
        {FREE_RESOURCES.map((res, idx) => (
          <div
            key={res.id}
            className="card-3d-light rounded-[28px] p-6 sm:p-7 transition-all duration-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#0071E3] tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-xs font-medium text-[#86868B]">{res.formatBadge}</span>
              </div>
              <span className="text-xs text-[#86868B] tabular-nums">{res.fileSizeTip}</span>
            </div>

            <h2 className="text-xl font-semibold text-[#1D1D1F] tracking-tight">{res.title}</h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{res.subtitle}</p>

            {/* 极简亮点列表 */}
            <ul className="mt-4 space-y-2 rounded-2xl bg-[#F5F5F7] p-4">
              {res.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F]">
                  <Check className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {/* 胶囊下载按钮 + 在线试读前 30 题 */}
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
                    className={`w-4 h-4 transition-transform ${previewOpen ? 'rotate-180' : ''}`}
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
                      <h3 className="text-sm font-semibold text-[#1D1D1F]">{group.groupTitle}</h3>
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

                {/* 第 30 题下方醒目锁定引导区 */}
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
                    className="w-full sm:w-auto min-h-[44px] px-6 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
                  >
                    加微信回复【面试100题】免费领取
                  </button>
                </div>
              </div>
            )}

            {/* 卡片底部加微解锁引导区 */}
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
        ))}
      </section>
    </div>
  );
}
