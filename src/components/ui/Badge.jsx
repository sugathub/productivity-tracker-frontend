export default function Badge({ text, type = "success" }) {
  const colors = {
    success: "bg-green-500",
    error: "bg-red-500",
  };

  return (
    <span className={`${colors[type]} px-2 py-1 text-xs rounded`}>
      {text}
    </span>
  );
}