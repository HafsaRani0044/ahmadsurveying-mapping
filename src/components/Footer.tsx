import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  ArrowRight,
  Lock,
  ExternalLink,
} from "lucide-react";

export const Footer: React.FC = () => {
  const { settings, services, t, language } = useApp();

  const companyName = settings?.companyName || "Ahmad GeoMapping & Surveying (Pvt Ltd)";
  const logo = settings?.logoUrl || settings?.logo || "/images/ahmlogo.jpg";
  const primaryPhone = settings?.primaryPhone || "+92-3075038592";
  const secondaryPhone = settings?.secondaryPhone || "+92-3007328283";
  const email = settings?.email || "Ahmad.Geomappingsurveying@gmail.com";
  const mainOffice = settings?.mainOffice || (language === "ur" ? "ڈکوٹا چوک دنیا پور، پاکستان" : "Dokota Chowk Dunyapur, Pakistan");
  const branches = settings?.branches || [
    language === "ur" ? "ہیڈ آفس: ڈکوٹا چوک دنیا پور" : "Head Office: Dokota Chowk Dunyapur",
    language === "ur" ? "علاقائی برانچ: ملتان سٹی" : "Regional Branch: Multan City",
    language === "ur" ? "علاقائی برانچ: خانیوال ڈسٹرکٹ" : "Regional Branch: Khanewal District",
  ];
  const facebookUrl = settings?.socialLinks?.facebook || "https://www.facebook.com/Ahmad.surveying/";

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative z-10">
      {/* Upper Grid Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Company Bio & Credentials */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-white p-0.5 border border-amber-500/80 shadow-md flex-shrink-0">
                <img
                  src={logo}
                  alt={companyName}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {language === "ur" ? "احمد جیو میپنگ اینڈ لینڈ سروے" : "Ahmad GeoMapping & Surveying"}
                </h3>
                <p className="text-xs text-amber-400 font-semibold tracking-wider uppercase">
                  {t.footer.companyTagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              {t.footer.bio}
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-slate-900 border border-slate-800 p-2.5 rounded-lg w-fit">
              <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{t.footer.certifiedNotice}</span>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                {t.footer.connectWithUs}
              </h5>
              <div className="flex items-center gap-3">
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-amber-400 border border-slate-800 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <img
                    src="/images/facebook icon.webp"
                    alt="Facebook"
                    className="w-4 h-4 object-contain"
                  />
                  <span>{t.footer.facebookOfficial}</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.home}</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.about}</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.allServices}</span>
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.projects}</span>
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.requestQuote}</span>
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.faqs}</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  <span>{t.nav.contact}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Top Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5 text-xs sm:text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80 flex-shrink-0" />
                    <span className="line-clamp-1">{s.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-amber-400 hover:text-amber-300 font-semibold text-xs inline-flex items-center gap-1 pt-1"
                >
                  <span>{t.nav.viewAllServices} ({services.length})</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Head Office & Branch Contacts */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {t.footer.officesTitle}
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">{t.common.headOffice}:</strong>
                  <span>{mainOffice}</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">{t.common.regionalBranches}:</strong>
                  {branches.map((b, i) => (
                    <span key={i} className="block text-slate-400">
                      • {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1 border-t border-slate-800">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href={`tel:${primaryPhone.replace(/[^0-9+]/g, "")}`} className="hover:text-amber-400 block font-medium">
                    {primaryPhone}
                  </a>
                  <a href={`tel:${secondaryPhone.replace(/[^0-9+]/g, "")}`} className="hover:text-amber-400 block text-slate-400">
                    {secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${email}`} className="hover:text-amber-400 break-all text-slate-300">
                  {email}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <div className="text-slate-400">
                  <span>{t.topBar.officeHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Admin Bar */}
      <div className="bg-slate-950 border-t border-slate-900 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Ahmad GeoMapping & Surveying (Pvt Ltd). {language === "ur" ? "تمام جملہ حقوق محفوظ ہیں۔" : "All rights reserved."}
          </p>
          <div className="flex items-center gap-4">
            <span>{t.common.accuracyGuaranteed}</span>
            <span>•</span>
            <span>{t.footer.isoProtocols}</span>
            <span>•</span>
            <Link to="/admin" className="text-slate-400 hover:text-amber-400 flex items-center gap-1">
              <Lock className="w-3 h-3 text-amber-500" />
              <span>{t.footer.adminPortal}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

