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
import type { HeartPredictInput } from "@shared/routes";
import { z } from "zod";
import { Eraser, HeartPulse, Loader2, Sparkles } from "lucide-react";
import { usePredictHeart } from "@/hooks/use-predictions";

const formSchema = api.predict.heart.input.extend({
  age: z.coerce.number().int().min(0),
  sex: z.coerce.number().int().min(0),
  cp: z.coerce.number().int().min(0),
  trestbps: z.coerce.number().int().min(0),
  chol: z.coerce.number().int().min(0),
  fbs: z.coerce.number().int().min(0),
  restecg: z.coerce.number().int().min(0),
  thalach: z.coerce.number().int().min(0),
  exang: z.coerce.number().int().min(0),
  oldpeak: z.coerce.number().min(0),
  slope: z.coerce.number().int().min(0),
  ca: z.coerce.number().int().min(0),
  thal: z.coerce.number().int().min(0),
});

export default function HeartPage() {
  const { toast } = useToast();
  const predict = usePredictHeart();
  const [result, setResult] = React.useState<z.infer<typeof api.predict.heart.responses[200]> | null>(
    null,
  );

  const form = useForm<HeartPredictInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 52,
      sex: 1,
      cp: 0,
      trestbps: 128,
      chol: 240,
      fbs: 0,
      restecg: 1,
      thalach: 150,
      exang: 0,
      oldpeak: 1.2,
      slope: 1,
      ca: 0,
      thal: 2,
    },
    mode: "onBlur",
  });

  const onSubmit = async (values: HeartPredictInput) => {
    // TESTING NOTE: Validate that all 13 clinical inputs are correctly serialized
    setResult(null);
    try {
      const res = await predict.mutateAsync(values);
      setResult(res);
    } catch (e: any) {
      toast({
        title: "Prediction failed",
        description: e?.message || "Unable to run heart prediction.",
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
      title="Heart"
      subtitle="Cardiac screening • submit standard risk features for a model-based signal."
    >
      <div className="space-y-6">
        <PageHeader
          eyebrow="Heart disease prediction"
          title="Cardiac risk signal"
          description="Enter features used by classic heart disease datasets. Output includes result, confidence, model, and version."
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
                  <HeartPulse className="h-5 w-5 text-accent" />
                  Clinical inputs
                </span>
              }
              subtitle="Values only — no patient identifiers or storage in the UI."
              footer={
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Numeric fields are coerced and validated.
                </div>
              }
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {(
                      [
                        ["age", "Age", "1"],
                        ["sex", "Sex (0/1)", "1"],
                        ["cp", "Chest pain type (cp)", "1"],
                        ["trestbps", "Resting BP (trestbps)", "1"],
                        ["chol", "Cholesterol (chol)", "1"],
                        ["fbs", "Fasting blood sugar (fbs)", "1"],
                        ["restecg", "Rest ECG (restecg)", "1"],
                        ["thalach", "Max heart rate (thalach)", "1"],
                        ["exang", "Exercise angina (exang)", "1"],
                        ["oldpeak", "Oldpeak", "0.1"],
                        ["slope", "Slope", "1"],
                        ["ca", "CA", "1"],
                        ["thal", "Thal", "1"],
                      ] as const
                    ).map(([key, label, step]) => (
                      <div key={key} className={key === "thal" ? "md:col-span-2" : ""}>
                        <label className="text-xs font-semibold text-muted-foreground">
                          {label}
                        </label>
                        <Input
                          type="number"
                          step={step}
                          {...form.register(key)}
                          className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                          data-testid={`heart-${key}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      disabled={predict.isPending}
                      className="rounded-xl px-6 py-5 bg-gradient-to-r from-accent to-accent/80 text-white shadow-md accent-glow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
                      data-testid="heart-submit"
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
                      Endpoint: <span className="font-mono">{api.predict.heart.path}</span>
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
                <div className="rounded-xl border border-border/30 bg-secondary/30 p-4 text-sm text-muted-foreground" data-testid="heart-empty-result">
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
