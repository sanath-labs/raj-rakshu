import { useState, useEffect } from "react";

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calc(target: string): CountdownValues {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    isComplete: false,
  };
}

export function useCountdown(targetDate: string): CountdownValues {
  const [v, setV] = useState(() => calc(targetDate));
  useEffect(() => {
    const id = setInterval(() => setV(calc(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return v;
}
