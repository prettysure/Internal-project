"use client";

import { mockTransactions } from "@/lib/mock-data";

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    signDisplay: amount < 0 ? "always" : "auto",
  }).format(amount);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function sourceLabel(source: string) {
  switch (source) {
    case "stripe":
      return "Stripe";
    case "bank":
      return "Bank";
    case "paypal":
      return "PayPal";
    default:
      return source;
  }
}

export default function TransactionsPage() {
  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-white">Transactions</h1>
      <p className="mb-6 text-sm text-slate-400">
        Transactions returned from banks and payment channels (e.g. Stripe).
      </p>
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-portal-border bg-portal-bg/50">
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Transaction ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Source
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Description
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-portal-border">
              {mockTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-portal-border/20">
                  <td className="px-6 py-4 font-mono text-sm text-slate-200">
                    {tx.transactionId}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">
                    {sourceLabel(tx.source)}
                  </td>
                  <td className="px-6 py-4 text-sm capitalize text-slate-300">
                    {tx.type}
                  </td>
                  <td
                    className={`px-6 py-4 text-sm font-medium ${
                      tx.amount >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {formatCurrency(tx.amount, tx.currency)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        tx.status === "succeeded"
                          ? "bg-green-500/20 text-green-400"
                          : tx.status === "pending"
                            ? "bg-amber-500/20 text-amber-400"
                            : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="max-w-[200px] truncate px-6 py-4 text-sm text-slate-400" title={tx.description}>
                    {tx.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {formatDate(tx.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
