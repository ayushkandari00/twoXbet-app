"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye, Ban, CheckCircle } from "lucide-react";
import { mockUsers } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">User Management</h1>
        <p className="text-gray-400">{mockUsers.length} registered users</p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="input-dark pl-10"
        />
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Total Tickets</th>
                <th>Total Invested</th>
                <th>Wallet Balance</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{user.name}</p>
                        <p className="text-gray-500 text-xs">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={user.role === "ADMIN" ? "badge-won" : "badge-active"}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>{user.totalTicketsPurchased}</td>
                  <td>{formatCurrency(user.totalAmountInvested)}</td>
                  <td className="text-gold font-semibold">{formatCurrency(user.walletBalance)}</td>
                  <td className="text-gray-400 text-sm">{formatDate(user.createdAt)}</td>
                  <td>
                    <span className={user.status === "active" ? "badge-active" : "badge-lost"}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      {user.status === "active" ? (
                        <button className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors" title="Suspend">
                          <Ban className="w-4 h-4" />
                        </button>
                      ) : (
                        <button className="p-2 rounded-lg hover:bg-green-500/10 text-gray-400 hover:text-green-400 transition-colors" title="Activate">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
