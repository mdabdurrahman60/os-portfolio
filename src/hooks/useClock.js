import { useState, useEffect } from "react";

const useClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const dateStr = time.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const dateShort = time.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });

  return { time, timeStr, dateStr, dateShort };
};

export default useClock;