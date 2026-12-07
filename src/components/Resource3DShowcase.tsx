import { useState } from 'react';
import { Download, Lock, FileText, Table2, BookOpen, Sparkles } from 'lucide-react';
import { FREE_RESOURCES } from '../data/resources';

interface Resource3DShowcaseProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

/**
 * 免费资源页顶部 3D 悬浮手册/表格建模展台
 */
export function Resource3DShowcase({ onOpenWeChat }: Resource3DShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const current = FREE_RESOURCES[activeIdx];
  const primaryDl = current.downloads[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  };

  const tabMeta = [
    { short: '01 面试前 30 题 PDF', icon: BookOpen, tag: 'A4 纵向 · 3 页 · 含复选框' },
    { short: '02 简历版式参考 PDF', icon: FileText, tag: 'A4 纵向 · 3 页 · 含避坑表' },
    { short: '03 投递复盘表双版', icon: Table2, tag: 'A4 横向 PDF + UTF-8 Excel' },
  ];

  const meta = tabMeta[activeIdx];

  return (
    <div className="relative overflow-hidden rounded-[32px] card-3d-dark text-white p-5 sm:p-8 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#0071E3]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-sky-400/15 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* 左侧切换与直下操作 */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[#2997FF]">
            <Sparkles className="w-3.5 h-3.5" />
            3D 实景资料预览 · 高清矢量排版直下
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
            {current.title.replace(/[《》]/g, '')}
          </h2>

          <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">{current.subtitle}</p>

          {/* 3 份资料 3D 切换胶囊 */}
          <div className="flex flex-wrap gap-2">
            {tabMeta.map((t, idx) => {
              const active = idx === activeIdx;
              const TabIcon = t.icon;
              return (
                <button
                  key={t.short}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`min-h-[42px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-[#0071E3] text-white shadow-[0_6px_18px_rgba(0,113,227,0.45)]'
                      : 'bg-white/10 text-[#A1A1A6] hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{t.short}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <a
              href={primaryDl.url}
              download={primaryDl.fileName}
              className="min-h-[46px] px-5 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="truncate">立即下载（{primaryDl.size}）</span>
            </a>

            {current.unlockButtonText && (
              <button
                type="button"
                onClick={() => onOpenWeChat(current.title, current.unlockKeyword)}
                className="min-h-[46px] px-5 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Lock className="w-3.5 h-3.5 shrink-0 text-[#2997FF]" />
                <span className="truncate">{current.unlockButtonText}</span>
              </button>
            )}
          </div>
        </div>

        {/* 右侧：3D 悬浮实体手册/表格模型 */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="lg:col-span-6 perspective-1200 py-4 flex items-center justify-center"
        >
          <div
            className="relative w-full max-w-[330px] preserve-3d transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          >
            {/* 地面投影 */}
            <div
              aria-hidden="true"
              className="absolute -bottom-6 inset-x-6 h-8 rounded-full bg-[#0071E3]/40 blur-2xl"
            />

            <div className="relative preserve-3d animate-float-3d-after">
              {/* 书脊与多页纸张厚度层 */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[22px] bg-white/15 border border-white/15"
                style={{ transform: 'translateZ(-18px) translateX(10px) translateY(10px) scale(0.96)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[22px] bg-white/25 border border-white/20"
                style={{ transform: 'translateZ(-9px) translateX(5px) translateY(5px) scale(0.98)' }}
              />

              {/* 主封面 Apple 液态玻璃手册卡 */}
              <div className="relative rounded-[22px] bg-white/80 backdrop-blur-2xl text-[#1D1D1F] p-5 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.98),0_24px_56px_rgba(0,0,0,0.42)] border border-white/80">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/5">
                  <span className="text-[10px] font-semibold text-[#0071E3] bg-[#0071E3]/10 px-2.5 py-0.5 rounded-full">
                    {current.formatBadge}
                  </span>
                  <span className="text-[10px] font-semibold text-[#86868B] tabular-nums">
                    {primaryDl.size}
                  </span>
                </div>

                {/* 模拟页面内页缩略建模 */}
                <div className="rounded-2xl bg-[#1D1D1F] text-white p-4 mb-3">
                  <div className="text-[10px] text-[#2997FF] font-semibold mb-1">
                    职路指南 · 官方出品
                  </div>
                  <div className="text-sm font-semibold leading-snug">
                    {current.title.replace(/[《》]/g, '')}
                  </div>
                  <div className="text-[10px] text-[#A1A1A6] mt-1.5">{meta.tag}</div>
                </div>

                <div className="space-y-1.5">
                  {current.highlights.map((h) => (
                    <div
                      key={h}
                      className="rounded-lg bg-[#F5F5F7] px-2.5 py-1.5 text-[10.5px] text-[#1D1D1F] line-clamp-1"
                    >
                      • {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Z 轴悬浮徽章 */}
              <div
                className="hidden sm:flex items-center gap-1.5 absolute -top-3.5 -right-4 px-3 py-1.5 rounded-full bg-[#0071E3] text-white text-[11px] font-semibold shadow-[0_10px_24px_rgba(0,113,227,0.45)] animate-float-chip"
                style={{ transform: 'translateZ(36px)' }}
              >
                免登录 · 点击即下
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
