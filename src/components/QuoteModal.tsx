import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { X, Calculator, CheckCircle, Send, ShieldCheck, MapPin, Building, Ruler } from "lucide-react";

export const QuoteModal: React.FC = () => {
  const { showQuoteModal, closeQuoteModal, selectedServiceForQuote, services, showToast, t } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    projectLocation: "",
    projectType: "Commercial",
    estimatedArea: "",
    preferredContact: "whatsapp" as "whatsapp" | "phone" | "email",
    timeline: "Within 1 Week",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedServiceForQuote) {
      setFormData((prev) => ({ ...prev, service: selectedServiceForQuote }));
    } else if (services.length > 0 && !formData.service) {
      setFormData((prev) => ({ ...prev, service: services[0].title }));
    }
  }, [selectedServiceForQuote, services]);

  if (!showQuoteModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      showToast(t.common.error + ": Please fill all required fields", "warning");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitQuote(formData);
      if (res.success) {
        setSubmitted(true);
        showToast(t.quoteModal.successHeading, "success");
      } else {
        showToast(res.message || "Failed to submit quote request", "error");
      }
    } catch (err) {
      showToast("Network error submitting quote", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    closeQuoteModal();
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: services[0]?.title || "",
      projectLocation: "",
      projectType: "Commercial",
      estimatedArea: "",
      preferredContact: "whatsapp",
      timeline: "Within 1 Week",
      message: "",
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                {t.quoteModal.title}
              </h3>
              <p className="text-xs text-amber-400">
                {t.quoteModal.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={closeQuoteModal}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              {t.quoteModal.successHeading}
            </h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {t.quoteModal.successMessage} (<strong className="text-slate-900">{formData.name}</strong> - <span className="text-amber-600 font-semibold">{formData.service}</span>)
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
              >
                {t.quoteModal.closeButton}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.fullName} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.quoteModal.fullNamePlaceholder}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.phone} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t.quoteModal.phonePlaceholder}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.email} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.quoteModal.emailPlaceholder}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.company}
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder={t.quoteModal.companyPlaceholder}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.serviceRequired} <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Custom Complex Multi-Service Package">
                    Custom Complex Multi-Service Package
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.locationCity} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={formData.projectLocation}
                    onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                    placeholder={t.quoteModal.locationPlaceholder}
                    className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.projectType}
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                >
                  <option value="Commercial Infrastructure">{t.quoteModal.typeCommercial}</option>
                  <option value="Residential Housing Society">{t.quoteModal.typeResidential}</option>
                  <option value="Agricultural Farmland">{t.quoteModal.typeAgricultural}</option>
                  <option value="Highway & Roadways">{t.quoteModal.typeInfrastructure}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.estimatedScale}
                </label>
                <div className="relative">
                  <Ruler className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={formData.estimatedArea}
                    onChange={(e) => setFormData({ ...formData, estimatedArea: e.target.value })}
                    placeholder={t.quoteModal.scalePlaceholder}
                    className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {t.quoteModal.message}
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t.quoteModal.messagePlaceholder}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.preferredContact}
                </label>
                <div className="flex items-center gap-3 text-xs">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="whatsapp"
                      checked={formData.preferredContact === "whatsapp"}
                      onChange={() => setFormData({ ...formData, preferredContact: "whatsapp" })}
                      className="text-amber-500 focus:ring-amber-500"
                    />
                    <span>{t.quoteModal.contactWhatsapp}</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="phone"
                      checked={formData.preferredContact === "phone"}
                      onChange={() => setFormData({ ...formData, preferredContact: "phone" })}
                      className="text-amber-500 focus:ring-amber-500"
                    />
                    <span>{t.quoteModal.contactPhone}</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={formData.preferredContact === "email"}
                      onChange={() => setFormData({ ...formData, preferredContact: "email" })}
                      className="text-amber-500 focus:ring-amber-500"
                    />
                    <span>{t.quoteModal.contactEmail}</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.quoteModal.timeline}
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                >
                  <option value="Urgent (Within 48 Hours)">{t.quoteModal.timelineUrgent}</option>
                  <option value="Within 1 Week">{t.quoteModal.timeline1Week}</option>
                  <option value="Within 1 Month">{t.quoteModal.timeline1Month}</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.common.accuracyGuaranteed}</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
              >
                {submitting ? (
                  <span>{t.quoteModal.submittingButton}</span>
                ) : (
                  <>
                    <span>{t.quoteModal.submitButton}</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
