// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import SummaryCards from "./SummaryCards";
import MonthlyChart from "./MonthlyChart";
import CategoryChart from "./CategoryChart";
import RecentTable from "./RecentTable";

const API_URL = "http://127.0.0.1:8000/api/finance-dashboard";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to load data");
        const json = await res.json();
        setData(json);
      } catch (e) {
        setError(e.message || "Error loading dashboard");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 sm:h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-900" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
        Error loading dashboard: {error}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Page header / context */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-slate-900">
            Financial overview
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            High-level view of revenue, operating expenses and profitability.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center text-[11px]">
          <span className="text-slate-500">View:</span>
          <button className="px-3 py-1 rounded-full border border-slate-300 bg-white text-slate-700">
            Year to date
          </button>
          <button className="px-3 py-1 rounded-full border border-transparent bg-slate-900 text-white">
            Last 12 months
          </button>
          <button className="px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-600">
            Custom
          </button>
        </div>
      </div>

      {/* KPI row */}
      <SummaryCards summary={data.summary} />

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <MonthlyChart series={data.monthly_series} />
        </div>
        <div className="xl:col-span-2">
          <CategoryChart categories={data.category_breakdown} />
        </div>
      </div>

      {/* Recent transactions */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Recent activity
            </h3>
            <p className="text-[11px] text-slate-500">
              Latest income and expense movements across all categories.
            </p>
          </div>
          <button className="hidden sm:inline-flex text-[11px] px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50">
            View all
          </button>
        </div>

        <RecentTable transactions={data.recent_transactions} />
      </section>
    </div>
  );
}
