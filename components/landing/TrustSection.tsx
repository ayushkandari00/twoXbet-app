"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Zap, Eye, BarChart3 } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "Fair Draw Algorithm",
    description:
      "Our cryptographic random selection is provably fair and independently audited. Every draw can be verified on-chain.",
    color: "from-green-500 to-emerald-600",
    glow: "rgba(16,185,129,0.3)",
  },
  {
    icon: Zap,
    title: "Secure Transactions",
    description:
      "Bank-grade SSL encryption protects every transaction. Your funds and personal data are always safe.",
    color: "from-blue-500 to-cyan-600",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    icon: Eye,
    title: "Verified Results",
    description:
      "Every draw result is publicly verifiable. View the full audit trail for any pool at any time.",
    color: "from-purple-500 to-violet-600",
    glow: "rgba(124,58,237,0.3)",
  },
  {
    icon: BarChart3,
    title: "Transparent Statistics",
    description:
      "All pool statistics are live and accurate. No hidden numbers, no manipulation, ever.",
    color: "from-orange-500 to-amber-600",
    glow: "rgba(245,158,11,0.3)",
  },
];

export function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="trust" className="py-24 relative">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(124,58,237,0.03) 0%, rgba(59,130,246,0.02) 50%, transparent 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.3)",
              color: "#10b981",
            }}
          >
            🔒 Trust & Security
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built on <span className="gradient-text">Trust & Fairness</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We believe transparency builds trust. Everything on twoXbet is open, verifiable, and
            honest.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card-hover p-6 flex gap-5"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}
                style={{ boxShadow: `0 0 20px ${item.glow}` }}
              >
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 glass-card p-8 text-center neon-border"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Ready to Win?</h3>
          <p className="text-gray-400 mb-6">
            Join 48,000+ players who trust twoXbet for fair, transparent lottery draws.
          </p>
          <a
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white btn-glow"
          >
            Create Free Account
          </a>
        </motion.div>
      </div>
    </section>
  );
}
