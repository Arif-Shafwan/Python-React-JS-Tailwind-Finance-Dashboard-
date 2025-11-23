// src/components/SummaryCards.jsx
import React from "react";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

export default function SummaryCards({ summary }) {
  const { total_revenue, total_expense, net_profit } = summary;

  const margin =
    total_revenue > 0 ? (net_profit / total_revenue) * 100 : 0;
  const expenseRatio =
    total_revenue > 0 ? (total_expense / total_revenue) * 100 : 0;

  const profitColor =
    net_profit > 0 ? "text-emerald-600" : net_profit < 0 ? "text-red-600" : "text-slate-700";
  const profitBg =
    net_profit > 0 ? "bg-emerald-50" : net_profit < 0 ? "bg-red-50" : "bg-slate-50";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {/* Revenue */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            Total revenue
          </p>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
            Income
          </span>
        </div>
        <p className="text-2xl font-semibold tracking-tight text-slate-900">
          {formatCurrency(total_revenue)}
        </p>
        <p className="text-[11px] text-slate-500">
          All recorded inflows for the selected period.
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>Expense ratio</span>
          <span className="font-medium">
            {expenseRatio.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Expense */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            Operating expense
          </p>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-700">
            Outflow
          </span>
        </div>
        <p className="text-2xl font-semibold tracking-tight text-slate-900">
          {formatCurrency(total_expense)}
        </p>
        <p className="text-[11px] text-slate-500">
          Total operating costs and overheads.
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>Avg. monthly spend</span>
          <span className="font-medium">
            {/* simple heuristic: assume 12 months window */}
            {formatCurrency(total_expense / 12 || 0)}
          </span>
        </div>
      </div>

      {/* Net Profit */}
      <div
        className={`rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col gap-1 ${profitBg}`}
      >
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            Net profit
          </p>
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full bg-white border ${
              net_profit >= 0
                ? "border-emerald-200 text-emerald-600"
                : "border-red-200 text-red-600"
            }`}
          >
            {net_profit >= 0 ? "Profitable" : "Loss-making"}
          </span>
        </div>
        <p className={`text-2xl font-semibold tracking-tight ${profitColor}`}>
          {formatCurrency(net_profit)}
        </p>
        <p className="text-[11px] text-slate-500">
          After subtracting all recorded expenses from revenue.
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>Profit margin</span>
          <span className="font-semibold">
            {margin.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
