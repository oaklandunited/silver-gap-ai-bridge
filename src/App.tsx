import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { ScrollManager } from "@/components/ScrollManager";
import { startMetaPixel, trackMetaPageView } from "@/lib/metaPixel";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Workshop from "./pages/Workshop";
import AIStarterKit from "./pages/AIStarterKit";
import AskCoach from "./pages/AskCoach";
import Training from "./pages/Training";
import AISkillsCheck from "./pages/AISkillsCheck";
import PromptBuilder from "./pages/PromptBuilder";
import Privacy from "./pages/Privacy";
import OAuthConsent from "./pages/OAuthConsent";
import NotFound from "./pages/NotFound";
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminWorkshops from "./pages/admin/AdminWorkshops";
import AdminMaterials from "./pages/admin/AdminMaterials";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminContent from "./pages/admin/AdminContent";
import AdminSuper from "./pages/admin/AdminSuper";
import { useSiteSettings } from "@/lib/siteSettings";
import { useBranding } from "@/lib/branding";
import { applyTheme, themeFallbacks as themeDefaults, type ThemeSettings } from "@/lib/theme";
import { LogoChoiceProvider } from "@/lib/logoChoice";
import { LogoReviewDock } from "@/components/LogoReviewDock";

const queryClient = new QueryClient();

const APP_CONTENT_ID = "app-content";

function MetaPixelTracker() {
  const { pathname } = useLocation();
  useEffect(() => startMetaPixel(() => window.location.pathname), []);
  useEffect(() => {
    void trackMetaPageView(pathname);
  }, [pathname]);
  return null;
}

/** Applies the owner's saved colours, fonts and site name to the live page. */
function SiteIdentity() {
  const theme = useSiteSettings<ThemeSettings>("theme", themeDefaults);
  const { siteName } = useBranding();

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.title = `${siteName} — AI Training for Experienced Professionals`;
  }, [siteName]);

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <LogoChoiceProvider>
          <ScrollManager />
          <MetaPixelTracker />
          <SiteIdentity />
          <div id={APP_CONTENT_ID}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/workshop/:slug" element={<Workshop />} />
              <Route path="/ai-starter-kit" element={<AIStarterKit />} />
              <Route path="/ask-coach" element={<AskCoach />} />
              <Route path="/training/:slug" element={<Training />} />
              <Route path="/ai-skills-check" element={<AISkillsCheck />} />
              <Route path="/prompt-builder" element={<PromptBuilder />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />

              {/* Admin routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminOverview />} />
                <Route path="workshops" element={<AdminWorkshops />} />
                <Route path="workshops/:workshopId/materials" element={<AdminMaterials />} />
                <Route path="students" element={<AdminStudents />} />
                <Route path="messages" element={<AdminMessages />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="super" element={<AdminSuper />} />
              </Route>

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <CookieConsentBanner appContentId={APP_CONTENT_ID} />
          <LogoReviewDock />
          </LogoChoiceProvider>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
