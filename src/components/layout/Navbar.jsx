import { Bell, Search, User } from "lucide-react";

export default function Navbar() {
  return (
    <div className="h-16 bg-[#111827] border-b border-gray-800 px-6 flex items-center justify-between text-white">

      <h2 className="text-lg font-semibold">Dashboard</h2>

      <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg w-80">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-2 w-full"
        />
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
            <User size={16} />
          </div>
          <span>Sugat</span>
        </div>
      </div>
    </div>
  );
}