// src/components/RecentTable.jsx
import React from "react";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

export default function RecentTable({ transactions }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Recent transactions
          </h3>
          <p className="text-[11px] text-slate-500">
            Chronological view of the latest ledger movements.
          </p>
        </div>
        <button className="hidden sm:inline-flex text-[11px] px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50">
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-[11px] sm:text-xs">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-200">
              <th className="py-2 pr-3 font-medium">Date</th>
              <th className="py-2 pr-3 font-medium">Description</th>
              <th className="py-2 pr-3 hidden sm:table-cell font-medium">
                Category
              </th>
              <th className="py-2 pr-3 font-medium">Type</th>
              <th className="py-2 pr-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50">
                <td className="py-1.5 pr-3 whitespace-nowrap text-slate-700">
                  {tx.date}
                </td>
                <td className="py-1.5 pr-3 text-slate-900">
                  {tx.description}
                </td>
                <td className="py-1.5 pr-3 hidden sm:table-cell text-slate-600">
                  {tx.category}
                </td>
                <td className="py-1.5 pr-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      tx.type === "INCOME"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-red-50 text-red-700 border border-red-100"
                    }`}
                  >
                    {tx.type === "INCOME" ? "Income" : "Expense"}
                  </span>
                </td>
                <td className="py-1.5 pr-3 text-right font-semibold text-slate-900">
                  {formatCurrency(tx.amount)}
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} className="py-4 text-center text-slate-400 text-xs">
                  No transactions found for this period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
