"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, Camera, Save } from "lucide-react";
import { useAuthStore } from "@/lib/store/useAuthStore";

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Profile Settings</h1>
        <p className="text-gray-400">Manage your account information.</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Avatar Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-bold text-white mb-6">Profile Photo</h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                {user?.name?.charAt(0) || "U"}
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center border-2 border-background">
                <Camera className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <div>
              <p className="text-white font-semibold mb-1">{user?.name}</p>
              <p className="text-gray-400 text-sm">Member since Jan 2026</p>
              <p className="text-xs text-gray-500 mt-2">JPG, PNG up to 2MB</p>
            </div>
          </div>
        </motion.div>

        {/* Personal Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-bold text-white mb-6">Personal Information</h2>
          <div className="space-y-4">
            {[
              { id: "name", label: "Full Name", icon: User, type: "text" },
              { id: "email", label: "Email Address", icon: Mail, type: "email" },
              { id: "phone", label: "Phone Number", icon: Phone, type: "tel" },
            ].map((field) => (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <div className="relative">
                  <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type={field.type}
                    value={form[field.id as keyof typeof form]}
                    onChange={(e) => setForm((p) => ({ ...p, [field.id]: e.target.value }))}
                    className="input-dark pl-10"
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="mt-6 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white btn-glow"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </button>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-bold text-white mb-6">Security</h2>
          <div className="space-y-4">
            {["Current Password", "New Password", "Confirm New Password"].map((label) => (
              <div key={label}>
                <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type="password" placeholder="••••••••" className="input-dark pl-10" />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-gray-300 border border-white/10 hover:border-white/20 transition-all">
            <Lock className="w-4 h-4" />
            Update Password
          </button>
        </motion.div>
      </div>
    </>
  );
}
