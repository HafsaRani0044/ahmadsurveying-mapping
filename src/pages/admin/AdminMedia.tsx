import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { MediaItem } from "../../types";
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Trash2,
  Check,
  Search,
  Plus,
  ExternalLink,
} from "lucide-react";

export const AdminMedia: React.FC = () => {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useApp();

  const loadMedia = async () => {
    setLoading(true);
    try {
      const list = await api.getMediaList();
      setMedia(list);
    } catch (err) {
      console.error("Failed to load media list:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        await api.uploadMedia(files[i]);
      }
      showToast("Media files uploaded successfully!", "success");
      loadMedia();
    } catch (err) {
      showToast("Failed to upload media files", "error");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showToast("Image URL copied to clipboard!", "success");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete image "${name}"?`)) return;
    try {
      await api.deleteMedia(id);
      showToast("Image deleted", "success");
      loadMedia();
    } catch (err) {
      showToast("Failed to delete media", "error");
    }
  };

  const filtered = media.filter((m) => {
    const titleOrName = (m.title || m.filename || (m as { name?: string }).name || "").toLowerCase();
    const url = (m.url || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();
    const tagMatch = (m.tag && m.tag.toLowerCase().includes(query)) ||
      ((m as { tags?: string[] }).tags?.some((t) => (t || "").toLowerCase().includes(query)));
    return titleOrName.includes(query) || url.includes(query) || tagMatch;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Media & Asset Library
          </h1>
          <p className="text-xs text-slate-400">
            Upload and manage site photos, CAD blueprints, equipment graphics, and project showcase media.
          </p>
        </div>

        <div>
          <label className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload New Files"}</span>
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search image name or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-9 pr-3 py-2"
          />
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Total: <span className="text-white font-bold">{media.length}</span> Assets
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden group flex flex-col justify-between hover:border-amber-500/50 transition-all shadow-md"
          >
            <div className="relative h-36 bg-slate-950 overflow-hidden flex items-center justify-center">
              <img
                src={item.url}
                alt={item.title || item.filename || "Media asset"}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => handleCopyUrl(item.url, item.id)}
                  className="p-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg shadow-md font-bold text-xs"
                  title="Copy URL"
                >
                  {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg shadow-md"
                  title="Open image"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={() => handleDelete(item.id, item.title || item.filename || "image")}
                  className="p-2 bg-red-950 hover:bg-red-900 text-red-300 rounded-lg shadow-md border border-red-800"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-3 space-y-1">
              <span className="block text-xs font-bold text-white truncate" title={item.title || item.filename}>
                {item.title || item.filename || "Untitled Image"}
              </span>
              <span className="block text-[10px] text-slate-500 font-mono truncate" title={item.url}>
                {item.url}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
