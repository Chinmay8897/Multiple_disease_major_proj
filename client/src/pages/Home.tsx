import * as React from "react";
import { AppShell } from "@/components/AppSidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Stethoscope,
  MessageCircle,
  Brain,
  Sparkles,
  TrendingUp,
  Search,
  BarChart3,
  Heart,
  Droplets,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MedicalChatbot } from "@/components/MedicalChatbot";
import { DiseaseConsultant } from "@/components/DiseaseConsultant";

/* ─── Feature Card ─── */
function FeatureCard({
  title,
  body,
  icon: Icon,
  href,
  cta,
  iconBg,
  iconColor,
  delay = "",
  onClick,
}: {
  title: string;
  body: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  cta: string;
  iconBg: string;
  iconColor: string;
  delay?: string;
  onClick?: () => void;
}) {
  return (
    <Card className={cn("glass-card rounded-2xl p-5 group", delay)}>
      <div className="flex items-start gap-4">
        <div className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", iconBg)}>
          <Icon className={cn("h-5 w-5", iconColor)} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">{body}</p>
          {onClick ? (
            <Button
              variant="ghost"
              size="sm"
              className="mt-3 -ml-2 h-8 rounded-lg text-primary hover:text-primary hover:bg-primary/10 transition-all gap-1 text-sm font-medium"
              onClick={onClick}
            >
              {cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Button>
          ) : (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="mt-3 -ml-2 h-8 rounded-lg text-primary hover:text-primary hover:bg-primary/10 transition-all gap-1 text-sm font-medium"
            >
              <Link href={href}>
                {cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

/* ─── Stat Card (right sidebar style) ─── */
function QuickAction({
  title,
  subtitle,
  icon: Icon,
  cta,
  href,
  iconBg,
  iconColor,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  cta: string;
  href: string;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <Card className="glass-card rounded-2xl p-4 group cursor-pointer">
      <Link href={href} className="block">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("grid h-10 w-10 place-items-center rounded-xl", iconBg)}>
              <Icon className={cn("h-5 w-5", iconColor)} />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">{title}</div>
              <div className="text-xs text-muted-foreground">{subtitle}</div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-3 w-full rounded-lg border-primary/30 text-primary hover:bg-primary/10 hover:text-primary text-xs h-8"
        >
          {cta}
        </Button>
      </Link>
    </Card>
  );
}

/* ─── Mini donut chart (CSS-based) ─── */
function DonutSegment({ percent, color, label }: { percent: number; color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-3 w-3 rounded-full", color)} />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-semibold text-foreground ml-auto">{percent}%</span>
    </div>
  );
}

export default function Home() {
  return (
    <AppShell>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* ─── MAIN COLUMN ─── */}
        <div className="xl:col-span-3 space-y-6">
          {/* ─── Hero Section ─── */}
          <section className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-card via-card/95 to-primary/5 p-8 shadow-lg">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-accent/8 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-medium text-primary mb-2">
                Welcome to the <span className="font-semibold">Clinical Dashboard</span>
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight max-w-2xl">
                <span className="headline-shine">AI-Driven Early Detection of Diseases Made Easy</span>
              </h1>
              <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed">
                Predict over 200 diseases with advanced AI models in minutes.
                Evidence-based risk screening powered by gradient boosting and ensemble methods.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <Button
                  asChild
                  className="rounded-xl px-6 py-5 bg-accent hover:bg-accent/90 text-white shadow-md accent-glow transition-all"
                >
                  <Link href="/diabetes">
                    Get Started
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="rounded-xl px-6 py-5 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary transition-all"
                  onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 mt-6">
                <Badge variant="secondary" className="rounded-full px-3 py-1.5 bg-primary/10 border-primary/20 text-primary text-xs font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
                  HIPAA Compliant
                </Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1.5 bg-emerald-500/10 border-emerald-500/20 text-emerald-400 text-xs font-medium">
                  <Activity className="h-3.5 w-3.5 mr-1.5" />
                  Real-Time Analysis
                </Badge>
              </div>
            </div>
          </section>

          {/* ─── Feature Cards Row ─── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FeatureCard
              title="Symptom Checker"
              body="Chat with our AI to check symptoms and discover your health status."
              icon={MessageCircle}
              href="/consult"
              cta="Ask AI Assistant"
              iconBg="bg-primary/15"
              iconColor="text-primary"
              delay="animate-float-in"
              onClick={() => document.getElementById("ai-consultant")?.scrollIntoView({ behavior: "smooth" })}
            />
            <FeatureCard
              title="Early Risk Assessment"
              body="Predict likelihood of over 200 diseases, from diabetes to rare conditions."
              icon={TrendingUp}
              href="/heart"
              cta="Start Assessment"
              iconBg="bg-accent/15"
              iconColor="text-accent"
              delay="animate-float-in-delay"
            />
            <FeatureCard
              title="Disease Insights"
              body="Explore AI-powered insights and statistics on various diseases."
              icon={Brain}
              href="/liver"
              cta="Explore Insights"
              iconBg="bg-emerald-500/15"
              iconColor="text-emerald-400"
              delay="animate-float-in-delay-2"
            />
          </div>

          {/* ─── Dashboard Insights + Top Diseases ─── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Dashboard Insights Chart */}
            <Card className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-5">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="text-base font-semibold">Dashboard Insights</h3>
              </div>

              {/* Simulated chart area */}
              <div className="relative h-40 rounded-xl bg-secondary/30 border border-border/30 p-4 overflow-hidden">
                {/* Grid lines */}
                <div className="absolute inset-4 flex flex-col justify-between pointer-events-none">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="border-t border-border/20 w-full" />
                  ))}
                </div>
                {/* Line chart simulation */}
                <svg className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]" viewBox="0 0 200 100" preserveAspectRatio="none">
                  <polyline
                    points="0,60 30,55 60,40 90,50 120,25 150,20 180,15 200,10"
                    fill="none"
                    stroke="hsl(174, 72%, 46%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="0,70 30,65 60,60 90,55 120,45 150,40 180,30 200,25"
                    fill="none"
                    stroke="hsl(340, 82%, 52%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="4 3"
                  />
                </svg>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="text-xs text-muted-foreground">Week Hits</span>
                  <span className="stat-number text-lg text-foreground ml-1">92%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="text-xs text-muted-foreground">Recall</span>
                  <span className="stat-number text-lg text-foreground ml-1">90%</span>
                </div>
              </div>
            </Card>

            {/* Top Predicted Diseases */}
            <Card className="glass-card rounded-2xl p-5">
              <h3 className="text-base font-semibold mb-5">Top Predicted Diseases</h3>

              {/* Donut chart simulation */}
              <div className="flex items-center gap-6">
                <div className="relative h-32 w-32 shrink-0">
                  <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(174, 72%, 46%)" strokeWidth="4" strokeDasharray="30.8 57.2" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(340, 82%, 52%)" strokeWidth="4" strokeDasharray="30.8 57.2" strokeDashoffset="-30.8" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(174, 72%, 56%)" strokeWidth="4" strokeDasharray="25.5 62.5" strokeDashoffset="-61.6" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-accent/60" />
                  </div>
                </div>

                <div className="space-y-3 flex-1">
                  <DonutSegment percent={33} color="bg-emerald-400" label="Hypertension" />
                  <DonutSegment percent={35} color="bg-accent" label="Type 2 Diabetes" />
                  <DonutSegment percent={29} color="bg-primary" label="Liver Disease" />
                </div>
              </div>
            </Card>
          </div>

          {/* ─── How It Works ─── */}
          <Card className="glass-card rounded-2xl p-6" id="how-it-works">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold">How It Works</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: MessageCircle,
                  title: "Chat",
                  desc: "Describe your symptoms to our AI Assistant.",
                  color: "text-primary",
                  bg: "bg-primary/10",
                },
                {
                  icon: Search,
                  title: "Analyze",
                  desc: "Our models evaluate your medical profile.",
                  color: "text-accent",
                  bg: "bg-accent/10",
                },
                {
                  icon: Zap,
                  title: "Advise",
                  desc: "Receive personalized health guidance instantly.",
                  color: "text-emerald-400",
                  bg: "bg-emerald-500/10",
                },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30 border border-border/30">
                  <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", step.bg)}>
                    <step.icon className={cn("h-5 w-5", step.color)} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{step.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* ─── AI Disease Consultant ─── */}
          <DiseaseConsultant compact />
        </div>

        {/* ─── RIGHT SIDEBAR ─── */}
        <div className="space-y-4">
          <QuickAction
            title="Symptom Checker"
            subtitle="Ask about symptoms & risk"
            icon={Stethoscope}
            cta="Check Symptoms"
            href="/consult"
            iconBg="bg-primary/15"
            iconColor="text-primary"
          />
          <QuickAction
            title="All Diseases"
            subtitle="Explore diseases for heart, liver..."
            icon={Droplets}
            cta="Browse Diseases"
            href="/heart"
            iconBg="bg-accent/15"
            iconColor="text-accent"
          />
          <QuickAction
            title="Risk Statistics"
            subtitle="Detailed risk report trends"
            icon={BarChart3}
            cta="View Statistics"
            href="/liver"
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-400"
          />

          {/* Dashboard Insights */}
          <Card className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4">Dashboard Insights</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15">
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-foreground">Accuracy</div>
                    <div className="text-[10px] text-muted-foreground">4 epochs</div>
                  </div>
                </div>
                <span className="stat-number text-2xl text-foreground">92<span className="text-sm text-muted-foreground">%</span></span>
              </div>
              <Progress value={92} className="h-1.5" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15">
                    <Activity className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-foreground">Recall</div>
                    <div className="text-[10px] text-muted-foreground">4 epochs</div>
                  </div>
                </div>
                <span className="stat-number text-2xl text-foreground">90<span className="text-sm text-muted-foreground">%</span></span>
              </div>
              <Progress value={90} className="h-1.5" />
            </div>
          </Card>

          {/* News & Updates */}
          <Card className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-3">News & Updates</h3>
            <div className="space-y-3">
              <div className="flex gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer">
                <div className="h-12 w-12 shrink-0 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 grid place-items-center">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold line-clamp-2">The Role of AI in Predicting Diabetes</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">April Labs, Testing</div>
                </div>
              </div>
              <div className="flex gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer">
                <div className="h-12 w-12 shrink-0 rounded-lg bg-gradient-to-br from-accent/20 to-emerald-500/20 grid place-items-center">
                  <Heart className="h-5 w-5 text-accent" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold line-clamp-2">Understanding Cardiac Risk Factors</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Open Lab Statistics</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <MedicalChatbot />
    </AppShell>
  );
}
