import Badge from "./Badge";

const DataTable = () => {
  const users = [
    { id: 1, name: "John Doe", email: "john@mail.com", status: "active" },
    { id: 2, name: "Alex Smith", email: "alex@mail.com", status: "inactive" },
    { id: 3, name: "Sam Lee", email: "sam@mail.com", status: "active" },
  ];

  return (
    <div className="bg-black p-6 rounded-2xl shadow-sm border border-gray-100">
      
      <h2 className="font-semibold mb-4 text-amber-200">Recent Users</h2>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-blue-200 border-b">
            <th className="text-left py-2">Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b hover:bg-gray-600">
              <td className="py-3">{user.name}</td>
              <td>{user.email}</td>
              <td>
                <Badge status={user.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default DataTable;