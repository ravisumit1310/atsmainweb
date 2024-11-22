import React, { useEffect, useState } from 'react';
import './Component.css';
import classNames from 'classnames';
import { ArrowDownward } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import { useGetAnalystQuery } from '../redux/Analyst';
import { setTokenID } from '../reduxslices/tokenSlices';
import { useDispatch } from 'react-redux';

const Shortterm = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const handleNavigation = (companyName, tokenID) => {
    console.log("IntraDay ----->>>>>>", tokenID);
    dispatch(setTokenID({ companyName, tokenID }));
    navigate(`/companyPage/${companyName}`);
  };


  const [socket, setSocket] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null); // Track the selected index
  const [wsData, setWsData] = useState([]);
  const handleDetails = (index) => {
    setSelectedIndex((prevIndex) => (prevIndex === index ? null : index)); // Toggle the selected index
  };

  const { data: analystdata } = useGetAnalystQuery();
  const intraday = analystdata['equityShortTerm'] || []; // Handle case where intraday might be undefined

  useEffect(() => {
    const ws = new WebSocket('wss://neuronsoft.in/ws/watchlist/companyInfo/');

    ws.onopen = () => {
      console.log('WebSocket connection opened.');
      // Send subscription messages for all tokenIDs
      if (intraday.length > 0) {
        intraday.forEach((stock) => {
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
  }, [intraday]);

  const combinedStocks = intraday.map((stock) => {
    const updatedStock = wsData.find((data) => data.tokenID === stock.tokenID);
    return updatedStock ? { ...stock, ...updatedStock } : stock;
  });

  return (
    <div>
      <div
        className={classNames('politicalnewscontainer', 'scrollable-container')}
      >
        {combinedStocks.map((intra, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              margin: '-12px',
            }}
          >
            <div
              style={{
                padding: '0.7rem',
                marginTop: '0.5rem',
                boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
                borderRadius: '0.25rem',
                width: '100%', // Ensures the div takes the full width
                boxSizing: 'border-box',
              }}
            >
              <div className="content">
                {/* <div className="content-img">
                  <div className="imge">
                    <img
                      src={intra.logoUrl}
                      alt="Nifty"
                      style={{ maxWidth: '100%', maxHeight: '100%' }}
                    />
                  </div>
                  <div>
                    <p className="nifty">{intra.ticker_code}</p>
                    <p className="opencls">{intra.status}</p>
                  </div>
                </div> */}

                <div
                  className="butn"
                  onClick={() => handleNavigation(intra.ticker_code, intra.tokenID)}
                >
                  <p
                    style={{
                      marginLeft: '20px',
                      color: '#000000',
                      fontSize: '12px',
                      fontWeight: '400',
                      cursor: 'pointer',
                      width: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      marginTop: '2px',
                      marginBottom: '2px',
                    }}
                  >
                    {intra.ticker_code}
                  </p>
                </div>

                <div
                  style={{
                    paddingLeft: '2px',
                    fontSize: '12px',
                    fontWeight: '400',
                    cursor: 'pointer',
                    width: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: '2px',
                    marginBottom: '2px',
                  }}
                  className="butn"
                  onClick={() => handleNavigation(intra.ticker_code, intra.tokenID)}
                >
                  <p
                    style={{
                      padding: '0 12px',
                      backgroundColor: '#d1ffdd',
                      color: '#34a853',
                      fontSize: '12px',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      height: '30px',
                      width: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      marginTop: '5px',
                      marginBottom: '5px',
                    }}
                  >
                    {intra.orderside}
                  </p>
                </div>

                <div className="cmp">
                  <p
                    style={{
                      marginBottom: '0px',
                      fontSize: '0.783rem',
                      fontFamily: 'sans-serif',
                      display: 'flex',
                      justifyContent: 'center',
                      color: '#777D74',
                      alignItems: 'center',
                    }}
                  >
                    CMP:
                    <span style={{ fontSize: '0.785rem', fontWeight: 600 }}>
                      {' '}
                      {intra.LTP || 'N/A'} {/* Show combined CMP value */}
                    </span>
                  </p>
                  <div
                    className="rednumber"
                    style={{ justifyContent: 'start', display: 'flex' }}
                  >
                    <p
                      className={intra.Change <= 0 ? 'red-text' : 'green-text'}
                      style={{
                        fontSize: '12px',
                      }}
                    >
                      {intra.Change !== undefined
                        ? intra.Change.toFixed(2)
                        : 'N/A'}{' '}
                      {/* Format to two decimal places */}
                    </p>

                    <p
                      className={
                        intra.percentageChange <= 0 ? 'red-text' : 'green-text'
                      }
                      style={{
                        fontSize: '12px',
                        marginTop: '0px',
                      }}
                    >
                      {intra.percentageChange !== undefined
                        ? `(${intra.percentageChange})`
                        : 'N/A'}{' '}
                      {/* Show combined percentage change */}
                    </p>
                  </div>
                </div>

                <p
                  onClick={() => handleDetails(index)}
                  className="icn"
                  style={{
                    padding: '0.2rem',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <ArrowDownward sx={{ height: '15px' }} />
                </p>
              </div>
              {selectedIndex === index && (
                <div style={{ display: 'flex' }}>
                  <table
                    style={{
                      width: '100%',
                      marginBottom: '14px',
                      color: '#212529',
                    }}
                  >
                    <thead>
                      <tr>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody className="tdsint">
                      <tr>
                        <td>
                          <p style={{ marginBottom: '0px' }}>
                            Date:{' '}
                            <span>
                              {' '}
                              {new Date(intra.created).toLocaleDateString()}
                            </span>
                          </p>
                          <p style={{ marginBottom: '0px' }}>
                            TGT Date:{' '}
                            <span>
                              {new Date(intra.targetDate).toLocaleDateString()}
                            </span>
                          </p>
                        </td>
                        <td>
                          <p style={{ marginBottom: '0px' }}>Entry Price</p>
                          <p style={{ marginBottom: '0px' }}>
                            {intra.entryPrice}
                          </p>
                        </td>
                        <td>
                          <p style={{ marginBottom: '0px' }}>Target</p>
                          <p style={{ marginBottom: '0px' }}>
                            {intra.targetPrice}
                          </p>
                        </td>
                        <td>
                          <p style={{ marginBottom: '0px' }}>Stop Loss</p>
                          <p style={{ marginBottom: '0px' }}>
                            {intra.stopLossPrice}
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div> // Show details only for the selected index
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shortterm;
