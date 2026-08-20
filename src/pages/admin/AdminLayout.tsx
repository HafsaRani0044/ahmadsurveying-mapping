import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { api } from "../../services/api";
import {
  LayoutDashboard,
  Layers,
  Briefcase,
  FileText,
  Users,
  MessageSquare,
  HelpCircle,
  Image,
  Settings,
  Globe,
  UserCheck,
  LogOut,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Compass,
  Bell,
  Lock,
} from "lucide-react";

export const AdminLayout: React.FC = () => {
  const { adminUser, setAdminUser, showToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    // Check auth
   const token = localStorage.getItem("ahmad_admin_token") || localStorage.getItem("ahmed_admin_token");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    const loadStats = async () => {
      try {
        const data = await api.getStatsOverview();
        setStats(data);
      } catch (err) {
        console.error("Failed to load admin stats:", err);
      }
    };
    loadStats();
  }, [navigate, location.pathname]);

  const handleLogout = () => {
    api.logout();
    setAdminUser(null);
    showToast("Logged out from Admin Portal", "info");
    navigate("/admin/login");
  };

  const navItems = [
    { label: "Dashboard Overview", path: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Homepage CMS", path: "/admin/home-cms", icon: <FileText className="w-4 h-4" /> },
    { label: "About Page CMS", path: "/admin/about-cms", icon: <Compass className="w-4 h-4" /> },
    { label: "Services Manager", path: "/admin/services", icon: <Layers className="w-4 h-4" />, count: stats?.totalServices },
    { label: "Projects Portfolio", path: "/admin/projects", icon: <Briefcase className="w-4 h-4" />, count: stats?.totalProjects },
    {
      label: "Leads & Quotes CRM",
      path: "/admin/leads",
      icon: <MessageSquare className="w-4 h-4" />,
      badge: stats?.newQuotes + stats?.newContacts > 0 ? `${stats?.newQuotes + stats?.newContacts} New` : undefined,
    },
    { label: "Media Library", path: "/admin/media", icon: <Image className="w-4 h-4" /> },
    { label: "Testimonials", path: "/admin/testimonials", icon: <UserCheck className="w-4 h-4" /> },
    { label: "Team Members", path: "/admin/team", icon: <Users className="w-4 h-4" /> },
    { label: "FAQs Manager", path: "/admin/faqs", icon: <HelpCircle className="w-4 h-4" /> },
    { label: "Site & Office Info", path: "/admin/settings", icon: <Settings className="w-4 h-4" /> },
    { label: "SEO & Metadata", path: "/admin/seo", icon: <Globe className="w-4 h-4" /> },
    { label: "Admin Profile", path: "/admin/profile", icon: <Lock className="w-4 h-4" /> },
  ];

  const isActive = (path: string) => {
    if (path === "/admin" && location.pathname === "/admin") return true;
    if (path !== "/admin" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar Desktop */}
      <aside
        className={`hidden md:flex flex-col bg-slate-900 border-r border-slate-800 transition-all duration-300 z-30 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Brand */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-3 overflow-hidden">
            <img
              src="/images/ahmlogo.jpg"
              alt="Logo"
              className="w-9 h-9 rounded-lg object-cover border border-amber-500 flex-shrink-0"
            />
            {sidebarOpen && (
              <div className="truncate">
                <span className="block font-bold text-sm text-white">Ahmad CMS</span>
                <span className="block text-[10px] text-amber-400 font-mono uppercase">Control Portal</span>
              </div>
            )}
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white p-1 rounded-md bg-slate-800"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive(item.path)
                  ? "bg-amber-400 text-slate-950 shadow-md font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
              title={!sidebarOpen ? item.label : undefined}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              {sidebarOpen && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge ? (
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  ) : item.count !== undefined ? (
                    <span className="text-[10px] text-slate-400 font-mono">{item.count}</span>
                  ) : null}
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Footer info & Logout */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-amber-400 bg-slate-800/80 hover:bg-slate-800"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {sidebarOpen && <span>View Live Website</span>}
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-900/50">
        {/* Top Navbar */}
        <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-8 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs font-mono text-slate-400 hidden sm:block">
              <span className="text-emerald-400">● LIVE CMS ENGINE</span> | Ahmad GeoMapping & Surveying (Pvt Ltd)
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
            >
              <span>Live Website</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
              <img
                src={adminUser?.avatar || "/images/ahmlogo.jpg"}
                alt="Admin"
                className="w-8 h-8 rounded-full border border-amber-500 object-cover"
              />
              <div className="hidden sm:block text-left">
                <span className="block text-xs font-bold text-white">{adminUser?.name || "Chief Administrator"}</span>
                <span className="block text-[10px] text-slate-400 font-mono uppercase">{adminUser?.role || "SuperAdmin"}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-1 z-30">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold ${
                  isActive(item.path) ? "bg-amber-400 text-slate-950 font-bold" : "text-slate-300"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-800">
              <button
                onClick={handleLogout}
                className="w-full text-left py-2 px-3 text-xs text-red-400 font-bold"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* Page Outlet */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
