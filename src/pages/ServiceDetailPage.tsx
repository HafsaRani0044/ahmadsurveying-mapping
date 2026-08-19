import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { ServiceItem } from "../types";
import {
  Compass,
  CheckCircle2,
  Cpu,
  FileCheck,
  ArrowRight,
  Phone,
  Layers,
  ChevronRight,
  ShieldCheck,
  Send,
  MessageSquare,
} from "lucide-react";

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { openQuoteModal, settings, showToast, t, language } = useApp();

  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [allServices, setAllServices] = useState<ServiceItem[]>([]);

  // Sidebar instant quote form
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    message: "",
  });
  const [submittingQuote, setSubmittingQuote] = useState(false);

  useEffect(() => {
    const loadService = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        const [item, list] = await Promise.all([
          api.getServiceBySlug(slug),
          api.getServices(),
        ]);
        setService(item);
        setAllServices(list);
      } catch (err) {
        console.error("Failed to load service detail:", err);
      } finally {
        setLoading(false);
      }
    };
    loadService();
  }, [slug]);

  const handleSidebarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.phone || !quoteForm.email) {
      showToast(t.common.error + ": Please fill required fields", "warning");
      return;
    }

    setSubmittingQuote(true);
    try {
      const res = await api.submitQuote({
        ...quoteForm,
        service: service?.title || "General Surveying",
        projectLocation: quoteForm.location || "Pakistan",
        projectType: "Commercial",
        preferredContact: "whatsapp",
      });
      if (res.success) {
        showToast(language === "ur" ? "کوٹیشن کی درخواست موصول ہو گئی ہے!" : "Quote inquiry submitted successfully! We will contact you shortly.", "success");
        setQuoteForm({ name: "", phone: "", email: "", location: "", message: "" });
      } else {
        showToast(res.message || "Failed to submit quote", "error");
      }
    } catch (err) {
      showToast("Network error submitting quote", "error");
    } finally {
      setSubmittingQuote(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center max-w-md mx-auto space-y-4">
        <Compass className="w-10 h-10 animate-spin text-amber-500 mx-auto" />
        <p className="text-sm font-semibold text-slate-700">{t.common.loading}</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-32 text-center max-w-md mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">
          {language === "ur" ? "سروس موجود نہیں ہے" : "Service Not Found"}
        </h2>
        <p className="text-sm text-slate-600">
          {language === "ur" ? "مطلوبہ انجینئرنگ سروس نہیں مل سکی۔" : "The requested surveying service could not be found."}
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase"
        >
          <span>{language === "ur" ? "تمام سروسز دیکھیں" : "Back to All Services"}</span>
        </Link>
      </div>
    );
  }

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const rawPhone = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "923075038592";

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-amber-400">{t.nav.home}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-amber-400">{t.nav.services}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-400 font-medium truncate max-w-xs">{service.title}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>{service.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-3xl leading-tight">
            {service.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTENT & SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Body */}
          <div className="lg:col-span-8 space-y-10">
            {/* Main Featured Image */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={service.mainImage || "/images/b.webp"}
                alt={service.title}
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>

            {/* Detailed Description */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {language === "ur" ? "سروس کی تفصیلی وضاحت" : "Service Technical Overview"}
              </h2>
              <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line space-y-4">
                {service.detailedDescription || service.shortDescription}
              </div>
            </div>

            {/* Key Capabilities / Features */}
            {service.features && service.features.length > 0 && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>{language === "ur" ? "تکنیکی خصوصیات و معیارات" : "Key Technical Capabilities & Standards"}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                      <span className="font-medium leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Practical Industry Applications */}
            {service.applications && service.applications.length > 0 && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-600" />
                  <span>{language === "ur" ? "شعبہ جاتی استعمال و اطلاق" : "Target Industry Applications"}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.applications.map((app, i) => (
                    <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{app.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{app.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4-Step Engineering Execution Process */}
            {service.process && service.process.length > 0 && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-blue-600" />
                  <span>{t.processSection.title}</span>
                </h3>
                <div className="space-y-4">
                  {service.process.map((step) => (
                    <div key={step.step} className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0">
                        0{step.step}
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">{step.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Equipment & Deliverables Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Equipment */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>{language === "ur" ? "استعمال شدہ ہارڈ ویئر و سینسرز" : "Hardware & Sensors Deployed"}</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {service.equipment && service.equipment.length > 0 ? (
                    service.equipment.map((eq, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span>{eq}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span>Trimble Dual-Frequency GNSS RTK Receivers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span>Leica Electronic Reflectorless Total Station</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span>Precision Digital Level & Laser Plummets</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Deliverables */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                  <FileCheck className="w-4 h-4" />
                  <span>{language === "ur" ? "کلائنٹ کو فراہم کردہ دستاویزات" : "Client Deliverables"}</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {service.deliverables && service.deliverables.length > 0 ? (
                    service.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        <span>{del}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        <span>AutoCAD DWG & DXF Layered CAD Drawings</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        <span>GeoTIFF Orthomosaic & Digital Elevation Models (DEM)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        <span>Stamped Official Land Survey Report (PDF/Print)</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Quote Sidebar Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 sticky top-24">
              <div className="space-y-1 pb-3 border-b border-slate-100">
                <h4 className="font-bold text-slate-900 text-base">
                  {language === "ur" ? "کوٹیشن حاصل کریں" : `Request ${service.title} Quote`}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === "ur" ? "دنیا پور، ملتان، خانیوال ٹیمز سے براہ راست رابطہ" : "Direct dispatch to Dunyapur / Multan / Khanewal engineering teams."}
                </p>
              </div>

              <form onSubmit={handleSidebarSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {t.contactPage.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    placeholder={t.quoteModal.fullNamePlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {t.contactPage.phoneLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                    placeholder={t.quoteModal.phonePlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {t.contactPage.emailLabel} *
                  </label>
                  <input
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    placeholder={t.quoteModal.emailPlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {t.quoteModal.projectLocation}
                  </label>
                  <input
                    type="text"
                    value={quoteForm.location}
                    onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                    placeholder={t.quoteModal.locationPlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {t.quoteModal.messageLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    placeholder={t.quoteModal.messagePlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingQuote}
                  className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                >
                  {submittingQuote ? t.common.submitting : t.quoteModal.submitBtn}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <a
                  href={`https://wa.me/${rawPhone}?text=${encodeURIComponent(
                    language === "ur"
                      ? `السلام علیکم! میں ${service.title} کے بارے میں معلومات لینا چاہتا ہوں۔`
                      : `Hello, I would like to inquire about ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t.contactPage.whatsappChatTitle}</span>
                </a>

                <a
                  href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold flex items-center justify-center gap-2 text-center"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t.contactPage.callNowBtn}: {primaryPhone}</span>
                </a>
              </div>
            </div>

            {/* Other Services Navigation */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">
                {t.servicesSection.title}
              </h4>
              <ul className="space-y-1.5 text-xs">
                {allServices.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.slug}`}
                      className={`block py-1.5 px-2 rounded-lg transition-colors ${
                        s.slug === service.slug
                          ? "bg-slate-900 text-amber-400 font-bold"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      • {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
