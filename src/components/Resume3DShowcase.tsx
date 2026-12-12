import { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ScanLine,
} from 'lucide-react';

interface Resume3DShowcaseProps {
  onOpenWeChat?: (source?: string, keyword?: string) => void;
}

/**
 * 3D 悬浮简历建模动态对比舞台：
 * - 立体悬浮 A4 简历模型（带真实景深厚度、Z 轴浮空标签与指针视差）
 * - 一键切换“优化前（痛点流水账）” ↔ “扫描光束重构” ↔ “优化后（STAR 量化高分版）”
 */
export function Resume3DShowcase({ onOpenWeChat }: Resume3DShowcaseProps) {
  const [stage, setStage] = useState<'before' | 'after'>('after');
  const [scanning, setScanning] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const switchStage = (next: 'before' | 'after') => {
    if (next === stage) return;
    setScanning(true);
    setTimeout(() => {
      setStage(next);
    }, 360);
    setTimeout(() => {
      setScanning(false);
    }, 1050);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  };

  const isAfter = stage === 'after';

  return (
    <div className="relative overflow-hidden rounded-[32px] card-3d-dark text-white p-5 sm:p-8 lg:p-10">
      {/* 空间背景弥散光晕 */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl transition-colors duration-700 ${
          isAfter ? 'bg-[#0071E3]/30' : 'bg-rose-500/20'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* 左侧说明与动态切换控制 */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[#2997FF]">
            <ScanLine className="w-3.5 h-3.5" />
            3D 简历立体建模 · 实景对比演示
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
            同一段普通经历，
            <span className={isAfter ? 'text-[#2997FF]' : 'text-rose-400'}>
              {isAfter ? '重构后约面率翻 3 倍。' : '写错方式会被 5 秒淘汰。'}
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">
            {isAfter
              ? '通过 1v1 深度挖掘、STAR 法则量化改写与单栏 ATS 极简版式，把零散校园/兼职翻译成业务主管一眼秒懂的 ROI 与增长语言。'
              : '大多数同学海投石沉大海，不是能力不行，而是用花哨双栏模板堆满“负责/参与”流水账，HR 扫一眼看不到任何业务数字与岗位关键词。'}
          </p>

          {/* 3D 切换分段控制器 */}
          <div className="p-1.5 rounded-full bg-white/10 border border-white/10 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => switchStage('before')}
              className={`min-h-[44px] px-2 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                !isAfter
                  ? 'bg-white text-[#1D1D1F] shadow-[0_4px_16px_rgba(255,255,255,0.2)]'
                  : 'text-[#A1A1A6] hover:text-white'
              }`}
            >
              优化前 · 原简历
            </button>
            <button
              type="button"
              onClick={() => switchStage('after')}
              className={`min-h-[44px] px-2 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                isAfter
                  ? 'bg-[#0071E3] text-white shadow-[0_4px_20px_rgba(0,113,227,0.5)]'
                  : 'text-[#A1A1A6] hover:text-white'
              }`}
            >
              优化后 · STAR 量化版
            </button>
          </div>

          {/* 实时动态对比指标条 */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-3 text-center">
              <div
                className={`text-lg sm:text-xl font-bold tabular-nums transition-colors duration-500 ${
                  isAfter ? 'text-[#2997FF]' : 'text-rose-400'
                }`}
              >
                {isAfter ? '96分' : '42分'}
              </div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">HR 初筛评分</div>
            </div>
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-3 text-center">
              <div
                className={`text-lg sm:text-xl font-bold tabular-nums transition-colors duration-500 ${
                  isAfter ? 'text-emerald-400' : 'text-[#A1A1A6]'
                }`}
              >
                {isAfter ? '38%' : '4%'}
              </div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">Boss 回复率</div>
            </div>
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-3 text-center">
              <div
                className={`text-lg sm:text-xl font-bold tabular-nums transition-colors duration-500 ${
                  isAfter ? 'text-white' : 'text-[#A1A1A6]'
                }`}
              >
                {isAfter ? '45秒+' : '4秒'}
              </div>
              <div className="text-[11px] text-[#A1A1A6] mt-0.5">平均停留时长</div>
            </div>
          </div>

          {onOpenWeChat && (
            <button
              type="button"
              onClick={() => onOpenWeChat('3D 悬浮简历建模-预约 ¥99.9 简历精修', '【简历精修】')}
              className="w-full sm:w-auto min-h-[46px] px-6 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              预约 ¥99.9 把你的简历改成这样
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 右侧：3D 悬浮简历纸张建模舞台 */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="lg:col-span-7 perspective-1200 py-4 sm:py-6 flex items-center justify-center"
        >
          <div
            className="relative w-full max-w-[360px] sm:max-w-[400px] preserve-3d transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* 底部悬浮投影椭圆 */}
            <div
              aria-hidden="true"
              className={`absolute -bottom-6 inset-x-8 h-8 rounded-full blur-2xl transition-colors duration-500 ${
                isAfter ? 'bg-[#0071E3]/45' : 'bg-black/60'
              }`}
            />

            {/* 主体 3D 悬浮 A4 纸张（含侧面厚度层模拟立体纸板） */}
            <div
              className={`relative preserve-3d rounded-[22px] transition-all duration-700 ${
                isAfter ? 'animate-float-3d-after' : 'animate-float-3d-before'
              }`}
            >
              {/* 纸张底层 3D 厚度投影卡 */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[22px] bg-white/15 border border-white/15"
                style={{ transform: 'translateZ(-14px) translateY(8px) scale(0.97)' }}
              />

              {/* 主简历 A4 苹果液态玻璃悬浮片 */}
              <div
                className={`relative overflow-hidden rounded-[22px] p-4 sm:p-5 backdrop-blur-2xl transition-all duration-500 ${
                  isAfter
                    ? 'bg-white/82 text-[#1D1D1F] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.98),0_24px_60px_rgba(0,113,227,0.34)] ring-1 ring-white/80'
                    : 'bg-white/65 text-[#48484A] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_20px_50px_rgba(0,0,0,0.42)] ring-1 ring-rose-300/60'
                }`}
              >
                {/* 激光重构扫描光束动画 */}
                {scanning && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#0071E3]/45 to-transparent border-b-2 border-[#2997FF] z-30 animate-scan-beam"
                  />
                )}

                {/* 简历顶栏建模 */}
                <div
                  className={`pb-3 mb-3 border-b flex items-center justify-between gap-2 ${
                    isAfter ? 'border-[#0071E3]/25' : 'border-black/10'
                  }`}
                >
                  <div>
                    <div className="text-sm sm:text-base font-bold tracking-tight">
                      林同学 · {isAfter ? '海外投放 / 增长运营' : '个人简历（求职意向未写）'}
                    </div>
                    <div className="text-[10px] text-[#6E6E73] mt-0.5">
                      {isAfter
                        ? '双非本科 · 英语 CET-6 · 深圳/广州 · 附竞品拆解 Demo'
                        : 'XX 大学 · 吃苦耐劳 · 附件：新建文档(2).docx'}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-bold px-2 py-1 rounded-full ${
                      isAfter ? 'bg-[#0071E3] text-white' : 'bg-rose-500/15 text-rose-700'
                    }`}
                  >
                    {isAfter ? 'ATS 96分' : '易被初筛刷'}
                  </span>
                </div>

                {/* 简历经历区块对比内容 */}
                <div className="space-y-2.5 text-[11px] leading-relaxed">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#86868B]">
                    {isAfter ? '核心业务实战经历（STAR 量化版）' : '校园与实践经历（原版流水账）'}
                  </div>

                  {isAfter ? (
                    <>
                      <div className="rounded-xl bg-[#F5F5F7] p-2.5 border-l-[3px] border-[#0071E3]">
                        <span className="font-bold text-[#0071E3]">【素材拆解与提效】</span>
                        用 Meta Ad Library 拆解 25+ 款出海 App 常青素材，沉淀 4 套前 3 秒痛点钩子，推动测试点击率由{' '}
                        <span className="font-bold text-[#1D1D1F] bg-[#0071E3]/15 px-1 rounded">
                          1.1% → 1.8%
                        </span>
                        。
                      </div>
                      <div className="rounded-xl bg-[#F5F5F7] p-2.5 border-l-[3px] border-[#0071E3]">
                        <span className="font-bold text-[#0071E3]">【数据复盘与增长】</span>
                        用 Excel 透视表周度追踪内容漏斗并做封面 A/B 测试，点击率提至{' '}
                        <span className="font-bold text-[#1D1D1F] bg-[#0071E3]/15 px-1 rounded">
                          6.8%
                        </span>
                        ，3 个月自然涨粉{' '}
                        <span className="font-bold text-[#1D1D1F] bg-[#0071E3]/15 px-1 rounded">
                          2,800+
                        </span>
                        。
                      </div>
                      <div className="rounded-xl bg-[#0071E3]/[0.07] p-2.5 flex items-center justify-between text-[10.5px]">
                        <span className="font-semibold text-[#0071E3]">
                          ★ 附 1 页《目标公司竞品投放诊断 Demo》
                        </span>
                        <span className="font-bold text-emerald-600">加分王炸</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="rounded-xl bg-white/70 p-2.5 border border-rose-300/60 text-[#6E6E73] line-through decoration-rose-400">
                        担任学院宣传部干事，负责公众号排版、拍照和写活动新闻稿，工作认真负责获得好评。
                      </div>
                      <div className="rounded-xl bg-white/70 p-2.5 border border-rose-300/60 text-[#6E6E73] line-through decoration-rose-400">
                        平时喜欢刷抖音和 TikTok，性格开朗，抗压能力强，学习能力好，希望能得到面试机会。
                      </div>
                      <div className="rounded-xl bg-rose-500/10 p-2.5 text-[10.5px] text-rose-700 font-medium">
                        ⚠️ 诊断：零业务关键词、零量化结果、无作品集支撑，已读不回率 &gt; 92%
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Z 轴悬浮立体徽章 1（右上角） */}
              <div
                className={`hidden sm:flex items-center gap-1.5 absolute -top-4 -right-5 px-3 py-2 rounded-2xl text-xs font-semibold shadow-[0_12px_28px_rgba(0,0,0,0.3)] backdrop-blur-md border animate-float-chip ${
                  isAfter
                    ? 'bg-[#0071E3]/95 text-white border-white/25'
                    : 'bg-rose-600/95 text-white border-rose-300/30'
                }`}
                style={{ transform: 'translateZ(38px)' }}
              >
                {isAfter ? (
                  <>
                    <TrendingUp className="w-3.5 h-3.5" />
                    约面率 +320%
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    HR 停留仅 4 秒
                  </>
                )}
              </div>

              {/* Z 轴悬浮立体徽章 2（左下角） */}
              <div
                className={`hidden sm:flex items-center gap-1.5 absolute -bottom-4 -left-5 px-3 py-2 rounded-2xl text-xs font-semibold shadow-[0_12px_28px_rgba(0,0,0,0.3)] backdrop-blur-md border animate-float-chip-delayed ${
                  isAfter
                    ? 'bg-[#1D1D1F]/95 text-emerald-400 border-white/20'
                    : 'bg-[#1D1D1F]/95 text-rose-300 border-white/15'
                }`}
                style={{ transform: 'translateZ(44px)' }}
              >
                {isAfter ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    单栏 1 页 · STAR 量化
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    缺少岗位关键词与数据
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
