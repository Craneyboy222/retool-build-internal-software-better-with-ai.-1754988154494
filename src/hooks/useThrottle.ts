import { useState, useEffect } from 'react';

export const useThrottle = <T>(value: T, limit: number): T => {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef<Date | null>(null);

  useEffect(() => {
    if (!lastRan.current || new Date().getTime() - lastRan.current.getTime() > limit) {
      setThrottledValue(value);
      lastRan.current = new Date();
    }
  }, [value, limit]);

  return throttledValue;
};