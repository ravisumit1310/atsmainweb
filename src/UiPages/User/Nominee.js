import { AddCircleTwoTone } from "@mui/icons-material";
import { margin } from "@mui/system";
import { GridFilterAltIcon } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import NomineeCard from "../Cards/NomineeEsignCard";
import { Button, Dialog, DialogContent } from "@mui/material";
import { useGetTokenMutation } from "../../redux/UsersPersonalData";
import { useGetNomineeQuery } from "../../redux/NomineeAdd";
import CryptoJS from 'crypto-js';
import Hashids from 'hashids';

const generateUniqueCode = (mobileNumber) => {
  const hashids = new Hashids('$%n@p$&$@x0n@t$', 16, 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890');

  const mobileNumberInt = parseInt(mobileNumber.replace('+91', ''), 10);

  const code = hashids.encode(mobileNumberInt);

  const generateLink = {
    // axonLink: `https://axon.adityatrading.in/index?request_id=${code}`,
    // fundLink: `https://axon.adityatrading.in/depositpg/?request_id=${code}`,
    // ipoLink: `https://ipo.adityatrading.in/SSO=${code}/`,
    // referralLink: `https://referral.adityatrading.in/SSO=${code}/`,
    // pocketLink: `https://pocket.adityatrading.in/SSO=${code}/`,
    hash: code
  };

  return generateLink;
};

// const Nominee = ({ mobileNumber, clientCode }) => {
//  const [name, setName] = useState("");
//   const [message, setMessage] = useState("");
//   const [localProfile, setLocalProfile] = useState(null);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [type, setType] = useState("");
//   const [getToken] = useGetTokenMutation();
//   const [profileToken, setProfileToken] = useState();
//   const [hashedClientcode, setHashedClientCode] = useState();

//   console.log("mobile Number in nominee-UI ", mobileNumber);

//   const { data: nomineeStatus, error, isLoading } = useGetNomineeQuery({ phoneNumber: mobileNumber });

//   useEffect(() => {
//     const storedUserProfile = JSON.parse(localStorage.getItem('usersProfileData'));
//     if (storedUserProfile) {
//       console.log("Loaded profile from localStorage:", storedUserProfile);
//       setLocalProfile(storedUserProfile);
//     }
//   }, []);

//   const nomineesData = Array.isArray(localProfile?.nominee_info) ? localProfile.nominee_info : [];

//   useEffect(() => {
//     if (nomineesData !== undefined) {
//       setType(`NOMINEE_${nomineesData}`);
//     }
//     console.log("Nominee type we are parsing -- ", type);
//   }, [nomineesData]);

//   // Hash the client code when you get the mobileNumber or clientCode
//   useEffect(() => {
//     console.log("Normal Client code -- ", clientCode);

//     if (mobileNumber) {
//       const hashedClientcode = generateUniqueCode(mobileNumber);
//       console.log("Hashed Client Code:", hashedClientcode);
//       setProfileToken(hashedClientcode);
//     }
//   }, [clientCode]);

//   const handleOpenDialog = () => {
//     console.log("Dialogue Opened --- ");
//     if (nomineeStatus.status === 'success') {
//       console.log("Redirecting to the URL provided:", nomineeStatus);
//       console.log("Redirecting to the URL provided:", nomineeStatus.nominee1);
//       console.log("Redirecting to the URL provided:", nomineeStatus.nominee2);
//       console.log("Redirecting to the URL provided:", nomineeStatus.nominee3);
//     } else {
//       console.log("Error data - ", nomineeStatus);
//       console.error('Failed to retrieve the redirect link.');
//     }
//   };

//   const handleCloseDialog = () => {
//     console.log("Dialogue Closed --- ");
//     setOpenDialog(false);
//   };

//   if (isLoading) return <p>Loading Nominee data...</p>;

//   if (error) return <p>Failed to load Nominee data</p>;

//   return (
//     <div style={{ padding: "12px" }}>
//       {nomineesData?.length < 4 ? (
//         <h1
//           onClick={handleOpenDialog}
//           style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>
//           <AddCircleTwoTone style={{ fontSize: '30px', marginRight: '10px', marginTop: '10px', boxSizing: '10px' }} />Add Your Nominees
//         </h1>
//       ) : (<> </>)}
//       {nomineesData.length > 0 ? (
//         nomineesData.map((data, index) => (
//           <div key={index} style={{ display: "flex", justifyContent: "space-between" }}>
//             <div>
//               <p style={{ color: "#34a853", fontWeight: "bold" }}>
//                 {data.name || "Nominee Name"}
//               </p>
//               <p style={{ color: "#ff4d4f" }}>{message || ""}</p>
//             </div>
//             <div>
//               <p style={{ color: "#34a853", fontWeight: "bold" }}>{data.address1 || 'No Address'}</p>
//             </div>
//             <div>
//               <p style={{ color: "#34a853", fontWeight: "bold" }}>{data.relation_type || 'No Data'}</p>
//             </div>
//           </div>
//         ))
//       ) : (
//         <p>No Nominee data here ...</p>
//       )}

//       <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="lg" fullWidth>
//         <DialogContent>
//           <NomineeCard nomineesLength={nomineesData.length} />
//         </DialogContent>
//         <Button onClick={handleCloseDialog} color="primary">
//           Close
//         </Button>
//       </Dialog>

//     </div>
//   );
// };

// export default Nominee;

const Nominee = ({ mobileNumber, clientCode }) => {
  const [localProfile, setLocalProfile] = useState(null);
  const [profileToken, setProfileToken] = useState();
  const { data: nomineeStatus, error, isLoading } = useGetNomineeQuery({ phoneNumber: mobileNumber });

  // Fetch the local profile from localStorage
  useEffect(() => {
    const storedUserProfile = JSON.parse(localStorage.getItem('usersProfileData'));
    if (storedUserProfile) {
      console.log("Loaded profile from localStorage:", storedUserProfile);
      setLocalProfile(storedUserProfile);
    }
  }, []);

  // Generate the hash code for the mobile number when the page loads
  useEffect(() => {
    if (mobileNumber) {
      const hashedClientcode = generateUniqueCode(mobileNumber);
      setProfileToken(hashedClientcode);
    }
  }, [mobileNumber]);

  // Redirect link generator
  const generateRedirectLink = (type, token) => {
    return `https://kyc.adityatrading.in/nominee?type=${type}&token=${token}`;
  };

  if (isLoading) return <p>Loading Nominee data...</p>;
  if (error) return <p>Failed to load Nominee data</p>;

  return (
    <div style={{ padding: "12px" }}>
      {nomineeStatus?.status === 'success' && nomineeStatus.nominee1 && (
        <>
          {[nomineeStatus.nominee1, nomineeStatus.nominee2, nomineeStatus.nominee3].map((nominee, index) => {
            if (!nominee) return null; 

            const nomineeType = `NOMINEE_${index + 1}`;
            const redirectLink = generateRedirectLink(nomineeType, profileToken?.hash);

            return (
              <div key={index} style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                <div>
                  <p style={{ color: "#34a853", fontWeight: "bold" }}>
                    {nominee.name || "Nominee Name"}
                  </p>
                  {nominee.nomineeEsign === 'Esign Pending' && (
                    <p
                      style={{ color: "#ff4d4f", cursor: "pointer", textDecoration: "underline" }}
                      onClick={() => window.open(redirectLink, '_blank')}
                    >
                      (Esign is Pending)
                    </p>
                  )}
                </div>
                <div>
                  <p style={{ color: "#34a853", fontWeight: "bold" }}>{nominee.address || 'nominee 2'}</p>
                </div>
                <div>
                  <p style={{ color: "#34a853", fontWeight: "bold" }}>{nominee.relation || 'nominee 3'}</p>
                </div>
              </div>
            );
          })}
        </>
      )}

      {(!nomineeStatus?.nominee1 && !nomineeStatus?.nominee2 && !nomineeStatus?.nominee3) && (
        <p>No Nominee data available...</p>
      )}
    </div>
  );
};


export default Nominee;