import type { SalaryRangeItem } from '../data/roles';

interface SalaryBarChartProps {
  title: string;
  subtitle: string;
  items: SalaryRangeItem[];
  maxScaleK: number;
  variant?: 'blue' | 'dark';
}

export function SalaryBarChart({
  title,
  subtitle,
  items,
  maxScaleK,
  variant = 'blue',
}: SalaryBarChartProps) {
  const barStyle =
    variant === 'blue'
      ? 'bg-gradient-to-r from-[#0071E3] to-[#42A1FF]'
      : 'bg-gradient-to-r from-[#1D1D1F] to-[#424245]';

  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">{title}</h3>
        <p className="text-xs text-[#6E6E73] mt-0.5">{subtitle}</p>
      </div>

      <div className="space-y-5">
        {items.map((item) => {
          const leftPct = Math.max(0, Math.min(82, (item.minK / maxScaleK) * 100));
          const widthPct = Math.max(
            14,
            Math.min(100 - leftPct, ((item.maxK - item.minK) / maxScaleK) * 100)
          );

          return (
            <div key={item.label} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-[#1D1D1F]">{item.label}</span>
                  <span className="text-xs text-[#86868B] ml-1.5">{item.subLabel}</span>
                </div>
                <span className="shrink-0 text-sm font-semibold text-[#1D1D1F] tabular-nums">
                  {item.minK}k–{item.maxK}k
                  <span className="text-[11px] font-normal text-[#86868B] ml-0.5">/月</span>
                </span>
              </div>

              {/* 干净浅灰轨道 + Apple 蓝/深炭渐变进度条 */}
              <div className="relative h-2.5 bg-[#F5F5F7] rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 bottom-0 rounded-full ${barStyle}`}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>

              {item.companyTypes && item.companyTypes.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {item.companyTypes.map((ct) => (
                    <span
                      key={ct}
                      className="text-[11px] bg-[#F5F5F7] text-[#6E6E73] px-2.5 py-0.5 rounded-full"
                    >
                      {ct}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-xs text-[#6E6E73] leading-relaxed">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* 极简等宽数字参考刻度 */}
      <div className="mt-5 pt-3 border-t border-black/5 flex justify-between text-[11px] text-[#86868B] tabular-nums">
        <span>0k</span>
        <span>{Math.round(maxScaleK * 0.25)}k</span>
        <span>{Math.round(maxScaleK * 0.5)}k</span>
        <span>{Math.round(maxScaleK * 0.75)}k</span>
        <span>{maxScaleK}k+</span>
      </div>
    </div>
  );
}
