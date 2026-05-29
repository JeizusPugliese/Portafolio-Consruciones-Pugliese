import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

const variants = {
  primary:
    'bg-ink-950 text-white shadow-glow hover:-translate-y-0.5 hover:bg-ink-900',
  secondary:
    'border border-ink-950/12 bg-white text-ink-950 hover:-translate-y-0.5 hover:border-sand-300 hover:text-sand-500',
  dark:
    'border border-white/15 bg-white/10 text-white hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/14',
} as const;

const sizes = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm',
} as const;

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

type BaseButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type RouterButtonProps = BaseButtonProps &
  Omit<LinkProps, 'className' | 'to'> & {
    to: string;
    href?: never;
  };

type AnchorButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'href'> & {
    href: string;
    to?: never;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
    to?: never;
    href?: never;
  };

type ButtonProps = RouterButtonProps | AnchorButtonProps | NativeButtonProps;

export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-200 ease-premium',
    variants[variant],
    sizes[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...(props as Omit<RouterButtonProps, keyof BaseButtonProps | 'to'>)}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...(props as Omit<AnchorButtonProps, keyof BaseButtonProps | 'href'>)}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(props as Omit<NativeButtonProps, keyof BaseButtonProps>)}>
      {children}
    </button>
  );
}
