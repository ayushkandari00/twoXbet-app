"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Users, Trophy, TrendingUp, Ticket } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 48291,
    prefix: "",
    suffix: "+",
    label: "Active Users",
    sublabel: "Growing daily",
    color: "text-blue-400",
    borderColor: "rgba(59,130,246,0.3)",
    bg: "rgba(59,130,246,0.08)",
  },
  {
    icon: Trophy,
    value: 142,
    prefix: "",
    suffix: "",
    label: "Pools Completed",
    sublabel: "Fair draws guaranteed",
    color: "text-purple-400",
    borderColor: "rgba(124,58,237,0.3)",
    bg: "rgba(124,58,237,0.08)",
  },
  {
    icon: TrendingUp,
    value: 5200000,
    prefix: "₹",
    suffix: "",
    label: "Total Winnings Distributed",
    sublabel: "Paid out to winners",
    color: "text-gold",
    borderColor: "rgba(245,158,11,0.3)",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    icon: Ticket,
    value: 12847,
    prefix: "",
    suffix: "",
    label: "Tickets Sold Today",
    sublabel: "Across all pools",
    color: "text-green-400",
    borderColor: "rgba(16,185,129,0.3)",
    bg: "rgba(16,185,129,0.08)",
  },
];

export function LiveStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 70%)",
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
            Real-Time Statistics
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Platform <span className="gradient-text">By The Numbers</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transparent, real-time data showing the scale and trust of our platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group"
            >
              <div
                className="glass-card p-6 text-center h-full transition-all duration-300 group-hover:-translate-y-1"
                style={{
                  borderColor: stat.borderColor,
                  boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px ${stat.borderColor}`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: stat.bg }}
                >
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={`text-3xl lg:text-4xl font-black mb-2 ${stat.color}`}>
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    duration={2200}
                  />
                </div>
                <div className="font-semibold text-white text-sm mb-1">{stat.label}</div>
                <div className="text-gray-500 text-xs">{stat.sublabel}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
