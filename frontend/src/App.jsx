// src/App.jsx
import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Reports from "./components/Reports";

function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview"); // 'overview' | 'reports' | 'settings'

  const titleMap = {
    overview: "Overview",
    reports: "Reports",
    settings: "Settings",
  };

  const subtitleMap = {
    overview: "Revenue, expenses and recent transactions",
    reports: "Detailed performance reports and trends",
    settings: "Application settings (coming soon)",
  };

  const handleNavClick = (section) => {
    setActiveSection(section);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen h-full w-full bg-slate-100">
      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <button
          className="p-2 rounded-md border border-slate-200 hover:bg-slate-50"
          onClick={() => setMobileNavOpen(true)}
        >
          <div className="w-5 h-0.5 bg-slate-800 mb-1" />
          <div className="w-5 h-0.5 bg-slate-800 mb-1" />
          <div className="w-5 h-0.5 bg-slate-800" />
        </button>
        <div className="flex-1 px-3">
          <h1 className="text-base font-semibold truncate">Finance Dashboard</h1>
          <p className="text-[11px] text-slate-500 truncate">
            FastAPI · React · Tailwind
          </p>
        </div>
        <img
          src="https://ui-avatars.com/api/?name=User"
          alt="avatar"
          className="h-8 w-8 rounded-full flex-shrink-0"
        />
      </header>

      {/* Mobile sidebar overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Finance Dashboard</h2>
                <p className="text-[11px] text-slate-400">
                  FastAPI · React · Tailwind
                </p>
              </div>
              <button
                className="p-1 rounded-md hover:bg-slate-800"
                onClick={() => setMobileNavOpen(false)}
              >
                ✕
              </button>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2 text-sm overflow-y-auto">
              <button
                onClick={() => handleNavClick("overview")}
                className={`w-full text-left px-3 py-2 rounded-lg transition ${
                  activeSection === "overview"
                    ? "bg-slate-800 font-semibold"
                    : "hover:bg-slate-800/60"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => handleNavClick("reports")}
                className={`w-full text-left px-3 py-2 rounded-lg transition ${
                  activeSection === "reports"
                    ? "bg-slate-800 font-semibold"
                    : "hover:bg-slate-800/60"
                }`}
              >
                Reports
              </button>
              <button
                onClick={() => handleNavClick("settings")}
                className={`w-full text-left px-3 py-2 rounded-lg transition ${
                  activeSection === "settings"
                    ? "bg-slate-800 font-semibold"
                    : "hover:bg-slate-800/60"
                }`}
              >
                Settings
              </button>
            </nav>
          </aside>
        </div>
      )}

      <div className="flex flex-col md:flex-row min-h-screen w-full">
        {/* Sidebar (desktop) */}
        <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-slate-100">
          <div className="px-6 py-4 border-b border-slate-800">
            <h1 className="text-xl font-bold tracking-tight">Finance Dashboard</h1>
            <p className="text-xs text-slate-400">FastAPI · React · Tailwind</p>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2 text-sm overflow-y-auto">
            <button
              onClick={() => handleNavClick("overview")}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === "overview"
                  ? "bg-slate-800 font-semibold"
                  : "hover:bg-slate-800/60"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => handleNavClick("reports")}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === "reports"
                  ? "bg-slate-800 font-semibold"
                  : "hover:bg-slate-800/60"
              }`}
            >
              Reports
            </button>
            <button
              onClick={() => handleNavClick("settings")}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === "settings"
                  ? "bg-slate-800 font-semibold"
                  : "hover:bg-slate-800/60"
              }`}
            >
              Settings
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 flex flex-col w-full">
          {/* Desktop top bar */}
          <header className="hidden md:flex sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">{titleMap[activeSection]}</h2>
              <p className="text-xs text-slate-500">
                {subtitleMap[activeSection]}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-xs px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50">
                Export
              </button>
              <img
                src="https://ui-avatars.com/api/?name=User"
                alt="avatar"
                className="h-8 w-8 rounded-full"
              />
            </div>
          </header>

          {/* Page content – full width */}
          <div className="flex-1 w-full px-3 sm:px-4 lg:px-8 py-4 lg:py-6">
            {activeSection === "overview" && <Dashboard />}
            {activeSection === "reports" && <Reports />}
            {activeSection === "settings" && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-sm text-slate-600">
                Settings section placeholder. You can add configuration forms here later.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
