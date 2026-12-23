import { useEffect, useRef, useState } from 'react';
import { useThemeMotion } from '../../context/ThemeMotionContext';

interface RollingNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * 视口触发平滑数字计数器（遵守 Motion 开关与 prefers-reduced-motion）
 */
export function RollingNumber({
  value,
  prefix = '',
  suffix = '',
  durationMs = 850,
  className = '',
}: RollingNumberProps) {
  const { motionEnabled } = useThemeMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<number>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!motionEnabled || prefersReduced) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const startTime = performance.now();
        const startVal = Math.max(0, Math.floor(value * 0.25));

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const t = Math.min(1, elapsed / durationMs);
          // 瑞士极简缓动 easeOutExpo
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          setDisplay(Math.round(startVal + (value - startVal) * eased));
          if (t < 1) {
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs, motionEnabled]);

  return (
    <span ref={ref} className={`font-display tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
