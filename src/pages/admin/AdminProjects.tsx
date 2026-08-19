import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { ProjectItem } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import {
  Briefcase,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Save,
  Search,
  MapPin,
  Eye,
  EyeOff,
  Image as ImageIcon,
} from "lucide-react";

export const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const { showToast } = useApp();

  const loadProjects = async () => {
    setLoading(true);
    try {
      const list = await api.getProjects({ all: true });
      setProjects(list);
    } catch (err) {
      console.error("Failed to load projects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleOpenCreate = () => {
    setIsNew(true);
    setEditingProject({
      title: "",
      slug: "",
      category: "Commercial",
      location: "Dunyapur / Multan",
      client: "Private Developer",
      date: "2025",
      shortDescription: "",
      detailedDescription: "",
      coverImage: "/images/1.jpg",
      gallery: [],
      specs: [
        { label: "Survey Area", value: "25 Acres" },
        { label: "Tolerance", value: "±5mm Geodetic" },
      ],
      equipmentUsed: ["Dual Frequency RTK GNSS", "Total Station"],
      deliverables: ["AutoCAD 2D/3D Contour Plan"],
      featured: true,
      published: true,
      order: projects.length + 1,
    });
  };

  const handleOpenEdit = (p: ProjectItem) => {
    setIsNew(false);
    setEditingProject({ ...p });
  };

  const handleTogglePublish = async (project: ProjectItem) => {
    try {
      await api.updateProject(project.id, { published: !project.published });
      showToast(`Project ${!project.published ? "published" : "unpublished"}`, "success");
      loadProjects();
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await api.deleteProject(id);
      showToast("Project deleted", "success");
      loadProjects();
    } catch (err) {
      showToast("Failed to delete project", "error");
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title) {
      showToast("Title is required", "warning");
      return;
    }

    try {
      if (isNew) {
        await api.createProject(editingProject);
        showToast("New project created!", "success");
      } else if (editingProject.id) {
        await api.updateProject(editingProject.id, editingProject);
        showToast("Project updated successfully!", "success");
      }
      setEditingProject(null);
      loadProjects();
    } catch (err) {
      showToast("Failed to save project", "error");
    }
  };

  const filtered = projects.filter((p) => {
    if (!p) return false;
    const title = (p.title || "").toLowerCase();
    const loc = (p.location || "").toLowerCase();
    const cat = (p.category || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    return title.includes(query) || loc.includes(query) || cat.includes(query);
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Portfolio & Engineering Case Studies
          </h1>
          <p className="text-xs text-slate-400">
            Showcase field milestones, accuracy specifications, client deliverables, and project imagery.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search project title, location, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-9 pr-3 py-2"
          />
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Total: <span className="text-white font-bold">{projects.length}</span> Projects
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-4">Project Overview</th>
                <th className="p-4">Location / Client</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((proj) => (
                <tr key={proj.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={proj.coverImage || "/images/1.jpg"}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover bg-slate-950 border border-slate-700 flex-shrink-0"
                      />
                      <div className="space-y-0.5 max-w-sm">
                        <div className="font-bold text-white text-sm">{proj.title}</div>
                        <div className="text-[11px] text-slate-400 line-clamp-1">
                          {proj.shortDescription}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{proj.location}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">{proj.client || "Confidential"}</div>
                  </td>

                  <td className="p-4">
                    <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded border border-slate-800 text-[11px]">
                      {proj.category}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => handleTogglePublish(proj)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                        proj.published
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                          : "bg-slate-800 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {proj.published ? (
                        <>
                          <Eye className="w-3 h-3" />
                          <span>Published</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" />
                          <span>Draft</span>
                        </>
                      )}
                    </button>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(proj)}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(proj.id, proj.title)}
                        className="p-2 bg-slate-800 hover:bg-red-950/60 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="font-bold text-base text-white">
                {isNew ? "Add New Survey Project" : `Edit Project: ${editingProject.title}`}
              </h3>
              <button
                onClick={() => setEditingProject(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={editingProject.category || "Commercial"}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, category: e.target.value })
                    }
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                    <option value="Agricultural">Agricultural</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Topographic">Topographic</option>
                    <option value="GIS">GIS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editingProject.location || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location: e.target.value })
                    }
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-800">
                  <ImageUploadField
                    label="Project Cover Photo"
                    value={editingProject.coverImage || ""}
                    onChange={(url) =>
                      setEditingProject({ ...editingProject, coverImage: url })
                    }
                    helperText="Primary hero photo displayed in case study catalog"
                    placeholder="/images/1.jpg"
                    aspectRatio="video"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-800">
                  <ImageUploadField
                    multiple
                    label="Project Gallery Photos"
                    values={editingProject.gallery || []}
                    onChangeMultiple={(urls) =>
                      setEditingProject({ ...editingProject, gallery: urls })
                    }
                    helperText="Upload multiple field photos, satellite maps, or CAD layouts"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editingProject.shortDescription || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, shortDescription: e.target.value })
                  }
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Detailed Engineering Narrative
                </label>
                <textarea
                  rows={4}
                  value={editingProject.detailedDescription || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, detailedDescription: e.target.value })
                  }
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Equipment Deployed (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={(editingProject.equipmentUsed || []).join("\n")}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        equipmentUsed: e.target.value.split("\n").filter((l) => l.trim()),
                      })
                    }
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Client Deliverables (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={(editingProject.deliverables || []).join("\n")}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        deliverables: e.target.value.split("\n").filter((l) => l.trim()),
                      })
                    }
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-white">
                  <input
                    type="checkbox"
                    checked={editingProject.published ?? true}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, published: e.target.checked })
                    }
                    className="rounded bg-slate-950 border-slate-700 text-amber-500"
                  />
                  <span>Published (Visible in Portfolio)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-white">
                  <input
                    type="checkbox"
                    checked={editingProject.featured ?? false}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, featured: e.target.checked })
                    }
                    className="rounded bg-slate-950 border-slate-700 text-amber-500"
                  />
                  <span>Featured Case Study</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
