import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { PreviewBanner } from "@/components/site/PreviewBanner";
import { Layout } from "@/components/site/Layout";
import Index from "./pages/Index.tsx";
const About = lazy(() => import("./pages/About.tsx"));
const Services = lazy(() => import("./pages/Services.tsx"));
const Portfolio = lazy(() => import("./pages/Portfolio.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const Studio = lazy(() => import("./pages/Studio.tsx"));
const StudioBook = lazy(() => import("./pages/StudioBook.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
      <Toaster />
      <PreviewBanner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
          </Route>
          {/* Interactive Website Studio: separate, standalone page (staging) */}
          <Route path="/studio" element={<Suspense fallback={null}><Studio /></Suspense>} />
        <Route path="/studio/book" element={<Suspense fallback={null}><StudioBook /></Suspense>} />
          {/* Retired pages (old VA kiosk + testimonials) send visitors home. */}
          <Route path="/kiosk" element={<Navigate to="/" replace />} />
          <Route path="/testimonials" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  </QueryClientProvider>
);

export default App;
