import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { QuoteModal } from "./components/QuoteModal";
import { ToastContainer } from "./components/ToastContainer";

// Customer Pages
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { FaqsPage } from "./pages/FaqsPage";
import { ContactPage } from "./pages/ContactPage";
import { QuotePage } from "./pages/QuotePage";

// Admin Pages
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminOverview } from "./pages/admin/AdminOverview";
import { AdminHomeCMS } from "./pages/admin/AdminHomeCMS";
import { AdminAboutCMS } from "./pages/admin/AdminAboutCMS";
import { AdminServices } from "./pages/admin/AdminServices";
import { AdminProjects } from "./pages/admin/AdminProjects";
import { AdminLeads } from "./pages/admin/AdminLeads";
import { AdminMedia } from "./pages/admin/AdminMedia";
import { AdminTestimonials } from "./pages/admin/AdminTestimonials";
import { AdminTeam } from "./pages/admin/AdminTeam";
import { AdminFaqs } from "./pages/admin/AdminFaqs";
import { AdminSettings } from "./pages/admin/AdminSettings";
import { AdminSEO } from "./pages/admin/AdminSEO";
import { AdminProfile } from "./pages/admin/AdminProfile";

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
};

// Customer Layout Wrapper
const CustomerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <QuoteModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <ToastContainer />

        <Routes>
          {/* Customer Facing Pages */}
          <Route
            path="/"
            element={
              <CustomerLayout>
                <HomePage />
              </CustomerLayout>
            }
          />
          <Route
            path="/about"
            element={
              <CustomerLayout>
                <AboutPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/services"
            element={
              <CustomerLayout>
                <ServicesPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/services/:slug"
            element={
              <CustomerLayout>
                <ServiceDetailPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/projects"
            element={
              <CustomerLayout>
                <ProjectsPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/faqs"
            element={
              <CustomerLayout>
                <FaqsPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <CustomerLayout>
                <ContactPage />
              </CustomerLayout>
            }
          />
          <Route
            path="/quote"
            element={
              <CustomerLayout>
                <QuotePage />
              </CustomerLayout>
            }
          />

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Portal */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="home-cms" element={<AdminHomeCMS />} />
            <Route path="about-cms" element={<AdminAboutCMS />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="team" element={<AdminTeam />} />
            <Route path="faqs" element={<AdminFaqs />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="seo" element={<AdminSEO />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>

          {/* 404 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
