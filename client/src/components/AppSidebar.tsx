import * as React from "react";
import { Link, useLocation } from "wouter";
import {
  Activity,
  Bell,
  Droplets,
  HeartPulse,
  Home,
  Layers,
  PanelLeft,
  Search,
  Stethoscope,
  BarChart3,
  History,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/ModeToggle";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function NavItem({
  href,
  icon: Icon,
  label,
  testId,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  testId: string;
}) {
  const [location] = useLocation();
  const active = location === href;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={active}
        tooltip={label}
        className={cn(
          "group w-full rounded-xl px-3 py-2.5 transition-all duration-200",
          "hover:bg-primary/10",
          active && "bg-primary/15 shadow-sm",
        )}
        data-testid={testId}
      >
        <Link href={href} className="w-full">
          <span className="flex items-center gap-3">
            <span
              className={cn(
                "grid h-8 w-8 place-items-center rounded-lg transition-all duration-200",
                active
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground group-hover:text-foreground",
              )}
              aria-hidden="true"
            >
              <Icon className="h-4 w-4" />
            </span>
            <span
              className={cn(
                "text-sm font-medium transition-colors duration-200",
                active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
              )}
            >
              {label}
            </span>
            {active && (
              <span className="ml-auto">
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                  <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
                </svg>
              </span>
            )}
          </span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function AppShell({
  children,
  title,
  subtitle,
  actions,
}: {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="app-shell min-h-screen w-full">
        <div className="relative flex min-h-screen w-full">
          <Sidebar className="border-r border-sidebar-border bg-sidebar">
            <SidebarHeader className="p-4 pb-3">
              <div className="flex items-center gap-3 px-1">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-md teal-glow">
                  <Stethoscope className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-base font-bold leading-tight text-foreground">
                    Clinica Predict
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    Multi-Disease Assessment
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="mt-4 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for diseases..."
                  className="pl-9 h-9 rounded-xl bg-secondary/60 border-border/50 text-sm placeholder:text-muted-foreground/60 focusable"
                />
              </div>
            </SidebarHeader>

            <SidebarSeparator className="opacity-50" />

            <SidebarContent className="px-3 py-3">
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-1">
                    <NavItem
                      href="/"
                      icon={Home}
                      label="Overview"
                      testId="nav-home"
                    />
                    <NavItem
                      href="/diabetes"
                      icon={Droplets}
                      label="Diabetes"
                      testId="nav-diabetes"
                    />
                    <NavItem
                      href="/heart"
                      icon={HeartPulse}
                      label="Heart Disease"
                      testId="nav-heart"
                    />
                    <NavItem
                      href="/liver"
                      icon={Activity}
                      label="Liver Disease"
                      testId="nav-liver"
                    />
                    <NavItem
                      href="/consult"
                      icon={Sparkles}
                      label="AI Consultant"
                      testId="nav-consult"
                    />
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarSeparator className="opacity-50 my-2" />

              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-1">
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        className="w-full rounded-xl px-3 py-2.5 group hover:bg-primary/10"
                      >
                        <Link href="/">
                          <span className="flex items-center gap-3">
                            <span className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground group-hover:text-foreground">
                              <BarChart3 className="h-4 w-4" />
                            </span>
                            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                              Risk Statistics
                            </span>
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        className="w-full rounded-xl px-3 py-2.5 group hover:bg-primary/10"
                      >
                        <Link href="/">
                          <span className="flex items-center gap-3">
                            <span className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground group-hover:text-foreground">
                              <History className="h-4 w-4" />
                            </span>
                            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                              Predict History
                            </span>
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="p-4">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-secondary/40 px-3 py-2.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <PanelLeft className="h-4 w-4" />
                  <span className="font-medium">Clinical Mode</span>
                </div>
                <ModeToggle />
              </div>
            </SidebarFooter>
          </Sidebar>

          <SidebarInset className="relative">
            <div className="grain relative">
              <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="flex items-center justify-between gap-4 h-16">
                    <div className="flex items-center gap-3">
                      <SidebarTrigger className="focusable rounded-lg h-9 w-9" data-testid="sidebar-trigger" />
                      <div className="min-w-0">
                        {title ? (
                          <div className="truncate text-lg font-semibold leading-tight">{title}</div>
                        ) : (
                          <div className="truncate text-lg font-semibold leading-tight">
                            <span className="headline-shine">Clinical Dashboard</span>
                          </div>
                        )}
                        {subtitle && (
                          <div className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {actions}
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg border border-border/50 bg-secondary/30 hover:bg-secondary/50">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg border border-border/50 bg-secondary/30 hover:bg-secondary/50">
                        <Layers className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/60 to-accent/60 grid place-items-center text-xs font-bold text-white shadow-md">
                        U
                      </div>
                    </div>
                  </div>
                </div>
              </header>

              <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
                <div className="animate-float-in">{children}</div>
              </main>
            </div>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
