import { CardContent, Grid, Typography } from '@mui/material';
import React, { useEffect, useState, useCallback } from 'react';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import { useWebSocket } from './websocket';


// const StockViewer = () => {
//   const socket = useWebSocket();  
//   console.log('Socket we are connecting to -----------------------------------------------------------------------------',socket);
//   const [stocks, setStocks] = useState([]);
//   const [wsData, setWsData] = useState([]);

//   // Fetch stock data on component mount
//   const fetchData = useCallback(async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/get-index-stocks/", {
//         method: "POST",
//       });
//       const data = await response.json();
//       setStocks(data.stocks || []);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//   }, []);

//   // Fetch data when the component mounts
//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   useEffect(() => {
//     // Ensure WebSocket is connected and ready
//     if (!socket) return;

//     // Handle incoming WebSocket data
//     const handleData = (data) => {
//       setWsData((prevData) => {
//         const existingStockIndex = prevData.findIndex(
//           (item) => item.tokenID === data.tokenID
//         );
//         if (existingStockIndex !== -1) {
//           // Update existing stock data
//           const updatedData = [...prevData];
//           updatedData[existingStockIndex] = { ...updatedData[existingStockIndex], ...data };
//           return updatedData;
//         } else {
//           // Add new stock data
//           return [...prevData, data];
//         }
//       });
//     };

//     // Subscribe to WebSocket messages
//     socket.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       handleData(data);
//     };

//     return () => {
//       // Cleanup WebSocket listener when component unmounts
//       socket.onmessage = null;
//     };
//   }, [socket]);

//   useEffect(() => {
//     // Send tickers to WebSocket after stocks are fetched
//     if (stocks.length > 0 && socket) {
//       stocks.forEach((stock) => {
//         const message = JSON.stringify({
//           event: "addTicker",
//           token: stock.tokenID,
//         });
//         socket.send(message);
//       });
//     }
//   }, [stocks, socket]);

//   // Combine stock data with WebSocket updates
//   const combinedStocks = stocks.map((stock) => {
//     const updatedStock = wsData.find((data) => data.tokenID === stock.tokenID);
//     return updatedStock ? { ...stock, ...updatedStock } : stock;
//   });

//   const formatChange = (value) => Number(value).toFixed(2);

//   return (
//     <div style={{ marginTop: '40px' }}>
//       <Grid container spacing={1} sx={{ justifyContent: 'center' }}>
//         {combinedStocks.length > 0 ? (
//           combinedStocks.map((stock) => (
//             <Grid item xs={12} sm={6} md={4} lg={3} key={stock.tokenID}>
//               <CardContent
//                 sx={{
//                   width: '100%',
//                   maxWidth: '100%',
//                   height: 'auto',
//                   border: '1px solid #eeeeee',
//                   borderRadius: '10px',
//                   padding: '8px 12px',
//                   marginBottom: '12px',
//                 }}
//               >
//                 <div
//                   style={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'center',
//                   }}
//                 >
//                   <div style={{ display: 'flex', alignItems: 'center' }}>
//                     <div
//                       style={{
//                         backgroundColor:
//                           stock.percentageChange && stock.Change < 0
//                             ? '#ffdfe2'
//                             : '#d1ffdd',
//                         borderRadius: '5px',
//                         textAlign: 'center',
//                         width: '32px',
//                         height: '32px',
//                       }}
//                     >
//                       {stock.percentageChange && stock.Change < 0 ? (
//                         <ArrowDownward
//                           sx={{
//                             marginTop: '8px',
//                             fontSize: '14px',
//                             color: '#dc3545',
//                           }}
//                         />
//                       ) : (
//                         <ArrowUpward
//                           sx={{
//                             marginTop: '8px',
//                             fontSize: '14px',
//                             color: '#34a853',
//                           }}
//                         />
//                       )}
//                     </div>
//                     <div style={{ marginLeft: '10px' }}>
//                       <Typography
//                         sx={{
//                           color: '#3c4043',
//                           fontSize: '.75rem',
//                           fontWeight: 600,
//                           textTransform: 'uppercase',
//                         }}
//                         component="p"
//                       >
//                         {stock.ticker_code}
//                       </Typography>
//                       <p style={{ fontSize: '12px' }}>
//                         <span
//                           style={{
//                             color:
//                               stock.percentageChange >= 0
//                                 ? '#34a853'
//                                 : '#dc3545',
//                           }}
//                         >
//                           {`${stock.percentageChange}%`}
//                         </span>
//                       </p>
//                     </div>
//                   </div>
//                   <div style={{ textAlign: 'right' }}>
//                     <Typography
//                       sx={{
//                         fontSize: '.75rem',
//                         fontWeight: 600,
//                         textTransform: 'uppercase',
//                       }}
//                       component="p"
//                     >
//                       {stock.LTP}
//                     </Typography>
//                     <p style={{ fontSize: '12px' }}>
//                       <span
//                         style={{
//                           color: stock.Change >= 0 ? '#34a853' : '#dc3545',
//                         }}
//                       >
//                         {stock.Change >= 0
//                           ? `+${formatChange(stock.Change)}`
//                           : `${formatChange(stock.Change)}`}
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Grid>
//           ))
//         ) : (
//           <>Loading...</>
//         )}
//       </Grid>
//     </div>
//   );
// };

// export default StockViewer;



const StockViewer = () => {
  const [stocks, setStocks] = useState([]);
  const [socket, setSocket] = useState(null);
  const [wsData, setWsData] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/get-index-stocks/',//'https://adityatrading.in/api/get-index-stocks/',
        {
          method: 'POST',
        }
      );
      const data = await response.json();
      setStocks(data.stocks || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, []);

  useEffect(() => {
    const ws = new WebSocket(' wss://neuronsoft.in/ws/watchlist/companyInfo/');

    ws.onopen = () => {
      console.log('WebSocket connection opened.');
      if (stocks.length > 0) {
        stocks.forEach((stock) => {
          const message = JSON.stringify({
            event: 'addTicker',
            token: stock.tokenID,
          });
          ws.send(message);
          console.log(`Sent tokenID ${stock.tokenID} to WebSocket.`);
        });
      }
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setWsData((prevData) => {
        const existingStockIndex = prevData.findIndex(
          (item) => item.tokenID === data.tokenID
        );
        if (existingStockIndex !== -1) {
          // Update existing stock data
          const updatedData = [...prevData];
          updatedData[existingStockIndex] = { ...updatedData[existingStockIndex], ...data };
          return updatedData;
        } else {
          // Add new stock data
          return [...prevData, data];
        }
      });
    };

    ws.onclose = () => console.log('WebSocket connection closed.');
    ws.onerror = (error) => console.log('WebSocket error:', error);

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [stocks]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const combinedStocks = stocks.map((stock) => {
    const updatedStock = wsData.find((data) => data.tokenID === stock.tokenID);
    return updatedStock ? { ...stock, ...updatedStock } : stock;
  });

  const formatChange = (value) => Number(value).toFixed(2);

  return (
    <div style={{ marginTop: '40px' }}>
      <Grid container spacing={1} sx={{ justifyContent: 'center' }}>
        {combinedStocks.length > 0 ? (
          combinedStocks.map((stock, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={stock.tokenID}>
              <CardContent
                sx={{
                  width: '100%', // Allow full width for mobile screens
                  maxWidth: '100%', // Set maxWidth for larger screens
                  height: 'auto',
                  border: '1px solid #eeeeee',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  marginBottom: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor:
                          stock.percentageChange && stock.Change < 0
                            ? '#ffdfe2'
                            : '#d1ffdd',
                        borderRadius: '5px',
                        textAlign: 'center',
                        width: '32px',
                        height: '32px',
                      }}
                    >
                      {stock.percentageChange && stock.Change < 0 ? (
                        <ArrowDownward
                          sx={{
                            marginTop: '8px',
                            fontSize: '14px',
                            color: '#dc3545',
                          }}
                        />
                      ) : (
                        <ArrowUpward
                          sx={{
                            marginTop: '8px',
                            fontSize: '14px',
                            color: '#34a853',
                          }}
                        />
                      )}
                    </div>
                    <div style={{ marginLeft: '10px' }}>
                      <Typography
                        sx={{
                          color: '#3c4043',
                          fontSize: '.75rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                        }}
                        component="p"
                      >
                        {stock.ticker_code}
                      </Typography>
                      <p
                        style={{
                          fontSize: '12px',
                        }}
                      >
                        <span
                          style={{
                            color:
                              stock.percentageChange >= 0
                                ? '#34a853'
                                : '#dc3545',
                          }}
                        >
                          {stock.percentageChange >= 0
                            ? `${stock.percentageChange}%`
                            : `${stock.percentageChange}%`}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Typography
                      sx={{
                        fontSize: '.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                      }}
                      component="p"
                    >
                      {stock.LTP}
                    </Typography>
                    <p style={{ fontSize: '12px' }}>
                      <span
                        style={{
                          color: stock.Change >= 0 ? '#34a853' : '#dc3545',
                        }}
                      >
                        {stock.Change >= 0
                          ? `+${formatChange(stock.Change)}`
                          : `${formatChange(stock.Change)}`}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Grid>
          ))
        ) : (
          <> </>
        )}
      </Grid>
    </div>

  );
};

export default StockViewer;
