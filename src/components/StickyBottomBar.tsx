import { Link } from 'react-router-dom';
import { FolderDown, MessageCircle } from 'lucide-react';

interface StickyBottomBarProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function StickyBottomBar({ onOpenWeChat }: StickyBottomBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 bg-white/85 backdrop-blur-lg border-t border-black/5"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <Link
          to="/resources"
          className="flex-1 sm:flex-none sm:min-w-[168px] min-h-[44px] px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <FolderDown className="w-4 h-4 text-[#0071E3] shrink-0" />
          <span className="truncate">免费资料包</span>
        </Link>

        <button
          type="button"
          onClick={() => onOpenWeChat('底部悬浮栏-加微信聊聊')}
          className="flex-[1.35] sm:flex-none sm:min-w-[200px] min-h-[44px] px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] active:scale-[0.98] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_14px_rgba(0,113,227,0.28)]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="truncate">加微信聊聊</span>
        </button>
      </div>
    </div>
  );
}
