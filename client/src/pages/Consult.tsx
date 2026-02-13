import { AppShell } from "@/components/AppSidebar";
import { DiseaseConsultant } from "@/components/DiseaseConsultant";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Shield, Clock, Sparkles } from "lucide-react";
import { MedicalChatbot } from "@/components/MedicalChatbot";

export default function Consult() {
  return (
    <AppShell
      title="AI Disease Consultant"
      subtitle="Describe your symptoms and receive AI-powered medical guidance"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: Brain,
              title: "AI-Powered Analysis",
              desc: "Advanced Gemini AI analyzes your symptoms",
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              icon: Shield,
              title: "Private & Secure",
              desc: "Your health data stays confidential",
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
            },
            {
              icon: Clock,
              title: "Instant Results",
              desc: "Get comprehensive guidance in seconds",
              color: "text-accent",
              bg: "bg-accent/10",
            },
          ].map((item, i) => (
            <Card key={i} className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-xl ${item.bg}`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <div className="text-sm font-semibold">{item.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.desc}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Main consultant */}
        <DiseaseConsultant />

        {/* Tips for better results */}
        <Card className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">Tips for Better Results</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Describe when symptoms started and how they've changed",
              "Mention any medications you're currently taking",
              "Include relevant medical history or family conditions",
              "Note the severity and frequency of each symptom",
            ].map((tip, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-xs text-muted-foreground"
              >
                <Badge
                  variant="secondary"
                  className="h-5 w-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center p-0"
                >
                  {i + 1}
                </Badge>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <MedicalChatbot />
    </AppShell>
  );
}
