import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from "@/lib/store";
import Index from "./pages/Index";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import NewProject from "./pages/NewProject";
import AnalysisScreen from "./pages/AnalysisScreen";
import PredictionResults from "./pages/PredictionResults";
import RiskMitigation from "./pages/RiskMitigation";
import ProjectView from "./pages/ProjectView";
import FeedbackPage from "./pages/FeedbackPage";
import ProjectsPage from "./pages/ProjectsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/new-project" element={<ProtectedRoute><NewProject /></ProtectedRoute>} />
          <Route path="/analysis/:projectId" element={<ProtectedRoute><AnalysisScreen /></ProtectedRoute>} />
          <Route path="/results/:projectId" element={<ProtectedRoute><PredictionResults /></ProtectedRoute>} />
          <Route path="/risk-mitigation/:projectId" element={<ProtectedRoute><RiskMitigation /></ProtectedRoute>} />
          <Route path="/project/:projectId" element={<ProtectedRoute><ProjectView /></ProtectedRoute>} />
          <Route path="/feedback/:projectId" element={<ProtectedRoute><FeedbackPage /></ProtectedRoute>} />
          <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
