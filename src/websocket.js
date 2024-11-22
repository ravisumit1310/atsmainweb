import React, { createContext, useContext, useState, useEffect } from 'react';

// Create WebSocket Context
const WebSocketContext = createContext();

// WebSocketProvider Component
export const WebSocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [messageQueue, setMessageQueue] = useState([]); // Track queued messages

  useEffect(() => {
    const ws = new WebSocket("wss://neuronsoft.in/ws/watchlist/companyInfo/"); // Replace with your WebSocket URL

    ws.onopen = () => {
      console.log("WebSocket connection established");

      // Send all queued messages
      messageQueue.forEach((message) => {
        ws.send(message);
      });

      setMessageQueue([]); // Clear the message queue after sending
    };

    ws.onclose = () => {
      console.log("WebSocket connection closed");
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    // Set the WebSocket instance in state
    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [messageQueue]);

  // Function to send message, queue if WebSocket is not open
  const sendMessage = (message) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
    } else {
      // Queue message if WebSocket is not open
      setMessageQueue((prevQueue) => [...prevQueue, message]);
    }
  };

  if (!socket) {
    return <div>Loading WebSocket...</div>; // Or some loading state
  }

  console.log(">>>>>>>>>>>>>>WebSocketProvider is rendered");

  return (
    <WebSocketContext.Provider value={{ socket, sendMessage }}>
      {children}
    </WebSocketContext.Provider>
  );
};

// Custom hook to access WebSocket context
export const useWebSocket = () => {
  const { socket, sendMessage } = useContext(WebSocketContext);
  if (!socket) {
    throw new Error("useWebSocket must be used within a WebSocketProvider");
  }
  return { socket, sendMessage }; // Return both socket and sendMessage function
};


// const WebSocketContext = createContext();

// export const WebSocketProvider = ({ children }) => {
//     const [socket, setSocket] = useState(null);

//     useEffect(() => {
//         const ws = new WebSocket('wss://neuronsoft.in/ws/watchlist/companyInfo/'); // Replace with your WebSocket URL
//         ws.onopen = () => {
//             console.log('WebSocket connection established');
//         };

//         // Set the WebSocket instance in state
//         setSocket(ws);

//         return () => {
//             ws.close();
//         };
//     }, []);

//     if (!socket) {
//         return <div>Loading WebSocket...</div>; // Or some loading state
//     }

//     console.log('>>>>>>>>>>>>>>WebSocketProvider is rendered<<<<<<<<<');

//     return (
//         <WebSocketContext.Provider value={socket}>
//             {children}
//         </WebSocketContext.Provider>
//     );
// };

// // Custom hook to access WebSocket context
// export const useWebSocket = () => {
//     const socket = useContext(WebSocketContext);
//     if (!socket) {
//         throw new Error('useWebSocket must be used within a WebSocketProvider');
//     }
//     return socket;
// };
