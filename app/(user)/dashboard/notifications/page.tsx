"use client";

import { motion } from "framer-motion";
import { Bell, Trophy, Ticket, AlertCircle, CheckCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const notifications = [
  {
    id: "n1",
    type: "pool",
    icon: Ticket,
    title: "Pool closing soon!",
    message: "Mega Jackpot #47 is 75% full. Only 2,500 tickets remaining.",
    time: "2026-05-29T20:00:00Z",
    read: false,
    color: "text-blue-400",
    bg: "rgba(59,130,246,0.1)",
  },
  {
    id: "n2",
    type: "payment",
    icon: CheckCircle,
    title: "Payment Verified",
    message: "Your deposit of ₹5,000 has been credited to your wallet.",
    time: "2026-05-29T09:15:00Z",
    read: false,
    color: "text-green-400",
    bg: "rgba(16,185,129,0.1)",
  },
  {
    id: "n3",
    type: "winner",
    icon: Trophy,
    title: "Draw Result Available",
    message: "Lightning Pool #8 draw has completed. Check your tickets!",
    time: "2026-05-25T18:05:00Z",
    read: true,
    color: "text-gold",
    bg: "rgba(245,158,11,0.1)",
  },
  {
    id: "n4",
    type: "alert",
    icon: AlertCircle,
    title: "New Pool Launched",
    message: "Silver Streak #22 is now live with a ₹75,000 prize pool.",
    time: "2026-05-10T10:00:00Z",
    read: true,
    color: "text-purple-400",
    bg: "rgba(124,58,237,0.1)",
  },
];

export default function NotificationsPage() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Notifications</h1>
          <p className="text-gray-400">
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        <button className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
          Mark all as read
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Bell className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-gray-400">No notifications yet</h3>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif, i) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`glass-card p-5 flex gap-4 transition-all duration-200 hover:border-white/10 ${
                !notif.read ? "border-l-2 border-primary-500" : ""
              }`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: notif.bg }}
              >
                <notif.icon className={`w-5 h-5 ${notif.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`font-semibold ${notif.read ? "text-gray-300" : "text-white"}`}>
                    {notif.title}
                    {!notif.read && (
                      <span className="ml-2 w-2 h-2 rounded-full bg-primary-500 inline-block" />
                    )}
                  </h3>
                  <span className="text-gray-500 text-xs flex-shrink-0">
                    {formatDateTime(notif.time)}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-1">{notif.message}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
