import { useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

interface PackModalProps {
  open: boolean;
  onClose: () => void;
  sourceNote?: string;
}

/**
 * 极简黑白瑞士平面风格 ¥199 资料包联系弹窗
 * 无花哨渐变、直角细线网格、一键复制微信号并提示暗号【199资料包】
 */
export function PackModal({ open, onClose, sourceNote }: PackModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.wechatId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = siteConfig.wechatId;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="获取 ¥199 全套求职实战资料包"
      className="fixed inset-0 z-50 bg-black/65 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-[var(--color-bg)] text-[var(--color-txt)] border border-[var(--color-txt)] rounded-none max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部栏 */}
        <div className="px-5 sm:px-6 h-14 border-b border-[var(--color-light)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em]">
            <span className="w-2 h-2 bg-[var(--color-txt)] inline-block" aria-hidden="true" />
            <span>CAREER PACK · {siteConfig.pack.price}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center text-[var(--color-txt)] hover:bg-[var(--color-surface)] transition-colors"
            aria-label="关闭弹窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 核心内容（紧凑排版确保桌面端首屏直接完整显示二维码与复制按钮） */}
        <div className="p-4 sm:p-5 space-y-4">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight">{siteConfig.pack.name}</h3>
              <span className="font-display text-2xl font-bold tabular-nums shrink-0">
                {siteConfig.pack.price}
              </span>
            </div>
            <p className="text-xs text-[var(--color-gray)] mt-1 leading-relaxed">
              全站公益内容免费阅读；需要可直接套用编辑的完整资料合集可打包获取（{siteConfig.pack.priceNote}）。
            </p>
            {sourceNote && (
              <div className="mt-1.5 inline-block text-[11px] font-display px-2 py-0.5 border border-[var(--color-light)] text-[var(--color-gray)]">
                来源入口：{sourceNote}
              </div>
            )}
          </div>

          {/* 4 合 1 清单（2列紧凑网格，防止移动端或窄窗单字折行） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {siteConfig.pack.parts.map((part) => (
              <div
                key={part.no}
                className="p-2.5 border border-[var(--color-light)] bg-[var(--color-bg)] flex items-center gap-2 text-xs"
              >
                <span className="font-display text-[11px] text-[var(--color-gray)] tabular-nums shrink-0">
                  {part.no}
                </span>
                <span className="font-medium text-[var(--color-txt)] truncate">{part.title}</span>
              </div>
            ))}
          </div>

          {/* 二维码 + 一键复制微信号 */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[var(--color-surface)] p-4 border border-[var(--color-light)]">
            <div className="sm:col-span-4 flex justify-center">
              <div className="w-28 h-28 bg-white p-1 border border-[var(--color-light)]">
                <img
                  src={siteConfig.wechatQrImage}
                  alt="主理人微信二维码"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="sm:col-span-8 space-y-2.5">
              <div>
                <div className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--color-gray)]">
                  WECHAT ID / 添加暗号
                </div>
                <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                  <code className="font-display text-base font-semibold text-[var(--color-txt)] tracking-wider">
                    {siteConfig.wechatId}
                  </code>
                  <span className="text-xs px-2 py-0.5 bg-[var(--color-txt)] text-[var(--color-bg)] font-medium">
                    备注 {siteConfig.pack.keyword}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyWechat}
                className="w-full min-h-[44px] px-4 inline-flex items-center justify-center gap-2 text-xs font-medium bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] rounded-[2px] hover:opacity-90 active:scale-[0.99] transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>已复制微信号 · 请打开微信粘贴添加</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>一键复制微信号（{siteConfig.wechatId}）</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-[var(--color-gray)] leading-relaxed">
                {siteConfig.wechatNoteTip}。手机端若不便长按扫码，直接点击上方按钮复制微信号搜索添加即可。
              </p>
            </div>
          </div>

          {/* 独立海外投放引导注明（双站并列直达） */}
          <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--color-gray)]">
            <span>专项了解「海外广告投放（Google/Meta UA）」：</span>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={siteConfig.overseasUa.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--color-txt)] underline underline-offset-4 hover:opacity-75 min-h-[44px]"
              >
                <span>Alex 陪跑站</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[var(--color-light)]">/</span>
              <a
                href={siteConfig.overseasUa.academy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--color-txt)] underline underline-offset-4 hover:opacity-75 min-h-[44px]"
              >
                <span>535页知识库</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
