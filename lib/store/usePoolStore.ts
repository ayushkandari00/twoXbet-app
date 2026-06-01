import { create } from "zustand";
import { Pool, Ticket } from "@/types";
import { mockPools, mockTickets } from "@/lib/mock-data";

interface PoolState {
  pools: Pool[];
  myTickets: Ticket[];
  selectedPool: Pool | null;
  purchaseQuantity: number;
  isModalOpen: boolean;

  setSelectedPool: (pool: Pool | null) => void;
  setPurchaseQuantity: (qty: number) => void;
  setModalOpen: (open: boolean) => void;
  addTickets: (tickets: Ticket[]) => void;
  updatePool: (poolId: string, updates: Partial<Pool>) => void;
}

export const usePoolStore = create<PoolState>((set) => ({
  pools: mockPools,
  myTickets: mockTickets,
  selectedPool: null,
  purchaseQuantity: 1,
  isModalOpen: false,

  setSelectedPool: (pool) => set({ selectedPool: pool }),
  setPurchaseQuantity: (qty) => set({ purchaseQuantity: qty }),
  setModalOpen: (open) => set({ isModalOpen: open }),

  addTickets: (tickets) =>
    set((state) => ({ myTickets: [...state.myTickets, ...tickets] })),

  updatePool: (poolId, updates) =>
    set((state) => ({
      pools: state.pools.map((p) => (p.id === poolId ? { ...p, ...updates } : p)),
    })),
}));
