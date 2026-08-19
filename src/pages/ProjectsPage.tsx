import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { ProjectItem } from "../types";
import {
  MapPin,
  Search,
  CheckCircle2,
  Cpu,
  FileCheck,
  Calendar,
  Layers,
  X,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export const ProjectsPage: React.FC = () => {
  const { openQuoteModal, t, language } = useApp();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Failed to load projects:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  const categories = [
    { id: "all", label: language === "ur" ? "تمام پروجیکٹس" : "All Projects" },
    { id: "Commercial", label: t.quoteModal.typeCommercial },
    { id: "Residential", label: t.quoteModal.typeResidential },
    { id: "Agricultural", label: t.quoteModal.typeAgricultural },
    { id: "Infrastructure", label: t.quoteModal.typeInfrastructure },
    { id: "Topographic", label: language === "ur" ? "ٹوپوگرافک میپنگ" : "Topographic" },
    { id: "GIS", label: language === "ur" ? "GIS و کیڈسٹرل" : "GIS" },
  ];

  const filtered = projects.filter((p) => {
    if (!p) return false;
    const cat = (p.category || "").toLowerCase();
    const title = (p.title || "").toLowerCase();
    const loc = (p.location || "").toLowerCase();
    const desc = (p.shortDescription || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    const selCat = (selectedCategory || "").toLowerCase();

    const matchesCat =
      selectedCategory === "all" || cat === selCat;
    const matchesSearch =
      title.includes(query) ||
      loc.includes(query) ||
      desc.includes(query);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.projectsSection.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.projectsSection.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {t.projectsSection.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={language === "ur" ? "پروجیکٹ یا لوکیشن تلاش کریں..." : "Search location or title..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              {language === "ur" ? "کوئی پروجیکٹ نہیں ملا" : "No Projects Found"}
            </h3>
            <p className="text-xs text-slate-500">
              {language === "ur" ? "کیٹیگری یا تلاش کے الفاظ تبدیل کر کے دیکھیں۔" : "Try choosing a different category or search term."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 flex flex-col group cursor-pointer"
              >
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={project.coverImage || "/images/1.jpg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-slate-700">
                    {project.category}
                  </span>
                  <span className="absolute bottom-3 left-3 text-xs text-white flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{project.location}</span>
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Specs */}
                  {project.specs && project.specs.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-3 border-t border-slate-100">
                      {project.specs.slice(0, 2).map((sp, i) => (
                        <div key={i} className="bg-slate-50 p-1.5 rounded">
                          <span className="text-slate-500 block">{sp.label}</span>
                          <span className="font-bold text-slate-900">{sp.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between text-xs font-bold text-amber-600">
                    <span>{t.projectsSection.specsTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block">
                  {selectedProject.category} • {selectedProject.location}
                </span>
                <h3 className="font-bold text-base sm:text-lg text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Cover */}
              <div className="rounded-xl overflow-hidden h-64 bg-slate-900 border border-slate-200">
                <img
                  src={selectedProject.coverImage || "/images/1.jpg"}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {language === "ur" ? "پروجیکٹ تفصیلات و اسکوپ" : "Project Scope & Description"}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {selectedProject.detailedDescription || selectedProject.shortDescription}
                </p>
              </div>

              {/* Specs Grid */}
              {selectedProject.specs && selectedProject.specs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    {t.projectsSection.specsTitle}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedProject.specs.map((sp, i) => (
                      <div key={i} className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs">
                        <span className="text-slate-500 block text-[10px]">{sp.label}</span>
                        <span className="font-bold text-slate-900">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Equipment Used & Deliverables */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.equipmentUsed && selectedProject.equipmentUsed.length > 0 && (
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <h5 className="text-xs font-bold text-slate-900 uppercase flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-amber-600" />
                      <span>{language === "ur" ? "استعمال شدہ آلات" : "Equipment Deployed"}</span>
                    </h5>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {selectedProject.equipmentUsed.map((eq, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.deliverables && selectedProject.deliverables.length > 0 && (
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <h5 className="text-xs font-bold text-slate-900 uppercase flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{language === "ur" ? "فراہم کردہ نتائج / فائلز" : "Deliverables Handed Over"}</span>
                    </h5>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {selectedProject.deliverables.map((del, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(null)}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 uppercase"
              >
                {t.common.close}
              </button>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  openQuoteModal(selectedProject.title);
                }}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold uppercase tracking-wider"
              >
                {language === "ur" ? "اس پروجیکٹ کے متعلق کوٹیشن لیں" : "Inquire Similar Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
