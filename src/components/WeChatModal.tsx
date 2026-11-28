import { useEffect, useState } from 'react';
import { X, Copy, CheckCircle2, Sparkles, ShieldCheck, KeyRound } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wechat-modal-title"
    >
      {/* 绿色顶部 Toast 提示 */}
      {toastVisible && (
        <div className="fixed top-4 inset-x-4 z-[60] flex justify-center pointer-events-none">
          <div className="max-w-md w-full bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-start gap-2.5 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{toastText}</span>
          </div>
        </div>
      )}

      <div
        className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="px-5 pt-5 pb-3 flex items-start justify-between gap-3 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] bg-blue-50 px-2.5 py-1 rounded-full mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              1v1 真人沟通 · 不做刷屏群发
            </div>
            <h3 id="wechat-modal-title" className="text-lg font-bold text-slate-900">
              {keyword ? `添加微信 · 回复${keyword}领取` : '添加微信 · 获取辅导与完整资料'}
            </h3>
            {source && <p className="text-xs text-slate-500 mt-0.5">当前来源：{source}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="w-11 h-11 -mr-2 -mt-1 rounded-xl inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 主体内容 */}
        <div className="p-5 flex flex-col items-center text-center">
          {/* 动态暗号高亮提示 */}
          {keyword ? (
            <div className="w-full bg-orange-50 border border-orange-200 rounded-xl px-3.5 py-2.5 mb-3.5 flex items-center justify-center gap-2 text-xs sm:text-sm text-orange-800 font-bold">
              <KeyRound className="w-4 h-4 text-[#F97316] shrink-0" />
              <span>通过后直接回复暗号：{keyword}</span>
            </div>
          ) : (
            <div className="w-full bg-blue-50/80 border border-blue-100 rounded-xl px-3.5 py-2.5 text-xs text-[#1E40AF] font-medium mb-3.5">
              {siteConfig.wechatNoteTip}
            </div>
          )}

          {/* 二维码卡片 */}
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-2xl mb-3">
            <img
              src={siteConfig.wechatQrImage}
              alt="个人微信二维码"
              className="w-52 max-h-64 h-auto object-contain rounded-xl bg-white"
            />
          </div>

          {siteConfig.showQrPlaceholderTip && (
            <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 mb-3">
              站长提示：当前为占位二维码，上线前请将真实微信二维码覆盖到 <code className="font-mono">public/wechat-qr.png</code>
            </p>
          )}

          {/* 解决抖音/小红书内置浏览器无法长按识别二维码的大号复制按钮 */}
          <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex items-center justify-between gap-2">
            <div className="text-left min-w-0">
              <span className="text-[11px] text-slate-400 block">微信号（支持一键复制）</span>
              <span className="text-base font-bold text-slate-900 font-mono truncate block">
                {siteConfig.wechatId}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 shrink-0 hidden sm:inline">
              无法扫码请点下方复制
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyWeChat}
            className="w-full min-h-[48px] px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                已复制微信号，去微信粘贴添加
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                一键复制微信号
              </>
            )}
          </button>

          <p className="mt-3 text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            抖音 / 小红书内置浏览器无法长按识别时，直接点上方按钮复制最快
          </p>
        </div>
      </div>
    </div>
  );
}
