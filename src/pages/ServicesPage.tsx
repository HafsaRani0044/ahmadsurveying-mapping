import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  Layers,
  Search,
  CheckCircle2,
  ArrowRight,
  Crosshair,
  Compass,
  FileCheck,
} from "lucide-react";

export const ServicesPage: React.FC = () => {
  const { services, openQuoteModal, t, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: t.servicesSection.catAll },
    { id: "Land & Boundary", label: t.servicesSection.catBoundary },
    { id: "Topographic & Aerial", label: t.servicesSection.catTopographic },
    { id: "Construction & Layout", label: t.servicesSection.catConstruction },
    { id: "GIS & Mapping", label: t.servicesSection.catGis },
  ];

  const filtered = services.filter((s) => {
    if (!s) return false;
    const cat = (s.category || "").toLowerCase();
    const title = (s.title || "").toLowerCase();
    const desc = (s.shortDescription || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    const selCat = (selectedCategory || "").toLowerCase();

    const matchesCategory =
      selectedCategory === "all" || cat.includes(selCat);
    const matchesSearch =
      title.includes(query) || desc.includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>{t.servicesSection.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.servicesSection.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {t.servicesSection.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-slate-900 text-amber-400"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={t.common.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              {language === "ur" ? "کوئی سروس نہیں ملی" : "No Services Found"}
            </h3>
            <p className="text-xs text-slate-500">
              {language === "ur" ? "تلاش کے الفاظ یا کیٹیگری تبدیل کر کے دوبارہ کوشش کریں۔" : "Try adjusting your search terms or category selection."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={service.mainImage || "/images/1.jpg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-slate-700">
                    {service.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {service.features?.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-xs font-bold text-slate-900 group-hover:text-amber-600 flex items-center gap-1"
                    >
                      <span>{t.servicesSection.cardDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                    </Link>

                    <button
                      onClick={() => openQuoteModal(service.title)}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider rounded-md transition-colors border border-amber-200"
                    >
                      {t.servicesSection.cardQuickQuote}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Help */}
      <section className="bg-slate-900 py-12 px-4 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">
              {t.bottomCta.title}
            </h3>
            <p className="text-xs text-slate-400">
              {t.bottomCta.subtitle}
            </p>
          </div>
          <button
            onClick={() => openQuoteModal()}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-md flex-shrink-0"
          >
            {t.bottomCta.quoteBtn}
          </button>
        </div>
      </section>
    </div>
  );
};
