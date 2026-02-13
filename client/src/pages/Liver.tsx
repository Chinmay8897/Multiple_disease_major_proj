import * as React from "react";
import { AppShell } from "@/components/AppSidebar";
import { PageHeader } from "@/components/PageHeader";
import { ClinicalFormShell } from "@/components/ClinicalFormShell";
import { ResultCard } from "@/components/ResultCard";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import type { LiverPredictInput } from "@shared/routes";
import { z } from "zod";
import { Activity, Eraser, Loader2, Sparkles } from "lucide-react";
import { usePredictLiver } from "@/hooks/use-predictions";

const formSchema = api.predict.liver.input.extend({
  age: z.coerce.number().int().min(0),
  gender: z.coerce.number().int().min(0),
  totalBilirubin: z.coerce.number().min(0),
  directBilirubin: z.coerce.number().min(0),
  alkalinePhosphotase: z.coerce.number().int().min(0),
  alamineAminotransferase: z.coerce.number().int().min(0),
  aspartateAminotransferase: z.coerce.number().int().min(0),
  totalProteins: z.coerce.number().min(0),
  albumin: z.coerce.number().min(0),
  albuminAndGlobulinRatio: z.coerce.number().min(0),
});

export default function LiverPage() {
  const { toast } = useToast();
  const predict = usePredictLiver();
  const [result, setResult] = React.useState<z.infer<typeof api.predict.liver.responses[200]> | null>(
    null,
  );

  const form = useForm<LiverPredictInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 48,
      gender: 1,
      totalBilirubin: 1.2,
      directBilirubin: 0.4,
      alkalinePhosphotase: 190,
      alamineAminotransferase: 34,
      aspartateAminotransferase: 40,
      totalProteins: 6.8,
      albumin: 3.6,
      albuminAndGlobulinRatio: 1.1,
    },
    mode: "onBlur",
  });

  const onSubmit = async (values: LiverPredictInput) => {
    // SCALABILITY NOTE: If more liver-specific models are added,
    // update the UI to allow model selection.
    setResult(null);
    try {
      const res = await predict.mutateAsync(values);
      setResult(res);
    } catch (e: any) {
      toast({
        title: "Prediction failed",
        description: e?.message || "Unable to run liver prediction.",
        variant: "destructive",
      });
    }
  };

  const onReset = () => {
    form.reset();
    setResult(null);
  };

  return (
    <AppShell
      title="Liver"
      subtitle="Hepatic screening • enter panel values to obtain a risk signal + confidence."
    >
      <div className="space-y-6">
        <PageHeader
          eyebrow="Liver disease prediction"
          title="Hepatic risk signal"
          description="Provide bilirubin levels, enzymes, proteins and ratios. The service returns result + confidence with model details."
          right={
            <Button
              variant="secondary"
              onClick={onReset}
              className="rounded-xl border border-border/50 bg-secondary/40 hover:bg-secondary/60 transition-all"
            >
              <Eraser className="mr-2 h-4 w-4" />
              Reset
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ClinicalFormShell
              title={
                <span className="inline-flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  Clinical inputs
                </span>
              }
              subtitle="No identifiers. Use clinically plausible units per your dataset conventions."
              footer={
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Validated via shared schemas; numeric coercion enabled.
                </div>
              }
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {(
                      [
                        ["age", "Age", "1"],
                        ["gender", "Gender (0/1)", "1"],
                        ["totalBilirubin", "Total bilirubin", "0.1"],
                        ["directBilirubin", "Direct bilirubin", "0.1"],
                        ["alkalinePhosphotase", "Alkaline phosphotase", "1"],
                        ["alamineAminotransferase", "ALT (alamine aminotransferase)", "1"],
                        ["aspartateAminotransferase", "AST (aspartate aminotransferase)", "1"],
                        ["totalProteins", "Total proteins", "0.1"],
                        ["albumin", "Albumin", "0.1"],
                        ["albuminAndGlobulinRatio", "A/G ratio", "0.01"],
                      ] as const
                    ).map(([key, label, step]) => (
                      <div key={key}>
                        <label className="text-xs font-semibold text-muted-foreground">
                          {label}
                        </label>
                        <Input
                          type="number"
                          step={step}
                          {...form.register(key)}
                          className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                          data-testid={`liver-${key}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      disabled={predict.isPending}
                      className="rounded-xl px-6 py-5 bg-gradient-to-r from-emerald-500 to-primary text-primary-foreground shadow-md teal-glow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
                      data-testid="liver-submit"
                    >
                      {predict.isPending ? (
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Running prediction…
                        </span>
                      ) : (
                        "Run prediction"
                      )}
                    </Button>

                    <div className="text-xs text-muted-foreground">
                      Endpoint: <span className="font-mono">{api.predict.liver.path}</span>
                    </div>
                  </div>
                </form>
              </Form>
            </ClinicalFormShell>
          </div>

          <div className="lg:col-span-2">
            {predict.isPending ? (
              <ClinicalFormShell title="Result" subtitle="Computing classification and confidence…">
                <div className="rounded-xl border border-border/30 bg-secondary/30 p-4">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Please wait…
                  </div>
                </div>
              </ClinicalFormShell>
            ) : result ? (
              <ResultCard result={result} />
            ) : (
              <ClinicalFormShell title="Result" subtitle="Run a prediction to view output here.">
                <div className="rounded-xl border border-border/30 bg-secondary/30 p-4 text-sm text-muted-foreground" data-testid="liver-empty-result">
                  No result yet.
                </div>
              </ClinicalFormShell>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
