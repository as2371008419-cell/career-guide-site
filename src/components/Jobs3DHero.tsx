import { useState } from 'react';
import { BookmarkCheck, Building2, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';

interface Jobs3DHeroProps {
  totalCompanies: number;
  appliedCount: number;
  interviewCount: number;
  offerCount: number;
}

/**
 * 校招与实习直投库顶部 3D 名企 Offer 通行证舞台 + 个人实时投递进度仪表盘
 */
export function Jobs3DHero({
  totalCompanies,
  appliedCount,
  interviewCount,
  offerCount,
}: Jobs3DHeroProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <div className="relative overflow-hidden rounded-[32px] card-3d-dark text-white p-5 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-72 h-72 rounded-full bg-[#0071E3]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* 左侧个人实时投递看板 */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[#2997FF]">
            <BookmarkCheck className="w-3.5 h-3.5" />
            个人投递进度追踪雷达 · 自动保存至本机
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
              精选 {totalCompanies} 家官方直投入口，
              <span className="text-[#2997FF]">边投递边打卡追踪。</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1A6] mt-1.5 leading-relaxed">
              点击下方任意企业右上角「标记投递」即可在 未投递 → 已投递 → 面试中 → 已拿 Offer 间切换，收藏本页每天跟进不漏单。
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5 text-center">
              <div className="text-2xl font-bold text-white tabular-nums">{appliedCount}</div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">已投递企业</div>
            </div>
            <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5 text-center">
              <div className="text-2xl font-bold text-[#2997FF] tabular-nums">{interviewCount}</div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">推进面试中</div>
            </div>
            <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5 text-center">
              <div className="text-2xl font-bold text-emerald-400 tabular-nums">{offerCount}</div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">已斩获 Offer</div>
            </div>
          </div>
        </div>

        {/* 右侧：3D 悬浮堆叠名企直投 Pass 卡 */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="lg:col-span-5 perspective-1200 py-3 flex items-center justify-center"
        >
          <div
            className="relative w-full max-w-[300px] preserve-3d transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.rx + 5}deg) rotateY(${tilt.ry - 8}deg)` }}
          >
            {/* 底层堆叠 Pass 1 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[22px] bg-white/[0.07] border border-white/10"
              style={{ transform: 'translateZ(-26px) translateY(14px) scale(0.92)' }}
            />
            {/* 中层堆叠 Pass 2 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[22px] bg-white/[0.11] border border-white/15"
              style={{ transform: 'translateZ(-13px) translateY(7px) scale(0.96)' }}
            />

            {/* 主前景 3D 磨砂通行证 */}
            <div className="relative rounded-[22px] bg-gradient-to-br from-white/[0.18] via-white/[0.1] to-white/[0.05] backdrop-blur-xl border border-white/25 p-5 shadow-[0_24px_48px_rgba(0,0,0,0.45)] animate-float-3d-after">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2997FF]">
                  <Globe2 className="w-3.5 h-3.5" />
                  2026 CAMPUS & INTERN PASS
                </span>
                <Sparkles className="w-4 h-4 text-[#2997FF]" />
              </div>

              <div className="text-base font-semibold text-white">大厂 · 出海 · 跨境直投通行证</div>
              <p className="text-[11px] text-[#A1A1A6] mt-1">
                覆盖北京 / 上海 / 深圳 / 广州 / 杭州核心高薪岗位
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {['字节 / TikTok', 'SHEIN', '安克创新', '米哈游', '大疆', '飞书深诺'].map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-medium bg-black/35 border border-white/10 text-[#F5F5F7] px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                  >
                    <Building2 className="w-2.5 h-2.5 text-[#2997FF]" />
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-emerald-400 inline-flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  全部直达官方官网
                </span>
                <span className="text-[#A1A1A6] tabular-nums">{totalCompanies} 家</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
