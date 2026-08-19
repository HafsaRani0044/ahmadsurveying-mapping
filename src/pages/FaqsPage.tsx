import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { FaqItem } from "../types";
import {
  HelpCircle,
  ChevronDown,
  Search,
  MessageSquare,
  Phone,
  Compass,
} from "lucide-react";

export const FaqsPage: React.FC = () => {
  const { openQuoteModal, settings, t, language } = useApp();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFaqs = async () => {
      try {
        const data = await api.getFaqs();
        setFaqs(data);
        if (data.length > 0) setOpenFaqId(data[0].id);
      } catch (err) {
        console.error("Failed to load FAQs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadFaqs();
  }, []);

  const categories = [
    { id: "all", label: language === "ur" ? "تمام سوالات" : "All Questions" },
    { id: "General", label: language === "ur" ? "عمومی معلومات" : "General" },
    { id: "RTK GPS", label: language === "ur" ? "RTK GPS ٹیکنالوجی" : "RTK GPS" },
    { id: "Demarcation", label: language === "ur" ? "حد براری و رقبہ" : "Demarcation" },
    { id: "Drone Survey", label: language === "ur" ? "ڈرون و فوٹو گرامیٹری" : "Drone Survey" },
    { id: "Deliverables", label: language === "ur" ? "میپس و رپورٹس" : "Deliverables" },
  ];

  const filtered = faqs.filter((f) => {
    if (!f) return false;
    const cat = (f.category || "").toLowerCase();
    const q = (f.question || "").toLowerCase();
    const a = (f.answer || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    const selCat = (selectedCategory || "").toLowerCase();

    const matchesCat =
      selectedCategory === "all" || cat === selCat;
    const matchesSearch =
      q.includes(query) || a.includes(query);
    return matchesCat && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const rawPhone = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "923075038592";

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faqsSection.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.faqsSection.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {t.faqsSection.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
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

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={t.common.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </section>

      {/* FAQs List */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">
              {language === "ur" ? "کوئی سوال نہیں ملا" : "No Questions Found"}
            </h3>
            <p className="text-xs text-slate-500">
              {language === "ur" ? "تلاش کے الفاظ یا کیٹیگری تبدیل کر کے دوبارہ کوشش کریں۔" : "Try adjusting your search criteria."}
            </p>
          </div>
        ) : (
          filtered.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
                      {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-amber-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Still Have Questions CTA */}
      <section className="pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 border border-slate-800 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            {t.faqsSection.stillHaveQuestions}
          </h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            {t.faqsSection.contactSupport}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>{t.contactPage.callNowBtn} {primaryPhone}</span>
            </a>
            <a
              href={`https://wa.me/${rawPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.contactPage.whatsappChatTitle}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
