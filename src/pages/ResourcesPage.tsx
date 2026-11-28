import { Download, ExternalLink, MessageCircle, CheckCircle2, FolderDown } from 'lucide-react';
import { FREE_RESOURCES } from '../data/resources';

interface ResourcesPageProps {
  onOpenWeChat: (source?: string) => void;
}

export function ResourcesPage({ onOpenWeChat }: ResourcesPageProps) {
  return (
    <div className="space-y-8">
      {/* 头部说明 */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E40AF] to-[#2563EB] text-white p-5 sm:p-8 shadow-md">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <FolderDown className="w-4 h-4 text-amber-300" />
          0 套路 · 无需转发集赞 · 点击即下
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          大学生免费求职资源包下载区
        </h1>
        <p className="mt-2.5 text-sm text-blue-100 leading-relaxed max-w-2xl">
          精选 3 份最实用、打开就能直接上手的求职工具包：面试百题、一页纸可编辑简历模板与 Excel 投递复盘表（已内置 UTF-8 BOM 防乱码）。
        </p>
      </section>

      {/* 3 张带预览信息的资源卡片 */}
      <section className="space-y-4">
        {FREE_RESOURCES.map((res, idx) => {
          const isHtmlPreviewable = res.downloadUrl.endsWith('.html');
          return (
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
                <span className="text-xs text-slate-500">{res.fileSizeTip}</span>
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

              {/* 主下载按钮 + 可选在线预览 + 进阶版加微按钮 */}
              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={res.downloadUrl}
                  download={res.downloadFileName}
                  className="sm:flex-1 min-h-[46px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1E40AF] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  立即免费下载
                </a>

                {isHtmlPreviewable && (
                  <a
                    href={res.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[46px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    在线打开预览
                  </a>
                )}
              </div>

              {/* 次要引导：领完整进阶版 */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs text-slate-500">{res.advancedTip}</span>
                <button
                  type="button"
                  onClick={() => onOpenWeChat(`领取进阶版：${res.title}`)}
                  className="shrink-0 min-h-[44px] px-3.5 rounded-xl bg-orange-50 hover:bg-[#F97316] text-[#F97316] hover:text-white border border-orange-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  领完整进阶版 → 加微信
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
