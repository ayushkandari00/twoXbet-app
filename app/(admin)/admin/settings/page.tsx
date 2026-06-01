"use client";

import { motion } from "framer-motion";
import { Settings, Bell, Shield, Palette, Database } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400">Configure platform-wide settings</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {[
          {
            icon: Palette,
            title: "Appearance",
            desc: "Customize the platform's look and feel",
            fields: [
              { label: "Platform Name", value: "twoXbet" },
              { label: "Primary Color", value: "#7c3aed" },
              { label: "Logo URL", value: "/logo.png" },
            ],
          },
          {
            icon: Bell,
            title: "Notifications",
            desc: "Configure automated notification rules",
            fields: [
              { label: "Pool closing alert (%)", value: "80" },
              { label: "Email notifications", value: "Enabled" },
              { label: "SMS alerts", value: "Disabled" },
            ],
          },
          {
            icon: Shield,
            title: "Security",
            desc: "Platform security and compliance settings",
            fields: [
              { label: "Min. age requirement", value: "18" },
              { label: "Daily ticket limit per user", value: "100" },
              { label: "2FA for admins", value: "Required" },
            ],
          },
          {
            icon: Database,
            title: "System",
            desc: "Database and system configuration",
            fields: [
              { label: "Platform version", value: "1.0.0" },
              { label: "Environment", value: "Production" },
            ],
          },
        ].map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,58,237,0.1)" }}>
                <section.icon className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <h2 className="font-bold text-white">{section.title}</h2>
                <p className="text-gray-400 text-xs">{section.desc}</p>
              </div>
            </div>
            <div className="space-y-4">
              {section.fields.map((field) => (
                <div key={field.label} className="flex items-center justify-between">
                  <label className="text-gray-400 text-sm">{field.label}</label>
                  <input
                    defaultValue={field.value}
                    className="input-dark w-48 py-2 text-sm text-right"
                  />
                </div>
              ))}
            </div>
            <button className="mt-5 px-5 py-2.5 rounded-xl font-semibold text-white btn-glow text-sm">
              Save {section.title}
            </button>
          </motion.div>
        ))}
      </div>
    </>
  );
}
