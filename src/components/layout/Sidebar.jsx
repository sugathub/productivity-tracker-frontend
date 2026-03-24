// components/layout/Sidebar.jsx

import { LayoutDashboard, History, BarChart3, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#111827] border-r border-gray-800 p-5 flex flex-col">

      {/* Logo */}
      <h1 className="text-xl font-bold mb-8 tracking-wide">
        ⚡ Tracker
      </h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition">
          <LayoutDashboard size={18} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition">
          <History size={18} />
          History
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition">
          <BarChart3 size={18} />
          Analytics
        </button>

      </nav>

      {/* Bottom */}
      <div className="mt-auto">
        <button className="flex items-center gap-2 text-red-400 hover:text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </div>
  );
}