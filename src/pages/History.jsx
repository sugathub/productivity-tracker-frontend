import DataTable from "../components/ui/DataTable";

const History = () => {
  return (
    <div className="p-6 space-y-6 bg-blue-300 min-h-screen">
      
      <h1 className="text-2xl text-black font-bold">History</h1>

      {/* You can reuse table */}
      <DataTable />

    </div>
  );
};

export default History;