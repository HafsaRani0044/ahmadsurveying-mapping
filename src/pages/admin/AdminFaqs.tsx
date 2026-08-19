import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { FaqItem } from "../../types";
import {
  HelpCircle,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
} from "lucide-react";

export const AdminFaqs: React.FC = () => {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<FaqItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showToast } = useApp();

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await api.getFaqs();
      setFaqs(list);
    } catch (err) {
      console.error("Failed to load FAQs:", err);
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
      question: "",
      answer: "",
      category: "General",
      published: true,
      order: faqs.length + 1,
    });
  };

  const handleOpenEdit = (item: FaqItem) => {
    setIsNew(false);
    setEditingItem({ ...item });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await api.deleteFaq(id);
      showToast("FAQ deleted", "success");
      loadData();
    } catch (err) {
      showToast("Failed to delete", "error");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.question || !editingItem.answer) {
      showToast("Question and answer are required", "warning");
      return;
    }

    try {
      if (isNew) {
        await api.createFaq(editingItem);
        showToast("New FAQ added!", "success");
      } else if (editingItem.id) {
        await api.updateFaq(editingItem.id, editingItem);
        showToast("FAQ updated!", "success");
      }
      setEditingItem(null);
      loadData();
    } catch (err) {
      showToast("Failed to save FAQ", "error");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions (FAQ) Manager
          </h1>
          <p className="text-xs text-slate-400">
            Publish technical clarifications, land revenue FAQs, and surveying guidelines.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Question</span>
        </button>
      </div>

      {/* FAQs List */}
      <div className="space-y-3">
        {faqs.map((f) => (
          <div
            key={f.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] text-amber-400 font-mono uppercase">
                  {f.category}
                </span>
                <h4 className="font-bold text-white text-sm">{f.question}</h4>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(f)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="p-2 bg-slate-800 hover:bg-red-950/60 text-red-400 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-2">
              {f.answer}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="font-bold text-base text-white">
                {isNew ? "Add New FAQ" : "Edit FAQ Item"}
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
                  Category
                </label>
                <select
                  value={editingItem.category || "General"}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                >
                  <option value="General">General</option>
                  <option value="RTK GPS">RTK GPS</option>
                  <option value="Demarcation">Demarcation</option>
                  <option value="Drone Survey">Drone Survey</option>
                  <option value="Deliverables">Deliverables</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Question *
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.question || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, question: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Answer *
                </label>
                <textarea
                  rows={5}
                  required
                  value={editingItem.answer || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, answer: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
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
                  Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
