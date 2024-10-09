import { useEffect, useState, useCallback } from 'react';

const useWebSocket = (url, onMessage) => {
  const [ws, setWs] = useState(null);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onopen = () => console.log('WebSocket connection opened.');
    socket.onclose = () => console.log('WebSocket connection closed.');
    socket.onerror = (error) => console.log('WebSocket error:', error);

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };

    setWs(socket);

    return () => {
      socket.close();
    };
  }, [url]);  // onMessage

  const send = useCallback(
    (message) => {
      if (ws) {
        ws.send(message);
      }
    },
    [ws]
  );

  return { send };
};
