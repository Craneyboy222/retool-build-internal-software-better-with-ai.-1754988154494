import { useState, useEffect } from 'react';

export const useWebSocket = (url: string) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onmessage = event => setData(JSON.parse(event.data));
    socket.onerror = () => setError('WebSocket error');

    return () => {
      socket.close();
    };
  }, [url]);

  return { data, error };
};