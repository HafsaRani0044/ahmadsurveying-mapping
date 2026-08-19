import React, { useState, useRef } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { MediaPickerModal } from "./MediaPickerModal";
import {
  Upload,
  FolderOpen,
  Image as ImageIcon,
  X,
  Trash2,
  Check,
  Plus,
  Loader2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

interface ImageUploadFieldProps {
  label?: string;
  value?: string;
  values?: string[];
  onChange?: (url: string) => void;
  onChangeMultiple?: (urls: string[]) => void;
  helperText?: string;
  placeholder?: string;
  multiple?: boolean;
  aspectRatio?: "square" | "video" | "wide" | "avatar" | "auto";
  previewClassName?: string;
  required?: boolean;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value = "",
  values = [],
  onChange,
  onChangeMultiple,
  helperText,
  placeholder = "/images/1.jpg or upload from computer",
  multiple = false,
  aspectRatio = "video",
  previewClassName = "",
  required = false,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useApp();

  // Helper for aspect ratio styling
  const getAspectClass = () => {
    switch (aspectRatio) {
      case "square":
        return "aspect-square max-w-[180px]";
      case "avatar":
        return "w-24 h-24 rounded-full";
      case "wide":
        return "aspect-[21/9] w-full max-h-52";
      case "video":
      default:
        return "aspect-video w-full max-h-48";
    }
  };

  const handleFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      if (multiple) {
        const res = await api.uploadMultipleImages(files);
        if (res.success && res.urls.length > 0) {
          const currentList = values || [];
          const updated = [...currentList, ...res.urls];
          if (onChangeMultiple) {
            onChangeMultiple(updated);
          }
          showToast(`Uploaded ${res.urls.length} image(s) successfully!`, "success");
        } else {
          showToast(res.message || "Failed to upload images", "error");
        }
      } else {
        const res = await api.uploadSingleImage(files[0]);
        if (res.success && res.url) {
          if (onChange) {
            onChange(res.url);
          }
          showToast("Image uploaded from computer successfully!", "success");
        } else {
          showToast(res.message || "Failed to upload image", "error");
        }
      }
    } catch (err) {
      console.error("Upload error:", err);
      showToast("Network error uploading file", "error");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleRemoveSingle = () => {
    if (onChange) {
      onChange("");
    }
  };

  const handleRemoveMultiple = (indexToRemove: number) => {
    if (onChangeMultiple && values) {
      const updated = values.filter((_, idx) => idx !== indexToRemove);
      onChangeMultiple(updated);
    }
  };

  const handlePickerSelect = (selectedUrl: string) => {
    if (multiple) {
      if (onChangeMultiple) {
        onChangeMultiple([...(values || []), selectedUrl]);
      }
    } else {
      if (onChange) {
        onChange(selectedUrl);
      }
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            {label} {required && <span className="text-amber-400">*</span>}
          </label>
          {helperText && (
            <span className="text-[11px] text-slate-400">{helperText}</span>
          )}
        </div>
      )}

      {/* MULTIPLE IMAGES / GALLERY MODE */}
      {multiple ? (
        <div className="space-y-3">
          {/* Gallery Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {(values || []).map((imgUrl, idx) => (
              <div
                key={idx}
                className="relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-video shadow-md"
              >
                <img
                  src={imgUrl}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/ahmlogo.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <a
                    href={imgUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg"
                    title="View Full Size"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleRemoveMultiple(idx)}
                    className="p-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg"
                    title="Delete Image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="absolute bottom-1 left-1 bg-slate-900/90 text-slate-400 text-[9px] px-1.5 py-0.5 rounded font-mono">
                  #{idx + 1}
                </div>
              </div>
            ))}

            {/* Drop / Add Card */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`rounded-xl border-2 border-dashed aspect-video flex flex-col items-center justify-center p-2 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-amber-400 bg-amber-500/10 text-amber-300"
                  : "border-slate-700 hover:border-amber-400/70 bg-slate-950/50 text-slate-400 hover:text-white"
              }`}
            >
              {isUploading ? (
                <Loader2 className="w-5 h-5 animate-spin text-amber-400" />
              ) : (
                <>
                  <Plus className="w-5 h-5 text-amber-400 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    Upload Photos
                  </span>
                  <span className="text-[9px] text-slate-500">From Computer</span>
                </>
              )}
            </div>
          </div>

          {/* Action Toolbar for Multiple */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors"
            >
              {isUploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>Upload from Computer</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPicker(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Choose from Media Library</span>
            </button>
          </div>
        </div>
      ) : (
        /* SINGLE IMAGE MODE */
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            {/* Preview Box */}
            <div className="sm:col-span-4 md:col-span-4">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative rounded-xl overflow-hidden border-2 bg-slate-950 flex items-center justify-center group ${getAspectClass()} ${previewClassName} ${
                  isDragging
                    ? "border-amber-400 ring-2 ring-amber-400/30"
                    : "border-slate-800 hover:border-slate-700"
                }`}
              >
                {value ? (
                  <>
                    <img
                      src={value}
                      alt={label || "Uploaded Image"}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${
                        aspectRatio === "avatar" ? "rounded-full" : ""
                      }`}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/images/ahmlogo.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                      <a
                        href={value}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg shadow"
                        title="Open image"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg shadow"
                        title="Upload Replacement from Computer"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveSingle}
                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg shadow"
                        title="Remove Image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="p-4 text-center cursor-pointer flex flex-col items-center justify-center space-y-1.5"
                  >
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                    <p className="text-[11px] font-bold text-slate-400">No Image Set</p>
                    <p className="text-[9px] text-slate-500">Drag photo here or upload</p>
                  </div>
                )}

                {isUploading && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 text-amber-400 space-y-1">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="text-[10px] font-mono font-bold">Uploading...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Input & Action Buttons */}
            <div className="sm:col-span-8 md:col-span-8 space-y-3">
              {/* Direct Path / URL Input */}
              <div>
                <div className="relative">
                  <input
                    type="text"
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange && onChange(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg pl-3 pr-8 py-2 font-mono"
                  />
                  {value && (
                    <button
                      type="button"
                      onClick={handleRemoveSingle}
                      className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white"
                      title="Clear"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors disabled:opacity-50"
                >
                  {isUploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>Upload from Computer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPicker(true)}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border border-slate-700 transition-colors"
                >
                  <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>Choose from Library</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                Accepts JPG, PNG, WebP, SVG from your local drive. You can also paste an external image link or local path.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input for Native File Browser */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        accept="image/*"
        className="hidden"
        disabled={isUploading}
        onChange={handleFileInputChange}
      />

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={showPicker}
        onClose={() => setShowPicker(false)}
        onSelect={handlePickerSelect}
        title={`Select Image for ${label || "Field"}`}
      />
    </div>
  );
};
