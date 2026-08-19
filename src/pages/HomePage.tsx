import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { HomeContent, ServiceItem, ProjectItem, TestimonialItem } from "../types";
import {
  Compass,
  Crosshair,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Ruler,
  Layers,
  Award,
  Clock,
  Phone,
  FileCheck,
  ChevronRight,
  Star,
  Activity,
  Cpu,
  Eye,
} from "lucide-react";

export const HomePage: React.FC = () => {
  const { openQuoteModal, settings, t, language } = useApp();
  const [homeData, setHomeData] = useState<HomeContent | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // Quick estimator calculator state
  const [calcAcreage, setCalcAcreage] = useState("10");
  const [calcServiceType, setCalcServiceType] = useState("gps-rtk");

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [homeRes, srvRes, projRes, testRes] = await Promise.all([
          api.getHomeContent(),
          api.getServices(),
          api.getProjects(),
          api.getTestimonials(),
        ]);
        setHomeData(homeRes);
        setServices(srvRes);
        setProjects(projRes);
        setTestimonials(testRes);
      } catch (err) {
        console.error("Failed to load home page data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  const hero = {
    badge: language === "ur" ? t.hero.badge : (homeData?.hero?.badge || t.hero.badge),
    title: language === "ur" ? t.hero.title : (homeData?.hero?.title || t.hero.title),
    titleHighlight: language === "ur" ? t.hero.titleHighlight : (homeData?.hero?.titleHighlight || t.hero.titleHighlight),
    subtitle: language === "ur" ? t.hero.subtitle : (homeData?.hero?.subtitle || t.hero.subtitle),
    primaryCtaText: language === "ur" ? t.hero.primaryCta : (homeData?.hero?.primaryCtaText || t.hero.primaryCta),
    secondaryCtaText: language === "ur" ? t.hero.secondaryCta : (homeData?.hero?.secondaryCtaText || t.hero.secondaryCta),
    bgImage: homeData?.hero?.bgImage || "/images/b.webp",
    featuredImage: homeData?.hero?.featuredImage || "/images/3d.jpeg",
  };

  const stats = [
    {
      id: "1",
      value: t.stats.stat1Value,
      label: t.stats.stat1Label,
      description: t.stats.stat1Desc,
    },
    {
      id: "2",
      value: t.stats.stat2Value,
      label: t.stats.stat2Label,
      description: t.stats.stat2Desc,
    },
    {
      id: "3",
      value: t.stats.stat3Value,
      label: t.stats.stat3Label,
      description: t.stats.stat3Desc,
    },
    {
      id: "4",
      value: t.stats.stat4Value,
      label: t.stats.stat4Label,
      description: t.stats.stat4Desc,
    },
  ];

  const categories = [
    { key: "all", label: t.servicesSection.catAll },
    { key: "Land & Boundary", label: t.servicesSection.catBoundary },
    { key: "Topographic & Aerial", label: t.servicesSection.catTopographic },
    { key: "Construction & Layout", label: t.servicesSection.catConstruction },
    { key: "GIS & Mapping", label: t.servicesSection.catGis },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => (s?.category || "").toLowerCase().includes((selectedCategory || "").toLowerCase()));

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";

  return (
    <div className="w-full bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-950 text-white pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden border-b border-slate-800">
        {/* Engineering Background Pattern */}
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Technical Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold tracking-wider uppercase shadow-inner">
                <Compass className="w-4 h-4 animate-spin-slow text-amber-400" />
                <span>{hero.badge}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {hero.title}{" "}
                <span className="text-amber-400">
                  {hero.titleHighlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {hero.subtitle}
              </p>

              {/* Live Coordinates & Laser Transit HUD Strip */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-slate-300">{t.hero.baseStation}</span>
                  <span className="text-amber-400 font-semibold">{t.hero.stationCoord}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-300">{t.hero.rtkCorrection}</span>
                  <span className="text-emerald-400 font-bold">{t.hero.fixedSatellites}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => openQuoteModal()}
                  className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 shadow-lg shadow-amber-500/20 flex items-center gap-2 group transform active:scale-95"
                >
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  to="/services"
                  className="px-6 py-3.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>{hero.secondaryCtaText}</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-800/80 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{t.common.legalDemarcation}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{t.common.cadGisReady}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t.common.isoGeodesy}</span>
                </div>
              </div>
            </div>

            {/* Right Visual Element */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Card with High-res Equipment Graphic */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900 shadow-2xl group">
                  <img
                    src={hero.featuredImage || "/images/3d.jpeg"}
                    alt="Precision Land Surveying Field Measurement"
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-3.5 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <Crosshair className="w-3.5 h-3.5 text-amber-400" />
                        {t.hero.equipmentOverlayTitle}
                      </span>
                      <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded font-mono">
                        {t.hero.equipmentOverlayAccuracy}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-snug">
                      {t.hero.equipmentOverlayDesc}
                    </p>
                  </div>
                </div>

                {/* Floating Technical Badge Card */}
                <div className="absolute -top-4 -left-4 bg-slate-900/95 border border-amber-500/50 p-3 rounded-xl shadow-xl flex items-center gap-3 text-xs hidden sm:flex">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    {t.hero.experienceBadgeYears}
                  </div>
                  <div>
                    <div className="text-white font-bold">{t.hero.experienceBadgeLabel}</div>
                    <div className="text-[10px] text-slate-400">{t.hero.experienceBadgeLoc}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS COUNTER STRIP */}
      <section className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="space-y-1 text-center sm:text-left border-r last:border-r-0 border-slate-100 pr-2"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-amber-600 font-mono">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT AHMED SURVEYING PREVIEW */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Collages */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="/images/b.webp"
                alt="Ahmad Surveying Team in Field"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center font-bold text-lg">
                    {t.aboutPreview.experienceBoxYears}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                      {t.aboutPreview.experienceBoxTitle}
                    </h5>
                    <p className="text-[11px] text-slate-600">
                      {t.aboutPreview.experienceBoxDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Core Pillars */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200">
              <Compass className="w-3.5 h-3.5" />
              <span>{t.aboutPreview.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {t.aboutPreview.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.aboutPreview.paragraph1}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                t.aboutPreview.feature1,
                t.aboutPreview.feature2,
                t.aboutPreview.feature3,
                t.aboutPreview.feature4,
                t.aboutPreview.feature5,
                t.aboutPreview.feature6,
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <span>{t.aboutPreview.profileCta}</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </Link>

              <a
                href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
                className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>{t.aboutPreview.chiefSurveyorCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPREHENSIVE SERVICES CATALOG GRID */}
      <section className="py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>{t.servicesSection.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm text-slate-600">
              {t.servicesSection.subtitle}
            </p>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-150 capitalize ${
                    selectedCategory === cat.key
                      ? "bg-slate-900 text-amber-400 shadow-md"
                      : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                  <img
                    src={service.mainImage || "/images/1.jpg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-slate-700">
                    {service.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {service.features?.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-xs font-bold text-slate-900 group-hover:text-amber-600 flex items-center gap-1.5"
                    >
                      <span>{t.servicesSection.cardDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-500 group-hover:translate-x-1 transition-transform" />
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

          <div className="text-center pt-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              <span>{t.servicesSection.viewAllCta} ({services.length})</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US & PRECISION EQUIPMENT */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.whyChoose.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.whyChoose.title}
          </h2>
          <p className="text-sm text-slate-600">
            {t.whyChoose.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Crosshair className="w-6 h-6 text-amber-600" />,
              title: t.whyChoose.card1Title,
              desc: t.whyChoose.card1Desc,
            },
            {
              icon: <FileCheck className="w-6 h-6 text-emerald-600" />,
              title: t.whyChoose.card2Title,
              desc: t.whyChoose.card2Desc,
            },
            {
              icon: <Clock className="w-6 h-6 text-blue-600" />,
              title: t.whyChoose.card3Title,
              desc: t.whyChoose.card3Desc,
            },
            {
              icon: <Cpu className="w-6 h-6 text-purple-600" />,
              title: t.whyChoose.card4Title,
              desc: t.whyChoose.card4Desc,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                {item.icon}
              </div>
              <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FIVE-STEP SURVEYING WORKFLOW */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/40">
              <Compass className="w-3.5 h-3.5" />
              <span>{t.processSection.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.processSection.title}
            </h2>
            <p className="text-sm text-slate-400">
              {t.processSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                step: t.processSection.step1Num,
                title: t.processSection.step1Title,
                desc: t.processSection.step1Desc,
              },
              {
                step: t.processSection.step2Num,
                title: t.processSection.step2Title,
                desc: t.processSection.step2Desc,
              },
              {
                step: t.processSection.step3Num,
                title: t.processSection.step3Title,
                desc: t.processSection.step3Desc,
              },
              {
                step: t.processSection.step4Num,
                title: t.processSection.step4Title,
                desc: t.processSection.step4Desc,
              },
              {
                step: t.processSection.step5Num,
                title: t.processSection.step5Title,
                desc: t.processSection.step5Desc,
              },
            ].map((st, i) => (
              <div
                key={i}
                className="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl relative space-y-2 group hover:border-amber-400 transition-colors"
              >
                <div className="text-2xl font-extrabold text-amber-400 font-mono">
                  {st.step}
                </div>
                <h4 className="font-bold text-white text-sm leading-snug">{st.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURED PROJECTS SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.projectsSection.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.projectsSection.title}
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              {t.projectsSection.subtitle}
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto"
          >
            <span>{t.projectsSection.viewAllCta}</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 flex flex-col group"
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
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-3 border-t border-slate-100">
                  {project.specs?.slice(0, 2).map((sp, i) => (
                    <div key={i} className="bg-slate-50 p-1.5 rounded">
                      <span className="text-slate-500 block">{sp.label}</span>
                      <span className="font-bold text-slate-900">{sp.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={`/projects`}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                  >
                    <span>{t.projectsSection.specsTitle}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5" />
              <span>{t.testimonialsSection.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.testimonialsSection.title}
            </h2>
            <p className="text-sm text-slate-600">
              {t.testimonialsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((test) => (
              <div
                key={test.id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{test.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <img
                    src={test.avatar || "/images/ahmlogo.jpg"}
                    alt={test.clientName}
                    className="w-10 h-10 rounded-full object-cover border border-slate-300"
                  />
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">{test.clientName}</h5>
                    <p className="text-[11px] text-slate-500">
                      {test.position ? `${test.position}, ` : ""}
                      {test.company || test.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAST QUOTE ESTIMATOR WIDGET */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                {t.estimator.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {t.estimator.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.estimator.subtitle}
              </p>
            </div>

            <div className="lg:col-span-6 bg-slate-800/90 border border-slate-700 p-6 rounded-2xl space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    {t.estimator.serviceScopeLabel}
                  </label>
                  <select
                    value={calcServiceType}
                    onChange={(e) => setCalcServiceType(e.target.value)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="gps-rtk">{t.estimator.scopeGps}</option>
                    <option value="topo-drone">{t.estimator.scopeDrone}</option>
                    <option value="building-grid">{t.estimator.scopeGrid}</option>
                    <option value="earthwork">{t.estimator.scopeEarthwork}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    {t.estimator.scaleLabel} ({t.estimator.unitAcre})
                  </label>
                  <input
                    type="number"
                    value={calcAcreage}
                    onChange={(e) => setCalcAcreage(e.target.value)}
                    className="w-full text-xs bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">{t.estimator.estDeploymentLabel}</span>
                <span className="font-bold text-amber-400">
                  {Number(calcAcreage) > 50 ? t.estimator.estDaysHigh : t.estimator.estDaysLow}
                </span>
              </div>

              <button
                onClick={() => openQuoteModal()}
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg shadow-amber-500/20"
              >
                {t.estimator.submitCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL ACTION CTA STRIP */}
      <section className="bg-amber-400 py-12 px-4 border-t border-amber-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
              {t.bottomCta.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 font-medium">
              {t.bottomCta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`}
              className="px-5 py-3 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-2 shadow-md"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{t.bottomCta.callBtn}: {primaryPhone}</span>
            </a>

            <button
              onClick={() => openQuoteModal()}
              className="px-5 py-3 bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-md"
            >
              {t.bottomCta.quoteBtn}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
