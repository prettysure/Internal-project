import type { Order, Transaction, User, DashboardStats } from "./types";

export const mockUser: User = {
  id: "1",
  email: "admin@company.com",
  name: "Portal Admin",
};

export const mockOrders: Order[] = [
  { id: "1", orderNumber: "ORD-2024-001", customerEmail: "customer@example.com", amount: 149.99, currency: "USD", status: "paid", createdAt: "2024-02-28T10:00:00Z" },
  { id: "2", orderNumber: "ORD-2024-002", customerEmail: "jane@example.com", amount: 299.50, currency: "USD", status: "paid", createdAt: "2024-02-27T14:30:00Z" },
  { id: "3", orderNumber: "ORD-2024-003", customerEmail: "bob@example.com", amount: 89.00, currency: "USD", status: "unpaid", createdAt: "2024-02-28T09:15:00Z" },
  { id: "4", orderNumber: "ORD-2024-004", customerEmail: "alice@example.com", amount: 450.00, currency: "USD", status: "unpaid", createdAt: "2024-02-26T16:00:00Z" },
  { id: "5", orderNumber: "ORD-2024-005", customerEmail: "charlie@example.com", amount: 199.99, currency: "USD", status: "paid", createdAt: "2024-02-25T11:20:00Z" },
];

export const mockTransactions: Transaction[] = [
  { id: "1", transactionId: "ch_stripe_abc123", source: "stripe", type: "payment", amount: 149.99, currency: "USD", status: "succeeded", description: "Payment for ORD-2024-001", createdAt: "2024-02-28T10:01:00Z" },
  { id: "2", transactionId: "ch_stripe_def456", source: "stripe", type: "payment", amount: 299.50, currency: "USD", status: "succeeded", description: "Payment for ORD-2024-002", createdAt: "2024-02-27T14:31:00Z" },
  { id: "3", transactionId: "tx_bank_789", source: "bank", type: "payout", amount: -500.00, currency: "USD", status: "succeeded", description: "Weekly payout", createdAt: "2024-02-27T08:00:00Z" },
  { id: "4", transactionId: "ch_stripe_ghi789", source: "stripe", type: "refund", amount: -89.00, currency: "USD", status: "succeeded", description: "Refund for cancelled order", createdAt: "2024-02-26T12:00:00Z" },
];

export function getDashboardStats(orders: Order[]): DashboardStats {
  const paid = orders.filter((o) => o.status === "paid");
  const unpaid = orders.filter((o) => o.status === "unpaid");
  return {
    ordersPaidCount: paid.length,
    ordersUnpaidCount: unpaid.length,
    totalPaidAmount: paid.reduce((sum, o) => sum + o.amount, 0),
    totalUnpaidAmount: unpaid.reduce((sum, o) => sum + o.amount, 0),
  };
}
