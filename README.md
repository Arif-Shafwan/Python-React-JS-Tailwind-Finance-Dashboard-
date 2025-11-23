# Finance Analytics Dashboard

A modern, responsive **finance analytics dashboard** built with:

- 🐍 **FastAPI** (Python) for the backend API
- ⚛️ **React** + **Vite** for the frontend
- 🎨 **Tailwind CSS** for styling
- 📊 **Recharts** for interactive charts

The app provides an **overview dashboard** and a **reports section** showing revenue, expenses, net profit, and trends over time — designed to feel like a real-world SaaS finance tool.

---

## 🔍 Features

### Overview Dashboard
- KPI cards for:
  - Total Revenue
  - Operating Expense
  - Net Profit & Profit Margin
- Line chart: **Revenue vs Expense** (monthly)
- Donut chart: **Expense by Category**
- Recent Transactions table:
  - Income vs Expense badges
  - Responsive and scrollable on smaller screens

### Reports Section
- Separate **Reports** tab with:
  - Date window filters: **Last 3, 6, 12 months**
  - KPIs for:
    - Total Revenue
    - Total Expense
    - Net Profit
    - Profit Margin
  - Bar chart: Monthly Revenue vs Expense
  - Monthly summary table (per month profit)

### UI / UX
- Responsive layout:
  - Mobile: top bar + slide-in sidebar (hamburger)
  - Tablet: stacked sections
  - Desktop: fixed left sidebar + full-width content
- Clean, “real dashboard” look with consistent typography and spacing

---

## 🧱 Tech Stack

**Backend**

- Python
- FastAPI
- Uvicorn (ASGI server)
- Pydantic (data models)

**Frontend**

- React
- Vite
- Tailwind CSS (v3)
- Recharts

---

## 📁 Project Structure

Simplified layout:

```text
finance-project/
├─ main.py                 # FastAPI backend (API endpoints)
├─ venv/                   # Python virtual environment (ignored in git)
├─ frontend/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.js
│  ├─ postcss.config.js
│  ├─ tailwind.config.js
│  ├─ src/
│  │  ├─ main.jsx
│  │  ├─ App.jsx
│  │  ├─ index.css
│  │  └─ components/
│  │     ├─ Dashboard.jsx
│  │     ├─ Reports.jsx
│  │     ├─ SummaryCards.jsx
│  │     ├─ MonthlyChart.jsx
│  │     ├─ CategoryChart.jsx
│  │     └─ RecentTable.jsx
└─ .gitignore
└─ README.md
