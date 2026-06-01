"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Ticket, Users, TrendingUp, Zap } from "lucide-react";
import dynamic from "next/dynamic";

const FloatingParticles = dynamic(
  () => import("./FloatingParticles").then((m) => m.FloatingParticles),
  { ssr: false }
);
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { useSimulatedWebSocket } from "@/hooks/useSimulatedWebSocket";

export function HeroSection() {
  const { events } = useSimulatedWebSocket(5000);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-mesh">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-80" />

      {/* Glow Orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Particles */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div>
            {/* Live Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
              style={{
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.3)",
                color: "#10b981",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Live Pool Active – 2,500 tickets remaining
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black leading-tight mb-6"
            >
              Win The{" "}
              <span className="gradient-text-gold">
                Jackpot
              </span>
              <br />
              <span className="gradient-text">Every Draw</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Buy tickets, join prize pools, and win big. Our fair algorithm guarantees a
              transparent draw. One ticket could change everything.
            </motion.p>

            {/* Jackpot Counter */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-6 mb-8 inline-block neon-border"
            >
              <p className="text-gray-400 text-sm mb-1">🏆 Current Jackpot Pool</p>
              <div className="text-5xl lg:text-6xl font-black gradient-text-gold">
                ₹<AnimatedCounter value={100000} duration={2500} />
              </div>
              <div className="flex items-center gap-4 mt-3">
                <div className="text-sm text-gray-400">
                  <span className="text-white font-semibold">7,500</span> / 10,000 tickets sold
                </div>
                <div className="flex-1 progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/register"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-lg btn-glow"
              >
                Buy Tickets Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/#how-it-works"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-gray-300 border border-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
              >
                How It Works
              </Link>
            </motion.div>
          </div>

          {/* Right Column – Stats Cards */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Users,
                  label: "Active Players",
                  value: 24891,
                  suffix: "+",
                  color: "text-blue-400",
                  bg: "rgba(59,130,246,0.1)",
                },
                {
                  icon: TrendingUp,
                  label: "Total Distributed",
                  value: 5200000,
                  prefix: "₹",
                  color: "text-gold",
                  bg: "rgba(245,158,11,0.1)",
                },
                {
                  icon: Ticket,
                  label: "Tickets Sold Today",
                  value: 3847,
                  suffix: "",
                  color: "text-green-400",
                  bg: "rgba(16,185,129,0.1)",
                },
                {
                  icon: Zap,
                  label: "Pools Completed",
                  value: 142,
                  suffix: "",
                  color: "text-purple-400",
                  bg: "rgba(124,58,237,0.1)",
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="glass-card p-5"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: stat.bg }}
                  >
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className={`text-2xl font-bold ${stat.color}`}>
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      duration={2000}
                    />
                  </div>
                  <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Live Feed Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass-card p-4 mt-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-gray-400 font-medium">Live Activity</span>
              </div>
              <div className="space-y-2">
                {events.slice(0, 3).map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-gray-400 flex items-center gap-2"
                  >
                    <span className="text-primary-400">→</span>
                    {event.message}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0a0a0f)" }}
      />
    </section>
  );
}
