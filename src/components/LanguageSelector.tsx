import React from "react";
import { useApp } from "../context/AppContext";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  variant?: "topbar" | "navbar" | "mobile" | "footer";
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = "navbar" }) => {
  const { language, setLanguage } = useApp();

  if (variant === "topbar") {
    return (
      <div className="inline-flex items-center bg-slate-800/90 rounded-md p-0.5 border border-slate-700 text-xs font-semibold">
        <button
          onClick={() => setLanguage("en")}
          className={`px-2 py-0.5 rounded transition-all ${
            language === "en"
              ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
              : "text-slate-300 hover:text-white"
          }`}
          title="Switch to English"
        >
          EN
        </button>
        <button
          onClick={() => setLanguage("ur")}
          className={`px-2 py-0.5 rounded transition-all font-sans ${
            language === "ur"
              ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
              : "text-slate-300 hover:text-white"
          }`}
          title="اردو میں دیکھیں"
        >
          اردو
        </button>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div className="flex items-center justify-between p-3 bg-slate-800/90 border border-slate-700 rounded-xl my-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Globe className="w-4 h-4 text-amber-400" />
          <span>Language / زبان:</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setLanguage("en")}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
              language === "en"
                ? "bg-amber-400 text-slate-950 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("ur")}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
              language === "ur"
                ? "bg-amber-400 text-slate-950 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            اردو
          </button>
        </div>
      </div>
    );
  }

  // Standard Navbar Pill Toggle
  return (
    <div className="inline-flex items-center bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg p-1 text-xs transition-colors shadow-inner">
      <Globe className="w-3.5 h-3.5 text-amber-400 mr-1.5 ml-1 hidden xl:inline" />
      <button
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
          language === "en"
            ? "bg-amber-400 text-slate-950 shadow-sm"
            : "text-slate-300 hover:text-white hover:bg-slate-700/50"
        }`}
        aria-label="Switch to English"
      >
        English
      </button>
      <button
        onClick={() => setLanguage("ur")}
        className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
          language === "ur"
            ? "bg-amber-400 text-slate-950 shadow-sm"
            : "text-slate-300 hover:text-white hover:bg-slate-700/50"
        }`}
        aria-label="اردو میں تبدیل کریں"
      >
        اردو
      </button>
    </div>
  );
};
