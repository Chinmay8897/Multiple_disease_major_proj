import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { DiseasePredictResponse } from "@shared/routes";
import { CheckCircle2, XCircle, Sparkles, TrendingUp } from "lucide-react";

function pct(n: number) {
  if (!Number.isFinite(n)) return "—";
  return `${Math.round(n * 100)}%`;
}

export function ResultCard({
  result,
  className,
}: {
  result: DiseasePredictResponse;
  className?: string;
}) {
  const positive = result.result === "Positive";
  const confidencePct = Math.max(0, Math.min(100, Math.round(result.confidence * 100)));

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/50 p-6 shadow-lg",
        "glass",
        positive && "border-accent/20",
        !positive && "border-emerald-500/20",
        className,
      )}
      data-testid="result-card"
    >
      <div className={cn(
        "absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl",
        positive ? "bg-accent/8" : "bg-emerald-500/8"
      )} />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span data-testid="result-disease">{result.disease}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div className="text-xl font-bold" data-testid="result-label">
                {positive ? "Positive Risk Signal" : "Negative Risk Signal"}
              </div>
              <Badge
                variant={positive ? "destructive" : "secondary"}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  positive
                    ? "bg-accent/15 text-accent border border-accent/25"
                    : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
                )}
                data-testid="result-badge"
              >
                <span className="inline-flex items-center gap-1.5">
                  {positive ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {result.result}
                </span>
              </Badge>
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-secondary/40 px-4 py-3 text-right shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Confidence
            </div>
            <div className="mt-1 stat-number text-3xl text-foreground" data-testid="result-confidence">
              {pct(result.confidence)}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border/30 bg-secondary/30 p-4">
          <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>Model score certainty</span>
            <span data-testid="result-model" className="font-mono text-[11px]">
              {result.model} • v{result.modelVersion}
            </span>
          </div>
          <div className="mt-3">
            <Progress value={confidencePct} className="h-2" data-testid="result-progress" />
          </div>
        </div>
      </div>
    </Card>
  );
}
