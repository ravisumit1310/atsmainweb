import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

const PlsLogin = () => {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);  
  const [userData, setUserData] = React.useState(null);

  React.useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('verifiedData'));
    if (storedData) {
      setUserData(storedData.data); 
    }
  }, []);

  
  const handelNavigation = () => {
    navigate('/sign-in/');
  };

  const handlePocketNavigation = () =>{
    console.log("Connecting to Pocket -->> ")
  };


  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        marginTop: 2,
        marginBottom: 4,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          border: userData ? '1px solid #34a853' : '1px solid #ff3d00',
          width: '85%',
          backgroundColor: userData ? '#d1ffdd' : '#fbe9e7',
          padding: '0.5rem',
          borderRadius: '0.25rem',
          position: 'relative',
        }}
      >
        {userData ? (
          <>
          <p style={{ color: '#34a853', fontSize: '14px', paddingLeft: '10px' }}>
          "Dive into the world of investing and trading with our pocket web-app. 💰🚀

            Discover new opportunities, track your portfolio, and make informed decisions.

            Visit now and start your journey to financial success!"
          </p>
          <button
              onClick={handlePocketNavigation}
              style={{
                cursor: 'pointer',
                borderRadius: '0.25rem',
                color: '#fff',
                backgroundColor: '#34a853',
                borderColor: '#dc3545',
                display: 'inline-block',
                textAlign: 'center',
                verticalAlign: 'middle',
                fontWeight: 400,
                marginTop: '8px',
                marginLeft: '8px',
                marginRight: '8px',
                border: '1px solid',
                paddingTop: '7px',
                paddingBottom: '7px',
                paddingLeft: '12px',
                paddingRight: '12px',
              }}
            >
              Get To Pocket-Web
            </button>
          </>
        ) : (
          <>
            <p style={{ color: '#e64141', fontSize: '14px', paddingLeft: '10px' }}>
              Please Login with your Mobile Number
            </p>
            <p style={{ color: '#374948', fontSize: '12px', paddingLeft: '10px' }}>
              Login to access our stock recommendation and many more offerings.
            </p>
            <button
              onClick={handelNavigation}
              style={{
                cursor: 'pointer',
                borderRadius: '0.25rem',
                color: '#fff',
                backgroundColor: '#dc3545',
                borderColor: '#dc3545',
                display: 'inline-block',
                textAlign: 'center',
                verticalAlign: 'middle',
                fontWeight: 400,
                marginTop: '8px',
                marginLeft: '8px',
                marginRight: '8px',
                border: '1px solid',
                paddingTop: '7px',
                paddingBottom: '7px',
                paddingLeft: '12px',
                paddingRight: '12px',
              }}
            >
              Login Now
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PlsLogin;
