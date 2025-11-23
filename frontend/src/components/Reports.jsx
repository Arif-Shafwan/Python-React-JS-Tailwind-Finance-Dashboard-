// src/components/Reports.jsx
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const API_URL = "http://127.0.0.1:8000/api/finance-reports";

const DATE_WINDOWS = [
  { label: "Last 3 months", months: 3 },
  { label: "Last 6 months", months: 6 },
  { label: "Last 12 months", months: 12 },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

export default function Reports() {
  const [data, setData] = useState(null);
  const [dateWindow, setDateWindow] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchReports(windowMonths) {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}?date_window=${windowMonths}`);
      if (!res.ok) throw new Error("Failed to load reports");
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError(e.message || "Error loading reports");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReports(dateWindow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateWindow]);

  const windowLabel =
    DATE_WINDOWS.find((w) => w.months === dateWindow)?.label || "Selected period";

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center h-48 sm:h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-900" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
        Error loading reports: {error}
      </div>
    );
  }

  const { summary, monthly } = data;
  const monthsCount = summary.months;

  return (
    <div className="w-full space-y-6">
      {/* Header + filters */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap gap-3 items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-700">
            Performance reports
          </p>
          <p className="text-[11px] text-slate-500">
            {windowLabel} · {monthsCount} month(s) of consolidated data.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <label className="text-[11px] text-slate-500">Date window</label>
          <select
            className="text-[11px] rounded-lg border border-slate-200 bg-white px-3 py-1 text-slate-700"
            value={dateWindow}
            onChange={(e) => setDateWindow(Number(e.target.value))}
          >
            {DATE_WINDOWS.map((w) => (
              <option key={w.months} value={w.months}>
                {w.label}
              </option>
            ))}
          </select>
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50">
            Export report
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <p className="text-[11px] font-medium text-slate-500 uppercase">
            Total revenue
          </p>
          <p className="mt-1 text-xl font-semibold text-slate-900">
            {formatCurrency(summary.total_revenue)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Across {monthsCount} month(s).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <p className="text-[11px] font-medium text-slate-500 uppercase">
            Total expense
          </p>
          <p className="mt-1 text-xl font-semibold text-slate-900">
            {formatCurrency(summary.total_expense)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Operating and overheads in this window.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <p className="text-[11px] font-medium text-slate-500 uppercase">
            Net profit
          </p>
          <p
            className={`mt-1 text-xl font-semibold ${
              summary.total_profit >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {formatCurrency(summary.total_profit)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Revenue minus expense for the selected period.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <p className="text-[11px] font-medium text-slate-500 uppercase">
            Profit margin
          </p>
          <p
            className={`mt-1 text-xl font-semibold ${
              summary.profit_margin >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {summary.profit_margin.toFixed(1)}%
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Profit as a share of revenue.
          </p>
        </div>
      </div>

      {/* Chart + monthly table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Bar chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 h-80 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Monthly revenue vs expense
              </h3>
              <p className="text-[11px] text-slate-500">
                Visual breakdown by posting month.
              </p>
            </div>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#16a34a" />
                <Bar dataKey="expense" name="Expense" fill="#dc2626" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly summary table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Monthly summary
            </h3>
            <span className="text-[11px] text-slate-500">
              {monthsCount} month(s)
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-[11px] sm:text-xs">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-200">
                  <th className="py-1.5 pr-3 font-medium">Month</th>
                  <th className="py-1.5 pr-3 text-right font-medium">Revenue</th>
                  <th className="py-1.5 pr-3 text-right font-medium">Expense</th>
                  <th className="py-1.5 pr-3 text-right font-medium">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthly.map((m) => {
                  const profit = m.revenue - m.expense;
                  return (
                    <tr key={m.month}>
                      <td className="py-1.5 pr-3 text-slate-700">{m.month}</td>
                      <td className="py-1.5 pr-3 text-right">
                        {formatCurrency(m.revenue)}
                      </td>
                      <td className="py-1.5 pr-3 text-right">
                        {formatCurrency(m.expense)}
                      </td>
                      <td
                        className={`py-1.5 pr-3 text-right ${
                          profit >= 0 ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {formatCurrency(profit)}
                      </td>
                    </tr>
                  );
                })}
                {monthly.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-3 text-center text-slate-400 text-xs"
                    >
                      No data for selected period.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
