"use client";

import { useEffect, useState, useCallback } from "react";
import { generateLiveEvents } from "@/lib/mock-data";

export interface LiveEvent {
  id: string;
  message: string;
  timestamp: Date;
}

export function useSimulatedWebSocket(intervalMs: number = 4000) {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const eventPool = generateLiveEvents();

  const addEvent = useCallback(() => {
    const randomEvent = eventPool[Math.floor(Math.random() * eventPool.length)];
    const newEvent: LiveEvent = {
      id: `${Date.now()}-${Math.random()}`,
      message: randomEvent.message,
      timestamp: new Date(),
    };
    setEvents((prev) => [newEvent, ...prev].slice(0, 20));
  }, [eventPool]);

  useEffect(() => {
    // Simulate connection delay
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
      addEvent();
    }, 1000);

    const interval = setInterval(addEvent, intervalMs);

    return () => {
      clearTimeout(connectTimer);
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [addEvent, intervalMs]);

  return { events, isConnected };
}
