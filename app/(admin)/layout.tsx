"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Layers,
  Ticket,
  Users,
  CreditCard,
  Trophy,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
  ChevronRight,
  Shield,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/useAuthStore";

const adminNavItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/pools", icon: Layers, label: "Pools" },
  { href: "/admin/tickets", icon: Ticket, label: "Tickets" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/payments", icon: CreditCard, label: "Payments", badge: 2 },
  { href: "/admin/winners", icon: Trophy, label: "Winners" },
  { href: "/admin/reports", icon: BarChart3, label: "Reports" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

function AdminSidebar({ isMobileOpen, onClose }: { isMobileOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary-600 to-accent-blue">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl">
            <span className="text-white">twoX</span>
            <span className="gradient-text">bet</span>
          </span>
        </Link>
        <div className="flex items-center gap-1.5 mt-3">
          <Shield className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs text-gold font-semibold uppercase tracking-wider">Admin Panel</span>
        </div>
      </div>

      <div className="p-4 mx-4 mt-4 rounded-xl" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center font-bold text-white text-sm">
            A
          </div>
          <div>
            <p className="font-semibold text-white text-sm">{user?.name}</p>
            <p className="text-gold text-xs">Super Admin</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar mt-2">
        {adminNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`sidebar-item ${isActive ? "active" : ""}`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {isActive && <ChevronRight className="w-4 h-4 text-primary-400" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button onClick={handleLogout} className="sidebar-item w-full">
          <LogOut className="w-5 h-5 text-red-400" />
          <span className="text-red-400">Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div
        className="hidden lg:flex flex-col w-64 h-screen sticky top-0 border-r border-white/5"
        style={{ background: "rgba(10,8,16,0.98)", backdropFilter: "blur(20px)" }}
      >
        <SidebarContent />
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 z-50 border-r border-white/5"
              style={{ background: "rgba(10,8,16,0.98)" }}
            >
              <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 text-gray-400">
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else if (user?.role !== "ADMIN") {
      router.push("/dashboard");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar isMobileOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header
          className="h-16 flex items-center justify-between px-4 lg:px-6 border-b border-white/5 sticky top-0 z-30"
          style={{ background: "rgba(10,8,16,0.98)", backdropFilter: "blur(20px)" }}
        >
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:flex items-center gap-2">
            <Shield className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-semibold">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
          </div>
        </header>

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 overflow-y-auto p-4 lg:p-6"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
