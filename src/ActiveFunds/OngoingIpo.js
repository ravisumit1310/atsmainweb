import { ArrowDownward } from '@mui/icons-material';
import React from 'react';
import '../App.css';
import classNames from 'classnames';
import '../Todays Financial News/Politicalnews.css';
import { useOnGoingQuery } from '../redux/Activefunds';
import { Button } from '@mui/material';

// const OngoingIpo = () => {
//   const { data: onGoingData } = useOnGoingQuery();
//   const Debt = onGoingData?.data || [];

//   console.log('this is the Ipo ongoing-> ', onGoingData)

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
//                       {ipo.sharesPerLot}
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
//           No ongoing IPO
//         </h5>
//       )}
//     </div>
//   );
// };

const OngoingIpo = () => {
  const { data: onGoingData } = useOnGoingQuery();
  const Debt = onGoingData?.ongoingIPO || [];

  console.log('this is the Ipo ongoing-> ', onGoingData);

  // Function to handle the redirection
  const handleApplyClick = (redirectUrl) => {
    if (redirectUrl) {
      window.location.href = redirectUrl;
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
                  onClick={() => handleApplyClick(ipo.redirectUrl)} // Add click handler here
                  sx={{
                    padding: '0 12px',
                    backgroundColor: '#d1ffdd',
                    color: '#34a853',
                    fontSize: '12px',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    textTransform: 'none', // To prevent default uppercase styling
                    '&:hover': {
                      backgroundColor: '#b4f9c2', // Adjust hover effect if needed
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
          No ongoing IPO
        </h5>
      )}
    </div>
  );
};

export default OngoingIpo;

