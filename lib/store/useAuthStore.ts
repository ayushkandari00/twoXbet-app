import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, UserRole } from "@/types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; role: UserRole }>;
  logout: () => void;
  setUser: (user: User) => void;
}

// Demo credentials
const DEMO_USERS = {
  "user@twoxbet.com": {
    password: "user123",
    userData: {
      id: "user-001",
      name: "Demo User",
      email: "user@twoxbet.com",
      phone: "+91 98765 43210",
      role: "USER" as UserRole,
      walletBalance: 4960,
      totalTicketsPurchased: 5,
      totalAmountInvested: 50,
      createdAt: "2026-01-15T00:00:00Z",
      status: "active" as const,
    },
  },
  "admin@twoxbet.com": {
    password: "admin123",
    userData: {
      id: "admin-001",
      name: "Admin User",
      email: "admin@twoxbet.com",
      phone: "+91 99999 00000",
      role: "ADMIN" as UserRole,
      walletBalance: 0,
      totalTicketsPurchased: 0,
      totalAmountInvested: 0,
      createdAt: "2026-01-01T00:00:00Z",
      status: "active" as const,
    },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1200)); // Simulate API call

        const account = DEMO_USERS[email as keyof typeof DEMO_USERS];

        if (account && account.password === password) {
          set({
            user: account.userData,
            isAuthenticated: true,
            isLoading: false,
          });
          return { success: true, role: account.userData.role };
        }

        set({ isLoading: false });
        return { success: false, role: "USER" };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: "twoxbet-auth",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
