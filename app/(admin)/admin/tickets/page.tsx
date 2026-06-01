"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { mockTickets } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function AdminTicketsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Ticket Management</h1>
        <p className="text-gray-400">All tickets across all pools</p>
      </div>

      <div className="relative mb-6 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input placeholder="Search by ticket number..." className="input-dark pl-10" />
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Ticket Number</th>
                <th>Pool</th>
                <th>User</th>
                <th>Purchase Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockTickets.map((ticket, i) => (
                <motion.tr
                  key={ticket.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td>
                    <span className="font-mono text-primary-300">{ticket.ticketNumber}</span>
                  </td>
                  <td className="text-gray-300">{ticket.poolName}</td>
                  <td className="text-gray-300">{ticket.userId}</td>
                  <td className="text-gray-400">{formatDate(ticket.purchaseDate)}</td>
                  <td>
                    <span className={ticket.status === "active" ? "badge-active" : ticket.status === "won" ? "badge-won" : "badge-lost"}>
                      {ticket.status}
                    </span>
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
