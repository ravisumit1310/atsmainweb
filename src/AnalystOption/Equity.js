import React, { useState } from 'react';
import Intraday from './Intraday';
import Shortterm from './Shortterm';
import Longterm from './Longterm';
import { Button } from '@mui/material';
import { useGetAnalystQuery } from '../redux/Analyst';

const Equity = () => {
  const [selected, setSelected] = useState('Intraday'); // Default selected component
  const { data: analystdata } = useGetAnalystQuery();
  // console.log(analystdata);

  const getButtonStyles = (component) => ({
    color: selected === component ? '#ffffff!important' : '#34a853!important',
    backgroundColor:
      selected === component ? '#34a853!important' : '#d1ffdd!important',
    borderRadius: '50px',
    border: '1px solid #e5f2ff!important',
    paddingTop: '2px',
    paddingLeft: '8px',
    paddingRight: '8px',
    paddingBottom: '2px',
    fontSize: '11px',
    fontWeight: 600,
    marginBottom: '10px',
    marginLeft: '15px',
    textTransform: 'none',
  });

  const rendercomponent = () => {
    switch (selected) {
      case 'Intraday':
        return <Intraday />;
      case 'Shortterm':
        return <Shortterm />;
      case 'Longterm':
        return <Longterm />;
      default:
        return <Intraday />;
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          marginTop: '20px',
        }}
      >
        <Button
          onClick={() => setSelected('Intraday')} // Corrected button value
          sx={getButtonStyles('Intraday')} // Corrected button value
        >
          Intraday
        </Button>
        <Button
          onClick={() => setSelected('Shortterm')}
          sx={getButtonStyles('Shortterm')}
        >
          Shortterm
        </Button>
        <Button
          onClick={() => setSelected('Longterm')}
          sx={getButtonStyles('Longterm')}
        >
          Longterm
        </Button>
      </div>
      {rendercomponent()}
    </div>
  );
};

export default Equity;
