import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Building,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export const ContactPage: React.FC = () => {
  const { settings, showToast, services, t, language } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    service: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const secondaryPhone = settings?.secondaryPhone || "+92-3007328283";
  const email = settings?.email || "Ahmad.Geomappingsurveying@gmail.com";
  const mainOffice = language === "ur" ? t.footer.dunyapurOffice : (settings?.mainOffice || "Dokota Chowk Dunyapur, Pakistan");
  const rawPhone = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "923075038592";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast(t.common.error + ": Please fill all required fields", "warning");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitContact(formData);
      if (res.success) {
        setSubmitted(true);
        showToast(language === "ur" ? "آپ کا پیغام موصول ہو گیا ہے۔ جلد رابطہ کیا جائے گا۔" : "Your inquiry has been submitted! We will respond promptly.", "success");
      } else {
        showToast(res.message || "Failed to send message", "error");
      }
    } catch (err) {
      showToast("Network error submitting contact inquiry", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.contactPage.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.contactPage.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Office Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t.contactPage.formTitle}
              </h2>
              <p className="text-xs text-slate-500">
                {t.contactPage.formSubtitle}
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">
                  {language === "ur" ? "پیغام موصول ہو گیا ہے!" : "Message Dispatched!"}
                </h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  {language === "ur"
                    ? "رابطہ کرنے کا شکریہ۔ ہمارے سروے انجینئر جلد آپ سے فون یا ای میل کے ذریعے رابطہ کریں گے۔"
                    : "Thank you for reaching out. A surveying engineer will get in touch with you via email or phone shortly."}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", subject: "", service: "", message: "" });
                  }}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase"
                >
                  {language === "ur" ? "دوسرا پیغام بھیجیں" : "Send Another Message"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t.contactPage.nameLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.quoteModal.fullNamePlaceholder}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t.contactPage.phoneLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.quoteModal.phonePlaceholder}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t.contactPage.emailLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.quoteModal.emailPlaceholder}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t.quoteModal.serviceRequired}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 bg-white"
                    >
                      <option value="">-- {t.quoteModal.serviceRequired} --</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Inquiry">{language === "ur" ? "عام تکنیکی رہنمائی" : "General Technical Inquiry"}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t.contactPage.subjectLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={language === "ur" ? "مثال: 100 کنال اراضی کا حد براری سروے" : "e.g. Survey requirement for 100 Kanal plot in Dunyapur"}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t.contactPage.messageLabel} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.quoteModal.messagePlaceholder}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{t.common.accuracyGuaranteed}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
                  >
                    {submitting ? t.common.submitting : t.contactPage.sendBtn}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Contact & Office Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Contacts */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md space-y-4">
              <h3 className="font-bold text-base text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
                {t.contactPage.quickCallTitle}
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block">{t.common.phone} (1):</span>
                    <a href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`} className="text-white font-bold text-sm hover:text-amber-400">
                      {primaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block">{t.common.phone} (2):</span>
                    <a href={`tel:${secondaryPhone.replace(/[^0-9+]/g, "")}`} className="text-white font-bold text-sm hover:text-amber-400">
                      {secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block">{t.common.email}:</span>
                    <a href={`mailto:${email}`} className="text-white font-medium hover:text-amber-400 break-all">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block">{t.common.workingHours}:</span>
                    <span className="text-white">{t.topBar.officeHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${rawPhone}?text=${encodeURIComponent(
                    language === "ur"
                      ? "السلام علیکم! احمد سروے اینڈ میپنگ سروسز کے حوالے سے معلوم کرنا ہے۔"
                      : "Hello Ahmad Surveying! I would like to inquire about surveying services."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.contactPage.whatsappChatTitle}</span>
                </a>
              </div>
            </div>

            {/* Office Locations */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                {t.common.headOffice} & {t.common.regionalBranches}
              </h4>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <span className="font-bold text-amber-600 block flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5" />
                    {t.contactPage.headOfficeTitle}
                  </span>
                  <p className="text-slate-700 font-medium">{mainOffice}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                  <span className="font-bold text-emerald-600 block flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {t.common.regionalBranches}
                  </span>
                  <p className="text-slate-700 font-medium">• {t.footer.multanOffice}</p>
                  <p className="text-slate-700 font-medium">• {t.footer.khanewalOffice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map Section */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-3">
          <div className="flex items-center justify-between px-2">
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>{t.contactPage.headOfficeTitle} ({language === "ur" ? "دنیا پور" : "Dunyapur"})</span>
            </h4>
            <span className="text-[11px] text-slate-500">Dokota Chowk Dunyapur</span>
          </div>

          <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200">
            <iframe
              title="Ahmad Surveying Headquarters Location"
              src={
                settings?.mapEmbedUrl ||
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110543.89975734262!2d71.6841!3d29.8021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b0632a76f2845%3A0xb36bfa7521e1a8bb!2sDunyapur%2C%20Lodhran%2C%20Punjab!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              }
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
