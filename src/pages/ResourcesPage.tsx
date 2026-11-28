import { useState } from 'react';
import {
  Download,
  MessageCircle,
  CheckCircle2,
  FolderDown,
  Lock,
  ChevronDown,
  BookOpen,
} from 'lucide-react';
import { FREE_RESOURCES, INTERVIEW_PREVIEW_30 } from '../data/resources';

interface ResourcesPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function ResourcesPage({ onOpenWeChat }: ResourcesPageProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* 头部说明 */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E40AF] to-[#2563EB] text-white p-5 sm:p-8 shadow-md">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <FolderDown className="w-4 h-4 text-amber-300" />
          高清 A4 PDF + Excel 表格 · 免登录点击即下
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          大学生免费求职资源包下载区
        </h1>
        <p className="mt-2.5 text-sm text-blue-100 leading-relaxed max-w-2xl">
          3 份专为校招与转行打磨的高清资源包：前 30 道面试题支持在线试读与 PDF 直下，简历模板提供 3 页 PDF 排版参考，投递复盘表附赠 PDF 打印版 + Excel 编辑版双版本。
        </p>
      </section>

      {/* 3 张带分层钩子策略的资源卡片 */}
      <section className="space-y-5">
        {FREE_RESOURCES.map((res, idx) => (
          <div
            key={res.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="w-6 h-6 rounded-lg bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center justify-center">
                {idx + 1}
              </span>
              <span className="text-xs font-semibold text-[#1E40AF] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-md">
                {res.formatBadge}
              </span>
              <span className="text-xs font-medium text-slate-500">{res.fileSizeTip}</span>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900">{res.title}</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {res.subtitle}
            </p>

            {/* 预览亮点列表 */}
            <ul className="mt-4 space-y-2 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
              {res.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {/* 下载按钮区 + 可选前 30 题在线试读按钮 */}
            <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-2.5">
              {res.downloads.map((dl) => (
                <a
                  key={dl.fileName}
                  href={dl.url}
                  download={dl.fileName}
                  className={`sm:flex-1 min-h-[46px] px-4 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                    dl.variant === 'primary'
                      ? 'bg-[#2563EB] hover:bg-[#1E40AF] text-white shadow-sm'
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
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
                  className="min-h-[46px] px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1E40AF] border border-blue-200 text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{previewOpen ? '收起在线试读' : '在线试读前 30 题'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${previewOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </div>

            {/* 前 30 题在线展开试读面板（含第 30 题下方醒目锁定区） */}
            {res.hasOnlinePreview30 && previewOpen && (
              <div className="mt-4 rounded-2xl border border-blue-200 bg-slate-50/70 p-4 space-y-4">
                {INTERVIEW_PREVIEW_30.map((group) => (
                  <div key={group.groupTitle}>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-sm font-extrabold text-[#1E40AF]">{group.groupTitle}</h3>
                      <span className="text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                        {group.rangeLabel}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {group.questions.map((q) => (
                        <div
                          key={q.num}
                          className="bg-white rounded-lg border border-slate-200/80 px-3 py-2 text-xs sm:text-sm text-slate-700 flex items-start gap-2"
                        >
                          <span className="font-mono font-bold text-[#2563EB] shrink-0">
                            {String(q.num).padStart(2, '0')}.
                          </span>
                          <span>{q.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* 第 30 题下方醒目锁定引导区 */}
                <div className="rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-dashed border-orange-300 p-4 text-center space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] bg-white px-3 py-1 rounded-full border border-orange-200">
                    <Lock className="w-3.5 h-3.5" />
                    第 31–100 题已锁定
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800">
                    第 31–100 题（数据实操、抗压冲突、情景压力、谈薪反问）完整版
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWeChat('解锁第 31–100 题完整版', '【面试100题】')}
                    className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    加微信回复【面试100题】免费领取
                  </button>
                </div>
              </div>
            )}

            {/* 卡片底部加微解锁引导区 */}
            {res.unlockPrompt && res.unlockButtonText && (
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="text-xs sm:text-sm font-medium text-slate-700 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{res.unlockPrompt}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenWeChat(res.title, res.unlockKeyword)}
                  className="shrink-0 min-h-[44px] px-4 rounded-xl bg-orange-50 hover:bg-[#F97316] text-[#F97316] hover:text-white border border-orange-200 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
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
