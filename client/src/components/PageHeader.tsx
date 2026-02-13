import * as React from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-card/90 to-card/70 p-6 shadow-lg",
        "glass",
        className,
      )}
    >
      <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full bg-primary/8 blur-3xl" />
      <div className="absolute -left-16 -bottom-16 h-52 w-52 rounded-full bg-accent/6 blur-3xl" />

      <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {eyebrow}
            </div>
          ) : null}
          <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {title}
          </h1>
          {description ? (
            <div className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {description}
            </div>
          ) : null}
        </div>

        {right ? <div className="flex shrink-0 items-center gap-2">{right}</div> : null}
      </div>
    </section>
  );
}
