"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { DollarSign, Users, Layers, CreditCard, Ticket, TrendingUp } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { mockRevenueData, mockPayments } from "@/lib/mock-data";
import { formatCurrency, formatDateTime } from "@/lib/utils";

const adminStats = [
  { label: "Total Revenue", value: 5200000, prefix: "₹", icon: DollarSign, color: "text-gold", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)", growth: "+12.4%" },
  { label: "Total Users", value: 48291, prefix: "", icon: Users, color: "text-blue-400", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.2)", growth: "+8.1%" },
  { label: "Active Pools", value: 3, prefix: "", icon: Layers, color: "text-purple-400", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.2)", growth: "" },
  { label: "Pending Payments", value: 2, prefix: "", icon: CreditCard, color: "text-red-400", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.2)", growth: "" },
  { label: "Tickets Sold", value: 128490, prefix: "", icon: Ticket, color: "text-green-400", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)", growth: "+19.3%" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm">
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-bold">
            {p.name === "revenue" ? "₹" : ""}{p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminOverviewPage() {
  const pendingPayments = mockPayments.filter((p) => p.status === "pending");

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Admin Overview</h1>
        <p className="text-gray-400">Platform performance and key metrics at a glance.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {adminStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="stat-card"
            style={{ borderColor: stat.border }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: stat.bg }}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className={`text-xl lg:text-2xl font-bold ${stat.color}`}>
              <AnimatedCounter value={stat.value} prefix={stat.prefix} duration={1800} />
            </div>
            <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
            {stat.growth && (
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-green-400" />
                <span className="text-green-400 text-xs">{stat.growth}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="font-bold text-white mb-6">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockRevenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#7c3aed" strokeWidth={2} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Ticket Sales Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="font-bold text-white mb-6">Ticket Sales</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockRevenueData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tickets" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Pending Payments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-bold text-white">Pending Payment Requests</h2>
          <a href="/admin/payments" className="text-sm text-primary-400 hover:text-primary-300">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Amount</th>
                <th>Transaction ID</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>
                    <div>
                      <p className="font-semibold text-white">{payment.userName}</p>
                      <p className="text-gray-500 text-xs">{payment.userEmail}</p>
                    </div>
                  </td>
                  <td>
                    <span className="text-gold font-bold">{formatCurrency(payment.amount)}</span>
                  </td>
                  <td>
                    <span className="font-mono text-xs text-gray-400">{payment.transactionId}</span>
                  </td>
                  <td className="text-gray-400 text-sm">{formatDateTime(payment.submittedAt)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>
                        Verify
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444" }}>
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </>
  );
}
