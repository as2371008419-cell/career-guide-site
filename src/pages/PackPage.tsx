import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FREE_RESOURCES } from '../data/resources';
import { SectionHeader } from '../components/dsk/SectionHeader';
import { SplitButton } from '../components/dsk/SplitButton';

interface PackPageProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

export function PackPage({ onOpenPackModal }: PackPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.wechatId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-16">
      {/* 顶部打包 Hero 对比区 */}
      <section className="space-y-8">
        <SectionHeader
          enLabel="ALL-IN-ONE CAREER PACK"
          title={`${siteConfig.pack.name}（${siteConfig.pack.price}）`}
          subtitle="全站百科与基础试读完全公益免费；如果你希望直接拥有整理好的全套可编辑文档、100道逐字稿与复盘表格，只需 ¥199 一次性打包带走。"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--color-txt)]">
          {/* 左侧：4 大组成部分 */}
          <div className="lg:col-span-7 divide-y divide-[var(--color-light)] border-b lg:border-b-0 lg:border-r border-[var(--color-light)]">
            {siteConfig.pack.parts.map((part) => (
              <div key={part.no} className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="font-display text-sm text-[var(--color-gray)] tabular-nums shrink-0 pt-0.5">
                    PART {part.no}
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="text-lg sm:text-xl font-semibold tracking-tight">{part.title}</h2>
                    <p className="text-xs sm:text-sm text-[var(--color-gray)] leading-relaxed">
                      {part.subtitle}
                    </p>
                    <ul className="pt-2 space-y-1 text-xs text-[var(--color-gray)]">
                      {part.deliverables.map((d) => (
                        <li key={d}>· {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <span className="font-display text-xs px-2.5 py-1 border border-[var(--color-light)] shrink-0 self-start">
                  INCLUDED
                </span>
              </div>
            ))}
          </div>

          {/* 右侧：购买获取卡 */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
                <div>
                  <div className="font-display text-xs uppercase tracking-[0.14em] text-white/60">
                    UNIFIED PRICE
                  </div>
                  <div className="font-display text-5xl font-bold tabular-nums mt-1">
                    {siteConfig.pack.price}
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 border border-white/25 text-white/80">
                  {siteConfig.pack.priceNote}
                </span>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 border border-white/15">
                <div className="w-24 h-24 bg-white p-1 shrink-0">
                  <img
                    src={siteConfig.wechatQrImage}
                    alt="主理人微信二维码"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-2 text-xs min-w-0">
                  <div className="font-display uppercase tracking-[0.12em] text-white/60">
                    WECHAT / 微信获取
                  </div>
                  <div className="font-display text-sm font-semibold truncate">
                    {siteConfig.wechatId}
                  </div>
                  <div className="inline-block px-2 py-0.5 bg-white text-[#141414] font-medium">
                    备注：{siteConfig.pack.keyword}
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-white/75">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>不绑架高价 1v1 陪跑消费，纯粹工具包 + 答案文档</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>加微发送暗号即可获取完整网盘链接（含 Word 源文件）</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>2026 后续更新增补版本均支持老同学免费同步领取</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleCopyWechat}
                className="w-full min-h-[46px] px-4 bg-white text-[#141414] font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-2 rounded-[2px] hover:bg-white/90 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copied
                    ? '已复制微信号 · 打开微信备注【199资料包】添加'
                    : `一键复制微信号（${siteConfig.wechatId}）`}
                </span>
              </button>
              <SplitButton
                label="打开完整二维码大图弹窗"
                onClick={() => onOpenPackModal('资料包详情页')}
                variant="inverted"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 公益免费 vs ¥199 对比说明表 */}
      <section className="space-y-6">
        <SectionHeader enLabel="FREE VS PACK COMPARISON" title="哪些内容免费看，¥199 具体多出了什么？" />

        <div className="overflow-x-auto border border-[var(--color-light)]">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[var(--color-light)] bg-[var(--color-surface)] font-display text-xs uppercase tracking-[0.12em] text-[var(--color-gray)]">
                <th className="py-3.5 px-5 font-medium">内容维度</th>
                <th className="py-3.5 px-5 font-medium">网站公益免费区（¥0）</th>
                <th className="py-3.5 px-5 font-medium bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)]">
                  ¥199 全套实战资料包
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-light)] text-xs sm:text-sm">
              {[
                ['行业与岗位图谱', '17 个岗位工作日常、薪资图表与 2026–2030 趋势在线阅览', '全套离线知识手册 + 行业投递优先级速查表'],
                ['简历模板与重构', '10 项简历体检器 + 4 案例修改对照 + PDF 版式参考下载', '可直接修改的 Word (.docx) 标准单栏简历合集'],
                ['通用面试高频题库', '前 30 道精选高频问题试读与 PDF 下载', '完整 100 道题库 + 每道题逐字参考回答与避坑点'],
                ['面试后复盘工具', '30 分钟复盘 SOP + A4 空白 PDF/CSV 下载', '带公式统计漏斗版复盘总表 + 反问清单卡'],
              ].map(([dim, freeCol, paidCol]) => (
                <tr key={dim}>
                  <td className="py-4 px-5 font-semibold">{dim}</td>
                  <td className="py-4 px-5 text-[var(--color-gray)]">{freeCol}</td>
                  <td className="py-4 px-5 font-medium bg-[var(--color-surface)]">{paidCol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 免费 PDF 与 CSV 资料直连区（不设套路，先下载试用） */}
      <section className="space-y-6">
        <SectionHeader
          enLabel="FREE SAMPLE DOWNLOADS"
          title="免登录直接下载：先试读，再决定"
          subtitle="以下 3 份高清 A4 PDF 与表格均可免费直下体验。"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FREE_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="border border-[var(--color-light)] p-6 flex flex-col justify-between gap-6 bg-[var(--color-bg)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-display text-xs text-[var(--color-gray)]">
                  <span>{res.formatBadge}</span>
                  <span>{res.fileSizeTip}</span>
                </div>
                <h3 className="text-lg font-semibold leading-snug">{res.title}</h3>
                <p className="text-xs text-[var(--color-gray)] leading-relaxed">{res.subtitle}</p>
                <ul className="space-y-1.5 pt-2 text-xs text-[var(--color-gray)]">
                  {res.highlights.map((h) => (
                    <li key={h}>· {h}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-4 border-t border-[var(--color-light)]">
                {res.downloads.map((dl) => (
                  <a
                    key={dl.fileName}
                    href={dl.url}
                    download={dl.fileName}
                    className={`w-full min-h-[44px] px-4 inline-flex items-center justify-center gap-2 text-xs font-medium rounded-[2px] transition-colors ${
                      dl.variant === 'primary'
                        ? 'bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] hover:opacity-90'
                        : 'border border-[var(--color-light)] hover:border-[var(--color-txt)]'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{dl.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 海外投放独立站补充说明（双站入口） */}
        <div className="p-5 border border-[var(--color-light)] bg-[var(--color-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="text-[var(--color-gray)]">
            注：如果您主攻方向为「海外广告投放（Google Ads / Meta Ads 商业化买量）」，该领域资料与陪跑已拆分至独立站点维护：
          </span>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={siteConfig.overseasUa.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 min-h-[44px]"
            >
              <span>Alex 海外投放陪跑站</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-[var(--color-light)]">/</span>
            <a
              href={siteConfig.overseasUa.academy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 min-h-[44px]"
            >
              <span>535 页海外投放知识库</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
