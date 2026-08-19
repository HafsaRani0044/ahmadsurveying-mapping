import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { AboutContent } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { Save, Plus, Trash2, Compass, Image as ImageIcon } from "lucide-react";

export const AdminAboutCMS: React.FC = () => {
  const [data, setData] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useApp();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getAboutContent();
        setData(res);
      } catch (err) {
        console.error("Failed to load about content:", err);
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
      const res = await api.updateAboutContent(data);
      if (res.success) {
        showToast("About page content saved!", "success");
      }
    } catch (err) {
      showToast("Failed to save about content", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return <div className="text-slate-400 text-xs font-mono">Loading About CMS data...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            About Us Content Management
          </h1>
          <p className="text-xs text-slate-400">
            Edit mission, vision, engineering story, and team equipment showcase photo.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save About Content"}</span>
        </button>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
          1. Header & Legacy Narrative
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              About Hero Headline
            </label>
            <input
              type="text"
              value={data.heroTitle}
              onChange={(e) => setData({ ...data, heroTitle: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={2}
              value={data.heroSubtitle}
              onChange={(e) => setData({ ...data, heroSubtitle: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Company History & Origin Story
            </label>
            <textarea
              rows={4}
              value={data.story}
              onChange={(e) => setData({ ...data, story: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2 pt-2 border-t border-slate-800">
            <ImageUploadField
              label="Company Story & Equipment Visual"
              value={data.storyImage || "/images/bann.jpg"}
              onChange={(url) => setData({ ...data, storyImage: url })}
              helperText="Large featured photo of surveying team and instrument lineup on the About page"
              placeholder="/images/bann.jpg"
              aspectRatio="video"
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
          2. Mission & Vision Statements
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Mission Statement
            </label>
            <textarea
              rows={3}
              value={data.mission}
              onChange={(e) => setData({ ...data, mission: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Vision Statement
            </label>
            <textarea
              rows={3}
              value={data.vision}
              onChange={(e) => setData({ ...data, vision: e.target.value })}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
