import { useState, useEffect } from "react";

export default function useDebounce({ value, fn }) {
  const [data, setData] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(fn);
    }, value);
    return () => clearTimeout();
  }, [value, fn]);

  return data;
}
