import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  headingId?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  align = "left",
  rightSlot,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-5 border-b border-slate-900/[0.09] pb-8 md:mb-16 md:flex-row md:items-end md:justify-between",
        align === "center" &&
          "items-center text-center md:flex-col md:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <div
          className={cn(
            "mb-3 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#0284C7]",
            align === "center" && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 bg-[#0284C7] shadow-[0_0_10px_rgba(2,132,199,0.55)]"
          />
          <span>{eyebrow}</span>
        </div>

        <h2
          id={headingId}
          className="text-3xl font-semibold tracking-[-0.03em] text-[#0B0E17] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
        >
          {title}
        </h2>

        {description ? (
          <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
