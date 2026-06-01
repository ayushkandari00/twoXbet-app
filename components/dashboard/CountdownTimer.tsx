"use client";

import { useState, useEffect } from "react";
import { getTimeRemaining } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: string;
  className?: string;
}

export function CountdownTimer({ targetDate, className = "" }: CountdownTimerProps) {
  const [time, setTime] = useState(getTimeRemaining(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {[
        { label: "D", value: time.days },
        { label: "H", value: time.hours },
        { label: "M", value: time.minutes },
        { label: "S", value: time.seconds },
      ].map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-1">
          <div
            className="px-2 py-1 rounded-lg text-center min-w-[2.5rem]"
            style={{
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.3)",
            }}
          >
            <div className="text-lg font-bold text-white font-mono">{pad(unit.value)}</div>
            <div className="text-gray-500 text-xs leading-none">{unit.label}</div>
          </div>
          {i < 3 && <span className="text-primary-400 font-bold">:</span>}
        </div>
      ))}
    </div>
  );
}
