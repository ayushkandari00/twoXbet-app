"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { mockPayments } from "@/lib/mock-data";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Payment } from "@/types";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);

  const verify = (id: string) =>
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "verified", verifiedAt: new Date().toISOString() } : p))
    );

  const reject = (id: string) =>
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: "rejected" } : p)));

  const pending = payments.filter((p) => p.status === "pending");
  const verified = payments.filter((p) => p.status === "verified");
  const rejected = payments.filter((p) => p.status === "rejected");

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Payment Verification</h1>
        <p className="text-gray-400">Review and verify incoming payment requests</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Pending", count: pending.length, icon: Clock, color: "text-yellow-400", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)" },
          { label: "Verified", count: verified.length, icon: CheckCircle, color: "text-green-400", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)" },
          { label: "Rejected", count: rejected.length, icon: XCircle, color: "text-red-400", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.2)" },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5" style={{ borderColor: s.border }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.count}</div>
                <div className="text-gray-400 text-xs">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h2 className="font-bold text-white">All Payment Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Amount</th>
                <th>Transaction ID</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, i) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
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
                    <span
                      className={
                        payment.status === "verified"
                          ? "badge-active"
                          : payment.status === "pending"
                          ? "badge-pending"
                          : "badge-lost"
                      }
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td>
                    {payment.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => verify(payment.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-green-400 transition-all"
                          style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}
                        >
                          ✓ Verify
                        </button>
                        <button
                          onClick={() => reject(payment.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 transition-all"
                          style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
                        >
                          ✗ Reject
                        </button>
                      </div>
                    )}
                    {payment.status !== "pending" && (
                      <span className="text-gray-500 text-xs">
                        {payment.status === "verified" ? "Verified" : "Rejected"}
                        {payment.verifiedAt && ` • ${formatDateTime(payment.verifiedAt)}`}
                      </span>
                    )}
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
