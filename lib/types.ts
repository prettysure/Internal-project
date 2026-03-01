export type OrderStatus = "paid" | "unpaid" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
}

export interface Transaction {
  id: string;
  transactionId: string;
  source: "stripe" | "bank" | "paypal";
  type: "payment" | "refund" | "payout";
  amount: number;
  currency: string;
  status: "succeeded" | "pending" | "failed";
  description: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
}

export interface DashboardStats {
  ordersPaidCount: number;
  ordersUnpaidCount: number;
  totalPaidAmount: number;
  totalUnpaidAmount: number;
}
