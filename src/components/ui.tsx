"use client";

import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import Icon from "./Icon";

export function Eyebrow({
  icon,
  children,
  dark = false,
}: {
  icon?: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={clsx(
        "mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em]",
        dark ? "bg-white/10 text-white" : "bg-blue-100 text-blue-600"
      )}
    >
      {icon && <Icon name={icon} className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  desc,
  center = false,
  dark = false,
  className,
}: {
  eyebrow?: string;
  eyebrowIcon?: string;
  title: ReactNode;
  desc?: ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow icon={eyebrowIcon} dark={dark}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className={clsx("text-balance text-3xl font-bold sm:text-4xl", dark ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {desc && (
        <p className={clsx("mt-4 text-[1.05rem] leading-relaxed", dark ? "text-invert-muted" : "text-ink-muted")}>
          {desc}
        </p>
      )}
    </div>
  );
}

export function Button({
  href,
  external,
  variant = "primary",
  icon,
  iconPosition = "right",
  className,
  children,
  onClick,
  type,
}: {
  href?: string;
  external?: boolean;
  variant?: "primary" | "outline-light" | "outline-dark" | "white";
  icon?: string;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300";
  const variants: Record<string, string> = {
    primary: "grad-brand text-white shadow-lg shadow-red-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/30",
    "outline-light": "border-2 border-white/50 text-white hover:bg-white/10 hover:border-white",
    "outline-dark": "border-2 border-grey-300 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
    white: "bg-white text-red-500 shadow-lg hover:-translate-y-0.5",
  };

  const content = (
    <>
      {icon && iconPosition === "left" && <Icon name={icon} className="h-4 w-4" />}
      {children}
      {icon && iconPosition === "right" && <Icon name={icon} className="h-4 w-4" />}
    </>
  );

  const cls = clsx(base, variants[variant], className);

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener" className={cls}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}
