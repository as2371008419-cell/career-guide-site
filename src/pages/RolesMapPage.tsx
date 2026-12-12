import { Link } from 'react-router-dom';
import { Compass, MessageCircle, Sparkles } from 'lucide-react';
import { LifecycleRolesBoard } from '../components/LifecycleRolesBoard';
import { ROLES } from '../data/roles';

interface RolesMapPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function RolesMapPage({ onOpenWeChat }: RolesMapPageProps) {
  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Apple Store 双色主标题 */}
      <section className="pt-2 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-medium text-[#0071E3]">
          <Sparkles className="w-3.5 h-3.5" />
          互联网全链路 18 岗全景百科 · 01 产研 → 02 增长 → 03 运营 → 04 变现
        </div>

        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          互联网产品全链路岗位图谱。
          <span className="text-[#6E6E73]">
            先看懂产品怎么做出来、怎么买量拉新、怎么运营留存与商业变现，再决定投哪一行。
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
          <Link
            to="/quiz"
            className="min-h-[46px] px-5 rounded-full btn-3d-blue text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
          >
            <Compass className="w-4 h-4 shrink-0" />
            不知道选哪个？做 30 题 MBTI 测岗匹配
          </Link>
          <button
            type="button"
            onClick={() => onOpenWeChat('岗位图谱页-选岗咨询', '【选岗咨询】')}
            className="min-h-[46px] px-5 rounded-full card-3d-light text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#0071E3] shrink-0" />
            不确定自己适合哪一环？加微信聊聊
          </button>
        </div>
      </section>

      {/* 核心四阶段逻辑图谱 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#6E6E73]">
          <span>共收录 {ROLES.length} 个主流校招/转行岗位 · 深黑卡牌支持 1v1 陪跑与内推</span>
        </div>
        <LifecycleRolesBoard />
      </section>
    </div>
  );
}
