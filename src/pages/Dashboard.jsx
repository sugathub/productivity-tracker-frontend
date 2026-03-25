import Card from "../components/ui/Card";
import { DollarSign, Users, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Revenue",
      value: "$12,400",
      icon: DollarSign,
    },
    {
      title: "Users",
      value: "1,240",
      icon: Users,
    },
    {
      title: "Growth",
      value: "+18%",
      icon: TrendingUp,
    },
  ];

  return (
<div className="p-6 space-y-6 bg-blue-300 min-h-screen">

      {/* Page Title */}
      <h1 className="text-2xl font-bold text-black">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2   lg:grid-cols-3 gap-6  text-yellow-500">
        {stats.map((item, i) => (
          <Card  key={i} {...item} />
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-black p-6 rounded shadow">
        <h2 className="font-semibold mb-4">Analytics</h2>
        <div className="h-64 flex items-center justify-center text-gray-200">
          Chart coming soon...
        </div>
      </div>

    </div>
  );
};

export default Dashboard;