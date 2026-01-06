import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PersonalizeFeed from "./pages/PersonalizeFeed";
import Community from "./pages/Community";
import CategoryPage from "./pages/CategoryPage";
import UpdatePage from "./pages/UpdatePage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";

import { ThemeProvider } from "@/components/theme/ThemeProvider";

import LatestFeed from "./pages/LatestFeed";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/personalize" element={<PersonalizeFeed />} />
            <Route path="/community" element={<Community />} />
            <Route path="/latest" element={<LatestFeed />} />
            <Route path="/windows-11-updates" element={<CategoryPage categoryId="windows11" />} />
            <Route path="/edge-updates" element={<CategoryPage categoryId="edge" />} />
            <Route path="/office-365-updates" element={<CategoryPage categoryId="office365" />} />
            <Route path="/outlook-updates" element={<CategoryPage categoryId="outlook" />} />
            <Route path="/security-updates" element={<CategoryPage categoryId="security" />} />
            <Route path="/update/:id" element={<UpdatePage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfUse />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
