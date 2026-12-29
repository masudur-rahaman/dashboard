import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "./components/ui/tooltips";
import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";

import Index from "./pages/Index";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

import "./App.css";
import DashboardLayout from "./layout/DashboardLayout";

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<DashboardLayout />}>
              <Route index element={<Index />} />
              <Route
                path="users"
                element={<PlaceholderPage pageName="Users" />}
              />
              <Route
                path="agencies"
                element={<PlaceholderPage pageName="Agencies" />}
              />
              <Route
                path="coin-management"
                element={<PlaceholderPage pageName="Coin Management" />}
              />
              <Route
                path="live-streams"
                element={<PlaceholderPage pageName="Live Streams" />}
              />
              <Route
                path="transaction-history"
                element={<PlaceholderPage pageName="Transaction History" />}
              />
              <Route
                path="pk-masters"
                element={<PlaceholderPage pageName="PK Masters" />}
              />
              <Route
                path="kyc-centre"
                element={<PlaceholderPage pageName="KYC Centre" />}
              />
              <Route
                path="moderation"
                element={<PlaceholderPage pageName="Moderation" />}
              />
              <Route
                path="analytics"
                element={<PlaceholderPage pageName="Analytics" />}
              />
              <Route
                path="gifts-assets"
                element={<PlaceholderPage pageName="Gifts & Assets" />}
              />
              <Route
                path="settings"
                element={<PlaceholderPage pageName="Settings" />}
              />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;