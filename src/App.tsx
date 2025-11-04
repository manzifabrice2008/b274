import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import Index from "./pages/Index";
import Hotels from "./pages/Hotels";
import Restaurants from "./pages/Restaurants";
import Apartments from "./pages/Apartments";
import Hospitals from "./pages/Hospitals";
import Bars from "./pages/Bars";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import ManagerDashboard from "./pages/ManagerDashboard";
import SearchResults from "./pages/SearchResults";
import RegionPage from "./pages/RegionPage";
import HotelDetail from "./pages/HotelDetail";
import RestaurantDetail from "./pages/RestaurantDetail";
import ApartmentDetail from "./pages/ApartmentDetail";
import HospitalDetail from "./pages/HospitalDetail";
import BarDetail from "./pages/BarDetail";
import NotFound from "./pages/NotFound";
import AdminManage from "./pages/AdminManage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="rwanda-booking-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/apartments" element={<Apartments />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/bars" element={<Bars />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/manage" element={<AdminManage />} />
            <Route path="/manager-dashboard" element={<ManagerDashboard />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/region/:regionName" element={<RegionPage />} />
            <Route path="/hotels/:id" element={<HotelDetail />} />
            <Route path="/restaurants/:id" element={<RestaurantDetail />} />
            <Route path="/apartments/:id" element={<ApartmentDetail />} />
            <Route path="/hospitals/:id" element={<HospitalDetail />} />
            <Route path="/bars/:id" element={<BarDetail />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
