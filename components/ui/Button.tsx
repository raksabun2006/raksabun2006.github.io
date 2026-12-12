"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { scrollToHash } from "@/lib/animations";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  href?: undefined;
  external?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

export type TechButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0B0E17] text-white border border-[#0B0E17] hover:bg-[#0284C7] hover:border-[#0284C7] hover:shadow-[0_10px_28px_-8px_rgba(2,132,199,0.5)]",
  secondary:
    "bg-white/90 text-[#0B0E17] border border-slate-900/15 hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-white hover:shadow-[0_10px_24px_-10px_rgba(124,58,237,0.28)]",
  ghost:
    "bg-transparent text-[#475569] border border-transparent hover:text-[#0B0E17] hover:border-slate-900/15 hover:bg-slate-900/[0.04]",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-[11px] tracking-[0.16em]",
  md: "px-5 py-3 text-xs tracking-[0.18em]",
  lg: "px-6 py-3.5 text-xs tracking-[0.2em]",
};

export function TechButton(props: TechButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    ariaLabel,
  } = props;

  const baseClass = cn(
    "group relative inline-flex items-center justify-center gap-2.5 font-mono uppercase font-medium transition-all duration-300 select-none cursor-pointer",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  const cornerDecor = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t border-l border-[#0284C7] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-2 w-2 border-r border-b border-[#7C3AED] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={baseClass}
        >
          {cornerDecor}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      );
    }

    if (props.href.startsWith("#")) {
      return (
        <a
          href={props.href}
          aria-label={ariaLabel}
          onClick={(e) => {
            e.preventDefault();
            scrollToHash(props.href);
            props.onClick?.();
          }}
          className={baseClass}
        >
          {cornerDecor}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={baseClass}
      >
        {cornerDecor}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {cornerDecor}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
