import React, { useState } from "react";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { Lock, User, Mail, Save, ShieldCheck } from "lucide-react";

export const AdminProfile: React.FC = () => {
  const { adminUser, setAdminUser, showToast } = useApp();

  const [name, setName] = useState(adminUser?.name || "Chief Administrator");
  const [email, setEmail] = useState(adminUser?.email || "admin@ahmedsurveying.com");
  const [avatar, setAvatar] = useState(adminUser?.avatar || "/images/ahmlogo.jpg");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPass, setChangingPass] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.updateAdminProfile({ name, email, avatar });
      if (res.success && res.user) {
        setAdminUser(res.user);
        showToast("Profile details updated successfully!", "success");
      } else {
        showToast(res.message || "Failed to update profile", "error");
      }
    } catch (err) {
      showToast("Network error updating profile", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      showToast("New passwords do not match", "warning");
      return;
    }

    setChangingPass(true);
    try {
      const res = await api.changePassword(currentPassword, newPassword);
      if (res.success) {
        showToast("Password updated successfully!", "success");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        showToast(res.message || "Incorrect current password", "error");
      }
    } catch (err) {
      showToast("Network error changing password", "error");
    } finally {
      setChangingPass(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Admin Security & Profile
        </h1>
        <p className="text-xs text-slate-400">
          Manage administrator credentials, display information, and account security.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Info */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Administrator Information</span>
          </h3>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Admin Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
              />
            </div>

            <div className="pt-2 border-t border-slate-800">
              <ImageUploadField
                label="Admin Avatar / Photo"
                value={avatar || "/images/ahmlogo.jpg"}
                onChange={(url) => setAvatar(url)}
                helperText="Upload your custom administrator profile picture"
                placeholder="/images/ahmlogo.jpg"
                aspectRatio="square"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{savingProfile ? "Saving..." : "Update Profile"}</span>
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-emerald-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Change Portal Password</span>
          </h3>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Current Password
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-lg p-2.5"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={changingPass}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{changingPass ? "Updating..." : "Update Password"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
