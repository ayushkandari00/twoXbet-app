"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Ticket } from "lucide-react";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { formatDate } from "@/lib/utils";

const STATUS_FILTERS = ["All", "Active", "Won", "Lost"];

export default function TicketsPage() {
  const { myTickets } = usePoolStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = myTickets.filter((t) => {
    const matchSearch =
      t.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      t.poolName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === "All" || t.status.toLowerCase() === filter.toLowerCase();
    return matchSearch && matchStatus;
  });

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">My Tickets</h1>
        <p className="text-gray-400">{myTickets.length} total tickets across all pools</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ticket number or pool..."
            className="input-dark pl-10"
          />
        </div>
        <div className="flex gap-2">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filter === s
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              style={
                filter === s
                  ? { background: "rgba(124,58,237,0.3)", border: "1px solid rgba(124,58,237,0.5)" }
                  : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }
              }
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tickets Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Ticket className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-gray-400 font-semibold mb-2">No tickets found</h3>
          <p className="text-gray-600 text-sm">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((ticket, i) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className="glass-card p-5 relative overflow-hidden"
            >
              {/* Ticket perforations */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full -translate-x-1.5"
                style={{ background: "#0a0a0f" }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full translate-x-1.5"
                style={{ background: "#0a0a0f" }} />
              <div className="absolute top-0 left-6 right-6 h-px border-t border-dashed border-white/5" />
              <div className="absolute bottom-0 left-6 right-6 h-px border-t border-dashed border-white/5" />

              {/* Status Badge */}
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`${
                    ticket.status === "active"
                      ? "badge-active"
                      : ticket.status === "won"
                      ? "badge-won"
                      : "badge-lost"
                  }`}
                >
                  {ticket.status === "active"
                    ? "🟢 Active"
                    : ticket.status === "won"
                    ? "🏆 Won"
                    : "❌ Lost"}
                </div>
                <Ticket className="w-4 h-4 text-gray-600" />
              </div>

              {/* Ticket Number */}
              <div
                className="px-4 py-3 rounded-xl mb-4 text-center"
                style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
              >
                <p className="text-gray-400 text-xs mb-1">Ticket Number</p>
                <p className="font-mono font-bold text-primary-300 text-lg tracking-widest">
                  {ticket.ticketNumber}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Pool</span>
                  <span className="text-white font-medium truncate max-w-[60%] text-right">{ticket.poolName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Purchased</span>
                  <span className="text-white">{formatDate(ticket.purchaseDate)}</span>
                </div>
                {ticket.prizeAmount && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Prize Won</span>
                    <span className="text-gold font-bold">₹{ticket.prizeAmount.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
