interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showTagline?: boolean;
  dark?: boolean;
}

/**
 * 定制品牌 SVG Logo：「职路指南 · PathFinder」
 * 将阶梯跃迁、指南针北极星与 Apple 蓝玻璃棱镜融合成高辨识度几何标志
 */
export function BrandLogo({
  size = 'md',
  showText = true,
  showTagline = false,
  dark = false,
}: BrandLogoProps) {
  const iconDim =
    size === 'lg' ? 'w-11 h-11 rounded-[14px]' : size === 'sm' ? 'w-7 h-7 rounded-[9px]' : 'w-8 h-8 rounded-[10px]';

  return (
    <div className="inline-flex items-center gap-2.5 min-w-0 select-none">
      <div
        className={`${iconDim} relative shrink-0 flex items-center justify-center bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#4F46E5] shadow-[0_6px_18px_-4px_rgba(0,113,227,0.55),inset_0_1px_1px_rgba(255,255,255,0.45)] overflow-hidden`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30"
        />
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="relative z-10 w-[62%] h-[62%]"
          aria-hidden="true"
        >
          {/* 底部轨道与阶梯跃迁轨迹 */}
          <path
            d="M6 24.5L13.5 17L17.5 20.5L25.5 9.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 右上指向箭簇 */}
          <path
            d="M19.5 9H26V15.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 启明星 / 方向锚点 */}
          <circle cx="9.5" cy="9.5" r="2.2" fill="#93C5FD" />
        </svg>
      </div>

      {showText && (
        <div className="min-w-0 flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-semibold tracking-tight truncate ${
                size === 'lg' ? 'text-lg' : 'text-[15px]'
              } ${dark ? 'text-white' : 'text-[#1D1D1F]'}`}
            >
              职路指南
            </span>
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md tracking-wider uppercase shrink-0 ${
                dark
                  ? 'bg-white/15 text-[#60A5FA]'
                  : 'bg-[#0071E3]/10 text-[#0071E3]'
              }`}
            >
              PRO
            </span>
          </div>
          {showTagline && (
            <span
              className={`text-[10px] truncate ${
                dark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
              }`}
            >
              2026 互联网求职实战领航
            </span>
          )}
        </div>
      )}
    </div>
  );
}
