"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Copy,
  Download,
  CheckCircle,
  Clock,
  Loader2,
  ArrowLeft,
  Shield,
  Zap,
} from "lucide-react";
import { bankDetails } from "@/lib/mock-data";
import { generateTicketNumbers, formatCurrency } from "@/lib/utils";
import Link from "next/link";

type PaymentStatus = "pending" | "processing" | "completed" | "failed";

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const amount = Number(searchParams.get("amount") || 100);
  const qty = Number(searchParams.get("qty") || 1);

  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState<PaymentStatus>("pending");
  const [ticketNumbers, setTicketNumbers] = useState<string[]>([]);
  const [txnId, setTxnId] = useState("");

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const qrData = `upi://pay?pa=${bankDetails.upiId}&pn=${encodeURIComponent(bankDetails.accountHolderName)}&am=${amount}&cu=INR&tn=${encodeURIComponent("twoXbet Ticket Purchase")}`;

  const handleSubmit = () => {
    if (!txnId.trim()) return;
    setStatus("processing");

    setTimeout(() => {
      setStatus("completed");
      setTicketNumbers(generateTicketNumbers(qty));
    }, 3000);
  };

  const statusConfig = {
    pending: {
      color: "text-yellow-400",
      bg: "rgba(245,158,11,0.1)",
      border: "rgba(245,158,11,0.3)",
      label: "Awaiting Payment",
      icon: Clock,
    },
    processing: {
      color: "text-blue-400",
      bg: "rgba(59,130,246,0.1)",
      border: "rgba(59,130,246,0.3)",
      label: "Verifying Payment...",
      icon: Loader2,
    },
    completed: {
      color: "text-green-400",
      bg: "rgba(16,185,129,0.1)",
      border: "rgba(16,185,129,0.3)",
      label: "Payment Verified!",
      icon: CheckCircle,
    },
    failed: {
      color: "text-red-400",
      bg: "rgba(239,68,68,0.1)",
      border: "rgba(239,68,68,0.3)",
      label: "Payment Failed",
      icon: Clock,
    },
  };

  const sc = statusConfig[status];

  if (status === "completed") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="glass-card max-w-md w-full p-8 text-center neon-border"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(16,185,129,0.15)" }}
          >
            <CheckCircle className="w-10 h-10 text-green-400" />
          </motion.div>

          <h1 className="text-2xl font-black text-white mb-2">Payment Verified!</h1>
          <p className="text-gray-400 mb-8">
            Your {qty} ticket{qty > 1 ? "s have" : " has"} been assigned. Good luck! 🍀
          </p>

          <div className="space-y-3 mb-8">
            <p className="text-sm font-semibold text-gray-300">Your Ticket Numbers:</p>
            {ticketNumbers.map((tn) => (
              <div
                key={tn}
                className="px-4 py-3 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(124,58,237,0.3)",
                }}
              >
                <span className="font-mono font-bold text-primary-300 text-lg tracking-widest">
                  {tn}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/dashboard"
            className="block w-full py-3.5 rounded-xl font-bold text-white btn-glow text-center"
          >
            Back to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 pt-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/dashboard"
            className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Complete Payment</h1>
            <p className="text-gray-400 text-sm">Transfer funds to confirm your ticket purchase</p>
          </div>
        </div>

        {/* Amount Banner */}
        <div
          className="glass-card p-6 mb-6 text-center"
          style={{ borderColor: "rgba(245,158,11,0.3)" }}
        >
          <p className="text-gray-400 mb-1">Amount to Pay</p>
          <p className="text-4xl font-black gradient-text-gold">{formatCurrency(amount)}</p>
          <p className="text-gray-400 text-sm mt-1">
            {qty} ticket{qty > 1 ? "s" : ""}
          </p>
        </div>

        {/* Status Badge */}
        <div
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl mb-6"
          style={{ background: sc.bg, border: `1px solid ${sc.border}` }}
        >
          <sc.icon className={`w-4 h-4 ${sc.color} ${status === "processing" ? "animate-spin" : ""}`} />
          <span className={`font-semibold ${sc.color}`}>{sc.label}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Bank Details */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Shield className="w-4 h-4 text-primary-400" />
              <h2 className="font-bold text-white">Bank Transfer Details</h2>
            </div>

            <div className="space-y-4">
              {[
                { label: "Account Holder", value: bankDetails.accountHolderName },
                { label: "Bank Name", value: bankDetails.bankName },
                { label: "Account Number", value: bankDetails.accountNumber, copyable: true },
                { label: "IFSC Code", value: bankDetails.ifscCode, copyable: true },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div>
                    <p className="text-gray-500 text-xs">{item.label}</p>
                    <p className="text-white font-semibold text-sm">{item.value}</p>
                  </div>
                  {item.copyable && (
                    <button
                      onClick={() => handleCopy(item.value, item.label)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                      {copied === item.label ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* QR Code */}
          <div className="glass-card p-6 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-5 self-start">
              <Zap className="w-4 h-4 text-primary-400" />
              <h2 className="font-bold text-white">Scan & Pay (UPI)</h2>
            </div>

            <div className="p-4 rounded-xl bg-white mb-4">
              <QRCodeSVG value={qrData} size={160} />
            </div>

            <p className="text-gray-400 text-xs text-center mb-4">
              Scan with any UPI app (GPay, PhonePe, Paytm)
            </p>

            <button
              onClick={() => handleCopy(bankDetails.upiId, "UPI")}
              className="w-full py-2 rounded-xl text-sm font-medium border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-all flex items-center justify-center gap-2"
            >
              {copied === "UPI" ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {bankDetails.upiId}
            </button>
          </div>
        </div>

        {/* Transaction ID Submission */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-bold text-white mb-2">Confirm Payment</h2>
          <p className="text-gray-400 text-sm mb-4">
            After transferring, enter your transaction reference ID below.
          </p>
          <div className="flex gap-3">
            <input
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              placeholder="e.g. NEFT2026052901234"
              className="input-dark flex-1"
            />
            <button
              onClick={handleSubmit}
              disabled={!txnId.trim() || status === "processing"}
              className="px-6 py-3 rounded-xl font-bold text-white btn-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {status === "processing" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Submit"
              )}
            </button>
          </div>
          <p className="text-xs text-gray-600 mt-3">
            * Admin will verify your payment within 15-30 minutes during business hours.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    }>
      <PaymentPageContent />
    </Suspense>
  );
}
