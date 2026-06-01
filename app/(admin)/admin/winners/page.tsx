"use client";

import { motion } from "framer-motion";
import { Trophy, Ticket, Calendar } from "lucide-react";
import { mockWinners } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminWinnersPage() {
  const avatarColors = [
    "from-purple-500 to-blue-500",
    "from-pink-500 to-rose-500",
    "from-orange-500 to-yellow-500",
    "from-green-500 to-teal-500",
    "from-cyan-500 to-blue-500",
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Winner Management</h1>
        <p className="text-gray-400">{mockWinners.length} winners across all pools</p>
      </div>

      {/* Top Winner Highlight */}
      <div className="glass-card p-6 mb-8 neon-border">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-gold" />
          <h2 className="text-lg font-bold text-white">Latest Winner</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${avatarColors[0]} flex items-center justify-center text-white text-2xl font-bold`}>
            {mockWinners[0].userName.charAt(0)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{mockWinners[0].userName}</h3>
            <p className="text-gray-400">{mockWinners[0].poolName}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-3xl font-black gradient-text-gold">
                {formatCurrency(mockWinners[0].prizeAmount)}
              </span>
              <span className="font-mono text-primary-300 text-sm">{mockWinners[0].ticketNumber}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Winners Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Winner</th>
                <th>Pool</th>
                <th>Prize Amount</th>
                <th>Ticket Number</th>
                <th>Draw Date</th>
              </tr>
            </thead>
            <tbody>
              {mockWinners.map((winner, i) => (
                <motion.tr
                  key={winner.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold`}>
                        {winner.userName.charAt(0)}
                      </div>
                      <span className="font-semibold text-white">{winner.userName}</span>
                    </div>
                  </td>
                  <td className="text-gray-300">{winner.poolName}</td>
                  <td>
                    <span className="text-gold font-bold">{formatCurrency(winner.prizeAmount)}</span>
                  </td>
                  <td>
                    <span className="font-mono text-primary-300 text-sm">{winner.ticketNumber}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1 text-gray-400 text-sm">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(winner.drawDate)}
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
