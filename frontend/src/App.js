import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import { ThemeProvider } from "@/lib/theme";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function AppShell() {
  const loc = useLocation();
  const isAdmin = loc.pathname.startsWith("/admin");
  return (
    <>
      <ScrollToTop />
      {!isAdmin && <CustomCursor />}
      <ScrollProgress />
      <PageTransition>
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<><Home /><FloatingActions /></>} />
          <Route path="/contact" element={<><Contact /><FloatingActions /></>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </PageTransition>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <BrowserRouter>
          <SmoothScroll>
            <AppShell />
          </SmoothScroll>
          <Toaster theme="dark" position="bottom-right" richColors />
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}
