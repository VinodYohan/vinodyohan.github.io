import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2 className="font-display mt-2.5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
