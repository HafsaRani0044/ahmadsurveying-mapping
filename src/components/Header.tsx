import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { LanguageSelector } from "./LanguageSelector";
import {
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ChevronDown,
  Menu,
  X,
  Shield,
  Layers,
  MapPin,
  Lock,
  ArrowRight,
  Globe,
} from "lucide-react";

export const Header: React.FC = () => {
  const { settings, services, openQuoteModal, adminUser, t, language } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const secondaryPhone = settings?.secondaryPhone || "+92-3007328283";
  const email = settings?.email || "Ahmad.Geomappingsurveying@gmail.com";
  const companyName = settings?.companyName || "Ahmad GeoMapping & Surveying (Pvt Ltd)";
  const logo = settings?.logoUrl || settings?.logo || "/images/ahmlogo.jpg";
  const whatsappNumber = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "923075038592";

  // Group services by category for dropdown
  const categories = Array.from(new Set(services.map((s) => s.category)));

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Technical Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{primaryPhone}</span>
            </a>
            <a
              href={`tel:${secondaryPhone.replace(/[^0-9+]/g, "")}`}
              className="hidden md:flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{secondaryPhone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>{email}</span>
            </a>
            <div className="hidden xl:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{t.topBar.officeHours}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                language === "ur"
                  ? "السلام علیکم احمد سروے! مجھے اپنے پروجیکٹ کے سروے کے بارے میں معلومات حاصل کرنی ہیں۔"
                  : "Hello Ahmad Surveying! I would like to inquire about surveying services for my project."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-xs font-semibold transition-colors shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t.topBar.whatsappDirect}</span>
            </a>

            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-800 px-2 py-1 rounded text-xs"
              title="Admin CMS Portal"
            >
              <Lock className="w-3 h-3 text-amber-400" />
              <span>{adminUser ? t.topBar.adminDashboard : t.topBar.adminLogin}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-800 py-3"
            : "bg-slate-900 border-b border-slate-800/80 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-lg overflow-hidden border-2 border-amber-500/80 shadow-md bg-white p-0.5 flex-shrink-0 group-hover:border-amber-400 transition-colors">
              <img
                src={logo}
                alt="Ahmad GeoMapping & Surveying Logo"
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div>
              <span className="block text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                {language === "ur" ? "احمد جیو میپنگ" : "Ahmad GeoMapping"}
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-amber-400 uppercase -mt-0.5">
                {language === "ur" ? "اینڈ لینڈ سروے (پرائیویٹ لمیٹڈ)" : "& Surveying (Pvt Ltd)"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/") && location.pathname === "/"
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              {t.nav.home}
            </Link>

            <Link
              to="/about"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/about")
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              {t.nav.about}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/services")
                    ? "text-amber-400 bg-slate-800"
                    : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
                }`}
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-amber-400" : "text-slate-400"
                  }`}
                />
              </button>

              {/* Mega Dropdown Panel */}
              {servicesDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-[680px] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl p-5 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  {categories.map((cat) => {
                    const catServices = services.filter((s) => s.category === cat);
                    return (
                      <div key={cat} className="space-y-2">
                        <div className="flex items-center gap-2 pb-1 border-b border-slate-800 text-xs font-bold text-amber-400 uppercase tracking-wider">
                          <Layers className="w-3.5 h-3.5" />
                          <span>{cat}</span>
                        </div>
                        <ul className="space-y-1">
                          {catServices.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={`/services/${s.slug}`}
                                className="group flex items-start gap-2 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 group-hover:scale-125 transition-transform flex-shrink-0" />
                                <div>
                                  <div className="text-xs font-semibold text-slate-200 group-hover:text-amber-400 transition-colors">
                                    {s.title}
                                  </div>
                                  <div className="text-[11px] text-slate-400 line-clamp-1">
                                    {s.shortDescription}
                                  </div>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                  <div className="col-span-2 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {language === "ur"
                        ? "کیا آپ کو کسٹم سروے یا حجم کے آڈٹ کی ضرورت ہے؟"
                        : "Need custom surveying specifications or volume audits?"}
                    </span>
                    <Link
                      to="/services"
                      className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                    >
                      <span>{t.nav.viewAllServices}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/projects"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/projects")
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              {t.nav.projects}
            </Link>

            <Link
              to="/faqs"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/faqs")
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              {t.nav.faqs}
            </Link>

            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/contact")
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-200 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* Action CTAs & Language Switcher */}
          <div className="hidden sm:flex items-center gap-3">
            <LanguageSelector variant="navbar" />

            <button
              onClick={() => openQuoteModal()}
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-slate-950 uppercase tracking-wider transition-all duration-200 bg-amber-400 rounded-lg hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-md shadow-amber-500/20 active:scale-95"
            >
              {t.nav.requestQuote}
            </button>
          </div>

          {/* Mobile Menu Button & Quick Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => openQuoteModal()}
              className="text-xs font-bold bg-amber-400 text-slate-950 px-2.5 py-1.5 rounded uppercase tracking-wider"
            >
              {t.nav.quickQuote}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-200 hover:text-amber-400 p-2 rounded-lg bg-slate-800/80"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
            {/* Language Switcher in Drawer */}
            <LanguageSelector variant="mobile" />

            <div className="space-y-1">
              <Link
                to="/"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.home}
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.about}
              </Link>
              <Link
                to="/services"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.allServices}
              </Link>

              {/* Mobile Services List */}
              <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-amber-500/50 my-1">
                {services.slice(0, 6).map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.slug}`}
                    className="block text-xs py-1 text-slate-300 hover:text-amber-400"
                  >
                    • {s.title}
                  </Link>
                ))}
              </div>

              <Link
                to="/projects"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.projects}
              </Link>
              <Link
                to="/faqs"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.faqs}
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-slate-800"
              >
                {t.nav.contact}
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal();
                }}
                className="w-full py-2.5 px-4 bg-amber-400 text-slate-950 rounded-lg font-bold text-xs uppercase tracking-wider text-center"
              >
                {t.nav.requestQuote}
              </button>
              <a
                href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
                className="w-full py-2 px-4 bg-slate-800 text-slate-200 rounded-lg text-xs font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{primaryPhone}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

