// components/layout/Navbar.jsx

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-[#111827] border-b border-gray-800">

      {/* Left */}
      <h2 className="text-lg font-semibold">
        Dashboard
      </h2>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Streak */}
        <div className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm">
          🔥 4 Day Streak
        </div>

        {/* User */}
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
          U
        </div>

      </div>

    </div>
  );
}