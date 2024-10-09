import { CardContent, Grid, Typography } from '@mui/material';
import React, { useEffect, useState, useCallback } from 'react';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import LinearIndeterminate from '../Assets/Load';
// Component to display individual stock data

const Currency = () => {
  const [currency, setCurrency] = useState([]);
  const [socket, setSocket] = useState(null);
  const [wsData, setWsData] = useState([]);

  // Fetch stock data
  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(
        'https://adityatrading.in/api/get-index-stocks/',
        {
          method: 'POST',
        }
      );
      const data = await response.json();
      setCurrency(data.currencies || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, []);

  // Initialize WebSocket connection
  useEffect(() => {
    const ws = new WebSocket('wss://neuronsoft.in/ws/watchlist/companyInfo/');

    ws.onopen = () => {
      console.log('WebSocket connection opened.');
      // Send subscription messages for all tokenIDs
      if (currency.length > 0) {
        currency.forEach((stock) => {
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
        const updatedData = prevData.filter(
          (item) => item.tokenID !== data.tokenID
        );
        updatedData.push(data);
        return updatedData;
      });
    };

    ws.onclose = () => console.log('WebSocket connection closed.');
    ws.onerror = (error) => console.log('WebSocket error:', error);

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [currency]);

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Combine stocks with WebSocket data
  const combinedStocks = currency.map((stock) => {
    const updatedStock = wsData.find((data) => data.tokenID === stock.tokenID);
    return updatedStock ? { ...stock, ...updatedStock } : stock;
  });
  const formatChange = (value) => {
    return Number(value).toFixed(2);
  };

  return (
    <div>
      <div style={{ marginTop: '40px' }}>
        {' '}
        <Grid sx={{ justifyContent: 'space-between' }} container spacing={2}>
          {combinedStocks.length > 0 ? (
            combinedStocks.map((stock, index) => (
              <div key={index}>
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  lg={4}
                  key={stock.tokenID}
                  stock={stock.LTP}
                >
                  <CardContent sx={{ width: '294px', height: '74px' }}>
                    <Typography
                      sx={{
                        fontSize: 14,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        border: '1px solid #eeeeee',
                        paddingTop: '8px',
                        paddingBottom: '8px',
                        paddingLeft: '12px',
                        paddingRight: '12px',
                        marginBottom: '12px',
                        marginLeft: '4px',
                        borderRadius: '10px',
                      }}
                      color="text.secondary"
                      gutterBottom
                    >
                      <Typography
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                        variant="h6"
                        component="div"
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
                          <div>
                            <p
                              style={{
                                color: '#3c4043',
                                fontSize: '.75rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              {stock.ticker_code}
                            </p>
                            <p
                              style={{
                                fontSize: '12px',
                                // color: stock.change.startsWith('-')
                                //   ? '#dc3545'
                                //   : '#34a853',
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
                      </Typography>
                      <Typography
                        sx={{
                          display: 'flex',
                          textAlign: 'right',
                        }}
                        variant="body2"
                      >
                        <div>
                          <div>
                            <p
                              style={{
                                fontSize: '.75rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',

                                marginLeft: '35px',
                              }}
                            >
                              {stock.LTP}
                            </p>
                            <p style={{ fontSize: '12px' }}>
                              <span
                                // style={{
                                //   color: stock.change.startsWith('-')
                                //     ? '#dc3545'
                                //     : '#34a853',
                                // }}
                                style={{
                                  color:
                                    stock.Change >= 0 ? '#34a853' : '#dc3545',
                                }}
                              >
                                {stock.Change >= 0
                                  ? `+${formatChange(stock.Change)}`
                                  : `${formatChange(stock.Change)}`}
                              </span>
                            </p>
                          </div>
                        </div>
                      </Typography>
                    </Typography>
                  </CardContent>
                </Grid>
                {/* <p>{stock.ticker_code}</p>

              <p> {stock.LTP}</p>
              <span>NUm:{formatChange(stock.Change)}</span>
              <p>{stock.percentageChange}</p> */}
              </div>
            ))
          ) : (
            <LinearIndeterminate />
          )}
        </Grid>
      </div>
    </div>
  );
};

export default Currency;
