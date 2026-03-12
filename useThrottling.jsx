import { useState, useEffect, useRef } from "react";
export default function useThrottling({ delay, fn }) {
  const [data, setData] = useState(value);
  const lastRun = useRef(Date.now);
  useEffect(() => {
    const now = Date.now();
    if (now - last.current >= delay) {
      const timer = setInterval(() => {
        setData(fn);
        last.current = Date.now();
      }, delay);
    }
  }, [value, fn]);
  return () => clearInterval(timer);
}
