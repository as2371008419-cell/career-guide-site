import { Award, CheckCircle2, Sparkles } from 'lucide-react';

const MARQUEE_ITEMS = [
  { tag: '25届双非 · 0实习', text: '深圳海外投放 11.5k × 14 薪（28天上岸）', featured: true },
  { tag: '英语专业转行', text: '广州 TikTok 海外达人媒介 10k + 出单提成', featured: true },
  { tag: '免费资源', text: '《面试前30题 PDF》与单栏简历已免费开放下载', featured: false },
  { tag: '大三在读生', text: '杭州跨境电商暑期转正实习 200/天（¥699 陪跑）', featured: true },
  { tag: '毕业1年转岗', text: '上海出海广告 BD 无责底薪 12k + 提成', featured: true },
  { tag: '18岗全覆盖', text: '产研设计 · 增长投放 · 运营转化 · 商业变现真实拆解', featured: false },
];

/**
 * 脱敏 Offer 捷报与能力徽章无缝流动条（纯 CSS 动画 + 边缘淡出遮罩，零主线程卡顿）
 */
export function OfferMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="学员真实反馈与站点亮点流动展示"
      className="marquee-group relative w-full overflow-hidden py-1"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div className="flex gap-3 w-max animate-marquee-slow">
        {repeated.map((item, idx) => (
          <div
            key={`${item.tag}-${idx}`}
            className={`shrink-0 rounded-full px-4 py-2 flex items-center gap-2 text-xs border backdrop-blur-md ${
              item.featured
                ? 'bg-[#1D1D1F] text-white border-white/15 shadow-[0_6px_16px_rgba(0,0,0,0.12)]'
                : 'bg-white/80 text-[#1D1D1F] border-white shadow-[0_4px_12px_rgba(15,23,42,0.05)]'
            }`}
          >
            {item.featured ? (
              <Award className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
            )}
            <span
              className={`font-semibold ${
                item.featured ? 'text-[#60A5FA]' : 'text-[#0071E3]'
              }`}
            >
              {item.tag}
            </span>
            <span className="opacity-40">|</span>
            <span className={item.featured ? 'text-[#F5F5F7]' : 'text-[#424245]'}>
              {item.text}
            </span>
            {item.featured && <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
}
