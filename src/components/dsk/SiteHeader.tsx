import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useThemeMotion } from '../../context/ThemeMotionContext';

interface SiteHeaderProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

/**
 * ds-k.site 风格顶部极简功能栏：
 * 左侧品牌标牌 / 中部所在时区实时数字时钟 / 右侧 Motion 暂停开关 + Light/Dark 切换 + 资料包直达
 */
export function SiteHeader({ onOpenPackModal }: SiteHeaderProps) {
  const { theme, toggleTheme, motionEnabled, toggleMotion } = useThemeMotion();
  const [clockText, setClockText] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('zh-CN', {
          timeZone: 'Asia/Shanghai',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setClockText(formatter.format(now));
      } catch {
        setClockText('20:00:00');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-bg)]/95 backdrop-blur-sm border-b border-[var(--color-light)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-2">
        {/* 左侧品牌标识 */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 group"
          aria-label={siteConfig.brandName}
        >
          <span
            className="w-3 h-3 bg-[var(--color-txt)] inline-block shrink-0 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="text-sm font-semibold tracking-tight text-[var(--color-txt)] whitespace-nowrap">
            {siteConfig.brandName}
          </span>
          <span className="hidden lg:inline-block font-display text-[11px] uppercase tracking-[0.18em] text-[var(--color-gray)] border-l border-[var(--color-light)] pl-2.5 whitespace-nowrap">
            {siteConfig.brandEn} · 公益求职百科
          </span>
        </Link>

        {/* 中央时区与实时时钟（桌面端） */}
        <div className="hidden md:flex items-center gap-2 font-display text-xs uppercase tracking-[0.12em] text-[var(--color-gray)] tabular-nums select-none">
          <span className="inline-block w-1.5 h-1.5 bg-[var(--color-txt)]" aria-hidden="true" />
          <span>{siteConfig.locationLabel}</span>
          <span className="text-[var(--color-light)]">/</span>
          <span className="text-[var(--color-txt)] font-medium">{clockText} CST</span>
        </div>

        {/* 右侧控制栏 */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Motion 暂停开关 */}
          <button
            type="button"
            onClick={toggleMotion}
            className="min-h-[44px] px-2.5 sm:px-3 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-[0.08em] text-[var(--color-txt)] border border-[var(--color-light)] rounded-[2px] hover:border-[var(--color-txt)] transition-colors"
            title={motionEnabled ? '暂停界面动态效果' : '开启动态效果'}
          >
            {motionEnabled ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{motionEnabled ? 'Motion' : 'Paused'}</span>
          </button>

          {/* Light | Dark 极简反色开关 */}
          <button
            type="button"
            onClick={toggleTheme}
            className="min-h-[44px] px-2.5 sm:px-3 inline-flex items-center gap-1 text-xs font-display uppercase tracking-[0.08em] border border-[var(--color-light)] rounded-[2px] hover:border-[var(--color-txt)] transition-colors whitespace-nowrap"
            aria-label="切换明暗主题"
          >
            <span className={theme === 'light' ? 'font-semibold text-[var(--color-txt)]' : 'text-[var(--color-gray)]'}>
              Light
            </span>
            <span className="text-[var(--color-gray)]">/</span>
            <span className={theme === 'dark' ? 'font-semibold text-[var(--color-txt)]' : 'text-[var(--color-gray)]'}>
              Dark
            </span>
          </button>

          {/* 快速联系 / ¥199 资料包 */}
          <button
            type="button"
            onClick={() => onOpenPackModal('顶部快捷入口 · ¥199 资料包')}
            className="hidden sm:inline-flex min-h-[44px] px-3.5 items-center text-xs font-medium bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] rounded-[2px] hover:opacity-85 transition-opacity whitespace-nowrap"
          >
            ¥199 资料包
          </button>
        </div>
      </div>
    </header>
  );
}
