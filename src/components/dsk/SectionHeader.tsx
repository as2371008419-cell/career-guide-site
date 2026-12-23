import { ReactNode } from 'react';

interface SectionHeaderProps {
  enLabel: string;
  title?: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  inverted?: boolean;
  className?: string;
}

/**
 * 参照 ds-k.site 区块标题：
 * 实心方块前缀 ■ + 英文大写标签 + 1px 底部分割线 + 大号中文编辑体标题
 */
export function SectionHeader({
  enLabel,
  title,
  subtitle,
  rightSlot,
  inverted = false,
  className = '',
}: SectionHeaderProps) {
  const borderCls = inverted ? 'border-white/20' : 'border-[var(--color-light)]';
  const squareCls = inverted ? 'bg-white' : 'bg-[var(--color-txt)]';
  const labelCls = inverted ? 'text-white/90' : 'text-[var(--color-txt)]';
  const titleCls = inverted ? 'text-white' : 'text-[var(--color-txt)]';
  const subCls = inverted ? 'text-white/65' : 'text-[var(--color-gray)]';

  return (
    <div className={className}>
      <div className={`flex items-center justify-between gap-4 pb-3 border-b ${borderCls}`}>
        <div className={`inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] ${labelCls}`}>
          <span className={`inline-block w-2 h-2 ${squareCls}`} aria-hidden="true" />
          <span>{enLabel}</span>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      {(title || subtitle) && (
        <div className="mt-6 sm:mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          {title && (
            <h2
              className={`text-2xl sm:text-3xl md:text-[40px] font-semibold tracking-tight leading-[1.2] ${titleCls}`}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={`text-sm sm:text-[15px] leading-relaxed max-w-md ${subCls}`}>
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
