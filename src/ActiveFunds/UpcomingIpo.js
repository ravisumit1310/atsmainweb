
import { ArrowDownward } from '@mui/icons-material';
import React from 'react';
import '../App.css';
import classNames from 'classnames';
import '../Todays Financial News/Politicalnews.css';
import { useUpComingQuery } from '../redux/Activefunds';
import { Button } from '@mui/material';

// const UpcomingIpo = () => {
//   const { data: upcomingData } = useUpComingQuery();
//   const Debt = upcomingData?.data || [];

//   console.log('this is the upcoming IPo data ->', Debt);
//   return (
//     <div
//       // className={classNames('politicalnewscontainer', 'scrollable-container')}
//       className="scrollable-container"
//     >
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
//                       src="https://neuron.adityatrading.in/static/app-assets/images/logo/ats-logo.png"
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
//                       {ipo.lotSize}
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
//                     ₹{ipo.minPrice} - ₹{ipo.maxPrice}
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
//                     {ipo.biddingStartDate} - {ipo.biddingEndDate}
//                   </p>

//                   <p style={{ marginBottom: '0px', marginTop: '0px' }}>
//                     <small>Issue date</small>
//                   </p>
//                 </div>
//                 <Button
//                   disabled
//                   sx={{
//                     padding: '0 12px',
//                     backgroundColor: '#d1ffdd',
//                     color: '#34a853',
//                     fontSize: '12px',
//                     cursor: 'pointer',
//                     borderRadius: '4px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     textTransform: 'none', // To prevent default uppercase styling
//                     '&:hover': {
//                       backgroundColor: '#b4f9c2', // Adjust hover effect if needed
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
//           No upComing IPO
//         </h5>
//       )}
//     </div>
//   );
// };

const UpcomingIpo = () => {
  const { data: upcomingData } = useUpComingQuery();
  const Debt = upcomingData?.upcomingIPO || [];

  console.log('this is the upcoming IPo data ->', Debt);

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
              padding: '7px',
              borderRadius: '10px',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                padding: '0.7rem',
                marginTop: '0.5rem',
                boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
                borderRadius: '0.25rem',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex' }}>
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
                      alt="Nifty"
                      style={{ maxWidth: '100%', maxHeight: '100%' }}
                    />
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: '12px',
                        color: '#282828',
                        fontWeight: 600,
                        lineHeight: '12px',
                        marginTop: '10px',
                      }}
                    >
                      {ipo.sharesPerLot}
                    </p>
                    <p style={{ marginBottom: '0px' }}>
                      <small>Shares</small>
                    </p>

                    <p
                      style={{
                        fontSize: '12px',
                        color: '#282828',
                        fontWeight: 600,
                        lineHeight: '12px',
                        marginTop: '10px',
                      }}
                    >
                      {ipo.ipoName}
                    </p>
                    <p style={{ marginBottom: '0px' }}>
                      <small>Shares</small>
                    </p>
                  </div>
                </div>
                <div>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#282828',
                      fontWeight: 600,
                      lineHeight: '12px',
                      marginTop: '10px',
                    }}
                  >
                    ₹{ipo.priceRangeFrom} - ₹{ipo.priceRangeTo}
                  </p>
                  <p style={{ marginBottom: '0px', marginTop: '0px' }}>
                    <small>Price range</small>
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#282828',
                      fontWeight: 600,
                      lineHeight: '12px',
                      marginTop: '10px',
                    }}
                  >
                    {ipo.issueDateFrom} - {ipo.issueDateTo}
                  </p>

                  <p style={{ marginBottom: '0px', marginTop: '0px' }}>
                    <small>Issue date</small>
                  </p>
                </div>
                <Button
                  onClick={() => handleApplyClick(ipo.redirecturl)} // Add click handler for redirection
                  disabled={!ipo.redirecturl} // Disable if no redirect URL
                  sx={{
                    padding: '0 12px',
                    backgroundColor: ipo.redirecturl ? '#d1ffdd' : '#f0f0f0', // Change color if disabled
                    color: ipo.redirecturl ? '#34a853' : '#888',
                    fontSize: '12px',
                    cursor: ipo.redirecturl ? 'pointer' : 'not-allowed',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    textTransform: 'none', // To prevent default uppercase styling
                    '&:hover': {
                      backgroundColor: ipo.redirectUrl ? '#b4f9c2' : '#f0f0f0', // Adjust hover effect if enabled
                    },
                  }}
                >
                  Apply
                </Button>
              </div>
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
