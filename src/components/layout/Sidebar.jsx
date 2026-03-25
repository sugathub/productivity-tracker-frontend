import {
  LayoutDashboard,
  History,
  ChartColumn,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "History", path: "/history", icon: History },
  { name: "Analytics", path: "/analytics", icon: ChartColumn },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4 flex flex-col justify-between">
      
      {/* MENU */}
      <nav className="flex flex-col gap-2">
        {menu.map((item, i) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={i}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded transition ${
                  isActive
                    ? "bg-gray-800 text-indigo-400"
                    : "hover:bg-gray-800"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* LOGOUT */}
      <button className="flex items-center gap-3 p-2 hover:bg-gray-800 rounded">
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;