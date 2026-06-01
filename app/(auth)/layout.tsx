"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Zap } from "lucide-react";

const FloatingParticles = dynamic(
  () => import("@/components/landing/FloatingParticles").then((m) => m.FloatingParticles),
  { ssr: false }
);

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(59,130,246,0.1) 0%, transparent 60%)",
        }}
      />
      <FloatingParticles />

      {/* Logo Top Left */}
      <div className="absolute top-6 left-6 z-10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary-600 to-accent-blue">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl">
            <span className="text-white">twoX</span>
            <span className="gradient-text">bet</span>
          </span>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4">
        {children}
      </div>
    </div>
  );
}
