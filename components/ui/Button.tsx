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
    "bg-[#58E6FF]/12 text-[#F5F5F7] border border-[#58E6FF]/60 hover:bg-[#58E6FF]/22 hover:border-[#58E6FF] hover:shadow-[0_0_24px_rgba(88,230,255,0.28)]",
  secondary:
    "bg-[#111319]/85 text-[#F5F5F7] border border-white/15 hover:border-[#9B70FF]/80 hover:bg-[#9B70FF]/12 hover:shadow-[0_0_24px_rgba(155,112,255,0.22)]",
  ghost:
    "bg-transparent text-[#A1A6B4] border border-transparent hover:text-[#F5F5F7] hover:border-white/15 hover:bg-white/[0.04]",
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
        className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t border-l border-[#58E6FF] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-2 w-2 border-r border-b border-[#9B70FF] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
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
