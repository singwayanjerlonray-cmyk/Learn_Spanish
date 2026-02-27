import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Components & Pages
import { MobileLayout } from "@/components/MobileLayout";
import { Home } from "@/pages/Home";
import { Lesson } from "@/pages/Lesson";
import { Quiz } from "@/pages/Quiz";
import { Result } from "@/pages/Result";
import { B1 } from "@/pages/B1";
import { B1Detail } from "@/pages/B1Detail";
import { Settings } from "@/pages/Settings";

function Router() {
  return (
    <MobileLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/lesson" component={Lesson} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/result" component={Result} />
        <Route path="/b1" component={B1} />
        <Route path="/b1/:id" component={B1Detail} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </MobileLayout>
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
