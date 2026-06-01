"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, Plus, Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { useWalletStore } from "@/lib/store/useWalletStore";
import { formatCurrency, formatDateTime } from "@/lib/utils";

const typeConfig = {
  deposit: { icon: ArrowDownLeft, color: "text-green-400", bg: "rgba(16,185,129,0.1)", label: "Deposit" },
  withdrawal: { icon: ArrowUpRight, color: "text-red-400", bg: "rgba(239,68,68,0.1)", label: "Withdrawal" },
  ticket_purchase: { icon: TrendingDown, color: "text-blue-400", bg: "rgba(59,130,246,0.1)", label: "Ticket Purchase" },
  prize_credit: { icon: TrendingUp, color: "text-gold", bg: "rgba(245,158,11,0.1)", label: "Prize Credit" },
};

export default function WalletPage() {
  const { balance, transactions, totalDeposited, totalWithdrawn } = useWalletStore();

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Wallet</h1>
        <p className="text-gray-400">Manage your funds and view transaction history.</p>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Main Balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-1 glass-card p-6 neon-border"
        >
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5 text-primary-400" />
            <span className="text-gray-400 text-sm">Available Balance</span>
          </div>
          <div className="text-4xl font-black gradient-text-gold mb-6">
            {formatCurrency(balance)}
          </div>
          <Link
            href="/payment"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white btn-glow"
          >
            <Plus className="w-4 h-4" />
            Add Funds
          </Link>
        </motion.div>

        {/* Stats */}
        {[
          {
            label: "Total Deposited",
            value: totalDeposited,
            icon: ArrowDownLeft,
            color: "text-green-400",
            bg: "rgba(16,185,129,0.1)",
          },
          {
            label: "Total Withdrawn",
            value: totalWithdrawn,
            icon: ArrowUpRight,
            color: "text-red-400",
            bg: "rgba(239,68,68,0.1)",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="glass-card p-6"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: stat.bg }}
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className={`text-2xl font-bold ${stat.color}`}>{formatCurrency(stat.value)}</div>
            <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card"
      >
        <div className="p-6 border-b border-white/5">
          <h2 className="text-lg font-bold text-white">Transaction History</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => {
                const config = typeConfig[tx.type];
                const isCredit = tx.type === "deposit" || tx.type === "prize_credit";
                return (
                  <tr key={tx.id}>
                    <td>
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: config.bg }}
                      >
                        <config.icon className={`w-4 h-4 ${config.color}`} />
                      </div>
                    </td>
                    <td>
                      <div className="font-medium text-white">{config.label}</div>
                      <div className="text-gray-500 text-xs">{tx.description}</div>
                      {tx.transactionId && (
                        <div className="text-gray-600 text-xs font-mono">{tx.transactionId}</div>
                      )}
                    </td>
                    <td>
                      <span className={`font-bold ${isCredit ? "text-green-400" : "text-red-400"}`}>
                        {isCredit ? "+" : "-"}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                    <td>
                      <span
                        className={
                          tx.status === "completed"
                            ? "badge-active"
                            : tx.status === "pending"
                            ? "badge-pending"
                            : "badge-lost"
                        }
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="text-gray-400 text-sm">{formatDateTime(tx.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </>
  );
}
