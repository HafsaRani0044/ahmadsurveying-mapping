import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";
import { AboutContent, TeamMember } from "../types";
import {
  Compass,
  Target,
  Award,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Layers,
  FileCheck,
} from "lucide-react";

export const AboutPage: React.FC = () => {
  const { settings, openQuoteModal, t, language } = useApp();
  const [aboutData, setAboutData] = useState<AboutContent | null>(null);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [aboutRes, teamRes] = await Promise.all([
          api.getAboutContent(),
          api.getTeam(),
        ]);
        setAboutData(aboutRes);
        setTeam(teamRes);
      } catch (err) {
        console.error("Failed to load about page:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const mainOffice = language === "ur" ? t.footer.dunyapurOffice : (settings?.mainOffice || "Dokota Chowk Dunyapur, Pakistan");

  return (
    <div className="w-full bg-slate-50">
      {/* 1. HERO BANNER */}
      <section className="bg-slate-950 text-white py-16 lg:py-24 relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>{t.aboutPage.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {language === "ur" ? t.aboutPage.heroTitle : (aboutData?.heroTitle || t.aboutPage.heroTitle)}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {language === "ur" ? t.aboutPage.heroSubtitle : (aboutData?.heroSubtitle || t.aboutPage.heroSubtitle)}
          </p>
        </div>
      </section>

      {/* 2. STORY & MISSION / VISION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>{t.aboutPage.storyTitle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {language === "ur" ? "پندرہ سال سے جیوڈیٹک ایکوریسی اور درست پیمائش کی ضمانت" : "A Decade and a Half of Uncompromising Spatial Accuracy"}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "ur" ? t.aboutPreview.paragraph1 : (aboutData?.story ||
                "Ahmad GeoMapping & Surveying (Pvt Ltd) was founded with a singular objective: to eliminate boundary ambiguities, construction rework, and geospatial discrepancies in infrastructure and land development. What began as a dedicated field surveying crew in Dunyapur has expanded into a full-fledged geodetic consultancy operating across South Punjab, Sindh, and major national projects.")}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "ur"
                ? "ہمارے پاس جدید ترین ٹرمبل ڈوئل فریکوئنسی RTK، لائیکا ٹوٹل سٹیشنز، اور ڈرون سسٹم موجود ہیں۔ ہمارے مستند انجینئرز اور پٹواری ریونیو ریکارڈ و نقشہ جات کی سو فیصد پاسداری یقینی بناتے ہیں۔"
                : "We leverage state-of-the-art Trimble dual-frequency GNSS receivers, Leica electronic total stations, and RTK drone photogrammetry systems. Our registered land surveyors and GIS specialists ensure that every millimeter on the ground corresponds strictly with revenue department cadastral maps and architectural layouts."}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-2xl font-black text-amber-600 font-mono">15+</div>
                <div className="text-xs font-bold text-slate-800">{t.common.yearsExp}</div>
                <div className="text-[11px] text-slate-500">{t.stats.stat1Desc}</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-2xl font-black text-emerald-600 font-mono">100%</div>
                <div className="text-xs font-bold text-slate-800">{t.common.legalDemarcation}</div>
                <div className="text-[11px] text-slate-500">{t.common.accuracyGuaranteed}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src={aboutData?.storyImage || "/images/bann.jpg"}
                alt="Ahmad Surveying Team Equipment"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{t.aboutPage.missionTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "ur"
                ? "ہر رقبے اور تعمیراتی منصوبے کو ملی میٹر کی درستگی فراہم کرنا تاکہ زمینی تنازعات کا مکمل خاتمہ ہو اور محفوظ انفراسٹرکچر ممکن بنے۔"
                : (aboutData?.mission ||
                "To provide precision surveying, geomatics, and GIS mapping solutions that serve as the indisputable foundation for sustainable engineering, transparent land ownership, and flawless infrastructure execution.")}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{t.aboutPage.visionTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "ur"
                ? "پاکستان کا سب سے معتبر اور ٹیکنالوجی کے اعتبار سے جدید ترین لینڈ سروے اور جیو میپنگ ادارہ بننا جو ڈیجیٹل کیڈسٹرل کی نئی مثال قائم کرے۔"
                : (aboutData?.vision ||
                "To remain Pakistan's most trusted and technologically advanced geodetic surveying consultancy, setting the benchmark for millimeter accuracy, high-density drone photogrammetry, and digital cadastral transformation.")}
            </p>
          </div>
        </div>
      </section>

      {/* 3. EQUIPMENT ARSENAL & TECHNOLOGY */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-25 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/40">
              <Cpu className="w-3.5 h-3.5" />
              <span>{t.aboutPage.equipmentTitle}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {language === "ur" ? "ہمارے پاس دستیاب جدید ترین آلات و ٹیکنالوجی" : "Our Professional Surveying Equipment Arsenal"}
            </h2>
            <p className="text-sm text-slate-400">
              {language === "ur"
                ? "ہم فیلڈ میں بین الاقوامی معیار کے تصدیق شدہ آلات استعمال کرتے ہیں جو سخت ترین حالات میں بھی درست پیمائش فراہم کرتے ہیں۔"
                : "We own, maintain, and regularly calibrate industry-leading hardware ensuring reliable measurements in extreme field environments."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: language === "ur" ? "ٹرمبل GNSS ڈوئل فریکوئنسی RTK" : "Trimble GNSS RTK Base & Rover",
                type: language === "ur" ? "سیٹلائٹ بیس اینڈ روور" : "Dual-Frequency Satellite Receiver",
                accuracy: "±1mm Horizontal / ±2mm Vertical",
                desc: language === "ur" ? "GPS، گلوناس اور گیلیلیو سیٹلائٹس کے ذریعے انتہائی تیز اور درست کوآرڈینیٹس کی فراہمی۔" : "Real-time kinematic positioning tracking GPS, GLONASS, Galileo, and BeiDou constellations for instant baseline fixes.",
              },
              {
                name: language === "ur" ? "لائیکا ٹوٹل سٹیشن TS06 Plus" : "Leica TS06 Plus Total Station",
                type: language === "ur" ? "الیکٹرانک تھیوڈولائٹ اور لیزر EDM" : "Electronic Theodolite & EDM",
                accuracy: "1.5mm + 2ppm Reflectorless",
                desc: language === "ur" ? "بلڈنگ لے آؤٹ، گرڈ لائنز اور سٹرکچرل الائنمنٹ کے لیے ہائی پریسیشن اینگل پیمائش۔" : "High-precision angle measurement and laser distance measuring for building grids, bridge alignments, and verticality checks.",
              },
              {
                name: language === "ur" ? "DJI RTK سروے ڈرون سسٹم" : "DJI Matrice RTK Drone System",
                type: language === "ur" ? "ایریل فوٹوگرامیٹری UAV" : "Aerial Photogrammetry UAV",
                accuracy: "GSD < 1.5 cm/pixel",
                desc: language === "ur" ? "وسیع اراضی کی 3D میپنگ، کنٹور لائنز، ارتھ ورک کٹ اینڈ فل اور آرتھو موزیک ماڈلنگ۔" : "High-altitude topographic mapping, 3D point cloud generation, volumetric earthwork stock audits, and orthomosaics.",
              },
              {
                name: language === "ur" ? "لائیکا ڈیجیٹل آٹو لیول NA720" : "Leica NA720 Digital Auto Levels",
                type: language === "ur" ? "آپٹیکل اور ڈیجیٹل لیولنگ" : "Optical & Digital Leveling",
                accuracy: "0.7mm per km double-run",
                desc: language === "ur" ? "بینچ مارک ٹرانسفر، روڈ سلوپ پروفائل اور سیوریج سلوپ کی ویریفیکیشن۔" : "Precise differential leveling for bench mark transfer, sewer slope verification, and road camber profiles.",
              },
            ].map((eq, i) => (
              <div
                key={i}
                className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl space-y-3 hover:border-amber-400 transition-colors"
              >
                <span className="text-[10px] bg-slate-900 text-amber-400 px-2 py-0.5 rounded border border-slate-700 font-mono block w-fit">
                  {eq.type}
                </span>
                <h4 className="font-bold text-white text-base">{eq.name}</h4>
                <div className="text-xs text-emerald-400 font-mono font-semibold">
                  Accuracy: {eq.accuracy}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{eq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KEY TEAM & SURVEY ENGINEERS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>{language === "ur" ? "ماہر فیلڈ ٹیم" : "Field & Office Leadership"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {language === "ur" ? "ہماری انجینئرنگ اور سروے ٹیم" : "Meet Our Geodetic Engineering Team"}
          </h2>
          <p className="text-sm text-slate-600">
            {language === "ur"
              ? "مستند چیف سرویئرز، تجربہ کار پٹواری مشیران اور CAD ڈرافٹسمین پر مشتمل ٹیم۔"
              : "Backed by experienced surveying engineers, licensed revenue patwari consultants, and CAD draftsmen."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 space-y-4 p-6"
            >
              <div className="flex items-center gap-4">
                <img
                  src={member.photo || "/images/team.jpg"}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{member.name}</h4>
                  <p className="text-xs text-amber-600 font-semibold">{member.position}</p>
                  <p className="text-[11px] text-slate-500 font-mono">{member.credentials}</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <a
                  href={`mailto:${member.email}`}
                  className="hover:text-amber-600 flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.common.email}</span>
                </a>
                {member.phone && (
                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className="hover:text-amber-600 flex items-center gap-1 font-mono"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{member.phone}</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LOCATIONS & BRANCHES */}
      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">{t.contactPage.headOfficeTitle}</h3>
            <p className="text-xs text-slate-600">
              {language === "ur" ? "فوری فیلڈ متحرک ٹیمیں اور جدید گاڑیوں کا فلیٹ۔" : "Stationed for rapid deployment with ready vehicle fleets and equipment."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>{t.contactPage.headOfficeTitle} ({language === "ur" ? "دنیا پور" : "Dunyapur"})</span>
              </div>
              <p className="text-xs text-slate-700 font-semibold">{mainOffice}</p>
              <p className="text-[11px] text-slate-500">{t.footer.dunyapurDesc}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>{t.contactPage.multanBranchTitle}</span>
              </div>
              <p className="text-xs text-slate-700 font-semibold">{t.footer.multanOffice}</p>
              <p className="text-[11px] text-slate-500">{t.footer.multanDesc}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>{t.contactPage.khanewalBranchTitle}</span>
              </div>
              <p className="text-xs text-slate-700 font-semibold">{t.footer.khanewalOffice}</p>
              <p className="text-[11px] text-slate-500">{t.footer.khanewalDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="bg-slate-950 py-12 px-4 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {t.bottomCta.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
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
