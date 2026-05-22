import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import QuizConfig from "@/pages/quiz-config";
import QuizPlay from "@/pages/quiz-play";
import QuizResults from "@/pages/quiz-results";
import Dashboard from "@/pages/dashboard";
import Browse from "@/pages/browse";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/quiz" component={QuizConfig} />
      <Route path="/quiz/play" component={QuizPlay} />
      <Route path="/quiz/results" component={QuizResults} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/questions" component={Browse} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
