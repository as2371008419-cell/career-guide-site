import { useEffect, useRef } from 'react';
import { useThemeMotion } from '../../context/ThemeMotionContext';

/**
 * 极简建筑感黑白 3D 透视走廊 + 细粒点阵画布
 * 响应 Light/Dark 主题与全局 Motion 暂停开关，零外部 WebGL 依赖
 */
export function HeroCorridorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme, motionEnabled } = useThemeMotion();
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canAnimate = motionEnabled && !prefersReduced;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let progress = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e: MouseEvent) => {
      if (!canAnimate) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pointerRef.current.tx = nx * 24;
      pointerRef.current.ty = ny * 16;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });

    const drawFrame = () => {
      const isDark = theme === 'dark';
      const bgColor = isDark ? '#141414' : '#FFFFFF';
      const lineMajor = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,20,0.16)';
      const lineMinor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(20,20,20,0.07)';
      const dotColor = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(20,20,20,0.24)';
      const solidFill = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(20,20,20,0.025)';

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      // 丝滑指针阻尼跟随
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.05;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.05;

      const cx = width * 0.5 + pointerRef.current.x;
      const cy = height * 0.48 + pointerRef.current.y;

      // 透视深度层（10 层正交矩形沿着空间向前推进）
      const layers = 10;
      const focalX = cx;
      const focalY = cy;
      const maxW = Math.max(width, 960) * 1.15;
      const maxH = Math.max(height, 640) * 1.05;

      // 四角汇聚射线
      ctx.strokeStyle = lineMinor;
      ctx.lineWidth = 1;
      const corners = [
        [0, 0],
        [width, 0],
        [width, height],
        [0, height],
        [width * 0.5, 0],
        [width * 0.5, height],
        [0, height * 0.5],
        [width, height * 0.5],
      ];
      ctx.beginPath();
      for (const [x, y] of corners) {
        ctx.moveTo(x, y);
        ctx.lineTo(focalX, focalY);
      }
      ctx.stroke();

      // 走廊矩形截面循环推移
      for (let i = 0; i < layers; i += 1) {
        const z = ((i / layers) + progress) % 1;
        // 指数透视映射，远处密、近处宽
        const scale = Math.pow(z, 2.05);
        const rw = maxW * scale;
        const rh = maxH * scale;
        const rx = focalX - rw * 0.5;
        const ry = focalY - rh * 0.5;

        if (rw < 8 || rh < 8) continue;

        ctx.strokeStyle = z > 0.55 ? lineMajor : lineMinor;
        ctx.lineWidth = z > 0.72 ? 1.2 : 1;
        ctx.strokeRect(rx, ry, rw, rh);

        // 每两层填充一次极轻微的建筑平面阴影带
        if (i % 2 === 0 && z > 0.25 && z < 0.75) {
          ctx.fillStyle = solidFill;
          ctx.fillRect(rx, ry, rw, 3);
        }
      }

      // 精准几何网格十字定位符（Swiss crosshair）
      const step = width < 640 ? 64 : 88;
      ctx.fillStyle = dotColor;
      for (let x = step; x < width; x += step) {
        for (let y = step; y < height; y += step) {
          ctx.fillRect(Math.round(x) - 0.5, Math.round(y) - 0.5, 1.5, 1.5);
        }
      }

      if (canAnimate) {
        progress = (progress + 0.0011) % 1;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [theme, motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
