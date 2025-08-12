import { useState, useEffect, useRef } from 'react';

export const useTimer = (initialSeconds: number = 0) => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => setSeconds(prev => prev + 1), 1000);
    }
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setSeconds(initialSeconds);
  };

  useEffect(() => {
    return () => stop();
  }, []);

  return { seconds, start, stop, reset };
};