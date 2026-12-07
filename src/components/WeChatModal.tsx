import { useEffect, useState } from 'react';
import { X, Copy, CheckCircle2, KeyRound } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface WeChatModalProps {
  open: boolean;
  source?: string;
  keyword?: string;
  onClose: () => void;
}

export function WeChatModal({ open, source, keyword, onClose }: WeChatModalProps) {
  const [copied, setCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toastText = keyword
    ? `微信号已复制，打开微信粘贴添加，回复${keyword}免费领取`
    : '微信号已复制，打开微信粘贴添加，备注岗位+年级优先通过';

  const handleCopyWeChat = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(siteConfig.wechatId);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = siteConfig.wechatId;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setToastVisible(true);
      setTimeout(() => setCopied(false), 2500);
      setTimeout(() => setToastVisible(false), 4000);
    } catch {
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 4000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wechat-modal-title"
    >
      {/* iOS 顶部轻提示 Toast */}
      {toastVisible && (
        <div className="fixed top-5 inset-x-4 z-[60] flex justify-center pointer-events-none">
          <div className="max-w-md w-full bg-[#1D1D1F]/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.2)] flex items-start gap-2.5 text-xs sm:text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <span>{toastText}</span>
          </div>
        </div>
      )}

      {/* visionOS 液态毛玻璃 Sheet / 居中玻璃卡片 */}
      <div
        className="w-full sm:max-w-[400px] bg-white/80 backdrop-blur-3xl border border-white/80 rounded-t-[28px] sm:rounded-[28px] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95),0_28px_64px_rgba(15,23,42,0.24)] overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 手机端 iOS Sheet 顶部拖拽指示条 */}
        <div className="pt-2.5 pb-1 flex justify-center sm:hidden">
          <span className="w-9 h-1 rounded-full bg-black/15" />
        </div>

        {/* 头部 */}
        <div className="px-6 pt-4 pb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-[#86868B] uppercase">
              1v1 微信联系
            </p>
            <h3 id="wechat-modal-title" className="text-xl font-semibold text-[#1D1D1F] mt-0.5 tracking-tight">
              {keyword ? `回复${keyword}领取` : '加微信聊聊'}
            </h3>
            {source && <p className="text-xs text-[#6E6E73] mt-0.5">{source}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="w-11 h-11 -mr-2 -mt-1 rounded-full inline-flex items-center justify-center text-[#6E6E73] bg-[#F5F5F7] hover:bg-[#E8E8ED] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 主体内容 */}
        <div className="px-6 pb-6 pt-1 flex flex-col items-center text-center">
          {/* 动态备注暗号标签 */}
          {keyword ? (
            <div className="w-full bg-[#0071E3]/[0.08] rounded-2xl px-4 py-2.5 mb-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#0071E3] font-semibold">
              <KeyRound className="w-4 h-4 shrink-0" />
              <span>通过后回复暗号：{keyword}</span>
            </div>
          ) : (
            <div className="w-full bg-[#F5F5F7] rounded-2xl px-4 py-2.5 text-xs text-[#6E6E73] font-medium mb-4">
              {siteConfig.wechatNoteTip}
            </div>
          )}

          {/* 高清二维码 */}
          <div className="p-3 bg-[#F5F5F7] rounded-[22px] mb-4">
            <img
              src={siteConfig.wechatQrImage}
              alt="个人微信二维码"
              className="w-48 max-h-60 h-auto object-contain rounded-2xl bg-white"
            />
          </div>

          {siteConfig.showQrPlaceholderTip && (
            <p className="text-[11px] text-[#6E6E73] bg-[#F5F5F7] rounded-xl px-3 py-1.5 mb-3">
              占位提示：请替换 <code className="font-mono">public/wechat-qr.png</code>
            </p>
          )}

          {/* 微信号展示 */}
          <div className="w-full bg-[#F5F5F7] rounded-2xl px-4 py-3 mb-3 flex items-center justify-between gap-2">
            <span className="text-xs text-[#86868B]">微信号</span>
            <span className="text-sm font-semibold text-[#1D1D1F] font-mono select-all">
              {siteConfig.wechatId}
            </span>
          </div>

          {/* Apple 蓝立体胶囊一键复制按钮 */}
          <button
            type="button"
            onClick={handleCopyWeChat}
            className="w-full min-h-[48px] px-5 rounded-full btn-3d-blue active:scale-[0.98] text-white font-medium text-[15px] inline-flex items-center justify-center gap-2 transition-all"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                已复制微信号，去微信粘贴添加
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                一键复制微信号
              </>
            )}
          </button>

          <p className="mt-3 text-[11px] text-[#86868B] leading-relaxed">
            抖音 / 小红书内置浏览器无法长按扫码时，直接点上方按钮复制最快。
          </p>
        </div>
      </div>
    </div>
  );
}
