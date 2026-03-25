export default function Button({ children }) {
  return (
    <button className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
      {children}
    </button>
  );
}