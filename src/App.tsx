import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Workshop from "./pages/Workshop";
import AIStarterKit from "./pages/AIStarterKit";
import AskCoach from "./pages/AskCoach";
import Training from "./pages/Training";
import NotFound from "./pages/NotFound";
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminWorkshops from "./pages/admin/AdminWorkshops";
import AdminMaterials from "./pages/admin/AdminMaterials";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminContent from "./pages/admin/AdminContent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/workshop/:slug" element={<Workshop />} />
            <Route path="/ai-starter-kit" element={<AIStarterKit />} />
            <Route path="/ask-coach" element={<AskCoach />} />
            <Route path="/training/:slug" element={<Training />} />

            {/* Admin routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="workshops" element={<AdminWorkshops />} />
              <Route path="workshops/:workshopId/materials" element={<AdminMaterials />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="content" element={<AdminContent />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
