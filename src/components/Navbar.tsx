import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function Navbar({ onOpenWeChat }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // 精简为 3 个核心逻辑页面，保持极简清晰的顶部导航结构
  const navLinks = [
    { to: '/', label: '概览' },
    { to: '/roles', label: '岗位与测岗', matchPrefix: '/roles' },
    { to: '/coaching', label: '资料与辅导', matchPrefix: '/coaching' },
  ];

  const isActive = (to: string, matchPrefix?: string) => {
    if (matchPrefix) return location.pathname.startsWith(matchPrefix);
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 h-12 glass-chrome border-b border-white/70">
      <div className="max-w-5xl mx-auto px-4 h-full flex items-center justify-between gap-2">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 min-h-[44px] min-w-0 text-[#1D1D1F] hover:opacity-80 transition-opacity"
        >
          <Compass className="w-5 h-5 text-[#1D1D1F] shrink-0" strokeWidth={2} />
          <span className="font-semibold text-[15px] tracking-tight truncate">
            {siteConfig.brandShortName}
          </span>
        </Link>

        {/* 桌面端 3 项核心导航 */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => {
            const active = isActive(item.to, item.matchPrefix);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`min-h-[44px] inline-flex items-center text-xs font-medium transition-colors ${
                  active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenWeChat('顶部导航-加微信')}
            className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#0071E3] hover:text-[#0077ED] transition-colors"
          >
            加微信
          </button>
        </nav>

        {/* 移动端右侧精简入口 */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/roles?tab=quiz"
            onClick={() => setMenuOpen(false)}
            className="px-2.5 min-h-[44px] inline-flex items-center text-xs font-medium text-[#0071E3]"
          >
            30秒测岗
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? '关闭菜单' : '打开导航菜单'}
            className="w-11 h-11 -mr-2 rounded-full inline-flex items-center justify-center text-[#1D1D1F] hover:bg-black/5 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 移动端下拉菜单 */}
      {menuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-3xl border-b border-white/80 px-5 py-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
          <div className="flex flex-col divide-y divide-black/5">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="min-h-[46px] flex items-center text-sm font-medium text-[#1D1D1F]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenWeChat('移动端菜单-加微信');
              }}
              className="min-h-[46px] flex items-center justify-between text-sm font-semibold text-[#0071E3]"
            >
              <span>加主理人微信（免费领资料 / 咨询陪跑）</span>
              <span>›</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
