"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { mockWinners } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Trophy, Ticket } from "lucide-react";

export function RecentWinners() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const avatarColors = [
    "from-purple-500 to-blue-500",
    "from-pink-500 to-rose-500",
    "from-orange-500 to-yellow-500",
    "from-green-500 to-teal-500",
    "from-cyan-500 to-blue-500",
  ];

  return (
    <section id="winners" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.3)",
              color: "#f59e0b",
            }}
          >
            🏆 Hall of Fame
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Recent <span className="gradient-text-gold">Winners</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real people, real winnings. Every draw is transparent and verifiable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockWinners.slice(0, 6).map((winner, i) => (
            <motion.div
              key={winner.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card-hover p-6 relative overflow-hidden"
            >
              {/* Gold accent top */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)",
                }}
              />

              {/* Trophy Icon */}
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-sm`}
                >
                  {initials(winner.userName)}
                </div>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(245,158,11,0.1)" }}
                >
                  <Trophy className="w-4 h-4 text-gold" />
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-white text-lg">{winner.userName}</h3>
                <p className="text-gray-400 text-sm">{winner.poolName}</p>
              </div>

              {/* Prize Amount */}
              <div
                className="px-4 py-3 rounded-xl mb-4"
                style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}
              >
                <div className="text-2xl font-black gradient-text-gold">
                  {formatCurrency(winner.prizeAmount)}
                </div>
                <div className="text-gray-400 text-xs">Prize Won</div>
              </div>

              {/* Ticket & Date */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Ticket className="w-3.5 h-3.5" />
                  <span className="font-mono">{winner.ticketNumber}</span>
                </div>
                <span>{formatDate(winner.drawDate)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
