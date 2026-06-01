"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { X, Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import { usePoolStore } from "@/lib/store/usePoolStore";
import { formatCurrency } from "@/lib/utils";

export function TicketPurchaseModal() {
  const { selectedPool, isModalOpen, purchaseQuantity, setPurchaseQuantity, setModalOpen } =
    usePoolStore();
  const router = useRouter();

  if (!selectedPool) return null;

  const total = selectedPool.ticketPrice * purchaseQuantity;

  const handleProceed = () => {
    setModalOpen(false);
    router.push(`/payment?pool=${selectedPool.id}&qty=${purchaseQuantity}&amount=${total}`);
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={() => setModalOpen(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card w-full max-w-md neon-border">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div>
                  <h2 className="text-xl font-bold text-white">Buy Tickets</h2>
                  <p className="text-gray-400 text-sm">{selectedPool.name}</p>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Prize Pool Info */}
                <div
                  className="p-4 rounded-xl text-center"
                  style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}
                >
                  <p className="text-gray-400 text-sm">Prize Pool</p>
                  <p className="text-3xl font-black gradient-text-gold">
                    {formatCurrency(selectedPool.prizeAmount)}
                  </p>
                </div>

                {/* Ticket Price */}
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-gray-400">Ticket Price</span>
                  <span className="text-white font-bold">{formatCurrency(selectedPool.ticketPrice)}</span>
                </div>

                {/* Quantity Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Number of Tickets
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setPurchaseQuantity(Math.max(1, purchaseQuantity - 1))}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-3xl font-bold text-white w-16 text-center">
                      {purchaseQuantity}
                    </span>
                    <button
                      onClick={() => setPurchaseQuantity(Math.min(100, purchaseQuantity + 1))}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                    {/* Quick Select */}
                    <div className="flex gap-2 ml-2">
                      {[5, 10, 25].map((n) => (
                        <button
                          key={n}
                          onClick={() => setPurchaseQuantity(n)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                            purchaseQuantity === n ? "text-white" : "text-gray-400"
                          }`}
                          style={
                            purchaseQuantity === n
                              ? { background: "rgba(124,58,237,0.4)", border: "1px solid rgba(124,58,237,0.5)" }
                              : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }
                          }
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div
                  className="p-4 rounded-xl flex items-center justify-between"
                  style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
                >
                  <div>
                    <p className="text-gray-400 text-sm">Total Amount</p>
                    <p className="text-xs text-gray-500">
                      {purchaseQuantity} ticket{purchaseQuantity > 1 ? "s" : ""} × {formatCurrency(selectedPool.ticketPrice)}
                    </p>
                  </div>
                  <p className="text-2xl font-black text-primary-300">{formatCurrency(total)}</p>
                </div>

                <button
                  onClick={handleProceed}
                  className="w-full py-4 rounded-xl font-bold text-white btn-glow flex items-center justify-center gap-2 text-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Proceed to Payment
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
