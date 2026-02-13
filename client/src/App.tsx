import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Diabetes from "@/pages/Diabetes";
import Heart from "@/pages/Heart";
import Liver from "@/pages/Liver";
import Consult from "@/pages/Consult";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/diabetes" component={Diabetes} />
      <Route path="/heart" component={Heart} />
      <Route path="/liver" component={Liver} />
      <Route path="/consult" component={Consult} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
