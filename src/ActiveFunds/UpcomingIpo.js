
import { ArrowDownward } from '@mui/icons-material';
import React from 'react';
import '../App.css';
import classNames from 'classnames';
import '../Todays Financial News/Politicalnews.css';
import { useUpComingQuery } from '../redux/Activefunds';
import { Button } from '@mui/material';

// const UpcomingIpo = () => {
//   const { data: upcomingData } = useUpComingQuery();
//   const Debt = upcomingData?.upcomingIPO || [];

//   console.log('this is the upcoming IPo data ->', Debt);

//   // Function to handle the redirection
//   const handleApplyClick = (redirectUrl) => {
//     if (redirectUrl) {
//       window.location.href = redirectUrl; // Redirect to the URL
//     } else {
//       console.error('No redirect URL provided.');
//     }
//   };

//   return (
//     <div className="scrollable-container">
//       {Debt.length > 0 ? (
//         Debt.map((ipo, index) => (
//           <div
//             key={index}
//             style={{
//               padding: '7px',
//               borderRadius: '10px',
//               flexWrap: 'wrap',
//             }}
//           >
//             <div
//               style={{
//                 display: 'flex',
//                 flexWrap: 'wrap',
//                 padding: '0.7rem',
//                 marginTop: '0.5rem',
//                 boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
//                 borderRadius: '0.25rem',
//                 width: '100%',
//                 boxSizing: 'border-box',
//               }}
//             >
//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   flexWrap: 'wrap',
//                   alignItems: 'center',
//                   width: '100%',
//                 }}
//               >
//                 <div style={{ display: 'flex' }}>
//                   <div
//                     style={{
//                       width: '50px',
//                       height: '50px',
//                       padding: '3px',
//                       border: '1px solid #eeeeee',
//                       borderRadius: '6px',
//                       marginRight: '10px',
//                       display: 'flex',
//                       justifyContent: 'center',
//                       alignItems: 'center',
//                     }}
//                   >
//                     <img
//                       src={ipo.logoUrl || "https://neuron.adityatrading.in/static/app-assets/images/logo/ats-logo.png"}
//                       alt="Nifty"
//                       style={{ maxWidth: '100%', maxHeight: '100%' }}
//                     />
//                   </div>
//                   <div>
//                     <p
//                       style={{
//                         fontSize: '12px',
//                         color: '#282828',
//                         fontWeight: 600,
//                         lineHeight: '12px',
//                         marginTop: '10px',
//                       }}
//                     >
//                       {ipo.sharesPerLot}
//                     </p>
//                     <p style={{ marginBottom: '0px' }}>
//                       <small>Shares</small>
//                     </p>

//                     <p
//                       style={{
//                         fontSize: '12px',
//                         color: '#282828',
//                         fontWeight: 600,
//                         lineHeight: '12px',
//                         marginTop: '10px',
//                       }}
//                     >
//                       {ipo.ipoName}
//                     </p>
//                     <p style={{ marginBottom: '0px' }}>
//                       <small>Shares</small>
//                     </p>
//                   </div>
//                 </div>
//                 <div>
//                   <p
//                     style={{
//                       fontSize: '12px',
//                       color: '#282828',
//                       fontWeight: 600,
//                       lineHeight: '12px',
//                       marginTop: '10px',
//                     }}
//                   >
//                     ₹{ipo.priceRangeFrom} - ₹{ipo.priceRangeTo}
//                   </p>
//                   <p style={{ marginBottom: '0px', marginTop: '0px' }}>
//                     <small>Price range</small>
//                   </p>
//                 </div>
//                 <div>
//                   <p
//                     style={{
//                       fontSize: '12px',
//                       color: '#282828',
//                       fontWeight: 600,
//                       lineHeight: '12px',
//                       marginTop: '10px',
//                     }}
//                   >
//                     {ipo.issueDateFrom} - {ipo.issueDateTo}
//                   </p>

//                   <p style={{ marginBottom: '0px', marginTop: '0px' }}>
//                     <small>Issue date</small>
//                   </p>
//                 </div>
//                 <Button
//                   onClick={() => handleApplyClick(ipo.redirecturl)} // Add click handler for redirection
//                   disabled={!ipo.redirecturl} // Disable if no redirect URL
//                   sx={{
//                     padding: '0 12px',
//                     backgroundColor: ipo.redirecturl ? '#d1ffdd' : '#f0f0f0', // Change color if disabled
//                     color: ipo.redirecturl ? '#34a853' : '#888',
//                     fontSize: '12px',
//                     cursor: ipo.redirecturl ? 'pointer' : 'not-allowed',
//                     borderRadius: '4px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     textTransform: 'none', // To prevent default uppercase styling
//                     '&:hover': {
//                       backgroundColor: ipo.redirectUrl ? '#b4f9c2' : '#f0f0f0', // Adjust hover effect if enabled
//                     },
//                   }}
//                 >
//                   Apply
//                 </Button>
//               </div>
//             </div>
//           </div>
//         ))
//       ) : (
//         <h5 style={{ textAlign: 'center', marginTop: '20px', color: '#555' }}>
//           No Upcoming IPO
//         </h5>
//       )}
//     </div>
//   );
// };


const UpcomingIpo = () => {
  const { data: upcomingData } = useUpComingQuery();
  const Debt = upcomingData?.upcomingIPO || [];

  // Function to handle the redirection
  const handleApplyClick = (redirectUrl) => {
    if (redirectUrl) {
      window.location.href = redirectUrl; // Redirect to the URL
    } else {
      console.error('No redirect URL provided.');
    }
  };

  return (
    <div className="scrollable-container">
      {Debt.length > 0 ? (
        Debt.map((ipo, index) => (
          <div
            key={index}
            style={{
              padding: '10px',
              borderRadius: '10px',
              marginBottom: '15px',
              boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              boxSizing: 'border-box',
              maxWidth: '600px', // You can adjust max width for larger screens
              margin: '0 auto', // Center it on larger screens
            }}
          >
            {/* First Row: Icon, Name, and Shares */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px',
              }}
            >
              {/* Icon and Name */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    padding: '3px',
                    border: '1px solid #eeeeee',
                    borderRadius: '6px',
                    marginRight: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={ipo.logoUrl || "https://neuron.adityatrading.in/static/app-assets/images/logo/ats-logo.png"}
                    alt="IPO Logo"
                    style={{ maxWidth: '100%', maxHeight: '100%' }}
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      margin: 0,
                      color: '#282828',
                    }}
                  >
                    {ipo.ipoName}
                  </p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                    {ipo.sharesPerLot} Shares
                  </p>
                </div>
              </div>
              {/* Share Info */}
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    color: '#282828',
                    fontWeight: 600,
                  }}
                >
                  ₹{ipo.priceRangeFrom} - ₹{ipo.priceRangeTo}
                </p>
                <p style={{ marginBottom: 0, fontSize: '10px', color: '#888' }}>
                  Price range
                </p>
              </div>
            </div>

            {/* Second Row: Price Range, Issue Date, Apply Button */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              {/* Issue Date */}
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    color: '#282828',
                    fontWeight: 600,
                  }}
                >
                  {ipo.issueDateFrom} - {ipo.issueDateTo}
                </p>
                <p style={{ marginBottom: 0, fontSize: '10px', color: '#888' }}>
                  Issue date
                </p>
              </div>

              {/* Apply Button */}
              <Button
                onClick={() => handleApplyClick(ipo.redirecturl)} // Add click handler for redirection
                disabled={!ipo.redirecturl} // Disable if no redirect URL
                sx={{
                  padding: '5px 15px',
                  backgroundColor: ipo.redirecturl ? '#d1ffdd' : '#f0f0f0', // Change color if disabled
                  color: ipo.redirecturl ? '#34a853' : '#888',
                  fontSize: '12px',
                  cursor: ipo.redirecturl ? 'pointer' : 'not-allowed',
                  borderRadius: '4px',
                  textTransform: 'none', // To prevent default uppercase styling
                  '&:hover': {
                    backgroundColor: ipo.redirecturl ? '#b4f9c2' : '#f0f0f0',
                  },
                }}
              >
                Apply
              </Button>
            </div>
          </div>
        ))
      ) : (
        <h5 style={{ textAlign: 'center', marginTop: '20px', color: '#555' }}>
          No Upcoming IPO
        </h5>
      )}
    </div>
  );
};

export default UpcomingIpo;
