import { useState, useEffect } from "react";
export default function useFetch({ api }) {
  const [data, setData] = useState([]);
  async function fet() {
    try {
      const res = await fetch(api);
      if (!res.ok) {
        console.log(res);
      }
      const ans = await res.json();
      setData(ans);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fet();
  }, [api]);

  return { data };
}
