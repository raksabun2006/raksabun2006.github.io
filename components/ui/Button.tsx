"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { scrollToHash } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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
    "bg-[#0B0E17] text-white border border-[#0B0E17] hover:bg-[#0284C7] hover:border-[#0284C7] hover:shadow-[0_14px_32px_-10px_rgba(2,132,199,0.55)]",
  secondary:
    "bg-white/92 text-[#0B0E17] border border-slate-900/15 hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-white hover:shadow-[0_14px_28px_-12px_rgba(124,58,237,0.3)]",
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

  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: relX * 8, y: relY * 6 });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClass = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-mono uppercase font-medium transition-all duration-300 select-none cursor-pointer",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  const creativeChrome = (
    <>
      {/* Diagonal specular light sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 ease-out group-hover:left-[135%]"
      />
      {/* Snapping architectural corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t-[1.5px] border-l-[1.5px] border-[#0284C7] opacity-85 transition-all duration-200 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r-[1.5px] border-b-[1.5px] border-[#7C3AED] opacity-85 transition-all duration-200 group-hover:h-2.5 group-hover:w-2.5 group-hover:opacity-100"
      />
    </>
  );

  const magneticStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out",
      };

  const wrap = (inner: ReactNode) => (
    <span
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={magneticStyle}
      className={cn(
        "inline-flex",
        className?.includes("w-full") && "w-full"
      )}
    >
      {inner}
    </span>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return wrap(
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={baseClass}
        >
          {creativeChrome}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      );
    }

    if (props.href.startsWith("#")) {
      return wrap(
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
          {creativeChrome}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      );
    }

    return wrap(
      <Link
        href={props.href}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={baseClass}
      >
        {creativeChrome}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </Link>
    );
  }

  return wrap(
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {creativeChrome}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
