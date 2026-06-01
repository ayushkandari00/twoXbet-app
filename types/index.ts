// ============================================================
// twoXbet – Global TypeScript Types
// ============================================================

export type UserRole = "USER" | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  walletBalance: number;
  totalTicketsPurchased: number;
  totalAmountInvested: number;
  createdAt: string;
  status: "active" | "suspended";
}

export interface Pool {
  id: string;
  name: string;
  prizeAmount: number;
  totalTickets: number;
  soldTickets: number;
  ticketPrice: number;
  drawDate: string;
  status: "active" | "closed" | "completed";
  winnerTicket?: string;
  winnerId?: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  poolId: string;
  poolName: string;
  userId: string;
  purchaseDate: string;
  status: "active" | "won" | "lost";
  prizeAmount?: number;
}

export interface Transaction {
  id: string;
  userId: string;
  type: "deposit" | "withdrawal" | "ticket_purchase" | "prize_credit";
  amount: number;
  status: "pending" | "processing" | "completed" | "failed";
  transactionId?: string;
  description: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  transactionId: string;
  status: "pending" | "verified" | "rejected";
  submittedAt: string;
  verifiedAt?: string;
}

export interface Winner {
  id: string;
  userName: string;
  userAvatar?: string;
  poolName: string;
  prizeAmount: number;
  ticketNumber: string;
  drawDate: string;
}

export interface LiveEvent {
  id: string;
  type: "ticket_purchase" | "pool_join" | "pool_growth";
  message: string;
  timestamp: string;
}

export interface AdminStats {
  totalRevenue: number;
  totalUsers: number;
  activePools: number;
  pendingPayments: number;
  totalTicketsSold: number;
  revenueGrowth: number;
  userGrowth: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  tickets: number;
}

export interface BankDetails {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  upiId: string;
}
