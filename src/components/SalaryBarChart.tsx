import type { SalaryRangeItem } from '../data/roles';
import { RollingNumber } from './dsk/RollingNumber';

interface SalaryBarChartProps {
  title: string;
  subtitle: string;
  items: SalaryRangeItem[];
  maxScaleK: number;
  variant?: 'blue' | 'dark';
}

/**
 * 极简瑞士几何单色薪资区间条：
 * 0px 直角、1px 细线边框、等宽数字（tabular-nums）、无阴影渐变
 */
export function SalaryBarChart({
  title,
  subtitle,
  items,
  maxScaleK,
  variant = 'dark',
}: SalaryBarChartProps) {
  const fillBg = variant === 'dark' ? 'bg-[var(--color-txt)]' : 'bg-[var(--color-txt)]/80';

  return (
    <div className="border border-[var(--color-light)] bg-[var(--color-bg)] p-5 sm:p-6">
      <div className="pb-4 mb-5 border-b border-[var(--color-light)]">
        <h3 className="text-base sm:text-lg font-semibold text-[var(--color-txt)] tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-[var(--color-gray)] mt-1">{subtitle}</p>
      </div>

      <div className="space-y-6">
        {items.map((item) => {
          const leftPct = Math.max(0, Math.min(82, (item.minK / maxScaleK) * 100));
          const widthPct = Math.max(
            12,
            Math.min(100 - leftPct, ((item.maxK - item.minK) / maxScaleK) * 100)
          );

          return (
            <div key={item.label} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-[var(--color-txt)]">{item.label}</span>
                  <span className="text-xs text-[var(--color-gray)] ml-2">{item.subLabel}</span>
                </div>
                <span className="shrink-0 text-sm font-semibold text-[var(--color-txt)] font-display tabular-nums">
                  <RollingNumber value={item.minK} suffix="k" />–
                  <RollingNumber value={item.maxK} suffix="k" />
                  <span className="text-[11px] font-normal text-[var(--color-gray)] ml-0.5">/月</span>
                </span>
              </div>

              {/* 直角单色 1px 轨道 */}
              <div className="relative h-2.5 bg-[var(--color-surface)] border border-[var(--color-light)]">
                <div
                  className={`absolute top-0 bottom-0 transition-all duration-500 ${fillBg}`}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>

              {item.companyTypes && item.companyTypes.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {item.companyTypes.map((ct) => (
                    <span
                      key={ct}
                      className="text-[11px] border border-[var(--color-light)] text-[var(--color-gray)] px-2 py-0.5"
                    >
                      {ct}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-xs text-[var(--color-gray)] leading-relaxed">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* 底部等宽数字刻度尺 */}
      <div className="mt-6 pt-3 border-t border-[var(--color-light)] flex justify-between font-display text-[11px] text-[var(--color-gray)] tabular-nums">
        <span>0k</span>
        <span>{Math.round(maxScaleK * 0.25)}k</span>
        <span>{Math.round(maxScaleK * 0.5)}k</span>
        <span>{Math.round(maxScaleK * 0.75)}k</span>
        <span>{maxScaleK}k+</span>
      </div>
    </div>
  );
}
