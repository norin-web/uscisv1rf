import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";

export function AppleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
    </svg>
  );
}

type Variant = "primary" | "white" | "navy" | "ghost" | "ghost-dark";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  badge?: ReactNode;
  className?: string;
};

type LinkBtn = BaseProps & {
  href?: string;
  to?: string;
  external?: boolean;
};

type NativeBtn = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
  to?: undefined;
};

export default function Btn(props: LinkBtn | NativeBtn) {
  const { children, variant = "primary", badge, className = "" } = props;
  const cls = `btn btn--${variant} ${badge ? "btn--badged" : ""} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      {badge && <span className="btn__badge" aria-hidden="true">{badge}</span>}
    </>
  );

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    );
  }

  if ("href" in props && props.href) {
    const ext = props.external ?? props.href.startsWith("http");
    return (
      <a
        href={props.href}
        className={cls}
        target={ext ? "_blank" : undefined}
        rel={ext ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  const { variant: _v, badge: _b, className: _c, children: _ch, ...rest } = props as NativeBtn;
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}
