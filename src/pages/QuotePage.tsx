import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import {
  Calculator,
  CheckCircle2,
  Send,
  ShieldCheck,
  MapPin,
  Building,
  Ruler,
  Clock,
  Phone,
  FileCheck,
} from "lucide-react";

export const QuotePage: React.FC = () => {
  const { services, showToast, settings } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: services[0]?.title || "GPS & RTK Measurement",
    projectLocation: "",
    projectType: "Commercial Infrastructure",
    estimatedArea: "",
    preferredContact: "whatsapp" as "whatsapp" | "phone" | "email",
    timeline: "Within 1 Week",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      showToast("Please fill all required fields", "warning");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitQuote(formData);
      if (res.success) {
        setSubmitted(true);
        showToast("Quote inquiry received! Our senior engineer will respond promptly.", "success");
      } else {
        showToast(res.message || "Failed to submit quote request", "error");
      }
    } catch (err) {
      showToast("Network error submitting quote", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Certified Engineering Quotation Request</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Request an Itemized Surveying Quote
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Provide your land parameters, coordinate requirements, or architectural drawings to receive a fixed-price technical proposal.
          </p>
        </div>
      </section>

      {/* Main Quote Builder */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8">
          {submitted ? (
            <div className="p-8 text-center space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Official Quote Inquiry Registered!
              </h2>
              <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your project inquiry for{" "}
                <span className="text-amber-600 font-semibold">{formData.service}</span> in{" "}
                <span className="text-slate-900 font-semibold">{formData.projectLocation}</span> has been assigned to our senior field engineer. We will contact you via {formData.preferredContact} with an itemized estimate.
              </p>
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      service: services[0]?.title || "GPS & RTK Measurement",
                      projectLocation: "",
                      projectType: "Commercial Infrastructure",
                      estimatedArea: "",
                      preferredContact: "whatsapp",
                      timeline: "Within 1 Week",
                      message: "",
                    });
                  }}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Submit Another Project
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">1. Client Contact Information</h3>
                <p className="text-xs text-slate-500">How should our surveying team reach you?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Engr. Asim Raza"
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="asim@construction.pk"
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Company / Firm Name
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Al-Hadi Developers"
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4 pt-4">
                <h3 className="text-lg font-bold text-slate-900">2. Project Scope & Specifications</h3>
                <p className="text-xs text-slate-500">Provide details about land scale, geography, and required surveys.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Required Surveying Discipline <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Combined Multi-Discipline Package">
                      Combined Multi-Discipline Package (RTK + Drone + Layout)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Project Location / Tehsil / District <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.projectLocation}
                      onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                      placeholder="e.g. Dunyapur, Lodhran District"
                      className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Project Sector
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="Commercial Infrastructure">Commercial Infrastructure</option>
                    <option value="Residential Housing Scheme">Residential Housing Scheme</option>
                    <option value="Agricultural Farmland & Canal Division">Agricultural Farmland & Canal Division</option>
                    <option value="Highways, Bridges & Culverts">Highways, Bridges & Culverts</option>
                    <option value="Industrial Factory Complex">Industrial Factory Complex</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Estimated Land Area
                  </label>
                  <div className="relative">
                    <Ruler className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.estimatedArea}
                      onChange={(e) => setFormData({ ...formData, estimatedArea: e.target.value })}
                      placeholder="e.g. 50 Acres / 20 Kanals / 5 KM Alignment"
                      className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Scope Narrative & Specific Deliverables
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your site condition, benchmark requirements, CAD formats (DWG, Shapefiles, Elevation Contours)..."
                  className="w-full text-sm border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Preferred Response Method
                  </label>
                  <div className="flex items-center gap-4 text-xs pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="qcontact"
                        value="whatsapp"
                        checked={formData.preferredContact === "whatsapp"}
                        onChange={() => setFormData({ ...formData, preferredContact: "whatsapp" })}
                        className="text-amber-500"
                      />
                      <span>WhatsApp</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="qcontact"
                        value="phone"
                        checked={formData.preferredContact === "phone"}
                        onChange={() => setFormData({ ...formData, preferredContact: "phone" })}
                        className="text-amber-500"
                      />
                      <span>Phone Call</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="qcontact"
                        value="email"
                        checked={formData.preferredContact === "email"}
                        onChange={() => setFormData({ ...formData, preferredContact: "email" })}
                        className="text-amber-500"
                      />
                      <span>Email</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Target Deployment Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="Urgent (Within 48 Hours)">Urgent (Within 48 Hours)</option>
                    <option value="Within 1 Week">Within 1 Week</option>
                    <option value="Within 1 Month">Within 1 Month</option>
                    <option value="Budgeting & Planning Phase">Budgeting & Planning Phase</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>Confidential Proposal • No Commitment Required</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50"
                >
                  {submitting ? "Processing..." : "Generate Official Proposal Request"}
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
