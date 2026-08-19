import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { MessageSquare, X, Send } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const { settings, t, language } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const rawPhone = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "923075038592";
  const displayPhone = settings?.whatsappNumber || "+92 307 5038592";

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultText =
      language === "ur"
        ? "السلام علیکم! احمد جیو میپنگ اینڈ سروے سروسز کے حوالے سے رابطہ کرنا ہے۔"
        : "Hello Ahmad Surveying! I would like to inquire about land surveying services.";
    const text = message.trim() || defaultText;
    const url = `https://wa.me/${rawPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsOpen(false);
    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* WhatsApp Chat Popup Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Top Bar */}
          <div className="bg-emerald-700 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/images/ahmlogo.jpg"
                  alt="Ahmad Surveying"
                  className="w-10 h-10 rounded-full border border-white/40 object-cover bg-white"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-700 rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">
                  {language === "ur" ? "احمد جیو میپنگ اینڈ لینڈ سروے" : "Ahmad GeoMapping & Surveying"}
                </h4>
                <p className="text-[11px] text-emerald-100">
                  {language === "ur" ? "عموماً 15 منٹ میں جواب مل جاتا ہے" : "Typically replies within 15 minutes"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-emerald-100 hover:text-white p-1 rounded"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm border border-slate-200 text-xs text-slate-700 space-y-1">
              <p className="font-semibold text-slate-900">
                {language === "ur"
                  ? "السلام علیکم! احمد سروے اینڈ میپنگ میں خوش آمدید۔"
                  : "Assalam-o-Alaikum! Welcome to Ahmad Surveying & Mapping."}
              </p>
              <p>
                {language === "ur"
                  ? "ہم آپ کے رقبے کی حد براری، مربع بندی، GPS سروے، ڈرون میپنگ، یا کنسٹرکشن لے آؤٹ میں کس طرح رہنمائی کر سکتے ہیں؟"
                  : "How can we assist you with your land demarcation, GPS measurement, drone survey, or building layout project today?"}
              </p>
              <span className="block text-[10px] text-slate-400 text-right">
                {t.common.phone}: {displayPhone}
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={language === "ur" ? "اپنا پیغام یہاں لکھیں..." : "Type your message here..."}
              className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg transition-colors flex items-center justify-center"
              title="Send to WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-xl hover:shadow-emerald-600/30 transition-all duration-300 transform hover:scale-105 active:scale-95"
        aria-label="Chat with surveying team on WhatsApp"
      >
        <span className="hidden sm:inline text-xs font-bold tracking-wide uppercase">
          {language === "ur" ? "واٹس ایپ رابطہ" : "Live WhatsApp"}
        </span>
        <MessageSquare className="w-6 h-6 animate-pulse" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
        </span>
      </button>
    </div>
  );
};
