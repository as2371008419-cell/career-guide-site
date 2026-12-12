import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, useSpring } from 'framer-motion';

interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/**
 * 动态数字滚动（参考 Magic UI Number Ticker）
 * 进入视口后平滑递增至目标值，强制 tabular-nums 防止排版抖动
 */
export function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-24px' });
  const prefersReduced = useReducedMotion();

  const spring = useSpring(prefersReduced ? value : 0, {
    stiffness: 75,
    damping: 20,
    mass: 0.7,
  });

  const [displayValue, setDisplayValue] = useState(() =>
    prefersReduced ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }
    if (inView) {
      spring.set(value);
    } else {
      spring.set(0);
    }
  }, [inView, value, decimals, spring, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const unsubscribe = spring.on('change', (latest) => {
      const rounded = Number(latest.toFixed(decimals));
      setDisplayValue(
        decimals > 0 ? rounded.toFixed(decimals) : Math.round(rounded).toString()
      );
    });
    return () => unsubscribe();
  }, [spring, decimals, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
