import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MusicPlayer } from "@/components/MusicPlayer";
import NotFound from "@/pages/not-found";
import BirthdayPage from "@/pages/BirthdayPage";
import RopePullGame from "@/pages/RopePullGame";
import BalloonPopGame from "@/pages/BalloonPopGame";
import GiftUnwrapGame from "@/pages/GiftUnwrapGame";
import CakeCutGame from "@/pages/CakeCutGame";
import FireworksGame from "@/pages/FireworksGame";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BirthdayPage} />
      <Route path="/game1" component={RopePullGame} />
      <Route path="/game2" component={BalloonPopGame} />
      <Route path="/game3" component={GiftUnwrapGame} />
      <Route path="/game4" component={CakeCutGame} />
      <Route path="/game5" component={FireworksGame} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <MusicPlayer />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
