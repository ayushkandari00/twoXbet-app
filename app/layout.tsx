import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "twoXbet – Win Big with Every Ticket",
    template: "%s | twoXbet",
  },
  description:
    "twoXbet is a transparent, fair lottery-style betting platform. Buy tickets, join prize pools, and win big. Join thousands of players today.",
  keywords: ["twoXbet", "lottery", "betting", "prize pool", "win money", "tickets"],
  authors: [{ name: "twoXbet" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://twoxbet.com",
    title: "twoXbet – Win Big with Every Ticket",
    description: "Join India's most transparent lottery betting platform",
    siteName: "twoXbet",
  },
  robots: {
    index: true,
    follow: true,
  },
  themeColor: "#7c3aed",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans antialiased bg-background`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
