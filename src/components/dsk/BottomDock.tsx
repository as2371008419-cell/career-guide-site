import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

interface BottomDockProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

const DOCK_ITEMS = [
  { to: '/', label: '首页', en: 'Home', mobileKeep: true },
  { to: '/roles', label: '行业岗位', en: 'Roles', mobileKeep: true },
  { to: '/skills', label: '求职技能', en: 'Skills', mobileKeep: true },
  { to: '/pack', label: '资料包 ¥199', en: 'Pack', mobileKeep: true },
];

/**
 * ds-k.site 核心导航：底部居中矩形浮动 Dock + 反色全屏抽屉目录
 */
export function BottomDock({ onOpenPackModal }: BottomDockProps) {
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // 路由切换时自动关闭抽屉
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // ESC 键关闭全屏抽屉
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <>
      {/* 底部居中悬浮矩形 Dock（纯实心不透明高对比、4px 小圆角、1px 极细边线） */}
      <nav
        aria-label="主导航栏"
        className="fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-20px)]"
      >
        <div className="flex items-center bg-[var(--color-dock-bg)] text-white border border-white/25 rounded-[4px] p-1">
          {/* 桌面端品牌方块 */}
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-2 min-h-[44px] px-3 mr-1 border-r border-white/20 text-xs font-display uppercase tracking-[0.14em] whitespace-nowrap text-white"
          >
            <span className="w-2.5 h-2.5 bg-white inline-block" aria-hidden="true" />
            <span>ARCHIVE</span>
          </Link>

          {/* 导航条目 */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {DOCK_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`min-h-[44px] px-2.5 sm:px-3.5 inline-flex items-center justify-center text-xs font-medium rounded-[2px] whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-[#141414] font-semibold'
                      : 'text-white/85 hover:text-white hover:bg-white/15'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* 独立出海海外投放站外链（仅桌面展示在 Dock，手机在抽屉展示以控宽） */}
            <a
              href={siteConfig.overseasUa.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex min-h-[44px] px-3 items-center gap-1 text-xs text-white/85 hover:text-white hover:bg-white/15 rounded-[2px] whitespace-nowrap transition-colors border-l border-white/20 ml-0.5"
            >
              <span>海外投放站</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 抽屉触发按钮 ═ */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="min-h-[44px] min-w-[44px] ml-1 inline-flex items-center justify-center rounded-[2px] border border-white/25 text-white hover:bg-white/15 transition-colors"
            aria-label={drawerOpen ? '关闭全站目录' : '打开全站目录'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* 全屏反色抽屉目录（模仿 ds-k.site drawer 菜单） */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="全站导航菜单"
          className="fixed inset-0 z-50 bg-[#141414] text-white overflow-y-auto flex flex-col justify-between"
        >
          {/* 顶部关闭条 */}
          <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 h-16 flex items-center justify-between border-b border-white/15 shrink-0">
            <div className="inline-flex items-center gap-2.5 font-display text-xs uppercase tracking-[0.16em]">
              <span className="w-2.5 h-2.5 bg-white inline-block" aria-hidden="true" />
              <span>{siteConfig.brandName} · DIRECTORY</span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="min-h-[44px] px-4 inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.12em] border border-white/25 rounded-[2px] hover:bg-white hover:text-[#141414] transition-colors"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 中央双列区块：左边快捷卡片，右边超大字体页面链接 */}
          <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
            {/* 左列：双核心转化入口框 */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="p-5 sm:p-6 border border-white/20 space-y-3">
                <div className="flex items-center justify-between font-display text-[11px] uppercase tracking-[0.16em] text-white/60">
                  <span>■ OVERSEAS UA SPECIAL</span>
                  <span>{siteConfig.overseasUa.badge}</span>
                </div>
                <p className="text-lg font-semibold">{siteConfig.overseasUa.title}</p>
                <p className="text-xs text-white/70 leading-relaxed">
                  {siteConfig.overseasUa.description}
                </p>
                <div className="pt-2 border-t border-white/15 flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={siteConfig.overseasUa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 border border-white text-white hover:bg-white hover:text-[#141414] inline-flex items-center gap-1 font-medium transition-colors"
                  >
                    <span>{siteConfig.overseasUa.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.overseasUa.academy.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 text-white/85 underline underline-offset-4 hover:text-white"
                  >
                    <span>{siteConfig.overseasUa.academy.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenPackModal('目录菜单 · ¥199 全套资料包');
                }}
                className="text-left p-5 sm:p-6 border border-white bg-white text-[#141414] hover:bg-white/90 transition-colors"
              >
                <div className="flex items-center justify-between font-display text-[11px] uppercase tracking-[0.16em] text-[#555555] mb-3">
                  <span>■ CAREER PACK · ALL-IN-ONE</span>
                  <span className="font-bold text-[#141414]">{siteConfig.pack.price}</span>
                </div>
                <p className="text-lg font-semibold mb-1.5">{siteConfig.pack.name}</p>
                <p className="text-xs text-[#313131] leading-relaxed">
                  {siteConfig.pack.summary}
                </p>
              </button>
            </div>

            {/* 右列：超大编辑体序号导航 */}
            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {[
                { no: '01', to: '/', cn: '首页总览', en: 'HOME / MISSION' },
                { no: '02', to: '/roles', cn: '行业岗位与未来趋势百科', en: 'INDUSTRIES / ROLES / SALARIES' },
                { no: '03', to: '/skills', cn: '通用求职技能与复盘指南', en: 'RESUME / INTERVIEW / REVIEW' },
                { no: '04', to: '/pack', cn: '¥199 求职实战资料包详情', en: 'CAREER PACK / TEMPLATES / 100 Q&A' },
              ].map((nav) => (
                <Link
                  key={nav.to}
                  to={nav.to}
                  onClick={() => setDrawerOpen(false)}
                  className="py-5 sm:py-6 flex items-center justify-between gap-4 group min-h-[68px]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-display text-xs sm:text-sm text-white/45 tabular-nums">
                      ({nav.no})
                    </span>
                    <div>
                      <div className="text-xl sm:text-3xl font-semibold tracking-tight group-hover:underline underline-offset-8 decoration-1">
                        {nav.cn}
                      </div>
                      <div className="font-display text-[11px] uppercase tracking-[0.16em] text-white/50 mt-1">
                        {nav.en}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* 底部细条滚动声明带 */}
          <div className="border-t border-white/15 py-3 overflow-hidden shrink-0">
            <div className="flex items-center gap-8 whitespace-nowrap animate-ticker font-display text-[11px] uppercase tracking-[0.18em] text-white/55">
              <span>PUBLIC WELFARE CAREER ARCHIVE · 公益大学生求职指南</span>
              <span>■ 17 大互联网主流岗位百科与 2026–2030 趋势分析</span>
              <span>■ 简历优化 / 高频 100 问 / 面试复盘 SOP</span>
              <span>■ OVERSEAS UA 已独立站点运营</span>
              <span>PUBLIC WELFARE CAREER ARCHIVE · 公益大学生求职指南</span>
              <span>■ 17 大互联网主流岗位百科与 2026–2030 趋势分析</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
