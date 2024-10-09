import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Componet1 from './Equity';
import Component2 from './Fno';
import Componet3 from './Commodity';
import Component4 from './Currency';
import '../App.css';
import Equity from './Equity';
import Fno from './Fno';
import Commodity from './Commodity';
import Currency from './Currency';

const AnalystOption = () => {
  const [selectedComponent, setSelectedComponent] = useState('Component1');

  const renderComponent = () => {
    switch (selectedComponent) {
      case 'Component1':
        return <Equity />;
      case 'Component2':
        return <Fno />;
      case 'Component3':
        return <Commodity />;
      case 'Component4':
        return <Currency />;
      default:
        return <Equity />;
    }
  };

  const getButtonStyles = (component) => ({
    // color:
    //   selectedComponent === component
    //     ? '#ffffff !important'
    //     : '#34a853 !important',
    // backgroundColor:
    //   selectedComponent === component
    //     ? '#34a853 !important'
    //     : '#d1ffdd !important',
    // borderRadius: '50px',
    // border: '1px solid #e5f2ff',
    // padding: '2px 12px',
    // fontSize: '11px',
    // fontWeight: 600,
    // marginBottom: '10px',
    // marginLeft: '10px',
    // textTransform: 'none',
    // transition: 'transform 0.5s ease, background-color 0.s ease',
    // transform: selectedComponent ? 'scale(1.1)' : 'scale(1)',

    color: selectedComponent === component ? '#ffffff' : '#34a853',
    backgroundColor: selectedComponent === component ? '#34a853' : '#d1ffdd',
    borderRadius: '50px',
    border: '1px solid #e5f2ff',
    padding: '2px 12px', 
    fontSize: '11px',
    fontWeight: 600,
    marginBottom: '10px',
    marginLeft: '10px',
    textTransform: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, background-color 0.3s ease, color 0.3s ease', 
    transform: selectedComponent === component ? 'scale(1.07)' : 'scale(1)', 
    '&:hover': {
      transform: 'scale(1.1)', 
    },
    '&:active': {
      transform: 'scale(0.75)',
    },
  });

  return (
    <div className="scrollable-container" style={{ width: '100%' , border: '1px solid #d3d3d3', borderRadius: '8px', padding:'10px', textAlign: 'center',}}>
      <h5
        style={{
          fontSize: '20px',
          fontWeight: 400,
          letterSpacing: '.3px',
          color: '#131722',
          lineHeight: '1.5',
        }}
      >
        Analyst Opinion
      </h5>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          marginTop: '20px',
        }}
      >
        <Button
          onClick={() => setSelectedComponent('Component1')}
          sx={getButtonStyles('Component1')}
        >
          Equity
        </Button>
        <Button
          onClick={() => setSelectedComponent('Component2')}
          sx={getButtonStyles('Component2')}
        >
          F&O
        </Button>
        <Button
          onClick={() => setSelectedComponent('Component3')}
          sx={getButtonStyles('Component3')}
        >
          Commodity
        </Button>
        <Button
          onClick={() => setSelectedComponent('Component4')}
          sx={getButtonStyles('Component4')}
        >
          Currency
        </Button>
      </div>
      <hr />
      {renderComponent()}
    </div>
  );
};

export default AnalystOption;
