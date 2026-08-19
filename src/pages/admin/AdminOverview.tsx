import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import {
  LayoutDashboard,
  Layers,
  Briefcase,
  MessageSquare,
  Image,
  Users,
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  FileText,
  Settings,
  HelpCircle,
} from "lucide-react";

export const AdminOverview: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useApp();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getStatsOverview();
        setStats(data);
      } catch (err) {
        console.error("Failed to load stats overview:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleUpdateLeadStatus = async (id: string, isQuote: boolean, newStatus: string) => {
    try {
      if (isQuote) {
        await api.updateQuoteRequest(id, { status: newStatus as any });
      } else {
        await api.updateContactLead(id, { status: newStatus as any });
      }
      showToast("Status updated", "success");
      const data = await api.getStatsOverview();
      setStats(data);
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  if (loading) {
    return <div className="text-slate-400 text-xs font-mono">Loading dashboard metrics...</div>;
  }

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            System Administration Dashboard
          </h1>
          <p className="text-xs text-slate-400">
            Real-time management for Ahmad GeoMapping & Surveying (Pvt Ltd) content and customer leads.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/services"
            className="px-3 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            + New Service
          </Link>
          <Link
            to="/admin/projects"
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border border-slate-700"
          >
            + New Project
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Services Catalog</span>
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{stats?.totalServices || 0}</div>
          <div className="text-[11px] text-emerald-400 font-medium">
            {stats?.publishedServices || 0} Live on website
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Survey Projects</span>
            <Briefcase className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{stats?.totalProjects || 0}</div>
          <div className="text-[11px] text-slate-400">
            {stats?.publishedProjects || 0} Published in Portfolio
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Quote Requests</span>
            <MessageSquare className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">{stats?.totalQuotes || 0}</div>
          <div className="text-[11px] text-amber-400 font-bold">
            {stats?.newQuotes || 0} Unprocessed New Quotes
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase">Contact Inquiries</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{stats?.totalContacts || 0}</div>
          <div className="text-[11px] text-amber-400 font-bold">
            {stats?.newContacts || 0} New Messages
          </div>
        </div>
      </div>

      {/* Quick Navigation Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Homepage CMS", path: "/admin/home-cms", icon: <FileText className="w-4 h-4 text-amber-400" /> },
          { label: "About Page CMS", path: "/admin/about-cms", icon: <Briefcase className="w-4 h-4 text-blue-400" /> },
          { label: "Media Library", path: "/admin/media", icon: <Image className="w-4 h-4 text-purple-400" /> },
          { label: "Testimonials", path: "/admin/testimonials", icon: <Star className="w-4 h-4 text-amber-400" /> },
          { label: "FAQs Manager", path: "/admin/faqs", icon: <HelpCircle className="w-4 h-4 text-emerald-400" /> },
          { label: "Site & SEO Settings", path: "/admin/settings", icon: <Settings className="w-4 h-4 text-slate-400" /> },
        ].map((sc, i) => (
          <Link
            key={i}
            to={sc.path}
            className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center gap-2.5 text-xs font-semibold text-slate-200 transition-colors"
          >
            {sc.icon}
            <span className="truncate">{sc.label}</span>
          </Link>
        ))}
      </div>

      {/* Recent Leads Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Quotes */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>Recent Quote Requests</span>
            </h3>
            <Link to="/admin/leads" className="text-xs text-amber-400 hover:underline">
              View All ({stats?.totalQuotes || 0})
            </Link>
          </div>

          <div className="space-y-3">
            {stats?.recentQuotes?.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">No quote requests registered yet.</p>
            ) : (
              stats?.recentQuotes?.map((quote: any) => (
                <div
                  key={quote.id}
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 truncate">
                    <div className="font-bold text-white truncate">{quote.name}</div>
                    <div className="text-slate-400 truncate">
                      {quote.service} • <span className="text-amber-400">{quote.projectLocation}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {new Date(quote.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={quote.status}
                      onChange={(e) => handleUpdateLeadStatus(quote.id, true, e.target.value)}
                      className="text-[11px] bg-slate-900 border border-slate-700 text-white rounded p-1"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Contacts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Recent Contact Inquiries</span>
            </h3>
            <Link to="/admin/leads" className="text-xs text-emerald-400 hover:underline">
              View All ({stats?.totalContacts || 0})
            </Link>
          </div>

          <div className="space-y-3">
            {stats?.recentContacts?.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">No contact messages received yet.</p>
            ) : (
              stats?.recentContacts?.map((contact: any) => (
                <div
                  key={contact.id}
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 truncate">
                    <div className="font-bold text-white truncate">{contact.name}</div>
                    <div className="text-slate-400 truncate">
                      {contact.subject || contact.phone || "General Message"}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={contact.status}
                      onChange={(e) => handleUpdateLeadStatus(contact.id, false, e.target.value)}
                      className="text-[11px] bg-slate-900 border border-slate-700 text-white rounded p-1"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
