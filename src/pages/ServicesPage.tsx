import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight } from 'lucide-react';
import { DualTrackMonetization } from '../components/DualTrackMonetization';
import { ResumeBeforeAfter } from '../components/ResumeBeforeAfter';
import { Coaching3DShowcase } from '../components/Coaching3DShowcase';

interface ServicesPageProps {
  onOpenWeChat: (source?: string, keyword?: string) => void;
}

export function ServicesPage({ onOpenWeChat }: ServicesPageProps) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Apple Store 双色主标题 */}
      <section className="pt-2 space-y-5">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight text-[#1D1D1F]">
          双轨求职服务。
          <span className="text-[#6E6E73]">广度自学拿全套资料，深度冲刺选 1v1 陪跑。</span>
        </h1>

        <div className="card-3d-light rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/[0.08] text-[#0071E3] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">还没想好自己适合哪个岗位？</p>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                做一套 30 道 MBTI × 互联网职业深度测评（也支持 30 秒极速版），帮你精准锁定命定岗位与实习/秋招路径。
              </p>
            </div>
          </div>
          <Link
            to="/quiz"
            className="shrink-0 min-h-[44px] px-5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#0071E3] text-sm font-medium inline-flex items-center justify-center gap-1 transition-colors"
          >
            去测 MBTI 选岗
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 双轨变现对比卡片 + 透明 FAQ */}
      <section className="space-y-8">
        <DualTrackMonetization onOpenWeChat={onOpenWeChat} showFaq={true} />
        <Coaching3DShowcase onOpenWeChat={onOpenWeChat} />
      </section>

      {/* 简历优化前后对比佐证 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          简历精修真实效果。
          <span className="text-[#6E6E73]">先看改造质量，再决定是否预约。</span>
        </h2>
        <ResumeBeforeAfter onOpenWeChat={onOpenWeChat} />
      </section>
    </div>
  );
}
