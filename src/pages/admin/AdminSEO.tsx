import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { SeoSettings } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { Globe, Save, CheckCircle2, Image as ImageIcon } from "lucide-react";

export const AdminSEO: React.FC = () => {
  const [data, setData] = useState<SeoSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useApp();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getSeo();
        setData(res);
      } catch (err) {
        console.error("Failed to load SEO settings:", err);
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
      const res = await api.updateSeo(data);
      if (res.success) {
        showToast("SEO Metadata saved!", "success");
      }
    } catch (err) {
      showToast("Failed to save SEO settings", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return <div className="text-slate-400 text-xs font-mono">Loading SEO metadata...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            SEO & Search Optimization
          </h1>
          <p className="text-xs text-slate-400">
            Control global title tags, search descriptions, and OpenGraph social cards.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save SEO Config"}</span>
        </button>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
          Global Meta Tags
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Global Default Meta Title
            </label>
            <input
              type="text"
              value={data.defaultTitle}
              onChange={(e) => setData({ ...data, defaultTitle: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Global Meta Description
            </label>
            <textarea
              rows={3}
              value={data.defaultDescription}
              onChange={(e) => setData({ ...data, defaultDescription: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Meta Keywords (Comma separated)
            </label>
            <input
              type="text"
              value={(data.keywords || []).join(", ")}
              onChange={(e) =>
                setData({
                  ...data,
                  keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
                })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="pt-2 border-t border-slate-800">
            <ImageUploadField
              label="OpenGraph / Social Media Link Preview Image"
              value={data.ogImage || "/images/1.jpg"}
              onChange={(url) => setData({ ...data, ogImage: url })}
              helperText="Image displayed when sharing links on WhatsApp, Facebook, LinkedIn, etc."
              placeholder="/images/1.jpg"
              aspectRatio="video"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
