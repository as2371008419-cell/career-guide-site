import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface SplitButtonProps {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'inverted';
  className?: string;
  size?: 'sm' | 'md';
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

/**
 * 参照 ds-k.site 经典分体式方形按钮：
 * [ 文本块 ] [ → ] 极简几何分栏，悬停时黑白反色切换
 */
export function SplitButton({
  label,
  to,
  href,
  external = false,
  onClick,
  variant = 'primary',
  className = '',
  size = 'md',
  type = 'button',
  ariaLabel,
}: SplitButtonProps) {
  const heightCls = size === 'sm' ? 'min-h-[44px]' : 'min-h-[46px]';
  const textPadCls = size === 'sm' ? 'px-3.5 text-xs' : 'px-5 text-[13px]';
  const iconWidthCls = size === 'sm' ? 'w-11' : 'w-12';

  let boxStyles = '';
  let iconStyles = '';

  if (variant === 'primary') {
    boxStyles =
      'bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] border border-[var(--color-btn-bg)] group-hover:bg-[var(--color-bg)] group-hover:text-[var(--color-txt)]';
    iconStyles =
      'bg-[var(--color-btn-bg)] text-[var(--color-btn-txt)] border border-[var(--color-btn-bg)] group-hover:bg-[var(--color-bg)] group-hover:text-[var(--color-txt)]';
  } else if (variant === 'inverted') {
    boxStyles =
      'bg-white text-[#141414] border border-white group-hover:bg-transparent group-hover:text-white';
    iconStyles =
      'bg-white text-[#141414] border border-white group-hover:bg-transparent group-hover:text-white';
  } else {
    boxStyles =
      'bg-[var(--color-bg)] text-[var(--color-txt)] border border-[var(--color-light)] group-hover:bg-[var(--color-btn-bg)] group-hover:text-[var(--color-btn-txt)] group-hover:border-[var(--color-btn-bg)]';
    iconStyles =
      'bg-[var(--color-bg)] text-[var(--color-txt)] border border-[var(--color-light)] group-hover:bg-[var(--color-btn-bg)] group-hover:text-[var(--color-btn-txt)] group-hover:border-[var(--color-btn-bg)]';
  }

  const content = (
    <>
      <span
        className={`${heightCls} ${textPadCls} flex-1 sm:flex-initial flex items-center justify-center font-medium tracking-[0.04em] rounded-[2px] transition-colors duration-200 text-center leading-snug ${boxStyles}`}
      >
        {label}
      </span>
      <span
        className={`${heightCls} ${iconWidthCls} ml-[2px] shrink-0 flex items-center justify-center rounded-[2px] transition-colors duration-200 ${iconStyles}`}
      >
        {external ? (
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : (
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </span>
    </>
  );

  const wrapperCls = `group inline-flex items-stretch max-w-full select-none active:scale-[0.98] transition-transform duration-150 ${className}`;

  if (to) {
    return (
      <Link to={to} className={wrapperCls} aria-label={ariaLabel || label}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={wrapperCls}
        aria-label={ariaLabel || label}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={wrapperCls}
      aria-label={ariaLabel || label}
    >
      {content}
    </button>
  );
}
