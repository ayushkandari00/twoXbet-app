import { Pool, Ticket, Winner, Transaction, Payment, User, RevenueDataPoint } from "@/types";

// ─── Mock Pools ───────────────────────────────────────────
export const mockPools: Pool[] = [
  {
    id: "pool-001",
    name: "Mega Jackpot #47",
    prizeAmount: 100000,
    totalTickets: 10000,
    soldTickets: 7500,
    ticketPrice: 10,
    drawDate: "2026-06-15T18:00:00Z",
    status: "active",
    createdAt: "2026-05-01T00:00:00Z",
  },
  {
    id: "pool-002",
    name: "Gold Rush #12",
    prizeAmount: 50000,
    totalTickets: 5000,
    soldTickets: 4100,
    ticketPrice: 10,
    drawDate: "2026-06-10T18:00:00Z",
    status: "active",
    createdAt: "2026-05-05T00:00:00Z",
  },
  {
    id: "pool-003",
    name: "Lightning Pool #8",
    prizeAmount: 25000,
    totalTickets: 2500,
    soldTickets: 2500,
    ticketPrice: 10,
    drawDate: "2026-05-25T18:00:00Z",
    status: "completed",
    winnerTicket: "TXB-2026-1847",
    createdAt: "2026-04-20T00:00:00Z",
  },
  {
    id: "pool-004",
    name: "Silver Streak #22",
    prizeAmount: 75000,
    totalTickets: 7500,
    soldTickets: 2200,
    ticketPrice: 10,
    drawDate: "2026-06-25T18:00:00Z",
    status: "active",
    createdAt: "2026-05-10T00:00:00Z",
  },
];

// ─── Mock Tickets ─────────────────────────────────────────
export const mockTickets: Ticket[] = [
  {
    id: "t-001",
    ticketNumber: "TXB-2026-2847",
    poolId: "pool-001",
    poolName: "Mega Jackpot #47",
    userId: "user-001",
    purchaseDate: "2026-05-20T10:30:00Z",
    status: "active",
  },
  {
    id: "t-002",
    ticketNumber: "TXB-2026-2848",
    poolId: "pool-001",
    poolName: "Mega Jackpot #47",
    userId: "user-001",
    purchaseDate: "2026-05-20T10:30:00Z",
    status: "active",
  },
  {
    id: "t-003",
    ticketNumber: "TXB-2026-2849",
    poolId: "pool-001",
    poolName: "Mega Jackpot #47",
    userId: "user-001",
    purchaseDate: "2026-05-20T10:30:00Z",
    status: "active",
  },
  {
    id: "t-004",
    ticketNumber: "TXB-2026-1102",
    poolId: "pool-002",
    poolName: "Gold Rush #12",
    userId: "user-001",
    purchaseDate: "2026-05-15T14:20:00Z",
    status: "active",
  },
  {
    id: "t-005",
    ticketNumber: "TXB-2026-0847",
    poolId: "pool-003",
    poolName: "Lightning Pool #8",
    userId: "user-001",
    purchaseDate: "2026-04-25T09:15:00Z",
    status: "lost",
  },
];

// ─── Mock Winners ─────────────────────────────────────────
export const mockWinners: Winner[] = [
  {
    id: "w-001",
    userName: "Rahul M.",
    prizeAmount: 25000,
    ticketNumber: "TXB-2026-1847",
    poolName: "Lightning Pool #8",
    drawDate: "2026-05-25T18:00:00Z",
  },
  {
    id: "w-002",
    userName: "Priya S.",
    prizeAmount: 50000,
    ticketNumber: "TXB-2026-3291",
    poolName: "Gold Rush #11",
    drawDate: "2026-05-10T18:00:00Z",
  },
  {
    id: "w-003",
    userName: "Ankit V.",
    prizeAmount: 100000,
    ticketNumber: "TXB-2026-0512",
    poolName: "Mega Jackpot #46",
    drawDate: "2026-04-30T18:00:00Z",
  },
  {
    id: "w-004",
    userName: "Neha K.",
    prizeAmount: 75000,
    ticketNumber: "TXB-2026-7834",
    poolName: "Silver Streak #21",
    drawDate: "2026-04-15T18:00:00Z",
  },
  {
    id: "w-005",
    userName: "Vikram R.",
    prizeAmount: 30000,
    ticketNumber: "TXB-2026-2200",
    poolName: "Mini Pool #5",
    drawDate: "2026-04-01T18:00:00Z",
  },
];

// ─── Mock Transactions ────────────────────────────────────
export const mockTransactions: Transaction[] = [
  {
    id: "tx-001",
    userId: "user-001",
    type: "deposit",
    amount: 5000,
    status: "completed",
    transactionId: "NEFT2026052901234",
    description: "Wallet deposit via bank transfer",
    createdAt: "2026-05-20T09:00:00Z",
  },
  {
    id: "tx-002",
    userId: "user-001",
    type: "ticket_purchase",
    amount: 30,
    status: "completed",
    description: "3x tickets – Mega Jackpot #47",
    createdAt: "2026-05-20T10:30:00Z",
  },
  {
    id: "tx-003",
    userId: "user-001",
    type: "ticket_purchase",
    amount: 10,
    status: "completed",
    description: "1x ticket – Gold Rush #12",
    createdAt: "2026-05-15T14:20:00Z",
  },
  {
    id: "tx-004",
    userId: "user-001",
    type: "deposit",
    amount: 2000,
    status: "pending",
    transactionId: "NEFT2026052900987",
    description: "Wallet deposit via bank transfer",
    createdAt: "2026-05-29T08:00:00Z",
  },
];

// ─── Mock Payments (Admin) ────────────────────────────────
export const mockPayments: Payment[] = [
  {
    id: "pay-001",
    userId: "user-002",
    userName: "Suresh Patel",
    userEmail: "suresh@example.com",
    amount: 1000,
    transactionId: "NEFT20260529A1234",
    status: "pending",
    submittedAt: "2026-05-29T07:30:00Z",
  },
  {
    id: "pay-002",
    userId: "user-003",
    userName: "Meera Joshi",
    userEmail: "meera@example.com",
    amount: 500,
    transactionId: "IMPS20260528B5678",
    status: "pending",
    submittedAt: "2026-05-28T21:15:00Z",
  },
  {
    id: "pay-003",
    userId: "user-004",
    userName: "Karan Singh",
    userEmail: "karan@example.com",
    amount: 2000,
    transactionId: "NEFT20260528C9012",
    status: "verified",
    submittedAt: "2026-05-28T14:00:00Z",
    verifiedAt: "2026-05-28T16:00:00Z",
  },
];

// ─── Mock Users (Admin) ───────────────────────────────────
export const mockUsers: User[] = [
  {
    id: "user-001",
    name: "Demo User",
    email: "user@twoXbet.com",
    phone: "+91 98765 43210",
    role: "USER",
    walletBalance: 4960,
    totalTicketsPurchased: 5,
    totalAmountInvested: 50,
    createdAt: "2026-01-15T00:00:00Z",
    status: "active",
  },
  {
    id: "user-002",
    name: "Suresh Patel",
    email: "suresh@example.com",
    phone: "+91 87654 32109",
    role: "USER",
    walletBalance: 1500,
    totalTicketsPurchased: 12,
    totalAmountInvested: 120,
    createdAt: "2026-02-10T00:00:00Z",
    status: "active",
  },
  {
    id: "user-003",
    name: "Meera Joshi",
    email: "meera@example.com",
    phone: "+91 76543 21098",
    role: "USER",
    walletBalance: 200,
    totalTicketsPurchased: 8,
    totalAmountInvested: 80,
    createdAt: "2026-03-05T00:00:00Z",
    status: "active",
  },
  {
    id: "user-004",
    name: "Karan Singh",
    email: "karan@example.com",
    phone: "+91 65432 10987",
    role: "USER",
    walletBalance: 3200,
    totalTicketsPurchased: 25,
    totalAmountInvested: 250,
    createdAt: "2026-01-20T00:00:00Z",
    status: "suspended",
  },
  {
    id: "admin-001",
    name: "Admin User",
    email: "admin@twoXbet.com",
    phone: "+91 99999 00000",
    role: "ADMIN",
    walletBalance: 0,
    totalTicketsPurchased: 0,
    totalAmountInvested: 0,
    createdAt: "2026-01-01T00:00:00Z",
    status: "active",
  },
];

// ─── Revenue Chart Data ───────────────────────────────────
export const mockRevenueData: RevenueDataPoint[] = [
  { date: "Jan", revenue: 45000, tickets: 4500 },
  { date: "Feb", revenue: 62000, tickets: 6200 },
  { date: "Mar", revenue: 78000, tickets: 7800 },
  { date: "Apr", revenue: 55000, tickets: 5500 },
  { date: "May", revenue: 91000, tickets: 9100 },
  { date: "Jun", revenue: 105000, tickets: 10500 },
];

// ─── Bank Details ─────────────────────────────────────────
export const bankDetails = {
  accountHolderName: "twoXbet Pvt Ltd",
  bankName: "Sample Bank India",
  accountNumber: "1234-5678-9012",
  ifscCode: "SMPL0001234",
  upiId: "twoxbet@samplebank",
};

// ─── Live Events ──────────────────────────────────────────
export const generateLiveEvents = () => [
  { id: "1", message: "Rahul purchased 5 tickets in Mega Jackpot #47" },
  { id: "2", message: "Ankit joined Pool #12 – Gold Rush" },
  { id: "3", message: "Pool increased by ₹500 – 50 new tickets sold" },
  { id: "4", message: "Priya bought 2 tickets in Silver Streak #22" },
  { id: "5", message: "Vikram purchased 10 tickets in Mega Jackpot #47" },
  { id: "6", message: "Neha joined Gold Rush #12 with 3 tickets" },
  { id: "7", message: "Pool #47 is 85% full – hurry up!" },
  { id: "8", message: "Suresh purchased 1 ticket in Lightning Pool #8" },
];
