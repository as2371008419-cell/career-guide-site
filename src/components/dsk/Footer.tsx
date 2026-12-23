import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { SplitButton } from './SplitButton';

interface FooterProps {
  onOpenPackModal: (sourceNote?: string) => void;
}

/**
 * ds-k.site 风格底部大结构页脚：
 * 1) 顶部双栏大型 CTA 区块（左：海外投放独立站指引，右：¥199 全套资料包）
 * 2) 中部联系信息与全站地图栏（移动端可折叠，避免页面过长）
 * 3) 底部版权与回到顶部按钮（预留 pb-24 避开浮动 Dock）
 */
export function Footer({ onOpenPackModal }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const [mobileMenuGroup, setMobileMenuGroup] = useState<string | null>(null);

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.wechatId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGroup = (key: string) => {
    setMobileMenuGroup((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="bg-[var(--color-bg)] border-t border-[var(--color-light)] pt-10 sm:pt-14 pb-24 sm:pb-28">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
        {/* 区域 1：双栏 CTA 矩形框 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-[var(--color-light)]">
          {/* 左框：海外投放独立站说明与外链 */}
          <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--color-light)] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-[var(--color-gray)] mb-3">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-[var(--color-txt)] inline-block" aria-hidden="true" />
                  <span>{siteConfig.overseasUa.shortTag}</span>
                </span>
                <span>{siteConfig.overseasUa.badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--color-txt)]">
                {siteConfig.overseasUa.title}
              </h3>
              <p className="mt-2.5 text-sm text-[var(--color-gray)] leading-relaxed">
                {siteConfig.overseasUa.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SplitButton
                label={siteConfig.overseasUa.ctaLabel}
                href={siteConfig.overseasUa.url}
                external
                variant="outline"
              />
              <a
                href={siteConfig.overseasUa.academy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-2 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 text-[var(--color-txt)] hover:opacity-75"
              >
                <span>{siteConfig.overseasUa.academy.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 右框：¥199 全套求职实战资料包 */}
          <div className="p-6 sm:p-8 bg-[var(--color-surface-inv)] text-[var(--color-txt-inv)] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-[var(--color-txt-inv)]/60 mb-3">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-[var(--color-txt-inv)] inline-block" aria-hidden="true" />
                  <span>ALL-IN-ONE PACK</span>
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-txt-inv)]">
                  {siteConfig.pack.price}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                {siteConfig.pack.name}
              </h3>
              <p className="mt-2.5 text-sm text-[var(--color-txt-inv)]/75 leading-relaxed">
                {siteConfig.pack.summary}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SplitButton
                label={`获取全套资料（${siteConfig.pack.price}）`}
                onClick={() => onOpenPackModal('页脚推荐区')}
                variant="inverted"
              />
              <Link
                to="/pack"
                className="min-h-[44px] px-3 inline-flex items-center gap-1 text-xs underline underline-offset-4 text-[var(--color-txt-inv)]/80 hover:text-[var(--color-txt-inv)]"
              >
                <span>查看详细目录</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 区域 2：品牌联系 + 站点地图 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--color-light)]">
          {/* 左侧联系卡 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 bg-[var(--color-txt)] inline-block" aria-hidden="true" />
              <span className="text-base font-semibold text-[var(--color-txt)]">
                {siteConfig.brandName}
              </span>
              <span className="font-display text-xs text-[var(--color-gray)] uppercase tracking-[0.14em]">
                {siteConfig.brandEn}
              </span>
            </div>
            <p className="text-sm text-[var(--color-gray)] leading-relaxed max-w-md">
              面向在读大学生与毕业 2 年内新人的互联网求职公益百科：透明拆解行业趋势、岗位工作流、薪资区间与通用求职方法论。
            </p>
            <div className="pt-1 flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={handleCopyWechat}
                className="min-h-[44px] px-3.5 inline-flex items-center gap-2 text-xs border border-[var(--color-light)] hover:border-[var(--color-txt)] rounded-[2px] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>微信：{siteConfig.wechatId}（{copied ? '已复制' : '点击复制'}）</span>
              </button>
              <span className="text-xs text-[var(--color-gray)]">每天 10:00–22:00 统一通过微信发送资料包</span>
            </div>
          </div>

          {/* 桌面端站点地图 3 列 */}
          <div className="hidden md:grid md:col-span-7 grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-3">
                01 / NAVIGATION
              </div>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="hover:underline underline-offset-4">首页总览</Link>
                </li>
                <li>
                  <Link to="/roles" className="hover:underline underline-offset-4">行业岗位与薪资</Link>
                </li>
                <li>
                  <Link to="/skills" className="hover:underline underline-offset-4">通用求职技能</Link>
                </li>
                <li>
                  <Link to="/pack" className="hover:underline underline-offset-4">¥199 实战资料包</Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-3">
                02 / INDUSTRIES
              </div>
              <ul className="space-y-2">
                <li>
                  <Link to="/roles?stage=product-tech" className="hover:underline underline-offset-4">产研设计与数据</Link>
                </li>
                <li>
                  <Link to="/roles?stage=growth" className="hover:underline underline-offset-4">流量增长与达人</Link>
                </li>
                <li>
                  <Link to="/roles?stage=operations" className="hover:underline underline-offset-4">电商直播与运营</Link>
                </li>
                <li>
                  <Link to="/roles?stage=monetization" className="hover:underline underline-offset-4">商务销售与客户成功</Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-[var(--color-gray)] mb-3">
                03 / FREE & STANDALONE
              </div>
              <ul className="space-y-2">
                <li>
                  <Link to="/skills#resume" className="hover:underline underline-offset-4">简历自我诊断清单</Link>
                </li>
                <li>
                  <Link to="/skills#interview" className="hover:underline underline-offset-4">高频面试 30 问试读</Link>
                </li>
                <li>
                  <Link to="/skills#review" className="hover:underline underline-offset-4">面经复盘表免费下载</Link>
                </li>
                <li>
                  <a
                    href={siteConfig.overseasUa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>Alex 海外投放陪跑站</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.overseasUa.academy.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>535 页海外投放知识库</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 移动端极简手风琴链接列表 */}
          <div className="md:hidden border-t border-[var(--color-light)] divide-y divide-[var(--color-light)]">
            {[
              {
                key: 'nav',
                title: '核心导航',
                links: [
                  { label: '首页总览', to: '/' },
                  { label: '行业岗位与未来趋势（17 岗）', to: '/roles' },
                  { label: '通用求职技能与复盘指南', to: '/skills' },
                  { label: '¥199 全套实战资料包', to: '/pack' },
                ],
              },
              {
                key: 'tools',
                title: '免费试读与外链',
                links: [
                  { label: '面试高频前 30 题试读', to: '/skills#interview' },
                  { label: '免费面经复盘记录表', to: '/skills#review' },
                ],
              },
            ].map((group) => {
              const isOpen = mobileMenuGroup === group.key;
              return (
                <div key={group.key}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.key)}
                    className="w-full min-h-[46px] py-3 flex items-center justify-between text-sm font-medium text-[var(--color-txt)]"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-3 flex flex-col gap-1">
                      {group.links.map((l) => (
                        <Link
                          key={l.to}
                          to={l.to}
                          className="min-h-[44px] flex items-center text-xs text-[var(--color-gray)]"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 区域 3：底部声明与回顶 */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--color-gray)]">
          <div className="space-y-1">
            <p>© 2026 {siteConfig.brandName} ({siteConfig.brandEn}) · 公益互联网求职知识库</p>
            <p>薪资与行业趋势基于公开招聘样本整理，仅供职业规划参考 · {siteConfig.locationLabel}</p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--color-light)] hover:border-[var(--color-txt)] text-[var(--color-txt)] rounded-[2px] font-display uppercase tracking-[0.12em] transition-colors"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
