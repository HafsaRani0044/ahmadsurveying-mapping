import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { TestimonialItem } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import {
  Star,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  UserCheck,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";

export const AdminTestimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<TestimonialItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showToast } = useApp();

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await api.getTestimonials();
      setTestimonials(list);
    } catch (err) {
      console.error("Failed to load testimonials:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenCreate = () => {
    setIsNew(true);
    setEditingItem({
      name: "",
      role: "Chief Structural Engineer",
      company: "Al-Hadi Construction Ltd.",
      rating: 5,
      comment: "",
      avatar: "/images/ahmlogo.jpg",
      published: true,
      order: testimonials.length + 1,
    });
  };

  const handleOpenEdit = (item: TestimonialItem) => {
    setIsNew(false);
    setEditingItem({ ...item });
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete review from "${name}"?`)) return;
    try {
      await api.deleteTestimonial(id);
      showToast("Testimonial deleted", "success");
      loadData();
    } catch (err) {
      showToast("Failed to delete", "error");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name || !editingItem.comment) {
      showToast("Name and comment are required", "warning");
      return;
    }

    try {
      if (isNew) {
        await api.createTestimonial(editingItem);
        showToast("New testimonial added!", "success");
      } else if (editingItem.id) {
        await api.updateTestimonial(editingItem.id, editingItem);
        showToast("Testimonial updated!", "success");
      }
      setEditingItem(null);
      loadData();
    } catch (err) {
      showToast("Failed to save testimonial", "error");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Client Testimonials & Endorsements
          </h1>
          <p className="text-xs text-slate-400">
            Manage client reviews, contractor endorsements, and project satisfaction ratings.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span
                  className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    item.published
                      ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {item.published ? "Published" : "Hidden"}
                </span>
              </div>

              <p className="text-xs text-slate-300 italic leading-relaxed">
                "{item.comment}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={item.avatar || "/images/ahmlogo.jpg"}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="font-bold text-white text-xs">{item.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id, item.name)}
                  className="p-1.5 bg-slate-800 hover:bg-red-950/60 text-red-400 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="font-bold text-base text-white">
                {isNew ? "Add New Testimonial" : `Edit Review: ${editingItem.name}`}
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.name || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Designation / Title
                  </label>
                  <input
                    type="text"
                    value={editingItem.role || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Company / Entity
                  </label>
                  <input
                    type="text"
                    value={editingItem.company || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Star Rating (1 - 5)
                </label>
                <select
                  value={editingItem.rating || 5}
                  onChange={(e) => setEditingItem({ ...editingItem, rating: Number(e.target.value) })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                >
                  <option value={5}>5 Stars ★★★★★</option>
                  <option value={4}>4 Stars ★★★★☆</option>
                  <option value={3}>3 Stars ★★★☆☆</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Testimonial Comment / Review *
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingItem.comment || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, comment: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div className="pt-2 border-t border-slate-800">
                <ImageUploadField
                  label="Client / Reviewer Avatar"
                  value={editingItem.avatar || "/images/ahmlogo.jpg"}
                  onChange={(url) => setEditingItem({ ...editingItem, avatar: url })}
                  helperText="Upload client photo or company logo"
                  placeholder="/images/ahmlogo.jpg"
                  aspectRatio="square"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="pub"
                  checked={editingItem.published ?? true}
                  onChange={(e) => setEditingItem({ ...editingItem, published: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-700 text-amber-500"
                />
                <label htmlFor="pub" className="text-xs text-white cursor-pointer font-medium">
                  Publish on website
                </label>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
