import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { TeamMember } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Phone,
  Mail,
  Image as ImageIcon,
} from "lucide-react";

export const AdminTeam: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<TeamMember> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showToast } = useApp();

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await api.getTeam();
      setTeam(list);
    } catch (err) {
      console.error("Failed to load team:", err);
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
      designation: "Senior Surveyor",
      credentials: "B.Sc Civil / Certified Land Surveyor",
      experience: "8+ Years",
      specialization: "GPS RTK & Demarcation",
      photo: "/images/ahmlogo.jpg",
      phone: "+92-3075038592",
      email: "Ahmad.Geomappingsurveying@gmail.com",
      published: true,
      order: team.length + 1,
    });
  };

  const handleOpenEdit = (item: TeamMember) => {
    setIsNew(false);
    setEditingItem({ ...item });
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete team member "${name}"?`)) return;
    try {
      await api.deleteTeamMember(id);
      showToast("Team member deleted", "success");
      loadData();
    } catch (err) {
      showToast("Failed to delete", "error");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name || !editingItem.designation) {
      showToast("Name and designation are required", "warning");
      return;
    }

    try {
      if (isNew) {
        await api.createTeamMember(editingItem);
        showToast("Team member added!", "success");
      } else if (editingItem.id) {
        await api.updateTeamMember(editingItem.id, editingItem);
        showToast("Team member updated!", "success");
      }
      setEditingItem(null);
      loadData();
    } catch (err) {
      showToast("Failed to save team member", "error");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Surveying Engineering Crew & Leadership
          </h1>
          <p className="text-xs text-slate-400">
            Manage field engineers, CAD draftspersons, and geomatics specialists.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((m) => (
          <div
            key={m.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <img
                src={m.photo || "/images/ahmlogo.jpg"}
                alt=""
                className="w-16 h-16 rounded-xl object-cover border border-slate-700 bg-slate-950"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-white text-base leading-tight">{m.name}</h4>
                <p className="text-xs text-amber-400 font-semibold">{m.designation}</p>
                <p className="text-[11px] text-slate-400">{m.credentials}</p>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1 text-xs">
              <div className="text-slate-400">
                Specialization: <span className="text-white font-medium">{m.specialization}</span>
              </div>
              <div className="text-slate-400">
                Experience: <span className="text-white font-medium">{m.experience}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span
                className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  m.published
                    ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {m.published ? "Active" : "Hidden"}
              </span>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(m)}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(m.id, m.name)}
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
                {isNew ? "Add New Team Member" : `Edit Member: ${editingItem.name}`}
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
                  Full Name *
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
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.designation || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, designation: e.target.value })}
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="text"
                    value={editingItem.experience || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, experience: e.target.value })}
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Credentials & Certifications
                </label>
                <input
                  type="text"
                  value={editingItem.credentials || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, credentials: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Core Specialization
                </label>
                <input
                  type="text"
                  value={editingItem.specialization || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, specialization: e.target.value })}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div className="pt-2 border-t border-slate-800">
                <ImageUploadField
                  label="Member Portrait / Headshot"
                  value={editingItem.photo || ""}
                  onChange={(url) => setEditingItem({ ...editingItem, photo: url })}
                  helperText="Upload engineer headshot or company avatar from your computer"
                  placeholder="/images/ahmlogo.jpg"
                  aspectRatio="square"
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
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
