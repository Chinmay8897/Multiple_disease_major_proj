import * as React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Loader2,
  Send,
  FileText,
  ClipboardList,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

function formatResponse(text: string) {
  return text
    .replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="text-foreground font-semibold">$1</strong>',
    )
    .replace(
      /^\* (.+)$/gm,
      '<span class="flex items-start gap-2 ml-1"><span class="text-primary mt-1">•</span><span>$1</span></span>',
    )
    .replace(/\n/g, "<br />");
}

export function DiseaseConsultant({ compact = false }: { compact?: boolean }) {
  const [description, setDescription] = React.useState("");
  const [response, setResponse] = React.useState("");

  const consultMutation = useMutation({
    mutationFn: async (desc: string) => {
      const res = await apiRequest("POST", "/api/consult", {
        description: desc,
      });
      return res.json();
    },
    onSuccess: (data: { response: string }) => {
      setResponse(data.response);
    },
    onError: () => {
      setResponse(
        "Sorry, we couldn't process your request right now. Please try again later.",
      );
    },
  });

  const handleSubmit = () => {
    if (!description.trim() || consultMutation.isPending) return;
    setResponse("");
    consultMutation.mutate(description.trim());
  };

  return (
    <Card className="glass-card rounded-2xl p-6" id="ai-consultant">
      <div className="flex items-center gap-3 mb-5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
          <ClipboardList className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3
            className={
              compact ? "text-base font-semibold" : "text-lg font-semibold"
            }
          >
            AI Disease Consultant
          </h3>
          <p className="text-xs text-muted-foreground">
            Describe your symptoms for AI-powered medical guidance
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Warning banner */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl p-3 flex gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            This AI provides general health information only. It is not a
            substitute for professional medical advice, diagnosis, or treatment.
            Always seek the advice of a qualified healthcare provider.
          </p>
        </div>

        <Textarea
          placeholder={
            "Describe your symptoms, condition, or health concern in detail...\n\nExample: I have been experiencing persistent headaches, fatigue, and blurred vision for the past two weeks. I also notice my hands and feet feel numb sometimes."
          }
          value={description}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setDescription(e.target.value)
          }
          className={`${compact ? "min-h-[100px]" : "min-h-[140px]"} rounded-xl bg-secondary/40 border-border/50 text-sm resize-none placeholder:text-muted-foreground/50 focusable`}
          disabled={consultMutation.isPending}
        />

        <div className="flex items-center gap-3">
          <Button
            onClick={handleSubmit}
            disabled={!description.trim() || consultMutation.isPending}
            className="rounded-xl px-6 py-5 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white shadow-md teal-glow transition-all"
          >
            {consultMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Get Medical Guidance
              </>
            )}
          </Button>
          {(description.trim() || response) && !consultMutation.isPending && (
            <Button
              variant="ghost"
              onClick={() => {
                setDescription("");
                setResponse("");
              }}
              className="rounded-xl text-muted-foreground hover:text-foreground gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </div>

        {consultMutation.isPending && (
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
            <div className="flex items-center gap-3 text-sm text-primary">
              <Loader2 className="h-5 w-5 animate-spin" />
              <div>
                <p className="font-medium">Analyzing your symptoms...</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Our AI is reviewing your description and preparing
                  personalized guidance
                </p>
              </div>
            </div>
          </div>
        )}

        {response && !consultMutation.isPending && (
          <div className="rounded-xl bg-secondary/30 border border-border/50 p-5 space-y-3 animate-float-in">
            <div className="flex items-center gap-2 pb-3 border-b border-border/30">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  AI Medical Guidance
                </h4>
                <p className="text-[10px] text-muted-foreground">
                  Generated based on your symptom description
                </p>
              </div>
            </div>
            <div
              className="text-sm text-muted-foreground leading-relaxed [&_strong]:block [&_strong]:mt-3 [&_strong]:mb-1"
              dangerouslySetInnerHTML={{ __html: formatResponse(response) }}
            />
            <div className="mt-4 pt-3 border-t border-border/30">
              <p className="text-[10px] text-amber-500/80 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                This is AI-generated guidance. Always consult a licensed
                healthcare professional before making any medical decisions.
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
