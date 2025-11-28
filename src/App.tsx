import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DNAStructure from "./pages/DNAStructure";
import BasePairs from "./pages/BasePairs";
import Chromosomes from "./pages/Chromosomes";
import Processes from "./pages/Processes";
import ProcessDetail from "./pages/ProcessDetail";
import Diseases from "./pages/Diseases";
import ChromosomeExplorer from "./pages/ChromosomeExplorer";
import GamePage from "./pages/GamePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dna-structure" element={<DNAStructure />} />
          <Route path="/dna-structure/base-pairs" element={<BasePairs />} />
          <Route path="/chromosomes" element={<Chromosomes />} />
          <Route path="/chromosomes/explorer" element={<ChromosomeExplorer />} />
          <Route path="/processes" element={<Processes />} />
          <Route path="/processes/:processId" element={<ProcessDetail />} />
          <Route path="/diseases" element={<Diseases />} />
          <Route path="/game" element={<GamePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
