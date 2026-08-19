import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { SiteSettings } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import {
  Settings,
  Save,
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Share2,
  Image as ImageIcon,
} from "lucide-react";

export const AdminSettings: React.FC = () => {
  const [data, setData] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast, refreshSettings } = useApp();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getSettings();
        setData(res);
      } catch (err) {
        console.error("Failed to load site settings:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setSaving(true);
    try {
      const res = await api.updateSettings(data);
      if (res.success) {
        showToast("Site & Contact settings saved and active!", "success");
        refreshSettings();
      }
    } catch (err) {
      showToast("Failed to save settings", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return <div className="text-slate-400 text-xs font-mono">Loading site configurations...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Company & Site Settings
          </h1>
          <p className="text-xs text-slate-400">
            Configure contact numbers, WhatsApp hotlines, office addresses, and map embeds.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Settings"}</span>
        </button>
      </div>

      {/* 1. General Branding */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <span>1. Corporate Identity & Slogans</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={data.companyName}
              onChange={(e) => setData({ ...data, companyName: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Corporate Tagline
            </label>
            <input
              type="text"
              value={data.tagline}
              onChange={(e) => setData({ ...data, tagline: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2 pt-2 border-t border-slate-800">
            <ImageUploadField
              label="Official Corporate Brand Logo"
              value={data.logoUrl || data.logo || "/images/ahmlogo.jpg"}
              onChange={(url) => setData({ ...data, logoUrl: url, logo: url })}
              helperText="Uploaded brand mark displays in header navigation, footer, quote modals, and watermark overlays"
              placeholder="/images/ahmlogo.jpg"
              aspectRatio="square"
            />
          </div>
        </div>
      </div>

      {/* 2. Direct Phones & Email */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <span>2. Telephone & WhatsApp Channels</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Primary Phone (Direct)
            </label>
            <input
              type="text"
              value={data.primaryPhone}
              onChange={(e) => setData({ ...data, primaryPhone: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Secondary Hotline
            </label>
            <input
              type="text"
              value={data.secondaryPhone}
              onChange={(e) => setData({ ...data, secondaryPhone: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              WhatsApp Number (International with country code)
            </label>
            <input
              type="text"
              value={data.whatsappNumber}
              onChange={(e) => setData({ ...data, whatsappNumber: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>
        </div>
      </div>

      {/* 3. Office Locations & Map */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>3. Physical Stations & Google Map Embed</span>
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Head Office (Dunyapur)
            </label>
            <input
              type="text"
              value={data.mainOffice}
              onChange={(e) => setData({ ...data, mainOffice: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Branch Offices (One per line)
            </label>
            <textarea
              rows={3}
              value={(data.branches || []).join("\n")}
              onChange={(e) =>
                setData({
                  ...data,
                  branches: e.target.value.split("\n").filter((l) => l.trim()),
                })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Google Maps Embed Iframe URL
            </label>
            <input
              type="text"
              value={data.mapEmbedUrl}
              onChange={(e) => setData({ ...data, mapEmbedUrl: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5 font-mono text-[11px]"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
