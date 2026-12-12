import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * 深色微光聚焦卡（参考 React Bits SpotlightCard）
 * 仅在支持精细指针悬停（pointer: fine）的桌面设备响应坐标计算，触屏端自动静默以保证零性能开销
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 113, 227, 0.16)',
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || e.pointerType !== 'mouse' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--spotlight-x', `${x}px`);
    containerRef.current.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={(e) => {
        if (finePointer && e.pointerType === 'mouse') setActive(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActive(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {finePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0,
            background: `radial-gradient(320px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
