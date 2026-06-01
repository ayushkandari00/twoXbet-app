"use client";

import { motion } from "framer-motion";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { formatCurrency, getPoolProgress, formatDate } from "@/lib/utils";
import { CountdownTimer } from "@/components/dashboard/CountdownTimer";
import { TicketPurchaseModal } from "@/components/payment/TicketPurchaseModal";
import { ShoppingCart, Users, Clock } from "lucide-react";

export default function PoolsPage() {
  const { pools, setSelectedPool, setModalOpen } = usePoolStore();
  const activePools = pools.filter((p) => p.status === "active");

  const handleBuy = (pool: typeof pools[0]) => {
    setSelectedPool(pool);
    setModalOpen(true);
  };

  return (
    <>
      <TicketPurchaseModal />

      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Active Pools</h1>
        <p className="text-gray-400">{activePools.length} pools currently running. Join now to win big!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activePools.map((pool, i) => {
          const progress = getPoolProgress(pool.soldTickets, pool.totalTickets);
          return (
            <motion.div
              key={pool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-6 relative overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-blue-500 to-transparent" />

              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="badge-active mb-2 inline-block">Active</span>
                  <h2 className="text-xl font-bold text-white">{pool.name}</h2>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black gradient-text-gold">{formatCurrency(pool.prizeAmount)}</div>
                  <div className="text-xs text-gray-500">Prize Pool</div>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {pool.soldTickets.toLocaleString()} sold
                  </span>
                  <span className="text-white">{pool.totalTickets.toLocaleString()} total</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </div>
                <p className="text-xs text-right text-gray-500 mt-1">{progress}% filled</p>
              </div>

              {/* Info Row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="font-bold text-white text-sm">{formatCurrency(pool.ticketPrice)}</div>
                  <div className="text-gray-500 text-xs">Per Ticket</div>
                </div>
                <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="font-bold text-white text-sm">{(pool.totalTickets - pool.soldTickets).toLocaleString()}</div>
                  <div className="text-gray-500 text-xs">Remaining</div>
                </div>
                <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="font-bold text-white text-sm">{formatDate(pool.drawDate)}</div>
                  <div className="text-gray-500 text-xs">Draw Date</div>
                </div>
              </div>

              {/* Countdown */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Clock className="w-4 h-4" />
                  Draw countdown:
                </div>
                <CountdownTimer targetDate={pool.drawDate} />
              </div>

              <button
                onClick={() => handleBuy(pool)}
                className="w-full py-3 rounded-xl font-bold text-white btn-glow flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Buy Tickets
              </button>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
