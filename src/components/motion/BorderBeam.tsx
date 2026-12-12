interface BorderBeamProps {
  className?: string;
}

/**
 * 极细流光描边（参考 Magic UI Border Beam）
 * 采用纯 CSS @keyframes + mask-composite 实现沿大圆角边缘缓慢游走的 1.5px 微光流
 */
export function BorderBeam({ className = '' }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={`border-beam-overlay pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20 ${className}`}
    >
      <div className="border-beam-rotator" />
    </div>
  );
}
