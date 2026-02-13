import * as React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ClinicalFormShell({
  title,
  subtitle,
  children,
  className,
  footer,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/50 p-6 shadow-lg",
        "glass",
        className,
      )}
    >
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/6 blur-3xl" />
      <div className="absolute -left-16 -bottom-20 h-60 w-60 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative">
        <div className="flex flex-col gap-1.5">
          <div className="text-lg font-semibold">{title}</div>
          {subtitle ? (
            <div className="text-sm leading-relaxed text-muted-foreground">
              {subtitle}
            </div>
          ) : null}
        </div>

        <div className="mt-6">{children}</div>

        {footer ? (
          <div className="mt-6 border-t border-border/50 pt-5 text-xs text-muted-foreground">
            {footer}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
