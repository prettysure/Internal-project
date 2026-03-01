"use client";

import { useMemo } from "react";
import { mockOrders, getDashboardStats } from "@/lib/mock-data";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function DashboardPage() {
  const stats = useMemo(() => getDashboardStats(mockOrders), []);

  const cards = [
    {
      label: "Orders paid",
      value: stats.ordersPaidCount,
      sub: "count",
      color: "text-portal-success",
      border: "border-portal-success/30",
    },
    {
      label: "Orders unpaid",
      value: stats.ordersUnpaidCount,
      sub: "count",
      color: "text-portal-warning",
      border: "border-portal-warning/30",
    },
    {
      label: "Total paid amount",
      value: formatCurrency(stats.totalPaidAmount),
      sub: "USD",
      color: "text-portal-success",
      border: "border-portal-success/30",
    },
    {
      label: "Unpaid amount",
      value: formatCurrency(stats.totalUnpaidAmount),
      sub: "USD",
      color: "text-portal-warning",
      border: "border-portal-warning/30",
    },
  ];

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-white">Dashboard</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`card border-l-4 ${card.border}`}
          >
            <p className="text-sm font-medium text-slate-400">{card.label}</p>
            <p className={`mt-1 text-2xl font-semibold ${card.color}`}>
              {card.value}
            </p>
            {card.sub && card.sub !== "count" && (
              <p className="mt-0.5 text-xs text-slate-500">{card.sub}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
