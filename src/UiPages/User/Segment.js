import React, { useEffect, useState } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';


const Segment = () => {
  // const { data: profileDatas } = useUserprofileQuery(clientCode);
  const [clientCode, setClientCode] = useState('N/A');
  const [clientName, setClientName] = useState('N/A');
  const {data: profileDatas} = useUserprofileQuery(clientCode, clientName);
  console.log("This is the user's data ---- ");

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('verifiedData'));
    if (storedData && storedData.data) {
      setClientCode(storedData.data);
      setClientName(storedData.data.clientName);
    }
  }, []);

  
  const { data, error, isLoading } = useUserprofileQuery(clientCode, 
    clientName,
    {
    skip: !clientCode, 
    skip: !clientName,
  });

  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '768px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ textAlign: 'center', fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
        Manage Segments
      </h2>
      <p style={{ textAlign: 'center', color: '#4a5568', marginBottom: '32px' }}>
        Activate or deactivate trading segments on your account. Once a segment is deactivated, it
        cannot be activated for the next 12 hours.
      </p>
      <form>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {/* Client Code Field */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ color: '#4a5568', fontWeight: '500', marginBottom: '8px' }}>
              Client Code
            </label>
            <input
              type="text"
              value={clientCode}
              readOnly
              style={{
                padding: '8px',
                border: '1px solid #cbd5e0',
                borderRadius: '0.375rem',
                backgroundColor: '#f7fafc',
              }}
            />
          </div>

          {/* Client Name Field */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ color: '#4a5568', fontWeight: '500', marginBottom: '8px' }}>
              Client Name
            </label>
            <input
              type="text"
              value={clientName}
              readOnly
              style={{
                padding: '8px',
                border: '1px solid #cbd5e0',
                borderRadius: '0.375rem',
                backgroundColor: '#f7fafc',
              }}
            />
          </div>

          {/* Prepaid Brokerage Field */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ color: '#4a5568', fontWeight: '500', marginBottom: '8px' }}>
              Prepaid Brokerage
            </label>
            <select
              style={{
                padding: '8px',
                border: '1px solid #cbd5e0',
                borderRadius: '0.375rem',
                backgroundColor: 'white',
              }}
            >
              <option>--</option>
              <option value='Yes'>YES</option>
              <option value='No'>NO</option>
            </select>
          </div>
        </div>

        {/* Checkboxes */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginTop: '24px',
          }}
        >
          {/* First Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" id="nse" style={{ marginRight: '8px' }} />
              <label htmlFor="nse" style={{ color: '#4a5568' }}>
                NSE
              </label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" id="fo" style={{ marginRight: '8px' }} />
              <label htmlFor="fo" style={{ color: '#4a5568' }}>
                F&O
              </label>
            </div>
          </div>

          {/* Second Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" id="bse" style={{ marginRight: '8px' }} />
              <label htmlFor="bse" style={{ color: '#4a5568' }}>
                BSE
              </label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" id="currency" style={{ marginRight: '8px' }} />
              <label htmlFor="currency" style={{ color: '#4a5568' }}>
                Currency
              </label>
            </div>
          </div>

          {/* Third Row */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <input type="checkbox" id="cash" style={{ marginRight: '8px' }} />
            <label htmlFor="cash" style={{ color: '#4a5568' }}>
              Cash
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <button
            type="submit"
            style={{
              backgroundColor: '#34a853',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '0.375rem',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Add Segment
          </button>
        </div>
      </form>
    </div>
  );
};

export default Segment;
