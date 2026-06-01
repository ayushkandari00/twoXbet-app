import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LiveStats } from "@/components/landing/LiveStats";
import { RecentWinners } from "@/components/landing/RecentWinners";
import { TrustSection } from "@/components/landing/TrustSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "twoXbet – Win Big with Every Ticket | India's Best Lottery Platform",
  description:
    "Join twoXbet – India's most transparent lottery-style betting platform. Buy tickets, join prize pools, and win big prizes. Fair draws guaranteed.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <LiveStats />
      <RecentWinners />
      <TrustSection />
      <Footer />
    </main>
  );
}
