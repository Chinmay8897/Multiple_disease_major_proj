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
import type { DiabetesPredictInput } from "@shared/routes";
import { z } from "zod";
import { Droplets, Eraser, Loader2, Sparkles } from "lucide-react";
import { usePredictDiabetes } from "@/hooks/use-predictions";

const formSchema = api.predict.diabetes.input.extend({
  pregnancies: z.coerce.number().int().min(0),
  glucose: z.coerce.number().int().min(0),
  bloodPressure: z.coerce.number().int().min(0),
  skinThickness: z.coerce.number().int().min(0),
  insulin: z.coerce.number().int().min(0),
  bmi: z.coerce.number().min(0),
  diabetesPedigreeFunction: z.coerce.number().min(0),
  age: z.coerce.number().int().min(0),
});

export default function DiabetesPage() {
  const { toast } = useToast();
  const predict = usePredictDiabetes();
  const [result, setResult] = React.useState<z.infer<typeof api.predict.diabetes.responses[200]> | null>(
    null,
  );

  const form = useForm<DiabetesPredictInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pregnancies: 2,
      glucose: 120,
      bloodPressure: 70,
      skinThickness: 20,
      insulin: 80,
      bmi: 28.1,
      diabetesPedigreeFunction: 0.45,
      age: 35,
    },
    mode: "onBlur",
  });

  const onSubmit = async (values: DiabetesPredictInput) => {
    // TESTING NOTE: Mock this mutation in frontend tests to verify UI states
    setResult(null);
    try {
      const res = await predict.mutateAsync(values);
      setResult(res);
    } catch (e: any) {
      toast({
        title: "Prediction failed",
        description: e?.message || "Unable to run diabetes prediction.",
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
      title="Diabetes"
      subtitle="Metabolic screening • enter standard markers and run a model prediction."
    >
      <div className="space-y-6">
        <PageHeader
          eyebrow="Diabetes prediction"
          title="Metabolic risk signal"
          description="Provide common clinical measurements. The service returns a classification and a confidence score (0–1)."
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
                  <Droplets className="h-5 w-5 text-primary" />
                  Clinical inputs
                </span>
              }
              subtitle="No identifiers. Values are used only for this prediction request."
              footer={
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  All fields validated via shared Zod schemas.
                </div>
              }
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Pregnancies
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("pregnancies")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-pregnancies"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Glucose
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("glucose")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-glucose"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Blood pressure
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("bloodPressure")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-bloodPressure"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Skin thickness
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("skinThickness")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-skinThickness"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Insulin
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("insulin")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-insulin"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        BMI
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        {...form.register("bmi")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-bmi"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Diabetes pedigree function
                      </label>
                      <Input
                        type="number"
                        step="0.01"
                        {...form.register("diabetesPedigreeFunction")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-dpf"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-muted-foreground">
                        Age
                      </label>
                      <Input
                        type="number"
                        step="1"
                        {...form.register("age")}
                        className="mt-2 rounded-xl bg-secondary/40 border border-border/50 focusable h-10"
                        data-testid="diabetes-age"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      disabled={predict.isPending}
                      className="rounded-xl px-6 py-5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-md teal-glow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
                      data-testid="diabetes-submit"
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
                      Endpoint: <span className="font-mono">{api.predict.diabetes.path}</span>
                    </div>
                  </div>
                </form>
              </Form>
            </ClinicalFormShell>
          </div>

          <div className="lg:col-span-2">
            {predict.isPending ? (
              <ClinicalFormShell
                title="Result"
                subtitle="Computing classification and confidence…"
                className="h-full"
              >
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
              <ClinicalFormShell
                title="Result"
                subtitle="Run a prediction to view output here."
                className="h-full"
              >
                <div className="rounded-xl border border-border/30 bg-secondary/30 p-4 text-sm text-muted-foreground" data-testid="diabetes-empty-result">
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
