import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Gateway from "@/pages/Gateway";
import KnowledgeUniverse from "@/pages/KnowledgeUniverse";
import HumanBehavior from "@/pages/HumanBehavior";
import AnalogyEngine from "@/pages/AnalogyEngine";
import LearningPaths from "@/pages/LearningPaths";
import LearningPathDetail from "@/pages/LearningPathDetail";
import CuriosityMode from "@/pages/CuriosityMode";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Gateway} />
      <Route path="/universe" component={KnowledgeUniverse} />
      <Route path="/behavior" component={HumanBehavior} />
      <Route path="/analogies" component={AnalogyEngine} />
      <Route path="/learning" component={LearningPaths} />
      <Route path="/learning/:id" component={LearningPathDetail} />
      <Route path="/curiosity" component={CuriosityMode} />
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
