import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { QuoteRequest, ContactLead } from "../../types";
import {
  MessageSquare,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Trash2,
  Save,
  Download,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ExternalLink,
  ChevronRight,
  Filter,
} from "lucide-react";

export const AdminLeads: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"quotes" | "contacts">("quotes");
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [contacts, setContacts] = useState<ContactLead[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const { showToast } = useApp();

  const loadData = async () => {
    setLoading(true);
    try {
      const [qList, cList] = await Promise.all([
        api.getQuoteRequests(),
        api.getContactLeads(),
      ]);
      setQuotes(qList);
      setContacts(cList);
    } catch (err) {
      console.error("Failed to load leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      if (activeTab === "quotes") {
        await api.updateQuoteRequest(id, { status: newStatus as any });
      } else {
        await api.updateContactLead(id, { status: newStatus as any });
      }
      showToast("Status updated successfully", "success");
      loadData();
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    try {
      if (activeTab === "quotes") {
        await api.updateQuoteRequest(selectedLead.id, { adminNotes });
      } else {
        await api.updateContactLead(selectedLead.id, { adminNotes });
      }
      showToast("Admin notes saved", "success");
      loadData();
    } catch (err) {
      showToast("Failed to save notes", "error");
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this lead record?")) return;
    try {
      if (activeTab === "quotes") {
        await api.deleteQuoteRequest(id);
      } else {
        await api.deleteContactLead(id);
      }
      showToast("Record deleted", "success");
      setSelectedLead(null);
      loadData();
    } catch (err) {
      showToast("Failed to delete record", "error");
    }
  };

  const currentList = activeTab === "quotes" ? quotes : contacts;

  const filtered = currentList.filter((item: any) => {
    if (!item) return false;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const query = (searchQuery || "").toLowerCase();
    const name = (item.name || "").toLowerCase();
    const phone = (item.phone || "").toLowerCase();
    const email = (item.email || "").toLowerCase();
    const loc = (item.projectLocation || "").toLowerCase();
    const service = (item.service || "").toLowerCase();

    const matchesSearch =
      name.includes(query) ||
      phone.includes(query) ||
      email.includes(query) ||
      loc.includes(query) ||
      service.includes(query);
    return matchesStatus && matchesSearch;
  });

  const exportCSV = () => {
    const rows = filtered.map((item: any) => ({
      Date: new Date(item.createdAt).toISOString(),
      Name: item.name,
      Phone: item.phone,
      Email: item.email,
      Service: item.service || "N/A",
      Location: item.projectLocation || "N/A",
      Status: item.status,
      Message: item.message || "",
    }));

    if (rows.length === 0) {
      showToast("No data to export", "warning");
      return;
    }

    const headers = Object.keys(rows[0]).join(",");
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows.map((r) => Object.values(r).map((v) => `"${v}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ahmad_leads_${activeTab}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Leads & Inquiries CRM
          </h1>
          <p className="text-xs text-slate-400">
            Track customer requests, assign dispatch notes, and contact prospects via WhatsApp or phone.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 border border-slate-700"
        >
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => {
            setActiveTab("quotes");
            setSelectedLead(null);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            activeTab === "quotes"
              ? "bg-amber-400 text-slate-950 shadow-md"
              : "bg-slate-900 text-slate-400 hover:text-white"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Quote Requests ({quotes.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("contacts");
            setSelectedLead(null);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            activeTab === "contacts"
              ? "bg-amber-400 text-slate-950 shadow-md"
              : "bg-slate-900 text-slate-400 hover:text-white"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Contact Messages ({contacts.length})</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search name, phone, email, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-9 pr-3 py-2"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400 font-bold uppercase">Status:</span>
          {["all", "new", "in_progress", "contacted", "completed"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase transition-colors ${
                statusFilter === st
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Leads Table + Detail Slide Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table List */}
        <div className={`space-y-3 ${selectedLead ? "lg:col-span-7" : "lg:col-span-12"}`}>
          {filtered.length === 0 ? (
            <div className="p-12 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-500 text-xs">
              No leads found matching current filters.
            </div>
          ) : (
            filtered.map((item: any) => {
              const isSelected = selectedLead?.id === item.id;
              const rawCleanPhone = item.phone.replace(/[^0-9]/g, "");

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedLead(item);
                    setAdminNotes(item.adminNotes || "");
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-slate-800 border-amber-400 shadow-lg"
                      : item.status === "new"
                      ? "bg-slate-900/90 border-amber-500/40"
                      : "bg-slate-900 border-slate-800 hover:bg-slate-850"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{item.name}</span>
                      {item.company && (
                        <span className="text-[10px] text-slate-400 font-mono">({item.company})</span>
                      )}
                      <span
                        className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          item.status === "new"
                            ? "bg-amber-400 text-slate-950"
                            : item.status === "completed"
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3">
                      <span className="text-amber-400 font-medium">{item.service || item.subject}</span>
                      {item.projectLocation && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span>{item.projectLocation}</span>
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={`https://wa.me/${rawCleanPhone}?text=${encodeURIComponent(
                        `Hello ${item.name}, this is Ahmad GeoMapping & Surveying regarding your inquiry.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-emerald-950 text-emerald-300 hover:bg-emerald-900 rounded-lg border border-emerald-800"
                      title="WhatsApp Direct"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={`tel:${item.phone}`}
                      className="p-2 bg-slate-950 text-slate-300 hover:bg-slate-800 rounded-lg border border-slate-700"
                      title="Call"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>

                    <select
                      value={item.status}
                      onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                      className="text-[11px] bg-slate-950 border border-slate-700 text-white rounded p-1.5"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>

                    <button
                      onClick={() => handleDeleteLead(item.id)}
                      className="p-2 bg-slate-950 hover:bg-red-950/60 text-red-400 rounded-lg border border-slate-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Lead Details Sidebar */}
        {selectedLead && (
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 sticky top-20">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-amber-400 font-mono uppercase block">
                  Lead Details • {selectedLead.id}
                </span>
                <h3 className="text-lg font-bold text-white">{selectedLead.name}</h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Close ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-500 block text-[10px]">Phone</span>
                  <a href={`tel:${selectedLead.phone}`} className="text-amber-400 font-bold hover:underline">
                    {selectedLead.phone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Email</span>
                  <a href={`mailto:${selectedLead.email}`} className="text-white hover:underline truncate block">
                    {selectedLead.email}
                  </a>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Service / Scope</span>
                  <span className="text-white font-medium">{selectedLead.service || selectedLead.subject}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Location</span>
                  <span className="text-white font-medium">{selectedLead.projectLocation || "Pakistan"}</span>
                </div>
              </div>

              {selectedLead.estimatedArea && (
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                  <span className="text-slate-500 block">Estimated Area:</span>
                  <span className="text-amber-300 font-bold">{selectedLead.estimatedArea}</span>
                </div>
              )}

              <div className="space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Customer Message:</span>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 leading-relaxed whitespace-pre-line">
                  {selectedLead.message || "No specific comments submitted."}
                </div>
              </div>

              {/* Admin Internal Notes */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-amber-400 font-bold uppercase text-[10px]">
                  Internal Admin / Dispatch Notes:
                </span>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="e.g. Quoted PKR 45,000 for RTK grid survey. Field visit scheduled for Tuesday."
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                />
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Internal Note</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
