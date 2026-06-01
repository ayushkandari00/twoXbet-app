"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Ticket, TrendingUp, Wallet, Trophy, ArrowUpRight, ShoppingCart } from "lucide-react";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { useWalletStore } from "@/lib/store/useWalletStore";
import { formatCurrency, getPoolProgress } from "@/lib/utils";
import { CountdownTimer } from "@/components/dashboard/CountdownTimer";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { TicketPurchaseModal } from "@/components/payment/TicketPurchaseModal";

const statCards = [
  {
    label: "Total Tickets",
    key: "totalTicketsPurchased" as const,
    icon: Ticket,
    color: "text-blue-400",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    label: "Amount Invested",
    key: "totalAmountInvested" as const,
    icon: Wallet,
    color: "text-gold",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
    prefix: "₹",
  },
  {
    label: "Active Pools",
    key: null,
    value: 2,
    icon: TrendingUp,
    color: "text-purple-400",
    bg: "rgba(124,58,237,0.1)",
    border: "rgba(124,58,237,0.2)",
  },
  {
    label: "Potential Win",
    key: null,
    value: 100000,
    icon: Trophy,
    color: "text-green-400",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
    prefix: "₹",
  },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { pools, setSelectedPool, setModalOpen } = usePoolStore();
  const { balance } = useWalletStore();

  const activePool = pools.find((p) => p.status === "active");

  const handleBuyTickets = (pool: typeof pools[0]) => {
    setSelectedPool(pool);
    setModalOpen(true);
  };

  return (
    <>
      <TicketPurchaseModal />

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">
          Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0]}</span> 👋
        </h1>
        <p className="text-gray-400">Here&apos;s your betting overview for today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => {
          const value =
            card.key && user
              ? (user[card.key] as number)
              : (card.value as number);

          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="stat-card"
              style={{ borderColor: card.border }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: card.bg }}
              >
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div className={`text-2xl font-bold ${card.color}`}>
                <AnimatedCounter
                  value={value}
                  prefix={card.prefix}
                  duration={1500}
                />
              </div>
              <p className="text-gray-400 text-xs mt-1">{card.label}</p>
              <div className="absolute top-3 right-3">
                <ArrowUpRight className={`w-4 h-4 ${card.color} opacity-50`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Pool Widget */}
        {activePool && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400 font-medium uppercase tracking-wider">Active Pool</span>
                </div>
                <h2 className="text-xl font-bold text-white">{activePool.name}</h2>
              </div>
              <Link href="/dashboard/pools" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Prize Amount */}
            <div className="text-center mb-6 py-4 rounded-xl" style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.1)" }}>
              <p className="text-gray-400 text-sm mb-1">Prize Pool</p>
              <div className="text-5xl font-black gradient-text-gold">
                {formatCurrency(activePool.prizeAmount)}
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Tickets Sold</span>
                <span className="text-white font-semibold">
                  {activePool.soldTickets.toLocaleString()} / {activePool.totalTickets.toLocaleString()}
                </span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${getPoolProgress(activePool.soldTickets, activePool.totalTickets)}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{getPoolProgress(activePool.soldTickets, activePool.totalTickets)}% filled</span>
                <span>{(activePool.totalTickets - activePool.soldTickets).toLocaleString()} remaining</span>
              </div>
            </div>

            {/* Details Row */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Ticket Price", value: formatCurrency(activePool.ticketPrice) },
                { label: "Remaining", value: (activePool.totalTickets - activePool.soldTickets).toLocaleString() },
                { label: "My Tickets", value: "3" },
              ].map((item) => (
                <div key={item.label} className="text-center p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="font-bold text-white text-sm">{item.value}</div>
                  <div className="text-gray-500 text-xs">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Countdown */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-gray-400 text-sm">Draw in:</span>
              <CountdownTimer targetDate={activePool.drawDate} />
            </div>

            {/* Buy Button */}
            <button
              onClick={() => handleBuyTickets(activePool)}
              className="w-full py-3.5 rounded-xl font-bold text-white btn-glow flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy Tickets – {formatCurrency(activePool.ticketPrice)} each
            </button>
          </motion.div>
        )}

        {/* Right Panel */}
        <div className="space-y-4">
          {/* Wallet Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-5"
          >
            <h3 className="text-sm font-semibold text-gray-400 mb-4">Wallet Balance</h3>
            <div className="text-3xl font-black gradient-text-gold mb-4">
              {formatCurrency(balance)}
            </div>
            <div className="flex gap-2">
              <Link href="/payment" className="flex-1 py-2 text-center rounded-xl text-sm font-semibold text-white btn-glow">
                Add Funds
              </Link>
              <Link href="/dashboard/wallet" className="flex-1 py-2 text-center rounded-xl text-sm font-medium text-gray-300 border border-white/10 hover:border-white/20 transition-all">
                History
              </Link>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-5"
          >
            <h3 className="text-sm font-semibold text-gray-400 mb-4">All Pools</h3>
            <div className="space-y-3">
              {pools.filter(p => p.status === "active").map((pool) => (
                <div
                  key={pool.id}
                  className="flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/5"
                  style={{ border: "1px solid rgba(255,255,255,0.05)" }}
                  onClick={() => handleBuyTickets(pool)}
                >
                  <div>
                    <p className="text-white text-sm font-medium">{pool.name}</p>
                    <p className="text-gray-500 text-xs">{formatCurrency(pool.prizeAmount)}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-green-400">{getPoolProgress(pool.soldTickets, pool.totalTickets)}%</div>
                    <div className="text-gray-600 text-xs">filled</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
