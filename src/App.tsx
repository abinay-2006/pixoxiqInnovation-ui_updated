import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import ServiceDetail from "./pages/ServiceDetail";
import CareersPage from "./pages/Careers";
import NotFound from "./pages/NotFound";
import VisitingCard from "./pages/VisitingCard";
import NewsletterPage from "./pages/Newsletter";
import { lazy, Suspense } from "react";
import ChatWidget from "./components/chat/ChatWidget";
import CookieConsent from "./components/CookieConsent";
import { AuthProvider } from "./context/AuthContext";
import { LoginPage, RegisterPage } from "./pages/Auth";

const AssistantPage = lazy(() => import("./pages/Assistant"));
const AboutPreviewPage = lazy(() => import("./pages/AboutPreview"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/about-preview" element={<Suspense fallback={null}><AboutPreviewPage /></Suspense>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/visiting-card" element={<VisitingCard />} />
          <Route path="/visiting-card/:slug" element={<VisitingCard />} />
          <Route
            path="/assistant"
            element={
              <Suspense fallback={<div className="min-h-screen bg-background" />}>
                <AssistantPage />
              </Suspense>
            }
          />
          <Route path="/newsletter/:action" element={<NewsletterPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatWidget />
        <CookieConsent />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
