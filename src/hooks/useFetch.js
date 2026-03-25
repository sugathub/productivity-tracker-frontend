import { useEffect, useState } from "react";

export default function useFetch() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData([
      { id: 1, name: "Task 1" },
      { id: 2, name: "Task 2" },
    ]);
  }, []);

  return data;
}