"use client";

import { useSimulatedWebSocket } from "@/hooks/useSimulatedWebSocket";
import { Zap } from "lucide-react";

export function LiveTicker() {
  const { events, isConnected } = useSimulatedWebSocket(4000);

  const tickerText = events.map((e) => e.message).join("   •   ");

  return (
    <div
      className="h-9 flex items-center gap-3 border-b border-white/5 overflow-hidden"
      style={{ background: "rgba(124,58,237,0.06)" }}
    >
      {/* Live Badge */}
      <div className="flex-shrink-0 flex items-center gap-1.5 pl-4 pr-3 border-r border-white/5">
        <span
          className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400 animate-pulse" : "bg-gray-500"}`}
        />
        <Zap className="w-3 h-3 text-primary-400" />
        <span className="text-xs font-bold text-primary-400 uppercase tracking-wider">Live</span>
      </div>

      {/* Scrolling Text */}
      <div className="ticker-container flex-1">
        <div className="ticker-content text-xs text-gray-400">
          {tickerText || "Connecting to live feed...   •   Rahul purchased 5 tickets   •   Pool #47 is 75% full"}
        </div>
      </div>
    </div>
  );
}
