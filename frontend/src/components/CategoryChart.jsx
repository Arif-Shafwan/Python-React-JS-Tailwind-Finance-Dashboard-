// src/components/CategoryChart.jsx
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0ea5e9", "#6366f1", "#22c55e", "#f97316", "#e11d48", "#14b8a6"];

export default function CategoryChart({ categories }) {
  const data = categories.map((c, index) => ({
    name: c.category,
    value: c.total,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 h-72 sm:h-80 flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Expense by category
          </h3>
          <p className="text-[11px] text-slate-500">
            Where operating budget is being spent.
          </p>
        </div>
      </div>

      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="40%"
              cy="50%"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend
              layout="vertical"
              verticalAlign="middle"
              align="right"
              iconSize={8}
              wrapperStyle={{ fontSize: "11px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
