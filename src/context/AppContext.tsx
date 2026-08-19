import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { SiteSettings, SEOSettings, AdminUser, ServiceItem } from "../types";
import { api } from "../services/api";
import { Language, TranslationDict, translations } from "../i18n/translations";

interface Toast {
  id: string;
  type: "success" | "error" | "info" | "warning";
  message: string;
}

interface AppContextType {
  settings: SiteSettings | null;
  seo: SEOSettings | null;
  services: ServiceItem[];
  adminUser: AdminUser | null;
  loading: boolean;
  toasts: Toast[];
  language: Language;
  t: TranslationDict;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  showQuoteModal: boolean;
  selectedServiceForQuote: string;
  openQuoteModal: (serviceTitle?: string) => void;
  closeQuoteModal: () => void;
  showToast: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  removeToast: (id: string) => void;
  refreshSettings: () => Promise<void>;
  refreshServices: () => Promise<void>;
  setAdminUser: (user: AdminUser | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [seo, setSeo] = useState<SEOSettings | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem("ahmed_admin_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("ahmed_survey_lang");
    return saved === "ur" || saved === "en" ? saved : "en";
  });
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState("");

  const t = translations[language] || translations.en;

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("ahmed_survey_lang", lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ur" : "en");
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    if (language === "ur") {
      document.body.classList.add("lang-urdu");
    } else {
      document.body.classList.remove("lang-urdu");
    }
  }, [language]);

  const showToast = (message: string, type: "success" | "error" | "info" | "warning" = "success") => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openQuoteModal = (serviceTitle?: string) => {
    setSelectedServiceForQuote(serviceTitle || "");
    setShowQuoteModal(true);
  };

  const closeQuoteModal = () => {
    setShowQuoteModal(false);
    setSelectedServiceForQuote("");
  };

  const refreshSettings = async () => {
    try {
      const [fetchedSettings, fetchedSeo] = await Promise.all([
        api.getSettings(),
        api.getSEO(),
      ]);
      setSettings(fetchedSettings);
      setSeo(fetchedSeo);
    } catch (err) {
      console.error("Failed to load settings:", err);
    }
  };

  const refreshServices = async () => {
    try {
      const data = await api.getServices();
      setServices(data);
    } catch (err) {
      console.error("Failed to load services:", err);
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([refreshSettings(), refreshServices()]);
      setLoading(false);
    };
    init();
  }, []);

  // Synchronize document favicon and apple-touch-icon with custom logo/favicon
  useEffect(() => {
    if (settings) {
      const iconUrl = settings.favicon || settings.logoUrl || settings.logo || "/images/ahmlogo.jpg";
      const iconLinks = document.querySelectorAll<HTMLLinkElement>("link[rel*='icon'], link[rel='apple-touch-icon']");
      if (iconLinks.length > 0) {
        iconLinks.forEach((link) => {
          link.href = iconUrl;
        });
      } else {
        const link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/jpeg";
        link.href = iconUrl;
        document.head.appendChild(link);
      }
    }
  }, [settings]);

  return (
    <AppContext.Provider
      value={{
        settings,
        seo,
        services,
        adminUser,
        loading,
        toasts,
        language,
        t,
        setLanguage,
        toggleLanguage,
        showQuoteModal,
        selectedServiceForQuote,
        openQuoteModal,
        closeQuoteModal,
        showToast,
        removeToast,
        refreshSettings,
        refreshServices,
        setAdminUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
