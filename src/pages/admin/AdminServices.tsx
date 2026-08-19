import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { ServiceItem } from "../../types";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Save,
  Search,
  ArrowRight,
  Eye,
  EyeOff,
  Image as ImageIcon,
} from "lucide-react";

export const AdminServices: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [activeTab, setActiveTab] = useState<"general" | "features" | "process" | "equipment">("general");
  const { showToast, refreshServices } = useApp();

  const loadServices = async () => {
    setLoading(true);
    try {
      const list = await api.getServices({ all: true });
      setServices(list);
    } catch (err) {
      console.error("Failed to load services:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleOpenCreate = () => {
    setIsNew(true);
    setEditingService({
      title: "",
      slug: "",
      category: "Land & Boundary",
      shortDescription: "",
      detailedDescription: "",
      mainImage: "/images/1.jpg",
      gallery: [],
      icon: "Crosshair",
      features: ["Sub-centimeter coordinate precision", "AutoCAD DWG delivery"],
      applications: [{ title: "Commercial Construction", desc: "Foundation grid setup" }],
      process: [{ step: 1, title: "Benchmarking", desc: "Establish permanent TBMs" }],
      equipment: ["Trimble GNSS RTK", "Leica Total Station"],
      deliverables: ["AutoCAD DWG File", "Certified Field Report PDF"],
      featured: false,
      published: true,
      order: services.length + 1,
    });
    setActiveTab("general");
  };

  const handleOpenEdit = (s: ServiceItem) => {
    setIsNew(false);
    setEditingService({ ...s });
    setActiveTab("general");
  };

  const handleTogglePublish = async (service: ServiceItem) => {
    try {
      await api.updateService(service.id, { published: !service.published });
      showToast(`Service ${!service.published ? "published" : "unpublished"}`, "success");
      loadServices();
      refreshServices();
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await api.deleteService(id);
      showToast("Service deleted", "success");
      loadServices();
      refreshServices();
    } catch (err) {
      showToast("Failed to delete service", "error");
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) {
      showToast("Title is required", "warning");
      return;
    }

    try {
      if (isNew) {
        await api.createService(editingService);
        showToast("New service created!", "success");
      } else if (editingService.id) {
        await api.updateService(editingService.id, editingService);
        showToast("Service updated successfully!", "success");
      }
      setEditingService(null);
      loadServices();
      refreshServices();
    } catch (err) {
      showToast("Failed to save service", "error");
    }
  };

  const filtered = services.filter((s) => {
    if (!s) return false;
    const title = (s.title || "").toLowerCase();
    const cat = (s.category || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    return title.includes(query) || cat.includes(query);
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Surveying Services Catalog
          </h1>
          <p className="text-xs text-slate-400">
            Manage all engineering capabilities, specifications, deliverables, and technical descriptions.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search service title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-9 pr-3 py-2"
          />
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Total: <span className="text-white font-bold">{services.length}</span> Services
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-4">Service Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Order</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((service) => (
                <tr key={service.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={service.mainImage || "/images/1.jpg"}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover bg-slate-950 border border-slate-700 flex-shrink-0"
                      />
                      <div className="space-y-0.5 max-w-sm">
                        <div className="font-bold text-white text-sm">{service.title}</div>
                        <div className="text-[11px] text-slate-400 line-clamp-1">
                          {service.shortDescription}
                        </div>
                        <div className="text-[10px] text-amber-400 font-mono">/services/{service.slug}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded border border-slate-800 text-[11px]">
                      {service.category}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => handleTogglePublish(service)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                        service.published
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                          : "bg-slate-800 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {service.published ? (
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

                  <td className="p-4 font-mono text-slate-400">{service.order}</td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(service)}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg transition-colors"
                        title="Edit service"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(service.id, service.title)}
                        className="p-2 bg-slate-800 hover:bg-red-950/60 text-red-400 rounded-lg transition-colors"
                        title="Delete service"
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

      {/* Edit / Create Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="font-bold text-base text-white">
                {isNew ? "Create New Engineering Service" : `Edit: ${editingService.title}`}
              </h3>
              <button
                onClick={() => setEditingService(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tab selector */}
            <div className="bg-slate-950/60 px-6 py-2 border-b border-slate-800 flex gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("general")}
                className={`px-3 py-1.5 rounded-lg font-bold ${
                  activeTab === "general" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Overview & Media
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("features")}
                className={`px-3 py-1.5 rounded-lg font-bold ${
                  activeTab === "features" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Features & Checklist
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("process")}
                className={`px-3 py-1.5 rounded-lg font-bold ${
                  activeTab === "process" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Execution Workflow
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("equipment")}
                className={`px-3 py-1.5 rounded-lg font-bold ${
                  activeTab === "equipment" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Hardware & Deliverables
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveModal} className="p-6 overflow-y-auto space-y-4 flex-1">
              {activeTab === "general" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                        Service Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingService.title || ""}
                        onChange={(e) =>
                          setEditingService({ ...editingService, title: e.target.value })
                        }
                        className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                        URL Slug *
                      </label>
                      <input
                        type="text"
                        value={editingService.slug || ""}
                        onChange={(e) =>
                          setEditingService({ ...editingService, slug: e.target.value })
                        }
                        className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                        Category
                      </label>
                      <select
                        value={editingService.category || "Land & Boundary"}
                        onChange={(e) =>
                          setEditingService({ ...editingService, category: e.target.value })
                        }
                        className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                      >
                        <option value="Land & Boundary">Land & Boundary</option>
                        <option value="Topographic & Aerial">Topographic & Aerial</option>
                        <option value="Construction & Layout">Construction & Layout</option>
                        <option value="GIS & Mapping">GIS & Mapping</option>
                      </select>
                    </div>

                  <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-800">
                    <ImageUploadField
                      label="Service Cover Photo"
                      value={editingService.mainImage || ""}
                      onChange={(url) =>
                        setEditingService({ ...editingService, mainImage: url })
                      }
                      helperText="Primary photo shown in catalog and header"
                      placeholder="/images/1.jpg"
                      aspectRatio="video"
                    />
                  </div>

                  <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-800">
                    <ImageUploadField
                      multiple
                      label="Service Photo Gallery"
                      values={editingService.gallery || []}
                      onChangeMultiple={(urls) =>
                        setEditingService({ ...editingService, gallery: urls })
                      }
                      helperText="Upload multiple field photos or project snapshots for this service"
                    />
                  </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Short Description
                    </label>
                    <textarea
                      rows={2}
                      value={editingService.shortDescription || ""}
                      onChange={(e) =>
                        setEditingService({ ...editingService, shortDescription: e.target.value })
                      }
                      className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Detailed Technical Description
                    </label>
                    <textarea
                      rows={5}
                      value={editingService.detailedDescription || ""}
                      onChange={(e) =>
                        setEditingService({ ...editingService, detailedDescription: e.target.value })
                      }
                      className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                    />
                  </div>

                  <div className="flex items-center gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-white">
                      <input
                        type="checkbox"
                        checked={editingService.published ?? true}
                        onChange={(e) =>
                          setEditingService({ ...editingService, published: e.target.checked })
                        }
                        className="rounded bg-slate-950 border-slate-700 text-amber-500"
                      />
                      <span>Published (Visible on site)</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-xs text-white">
                      <input
                        type="checkbox"
                        checked={editingService.featured ?? false}
                        onChange={(e) =>
                          setEditingService({ ...editingService, featured: e.target.checked })
                        }
                        className="rounded bg-slate-950 border-slate-700 text-amber-500"
                      />
                      <span>Featured on Homepage</span>
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    Bullet Features (One per line)
                  </label>
                  <textarea
                    rows={6}
                    value={(editingService.features || []).join("\n")}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        features: e.target.value.split("\n").filter((l) => l.trim()),
                      })
                    }
                    placeholder="Sub-centimeter accuracy\nAutoCAD DWG delivery\nRevenue department compliance"
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-3 font-mono"
                  />
                </div>
              )}

              {activeTab === "process" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300 uppercase">
                      Execution Steps
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingService({
                          ...editingService,
                          process: [
                            ...(editingService.process || []),
                            {
                              step: (editingService.process?.length || 0) + 1,
                              title: "New Step",
                              desc: "Step description",
                            },
                          ],
                        })
                      }
                      className="text-xs text-amber-400 hover:underline"
                    >
                      + Add Step
                    </button>
                  </div>

                  {(editingService.process || []).map((step, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-amber-400 font-mono font-bold">
                          Step #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingService({
                              ...editingService,
                              process: (editingService.process || []).filter((_, i) => i !== idx),
                            })
                          }
                          className="text-red-400 p-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const updated = [...(editingService.process || [])];
                          updated[idx].title = e.target.value;
                          setEditingService({ ...editingService, process: updated });
                        }}
                        className="w-full text-xs bg-slate-900 border border-slate-700 text-white rounded p-2"
                        placeholder="Step Title"
                      />
                      <input
                        type="text"
                        value={step.desc}
                        onChange={(e) => {
                          const updated = [...(editingService.process || [])];
                          updated[idx].desc = e.target.value;
                          setEditingService({ ...editingService, process: updated });
                        }}
                        className="w-full text-xs bg-slate-900 border border-slate-700 text-slate-300 rounded p-2"
                        placeholder="Description of activities in this step"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "equipment" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Hardware & Equipment Deployed (One per line)
                    </label>
                    <textarea
                      rows={5}
                      value={(editingService.equipment || []).join("\n")}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          equipment: e.target.value.split("\n").filter((l) => l.trim()),
                        })
                      }
                      className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-3 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Handover Deliverables (One per line)
                    </label>
                    <textarea
                      rows={5}
                      value={(editingService.deliverables || []).join("\n")}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          deliverables: e.target.value.split("\n").filter((l) => l.trim()),
                        })
                      }
                      className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-3 font-mono"
                    />
                  </div>
                </div>
              )}

              {/* Modal Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
