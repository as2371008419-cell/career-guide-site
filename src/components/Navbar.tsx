import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ROLES } from '../data/roles';

interface NavbarProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function Navbar({ onOpenWeChat }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: '首页' },
    { to: `/role/${ROLES[0].slug}`, label: '岗位百科', matchPrefix: '/role' },
    { to: '/coaching', label: '辅导案例' },
    { to: '/resources', label: '免费资料' },
  ];

  const isActive = (to: string, matchPrefix?: string) => {
    if (matchPrefix) return location.pathname.startsWith(matchPrefix);
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 h-12 bg-[#F5F5F7]/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-5xl mx-auto px-4 h-full flex items-center justify-between gap-2">
        {/* 左侧极简品牌标识 */}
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

        {/* 桌面端极简导航 */}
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
            onClick={() => onOpenWeChat('顶部导航-服务与联系')}
            className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#0071E3] hover:text-[#0077ED] transition-colors"
          >
            服务与联系
          </button>
        </nav>

        {/* 移动端右侧精简入口 */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/resources"
            onClick={() => setMenuOpen(false)}
            className="px-2 min-h-[44px] inline-flex items-center text-xs font-medium text-[#0071E3]"
          >
            免费资料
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

      {/* 移动端毛玻璃下拉菜单 */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5F5F7]/95 backdrop-blur-xl border-b border-black/5 px-5 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col divide-y divide-black/5">
            {navLinks.map((item) => {
              const active = isActive(item.to, item.matchPrefix);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`min-h-[46px] flex items-center text-base font-semibold transition-colors ${
                    active ? 'text-[#0071E3]' : 'text-[#1D1D1F]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenWeChat('移动端菜单-服务与联系');
              }}
              className="min-h-[46px] flex items-center text-base font-semibold text-[#0071E3] text-left"
            >
              服务与联系
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-black/5">
            <p className="text-[11px] font-medium text-[#86868B] mb-2">4 大核心岗位直达</p>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map((role) => (
                <Link
                  key={role.slug}
                  to={`/role/${role.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="px-3.5 min-h-[44px] rounded-2xl bg-white text-[#1D1D1F] text-xs font-medium flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                >
                  <span className="truncate">{role.shortName}</span>
                  <span className="text-[#86868B]">›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
