import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppShell } from "@/components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import JobsPage from "./pages/JobsPage";
import LogbookPage from "./pages/LogbookPage";
import BriefingPage from "./pages/BriefingPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import ChecklistPage from "./pages/ChecklistPage";
import WeatherPage from "./pages/WeatherPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/logbook" element={<LogbookPage />} />
            <Route path="/briefing" element={<BriefingPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/checklist" element={<ChecklistPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
