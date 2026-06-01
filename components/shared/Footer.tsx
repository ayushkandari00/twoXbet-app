"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Twitter, Instagram, Youtube, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary-600 to-accent-blue">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl">
                <span className="text-white">twoX</span>
                <span className="gradient-text">bet</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              India&apos;s most transparent lottery-style betting platform. Fair draws, instant
              payouts, real winners.
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Platform",
              links: ["How It Works", "Active Pools", "Recent Winners", "Leaderboard"],
            },
            {
              title: "Support",
              links: ["Help Center", "Contact Us", "Terms of Service", "Privacy Policy"],
            },
            {
              title: "Company",
              links: ["About Us", "Blog", "Careers", "Press Kit"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 twoXbet Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Shield className="w-4 h-4 text-green-400" />
            <span>SSL Secured &bull; Fair Algorithm Certified &bull; 18+ Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
