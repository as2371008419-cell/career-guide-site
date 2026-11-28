import type { SalaryRangeItem } from '../data/roles';

interface SalaryBarChartProps {
  title: string;
  subtitle: string;
  items: SalaryRangeItem[];
  maxScaleK: number;
  variant?: 'blue' | 'orange';
}

export function SalaryBarChart({
  title,
  subtitle,
  items,
  maxScaleK,
  variant = 'blue',
}: SalaryBarChartProps) {
  const barGradient =
    variant === 'blue'
      ? 'from-[#2563EB] to-[#1E40AF]'
      : 'from-[#F97316] to-[#EA580C]';

  const badgeStyle =
    variant === 'blue'
      ? 'bg-blue-50 text-[#1E40AF] border-blue-100'
      : 'bg-orange-50 text-orange-700 border-orange-100';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const leftPct = Math.max(0, Math.min(85, (item.minK / maxScaleK) * 100));
          const widthPct = Math.max(12, Math.min(100 - leftPct, ((item.maxK - item.minK) / maxScaleK) * 100));

          return (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-bold text-slate-900">{item.label}</span>
                  <span className="text-xs text-slate-500 ml-1.5">{item.subLabel}</span>
                </div>
                <span
                  className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-md border ${badgeStyle}`}
                >
                  {item.minK}k – {item.maxK}k / 月
                </span>
              </div>

              {/* 可视化横向区间条 */}
              <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 bottom-0 rounded-full bg-gradient-to-r ${barGradient}`}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>

              {/* 典型公司类型标签 */}
              {item.companyTypes && item.companyTypes.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {item.companyTypes.map((ct) => (
                    <span
                      key={ct}
                      className="text-[11px] bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md"
                    >
                      {ct}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-500 leading-relaxed">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* 刻度参考轴 */}
      <div className="mt-4 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-400 font-mono">
        <span>0k</span>
        <span>{Math.round(maxScaleK * 0.25)}k</span>
        <span>{Math.round(maxScaleK * 0.5)}k</span>
        <span>{Math.round(maxScaleK * 0.75)}k</span>
        <span>{maxScaleK}k+</span>
      </div>
    </div>
  );
}
