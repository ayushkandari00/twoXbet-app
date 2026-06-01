"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UserPlus, Ticket, Clock, Trophy } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Account",
    description:
      "Sign up in seconds. Verify your email and add funds to your wallet to get started.",
    color: "from-purple-500 to-purple-700",
    glow: "rgba(124,58,237,0.3)",
  },
  {
    step: "02",
    icon: Ticket,
    title: "Purchase Ticket",
    description:
      "Choose a prize pool and buy as many tickets as you want. Each ticket gets a unique number.",
    color: "from-blue-500 to-blue-700",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    step: "03",
    icon: Clock,
    title: "Wait for Draw",
    description:
      "When the pool fills up, a fair cryptographic algorithm selects the winning ticket number.",
    color: "from-gold to-yellow-600",
    glow: "rgba(245,158,11,0.3)",
  },
  {
    step: "04",
    icon: Trophy,
    title: "Win the Prize",
    description:
      "The winner receives the entire prize pool instantly credited to their twoXbet wallet.",
    color: "from-green-500 to-green-700",
    glow: "rgba(16,185,129,0.3)",
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              background: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(124,58,237,0.3)",
              color: "#a78bfa",
            }}
          >
            Simple & Transparent
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            How <span className="gradient-text">twoXbet</span> Works
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Four simple steps from signup to winning. No complicated rules, no hidden fees.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.4), rgba(59,130,246,0.4), rgba(245,158,11,0.4), rgba(16,185,129,0.4), transparent)" }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card-hover p-6 text-center relative"
            >
              {/* Step Number */}
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 relative"
                style={{
                  background: `linear-gradient(135deg, ${step.glow.replace("0.3", "0.2")}, transparent)`,
                  border: `1px solid ${step.glow}`,
                  boxShadow: `0 0 20px ${step.glow}`,
                }}
              >
                <step.icon className="w-6 h-6 text-white" />
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: step.glow.replace("0.3", "0.8"),
                    color: "white",
                    fontSize: "10px",
                  }}
                >
                  {step.step}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
