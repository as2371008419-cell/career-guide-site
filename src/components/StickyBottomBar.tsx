import { Link } from 'react-router-dom';
import { FolderDown, MessageCircle } from 'lucide-react';

interface StickyBottomBarProps {
  onOpenWeChat: (source?: string) => void;
}

export function StickyBottomBar({ onOpenWeChat }: StickyBottomBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2 flex items-center gap-2.5">
        <Link
          to="/resources"
          className="flex-1 sm:flex-none sm:min-w-[180px] min-h-[44px] px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <FolderDown className="w-4 h-4 text-[#2563EB] shrink-0" />
          <span className="truncate">免费资料包</span>
        </Link>

        <button
          type="button"
          onClick={() => onOpenWeChat('底部悬浮栏-联系我/简历优化')}
          className="flex-[1.5] sm:flex-1 min-h-[44px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1E40AF] active:scale-[0.99] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-all"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="truncate">联系我 / 简历优化</span>
        </button>
      </div>
    </div>
  );
}
