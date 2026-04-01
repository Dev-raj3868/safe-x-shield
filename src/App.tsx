import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import DashboardLayout from "./components/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import MessageScanner from "./pages/dashboard/MessageScanner";
import LinkScanner from "./pages/dashboard/LinkScanner";
import ScreenshotAnalyzer from "./pages/dashboard/ScreenshotAnalyzer";
import ScanHistory from "./pages/dashboard/ScanHistory";
import ReportScam from "./pages/dashboard/ReportScam";
import SettingsPage from "./pages/dashboard/SettingsPage";
import PurchasePro from "./pages/dashboard/PurchasePro";
import NotFound from "./pages/NotFound";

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
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<Overview />} />
              <Route path="message" element={<MessageScanner />} />
              <Route path="link" element={<LinkScanner />} />
              <Route path="screenshot" element={<ScreenshotAnalyzer />} />
              <Route path="history" element={<ScanHistory />} />
              <Route path="report" element={<ReportScam />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="upgrade" element={<PurchasePro />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
