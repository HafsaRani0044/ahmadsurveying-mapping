import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { MediaItem } from "../../types";
import {
  X,
  Search,
  Upload,
  Image as ImageIcon,
  Check,
  Loader2,
  FolderOpen,
} from "lucide-react";

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  title = "Select Image from Media Library",
}) => {
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  // Predefined default survey assets for quick selection
  const defaultAssets = [
    { url: "/images/ahmlogo.jpg", title: "Ahmad Surveying Logo" },
    { url: "/images/b.webp", title: "GNSS RTK Field Crew" },
    { url: "/images/3d.jpeg", title: "3D Geodetic Digital Model" },
    { url: "/images/bann.jpg", title: "Surveying Equipment Banner" },
    { url: "/images/1.jpg", title: "Topographic Site Layout" },
    { url: "/images/2.jpg", title: "Cadastral Boundary Survey" },
    { url: "/images/3.jpg", title: "Commercial Grid Alignment" },
    { url: "/images/4.jpg", title: "Road Cross Section Survey" },
    { url: "/images/nn.jpg", title: "Total Station Transit" },
    { url: "/images/tt.jpg", title: "Licensed Survey Crew" },
    { url: "/images/ll.jpeg", title: "Precision Optical Level" },
    { url: "/images/dii.jpg", title: "AutoCAD Drawing Package" },
    { url: "/images/b2.webp", title: "Fast Turnaround Fieldwork" },
    { url: "/images/sd.jpg", title: "Client Satisfaction Benchmark" },
    { url: "/images/gpss.webp", title: "GPS RTK Controller" },
    { url: "/images/rtk.png", title: "RTK Satellite Rover" },
    { url: "/images/dron.jpg", title: "DJI RTK Drone Photogrammetry" },
    { url: "/images/dem.jpg", title: "Boundary Demarcation Pillars" },
    { url: "/images/floor.jpg", title: "Laser Leveling & Floor Flatness" },
  ];

  const loadMedia = async () => {
    setLoading(true);
    try {
      const data = await api.getMedia();
      setMediaList(data || []);
    } catch (err) {
      console.error("Failed to load media:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadMedia();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadList = Array.from(files);
      const res = await api.uploadMultipleImages(uploadList);
      if (res.success && res.urls.length > 0) {
        await loadMedia();
        setSelectedUrl(res.urls[0]);
      }
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Combine uploaded media with default assets (avoid duplicates)
  const combinedList = [
    ...(Array.isArray(mediaList) ? mediaList : [])
      .filter((m) => m && m.url)
      .map((m) => ({ url: m.url || "", title: m.title || m.filename || (m as { name?: string }).name || "Media Asset", id: m.id })),
    ...defaultAssets.filter((d) => !(Array.isArray(mediaList) ? mediaList : []).some((m) => m && m.url === d.url)),
  ];

  const searchNormalized = (search || "").toLowerCase();
  const filtered = combinedList.filter((item) => {
    if (!item) return false;
    const title = (item.title || "").toLowerCase();
    const url = (item.url || "").toLowerCase();
    return title.includes(searchNormalized) || url.includes(searchNormalized);
  });

  const handleConfirmSelect = () => {
    if (selectedUrl) {
      onSelect(selectedUrl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base text-white">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-slate-900/90 p-4 border-b border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search images by name or path..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-9 pr-3 py-2"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shadow-sm">
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              ) : (
                <Upload className="w-4 h-4 text-amber-400" />
              )}
              <span>{uploading ? "Uploading..." : "Upload from Computer"}</span>
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={handleUpload}
              />
            </label>
          </div>
        </div>

        {/* Image Grid */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950/40">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-amber-400 mb-2" />
              <p className="text-xs font-mono">Loading media assets...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400 text-center">
              <FolderOpen className="w-12 h-12 text-slate-600 mb-2" />
              <p className="text-sm font-bold text-slate-300">No images found</p>
              <p className="text-xs text-slate-500 mt-1">Upload a photo from your computer to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filtered.map((item, idx) => {
                const isSelected = selectedUrl === item.url;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedUrl(item.url)}
                    onDoubleClick={() => {
                      onSelect(item.url);
                      onClose();
                    }}
                    className={`relative rounded-xl overflow-hidden border-2 cursor-pointer group bg-slate-900 aspect-square transition-all ${
                      isSelected
                        ? "border-amber-400 ring-2 ring-amber-400/40"
                        : "border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/images/ahmlogo.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-80" />
                    
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-amber-400 text-slate-950 rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    )}

                    <div className="absolute bottom-0 inset-x-0 p-2 text-left">
                      <p className="text-[10px] text-white font-medium truncate leading-tight">
                        {item.title}
                      </p>
                      <p className="text-[9px] text-slate-400 truncate font-mono">
                        {item.url}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400 font-mono truncate max-w-sm">
            {selectedUrl ? (
              <span>Selected: <span className="text-amber-400">{selectedUrl}</span></span>
            ) : (
              <span>Click an image or double-click to insert immediately</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selectedUrl}
              onClick={handleConfirmSelect}
              className="px-5 py-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>Use Selected Image</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
