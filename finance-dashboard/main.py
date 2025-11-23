# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import date, timedelta
from collections import defaultdict
from typing import List

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Pydantic models ─────────────────────────────────────
class Transaction(BaseModel):
    id: int
    date: str
    description: str
    category: str
    type: str
    amount: float

class Summary(BaseModel):
    total_revenue: float
    total_expense: float
    net_profit: float

class MonthlyPoint(BaseModel):
    month: str
    revenue: float
    expense: float

class CategoryPoint(BaseModel):
    category: str
    total: float

class DashboardResponse(BaseModel):
    summary: Summary
    monthly_series: List[MonthlyPoint]
    category_breakdown: List[CategoryPoint]
    recent_transactions: List[Transaction]

# ── Fake data ───────────────────────────────────────────
sample_transactions = [
    (1, date(2025, 1, 5), "Online sales",  "Sales",      "INCOME", 1500),
    (2, date(2025, 1, 7), "Facebook Ads",  "Marketing",  "EXPENSE", 200),
    (3, date(2025, 1, 8), "Office rent",   "Rent",       "EXPENSE", 800),
    (4, date(2025, 1, 12),"Shopee sales",  "Sales",      "INCOME", 2200),
    (5, date(2025, 2, 1), "Lazada sales",  "Sales",      "INCOME", 1800),
    (6, date(2025, 2, 3), "Courier fees",  "Logistics",  "EXPENSE", 150),
    (7, date(2025, 2, 10),"Electricity",   "Utilities",  "EXPENSE", 300),
]

class ReportsSummary(BaseModel):
    total_revenue: float
    total_expense: float
    total_profit: float
    avg_monthly_revenue: float
    avg_monthly_expense: float
    avg_monthly_profit: float
    profit_margin: float
    months: int


class FinanceReportsResponse(BaseModel):
    summary: ReportsSummary
    monthly: List[MonthlyPoint]
    categories: List[CategoryPoint]

def compute_dashboard():
    today = date.today()
    one_year_ago = today - timedelta(days=365)

    txs = [t for t in sample_transactions if t[1] >= one_year_ago]

    total_revenue = sum(t[5] for t in txs if t[4] == "INCOME")
    total_expense = sum(t[5] for t in txs if t[4] == "EXPENSE")
    net_profit = total_revenue - total_expense

    monthly = defaultdict(lambda: {"revenue": 0.0, "expense": 0.0})
    for (_id, d, _desc, _cat, ttype, amt) in txs:
        key = d.strftime("%Y-%m")
        if ttype == "INCOME":
            monthly[key]["revenue"] += amt
        else:
            monthly[key]["expense"] += amt

    monthly_series = [
        MonthlyPoint(month=k, revenue=v["revenue"], expense=v["expense"])
        for k, v in sorted(monthly.items())
    ]

    categories = defaultdict(float)
    for (_id, _d, _desc, cat, ttype, amt) in txs:
        if ttype == "EXPENSE":
            categories[cat] += amt

    category_breakdown = [
        CategoryPoint(category=cat, total=total)
        for cat, total in sorted(categories.items(), key=lambda x: x[1], reverse=True)
    ]

    txs_sorted = sorted(txs, key=lambda t: t[1], reverse=True)[:10]
    recent_transactions = [
        Transaction(
            id=_id,
            date=d.strftime("%Y-%m-%d"),
            description=desc,
            category=cat,
            type=ttype,
            amount=amt,
        )
        for (_id, d, desc, cat, ttype, amt) in txs_sorted
    ]

    return DashboardResponse(
        summary=Summary(
            total_revenue=total_revenue,
            total_expense=total_expense,
            net_profit=net_profit,
        ),
        monthly_series=monthly_series,
        category_breakdown=category_breakdown,
        recent_transactions=recent_transactions,
    )

@app.get("/api/finance-dashboard", response_model=DashboardResponse)
def get_finance_dashboard():
    return compute_dashboard()

@app.get("/api/finance-reports", response_model=FinanceReportsResponse)
def get_finance_reports(date_window: int = 6):
    """
    Returns aggregated reports for the last N months.
    - date_window: number of months (default 6)
    """
    dash = compute_dashboard()
    monthly = dash.monthly_series
    categories = dash.category_breakdown

    if not monthly:
        # no data at all
        empty_summary = ReportsSummary(
            total_revenue=0.0,
            total_expense=0.0,
            total_profit=0.0,
            avg_monthly_revenue=0.0,
            avg_monthly_expense=0.0,
            avg_monthly_profit=0.0,
            profit_margin=0.0,
            months=0,
        )
        return FinanceReportsResponse(
            summary=empty_summary,
            monthly=[],
            categories=categories,
        )

    # Ensure at least 1 month, at most length of series
    date_window = max(1, date_window)
    slice_count = min(date_window, len(monthly))

    selected = monthly[-slice_count:]

    total_revenue = sum(m.revenue for m in selected)
    total_expense = sum(m.expense for m in selected)
    total_profit = total_revenue - total_expense
    profit_margin = (total_profit / total_revenue * 100.0) if total_revenue > 0 else 0.0

    avg_monthly_revenue = total_revenue / slice_count
    avg_monthly_expense = total_expense / slice_count
    avg_monthly_profit = total_profit / slice_count

    summary = ReportsSummary(
        total_revenue=total_revenue,
        total_expense=total_expense,
        total_profit=total_profit,
        avg_monthly_revenue=avg_monthly_revenue,
        avg_monthly_expense=avg_monthly_expense,
        avg_monthly_profit=avg_monthly_profit,
        profit_margin=profit_margin,
        months=slice_count,
    )

    return FinanceReportsResponse(
        summary=summary,
        monthly=selected,
        categories=categories,
    )
