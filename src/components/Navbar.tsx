import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ROLES } from '../data/roles';

interface NavbarProps {
  onOpenWeChat: (source?: string) => void;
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
        {/* 左侧品牌 Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 min-h-[44px] min-w-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1E40AF] text-white flex items-center justify-center shrink-0 shadow-sm">
            <Compass className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <span className="font-bold text-slate-900 text-base tracking-tight block truncate sm:hidden">
              {siteConfig.brandShortName}
            </span>
            <span className="font-bold text-slate-900 text-base tracking-tight hidden sm:block truncate">
              {siteConfig.brandName}
            </span>
          </div>
        </Link>

        {/* 桌面端导航 */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = isActive(item.to, item.matchPrefix);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#1E40AF] bg-blue-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenWeChat('顶部导航联系我')}
            className="ml-2 px-4 min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            联系我
          </button>
        </nav>

        {/* 移动端汉堡按钮 */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/resources"
            onClick={() => setMenuOpen(false)}
            className="px-2.5 min-h-[44px] inline-flex items-center text-xs font-semibold text-[#2563EB]"
          >
            免费资料
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? '关闭菜单' : '打开导航菜单'}
            className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-slate-700 hover:bg-slate-100"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 移动端展开抽屉菜单 */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-3 shadow-lg">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = isActive(item.to, item.matchPrefix);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 min-h-[44px] rounded-xl flex items-center text-sm font-medium ${
                    active ? 'bg-blue-50 text-[#1E40AF]' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-2 pt-2 border-t border-slate-100">
              <p className="px-3 text-xs font-semibold text-slate-400 mb-1.5">4 大核心岗位直达</p>
              <div className="grid grid-cols-2 gap-2">
                {ROLES.map((role) => (
                  <Link
                    key={role.slug}
                    to={`/role/${role.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="px-3 min-h-[44px] rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-[#1E40AF] text-xs font-medium flex items-center justify-between border border-slate-200/70"
                  >
                    <span className="truncate">{role.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
