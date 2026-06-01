import { create } from "zustand";
import { Transaction } from "@/types";
import { mockTransactions } from "@/lib/mock-data";

interface WalletState {
  balance: number;
  transactions: Transaction[];
  totalDeposited: number;
  totalWithdrawn: number;
  addTransaction: (tx: Transaction) => void;
  updateBalance: (amount: number) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  balance: 4960,
  transactions: mockTransactions,
  totalDeposited: 7000,
  totalWithdrawn: 2040,

  addTransaction: (tx) =>
    set((state) => ({
      transactions: [tx, ...state.transactions],
    })),

  updateBalance: (amount) =>
    set((state) => ({ balance: state.balance + amount })),
}));
