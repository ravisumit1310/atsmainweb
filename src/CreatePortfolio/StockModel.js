import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import {
  CardContent,
  Grid,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import Modal from '@mui/material/Modal';
import { useSelector } from 'react-redux';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import { Add, Remove } from '@mui/icons-material';
import TextField from '@mui/material/TextField';
import GreenButton from '../Buttons/GreenButton';
import DangerButton from '../Buttons/Danger';
import { usePortfolioMutation } from '../redux/portfolio';

const style = {
  position: 'relative',
  height: '418px',
  overflowY: 'auto',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: '7px',
  boxShadow: 24,
  p: 4,
};

export default function StockModal({ open, handleOpen }) {
  const [wsData, setWsData] = useState(null);
  const tokenID = useSelector((state) => state.token.tokenID);
  const CompanyName = useSelector((state) => state.token.companyName);
  const [alignment, setAlignment] = useState('Stocks');
  const [exchange, setExchange] = useState('NSE');
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState('');
  const [date, setDate] = useState('');
  const [portfolio] = usePortfolioMutation();
  const handleChange = () => {
    setAlignment(alignment === 'Currency' ? 'Stocks' : 'Currency');
  };

  const handleExchange = () => {
    setExchange(exchange === 'NSE' ? 'BSE' : 'NSE');
  };

  const handleModelClose = () => {
    handleOpen(false);
  };

  const handleIncrease = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };
  // const clientCode = JSON.parse(sessionStorage.getItem('clientCode'));
  // console.log(clientCode);
  const handleNumChange = (event) => {
    const value = parseInt(event.target.value, 10);
    setQuantity(value >= 0 ? value : 0);
  };

  const handlePriceChange = (event) => {
    setPrice(event.target.value);
  };

  const handleDateChange = (event) => {
    setDate(event.target.value);
  };
  const handleExchnage = () => {
    setExchange(exchange === 'NSE' ? 'BSE' : 'NSE');
  };
  const handleSave = async () => {
    const data = {
      exchange,
      securityName: CompanyName,
      token: tokenID,
      segment: 'FNO', // Add appropriate segment data
      type: alignment === 'Stocks' ? 'BUY' : 'SELL',
      date,
      price,
      quantity,
    };

    try {
      const result = await portfolio(data).unwrap(); // Call the mutation
      console.log('Portfolio saved successfully:', result);
      alert('Portfolio saved successfully');
    } catch (error) {
      console.error('Failed to save portfolio:', error);
      alert('An error occurred while saving the portfolio');
    }
  };

  useEffect(() => {
    const ws = new WebSocket('wss://neuronsoft.in/ws/watchlist/companyInfo/');

    ws.onopen = () => {
      console.log('WebSocket connection opened.');

      const message = JSON.stringify({
        event: 'addTicker',
        token: tokenID,
      });
      ws.send(message);
      console.log(`Sent tokenID ${tokenID} to WebSocket.`);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setWsData(data);
    };

    ws.onclose = () => console.log('WebSocket connection closed.');
    ws.onerror = (error) => console.log('WebSocket error:', error);

    return () => {
      ws.close();
    };
  }, [tokenID]);

  const formatChange = (value) => Number(value).toFixed(2);

  return (
    <Modal
      open={open}
      onClose={handleModelClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <CardContent
          sx={{
            width: '294px',
            height: '74px',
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
                    wsData?.percentageChange && wsData?.Change < 0
                      ? '#ffdfe2'
                      : '#d1ffdd',
                  borderRadius: '5px',
                  textAlign: 'center',
                  width: '32px',
                  height: '32px',
                }}
              >
                {wsData?.percentageChange && wsData?.Change < 0 ? (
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
                  {CompanyName}
                </Typography>
                <p style={{ fontSize: '12px' }}>
                  <span
                    style={{
                      color:
                        wsData?.percentageChange >= 0 ? '#34a853' : '#dc3545',
                    }}
                  >
                    {wsData?.percentageChange
                      ? `${wsData?.percentageChange}%`
                      : 'N/A'}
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
                {wsData?.LTP || 'N/A'}
              </Typography>
              <p style={{ fontSize: '12px' }}>
                <span
                  style={{
                    color: wsData?.Change >= 0 ? '#34a853' : '#dc3545',
                  }}
                >
                  {wsData?.Change ? `${formatChange(wsData?.Change)}` : 'N/A'}
                </span>
              </p>
            </div>
          </div>
        </CardContent>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Box>
            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleChange}
              aria-label="Platform"
              sx={{
                mt: '37px',
                justifyContent: 'space-between',
                width: '201px',
              }}
            >
              <Box>
                <Typography
                  sx={{
                    position: 'relative',
                    top: '10px',
                    fontSize: '17px',
                    color: '#374948 ',
                    fontWeight: '600',
                  }}
                >
                  Orders:
                </Typography>
              </Box>
              <Box>
                <ToggleButton
                  sx={{
                    padding: '4px,16px',
                    color: '#1a1818',
                    fontSize: '11px',
                    fontWeight: 'normal',
                    border: '1px solid rgba(0, 0, 0, 0.12)!important',
                    '&.MuiButtonBase-root': {
                      padding: '8px',
                    },
                    '&.Mui-selected': {
                      color: '#fff',
                      backgroundColor: '#34a853',
                      '&:hover': {
                        backgroundColor: '#34a853',
                      },
                    },
                    // '&:not(.Mui-selected):hover': {
                    //   backgroundColor: '#34a853',
                    //   color: '#fff',
                    // },
                  }}
                  value="Stocks"
                >
                  Buy
                </ToggleButton>
                <ToggleButton
                  sx={{
                    padding: '4px,10px',
                    fontSize: '11px',
                    color: '#1a1818',
                    fontWeight: 'normal',
                    border: '1px solid rgba(0, 0, 0, 0.12)!important',
                    '&.MuiButtonBase-root': {
                      padding: '8px',
                    },
                    '&.Mui-selected': {
                      color: '#fff',
                      backgroundColor: '#dc3545',
                      '&:hover': {
                        backgroundColor: '#dc3545',
                      },
                    },
                    // '&:not(.Mui-selected):hover': {

                    //   color: '#fff',
                    // },
                  }}
                  value="Currency"
                >
                  Sell
                </ToggleButton>
              </Box>
            </ToggleButtonGroup>
          </Box>
          <Box>
            <ToggleButtonGroup
              value={exchange}
              exclusive
              onChange={handleExchnage}
              aria-label="Platform"
              sx={{
                mt: '37px',
                justifyContent: 'space-between',
                width: '201px',
              }}
            >
              <Box>
                <Typography
                  sx={{
                    position: 'relative',
                    top: '10px',
                    fontSize: '17px',
                    color: '#374948 ',
                    fontWeight: '600',
                  }}
                >
                  Exchange:
                </Typography>
              </Box>

              <Box sx={{ display: 'flex' }}>
                <ToggleButton
                  sx={{
                    padding: '4px,16px',
                    color: '#1a1818',
                    fontSize: '11px',
                    fontWeight: 'normal',
                    border: '1px solid rgba(0, 0, 0, 0.12)!important',
                    '&.MuiButtonBase-root': {
                      padding: '8px',
                    },
                    '&.Mui-selected': {
                      color: '#fff',
                      backgroundColor: '#34a853',
                      '&:hover': {
                        backgroundColor: '#34a853',
                      },
                    },
                    // '&:not(.Mui-selected):hover': {
                    //   backgroundColor: '#34a853',
                    //   color: '#fff',
                    // },
                  }}
                  value="NSE"
                >
                  NSE
                </ToggleButton>
                <ToggleButton
                  sx={{
                    padding: '4px,10px',
                    fontSize: '11px',
                    color: '#1a1818',
                    fontWeight: 'normal',
                    border: '1px solid rgba(0, 0, 0, 0.12)!important',
                    '&.MuiButtonBase-root': {
                      padding: '8px',
                    },
                    '&.Mui-selected': {
                      color: '#fff',
                      backgroundColor: '#dc3545',
                      '&:hover': {
                        backgroundColor: '#dc3545',
                      },
                    },
                    // '&:not(.Mui-selected):hover': {

                    //   color: '#fff',
                    // },
                  }}
                  value="BSE"
                >
                  BSE
                </ToggleButton>
              </Box>
            </ToggleButtonGroup>
          </Box>
        </Box>

        {/* Form fields */}
        <Box
          component="form"
          sx={{
            '& .MuiTextField-root': { m: 1, width: '25ch' },
            display: 'flex',
            justifyContent: 'center',
            position: 'relative',
            top: '10px',
          }}
          noValidate
          autoComplete="off"
        >
          <div>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                height: '65px',
                width: '350px',
              }}
            >
              <IconButton onClick={handleDecrease} size="small">
                <Remove sx={{ width: '15px' }} />
              </IconButton>
              <TextField
                label="Quantity"
                size="small"
                variant="standard"
                type="number"
                value={quantity}
                onChange={handleNumChange}
                InputProps={{ inputProps: { min: 0 } }}
              />
              <IconButton onClick={handleIncrease} size="small">
                <Add sx={{ width: '15px' }} />
              </IconButton>

              <TextField
                label="Date"
                size="small"
                variant="standard"
                value={date}
                onChange={handleDateChange}
              />
              <TextField
                label="Price"
                type="number"
                size="small"
                variant="standard"
                value={price}
                onChange={handlePriceChange}
              />
            </Box>
          </div>
        </Box>

        {/* Save and Close buttons */}
        <div
          style={{
            display: 'flex',
            position: 'relative',
            top: '25px',
            justifyContent: 'space-around',
          }}
        >
          <GreenButton onClick={handleSave}>Save</GreenButton>
          <DangerButton name={'close'} onClick={handleModelClose} />
        </div>
      </Box>
    </Modal>
  );
}
