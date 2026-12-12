import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AnimeIntroCanvas } from './AnimeIntroCanvas';

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface OpeningRevealProps {
  replayTrigger?: number;
}

/**
 * 15 秒 60fps HTML5 Canvas 动漫短片开场幕布（通过 Portal 挂载至 body 顶层，不阻塞手动跳过）
 */
export function OpeningReveal({ replayTrigger = 0 }: OpeningRevealProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  // 当首页点击“重看 15s 开场动画”时重新拉起播放
  useEffect(() => {
    if (replayTrigger > 0 && !prefersReduced) {
      setVisible(true);
    }
  }, [replayTrigger, prefersReduced]);

  const handleFinish = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (prefersReduced || !visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prefersReduced, visible]);

  if (prefersReduced) return null;

  const overlay = (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="职路指南 15 秒动漫开场短片"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: APPLE_EASE } }}
          className="fixed inset-0 z-[100] bg-[#070910] overflow-hidden select-none"
        >
          {/* 60fps 连续动漫分镜画布 */}
          <AnimeIntroCanvas onFinish={handleFinish} />

          {/* 顶部浮动极简跳过栏 */}
          <div className="pointer-events-none fixed top-0 inset-x-0 z-10 px-4 py-4 sm:px-8 sm:py-6">
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                PATHFINDER · 2026
              </span>
              <button
                type="button"
                onClick={handleFinish}
                className="pointer-events-auto min-h-[44px] px-4 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors active:scale-[0.97]"
              >
                <span>跳过动画 · 进入官网</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(overlay, document.body);
}
