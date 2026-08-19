import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { HomeContent } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { Save, Plus, Trash2, CheckCircle2, FileText, Image as ImageIcon, Sparkles } from "lucide-react";

export const AdminHomeCMS: React.FC = () => {
  const [data, setData] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useApp();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getHomeContent();
        setData(res);
      } catch (err) {
        console.error("Failed to load home content:", err);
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
      const res = await api.updateHomeContent(data);
      if (res.success) {
        showToast("Homepage content saved and live!", "success");
      }
    } catch (err) {
      showToast("Failed to save homepage content", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return <div className="text-slate-400 text-xs font-mono">Loading Homepage CMS data...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Homepage Content Management
          </h1>
          <p className="text-xs text-slate-400">
            Edit live hero copy, photos, stats counters, about preview, why choose us features, and CTA blocks.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving Changes..." : "Save All Changes"}</span>
        </button>
      </div>

      {/* 1. Hero Section */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
          1. Hero Header & Visuals
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Top Badge Text
            </label>
            <input
              type="text"
              value={data.hero.badge}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, badge: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Title Highlight Words
            </label>
            <input
              type="text"
              value={data.hero.titleHighlight}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, titleHighlight: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Main H1 Headline
            </label>
            <input
              type="text"
              value={data.hero.title}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, title: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Subtitle Narrative
            </label>
            <textarea
              rows={2}
              value={data.hero.subtitle}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, subtitle: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Primary CTA Button Text
            </label>
            <input
              type="text"
              value={data.hero.primaryCtaText}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, primaryCtaText: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Secondary CTA Button Text
            </label>
            <input
              type="text"
              value={data.hero.secondaryCtaText}
              onChange={(e) =>
                setData({ ...data, hero: { ...data.hero, secondaryCtaText: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          {/* Hero Featured Showcase Image with Upload */}
          <div className="sm:col-span-2 pt-2 border-t border-slate-800">
            <ImageUploadField
              label="Hero Featured Showcase Image"
              value={data.hero.featuredImage}
              onChange={(url) =>
                setData({ ...data, hero: { ...data.hero, featuredImage: url } })
              }
              helperText="Prominent 3D / geodetic surveying showcase image displayed on homepage hero"
              placeholder="/images/3d.jpeg"
              aspectRatio="video"
            />
          </div>

          {/* Hero Background Image with Upload */}
          <div className="sm:col-span-2 pt-2 border-t border-slate-800">
            <ImageUploadField
              label="Hero Background Overlay Image"
              value={data.hero.bgImage}
              onChange={(url) =>
                setData({ ...data, hero: { ...data.hero, bgImage: url } })
              }
              helperText="Ambient background pattern or satellite backdrop"
              placeholder="/images/b.webp"
              aspectRatio="wide"
            />
          </div>
        </div>
      </div>

      {/* 2. About Preview Section */}
      {data.aboutPreview && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
            2. Homepage About Section Preview
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Section Heading
              </label>
              <input
                type="text"
                value={data.aboutPreview.title}
                onChange={(e) =>
                  setData({
                    ...data,
                    aboutPreview: { ...data.aboutPreview, title: e.target.value },
                  })
                }
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Years of Experience Badge
              </label>
              <input
                type="text"
                value={data.aboutPreview.experienceYears}
                onChange={(e) =>
                  setData({
                    ...data,
                    aboutPreview: { ...data.aboutPreview, experienceYears: e.target.value },
                  })
                }
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                About Overview Text
              </label>
              <textarea
                rows={2}
                value={data.aboutPreview.paragraph1}
                onChange={(e) =>
                  setData({
                    ...data,
                    aboutPreview: { ...data.aboutPreview, paragraph1: e.target.value },
                  })
                }
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUploadField
                label="About Section Featured Image"
                value={data.aboutPreview.image}
                onChange={(url) =>
                  setData({
                    ...data,
                    aboutPreview: { ...data.aboutPreview, image: url },
                  })
                }
                helperText="Primary crew / field survey photo for the homepage about card"
                placeholder="/images/tt.jpg"
                aspectRatio="video"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. Why Choose Us Cards with Editable Images */}
      {data.whyChooseUs && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider">
              3. Why Choose Us Feature Cards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.whyChooseUs.map((card, idx) => (
              <div
                key={card.id || idx}
                className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 font-mono">
                    Card #{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const updated = [...data.whyChooseUs];
                      updated[idx].title = e.target.value;
                      setData({ ...data, whyChooseUs: updated });
                    }}
                    placeholder="Feature Title"
                    className="text-xs font-bold bg-slate-900 border border-slate-700 text-white rounded px-2 py-1 flex-1 ml-3"
                  />
                </div>

                <textarea
                  rows={2}
                  value={card.description}
                  onChange={(e) => {
                    const updated = [...data.whyChooseUs];
                    updated[idx].description = e.target.value;
                    setData({ ...data, whyChooseUs: updated });
                  }}
                  placeholder="Feature Description"
                  className="w-full text-xs bg-slate-900 border border-slate-700 text-slate-300 rounded p-2"
                />

                <ImageUploadField
                  label="Card Background / Illustration"
                  value={card.image}
                  onChange={(url) => {
                    const updated = [...data.whyChooseUs];
                    updated[idx].image = url;
                    setData({ ...data, whyChooseUs: updated });
                  }}
                  aspectRatio="video"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Stats Counters */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider">
            4. Numerical Stats Counters
          </h3>
          <button
            type="button"
            onClick={() =>
              setData({
                ...data,
                stats: [
                  ...data.stats,
                  { id: `${Date.now()}`, value: "100+", label: "New Stat", description: "Description" },
                ],
              })
            }
            className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Counter</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.stats.map((st, idx) => (
            <div key={st.id || idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">Counter #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      stats: data.stats.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-red-400 hover:text-red-300 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={st.value}
                placeholder="15+"
                onChange={(e) => {
                  const updated = [...data.stats];
                  updated[idx].value = e.target.value;
                  setData({ ...data, stats: updated });
                }}
                className="w-full text-xs bg-slate-900 border border-slate-700 text-amber-400 font-bold rounded p-2"
              />
              <input
                type="text"
                value={st.label}
                placeholder="Years of Field Experience"
                onChange={(e) => {
                  const updated = [...data.stats];
                  updated[idx].label = e.target.value;
                  setData({ ...data, stats: updated });
                }}
                className="w-full text-xs bg-slate-900 border border-slate-700 text-white rounded p-2"
              />
              <input
                type="text"
                value={st.description}
                placeholder="Serving South Punjab & Beyond"
                onChange={(e) => {
                  const updated = [...data.stats];
                  updated[idx].description = e.target.value;
                  setData({ ...data, stats: updated });
                }}
                className="w-full text-xs bg-slate-900 border border-slate-700 text-slate-400 rounded p-2"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 5. CTA Strip */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
          5. Bottom Call-to-Action Strip
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              CTA Banner Title
            </label>
            <input
              type="text"
              value={data.ctaSection.title}
              onChange={(e) =>
                setData({ ...data, ctaSection: { ...data.ctaSection, title: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              CTA Button Label
            </label>
            <input
              type="text"
              value={data.ctaSection.buttonText}
              onChange={(e) =>
                setData({ ...data, ctaSection: { ...data.ctaSection, buttonText: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              CTA Subtitle / Phone Info
            </label>
            <input
              type="text"
              value={data.ctaSection.subtitle}
              onChange={(e) =>
                setData({ ...data, ctaSection: { ...data.ctaSection, subtitle: e.target.value } })
              }
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
            />
          </div>
        </div>
      </div>
    </form>
  );
};

