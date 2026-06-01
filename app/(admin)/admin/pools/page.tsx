"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, Trash2, Play, X, Save } from "lucide-react";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { formatCurrency, formatDate, getPoolProgress } from "@/lib/utils";
import { Pool } from "@/types";

const defaultForm: Partial<Pool> = {
  name: "",
  prizeAmount: 100000,
  totalTickets: 10000,
  ticketPrice: 10,
  drawDate: "",
  status: "active",
};

export default function AdminPoolsPage() {
  const { pools } = usePoolStore();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Pool>>(defaultForm);
  const [editId, setEditId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setForm(defaultForm);
    setEditId(null);
    setShowModal(true);
  };

  const handleEdit = (pool: Pool) => {
    setForm(pool);
    setEditId(pool.id);
    setShowModal(true);
  };

  const update = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Pool Management</h1>
          <p className="text-gray-400">{pools.length} total pools</p>
        </div>
        <button onClick={handleOpenCreate} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white btn-glow">
          <Plus className="w-4 h-4" />
          Create Pool
        </button>
      </div>

      {/* Pools Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pool Name</th>
                <th>Prize</th>
                <th>Progress</th>
                <th>Ticket Price</th>
                <th>Draw Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pools.map((pool, i) => (
                <motion.tr
                  key={pool.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td>
                    <span className="font-semibold text-white">{pool.name}</span>
                  </td>
                  <td>
                    <span className="text-gold font-bold">{formatCurrency(pool.prizeAmount)}</span>
                  </td>
                  <td>
                    <div className="w-28">
                      <div className="progress-bar mb-1">
                        <div
                          className="progress-fill"
                          style={{ width: `${getPoolProgress(pool.soldTickets, pool.totalTickets)}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        {pool.soldTickets.toLocaleString()} / {pool.totalTickets.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td>{formatCurrency(pool.ticketPrice)}</td>
                  <td className="text-gray-400">{formatDate(pool.drawDate)}</td>
                  <td>
                    <span className={pool.status === "active" ? "badge-active" : pool.status === "completed" ? "badge-won" : "badge-lost"}>
                      {pool.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(pool)}
                        className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      {pool.status === "active" && (
                        <button className="p-2 rounded-lg hover:bg-green-500/10 text-gray-400 hover:text-green-400 transition-colors">
                          <Play className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="glass-card w-full max-w-lg neon-border">
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                  <h2 className="text-xl font-bold text-white">
                    {editId ? "Edit Pool" : "Create New Pool"}
                  </h2>
                  <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-white/5 text-gray-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    { field: "name", label: "Pool Name", type: "text", placeholder: "Mega Jackpot #48" },
                    { field: "prizeAmount", label: "Prize Amount (₹)", type: "number", placeholder: "100000" },
                    { field: "totalTickets", label: "Total Tickets", type: "number", placeholder: "10000" },
                    { field: "ticketPrice", label: "Ticket Price (₹)", type: "number", placeholder: "10" },
                    { field: "drawDate", label: "Draw Date", type: "datetime-local", placeholder: "" },
                  ].map((f) => (
                    <div key={f.field}>
                      <label className="block text-sm font-medium text-gray-300 mb-2">{f.label}</label>
                      <input
                        type={f.type}
                        value={form[f.field as keyof typeof form] as string || ""}
                        onChange={(e) => update(f.field, f.type === "number" ? Number(e.target.value) : e.target.value)}
                        placeholder={f.placeholder}
                        className="input-dark"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 rounded-xl font-bold text-white btn-glow flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {editId ? "Save Changes" : "Create Pool"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
