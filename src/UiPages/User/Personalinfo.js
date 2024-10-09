import { Grid, IconButton } from '@mui/material';
import { Box } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import MobileModel from './Mobilemodel';
import OtpModel from './OtpModel';
import EmailModel from './EmailModel';
import { usePersonalDataQuery } from '../../redux/UsersPersonalData';

// const Personalinfo = () => {
//   // const [phoneNumber, setPhoneNumber] = useState('');
//   // useEffect(() => {
//   //   const phone = localStorage.getItem('sessionPhoneKEY');
//   //   if (phone) {
//   //     setPhoneNumber(phone);
//   //   }
//   // }, []);

//   const phoneNumber = localStorage.getItem('phonenumber');
//   const clientCode = localStorage.getItem('clientCode');
//   console.log('Here is the client code-- ',clientCode);
//   console.log("Here is the phone number we are parsing --- ",phoneNumber);

//   const { data: personalData, error, isLoading } = usePersonalDataQuery(phoneNumber, { skip: !phoneNumber });

//   const [open, setOpen] = useState(false);
//   const [emailOpen, setEmailOpen] = useState(false);
  
//   const handleOpen = () => setOpen(true);
//   const handleEmailOpen = () => setEmailOpen(true);
//   const handleEmailCLose = () => setEmailOpen(false);
//   const handleClose = () => setOpen(false);

//   if (isLoading) {
//     return <p>Loading personal data...</p>;
//   }

//   if (error) {
//     return <p>Error loading personal data...</p>;
//   }

//   // Replace profile data with the personal data
//   const Profile = personalData?.data;
//   console.log("Personal data we are getting -- ", Profile);

//   return (
//     <div style={{ position: 'relative', left: '10px' }}>
//       <Grid container>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Full Name</h6>
//             <p>{Profile?.fullName || 'N/A'}</p> {/* Use the appropriate field from personalData */}
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Mobile No</h6>
//             <p>
//               {Profile?.mobile || 'N/A'} {/* Replace with the appropriate field */}
//               <IconButton onClick={handleOpen}>
//                 <ModeEditIcon sx={{ fontSize: '20px' }} />
//               </IconButton>{' '}
//             </p>
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Email</h6>
//             <p>
//               {Profile?.email || 'N/A'} {/* Replace with the appropriate field */}
//               <IconButton onClick={handleEmailOpen}>
//                 <ModeEditIcon sx={{ fontSize: '20px' }} />
//               </IconButton>{' '}
//             </p>
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Joined Date</h6>
//             <p>{Profile?.joinedDate || 'No Data'}</p> {/* Replace with the appropriate field */}
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Pan Number</h6>
//             <p>{Profile?.panNumber || 'N/A'}</p> {/* Replace with the appropriate field */}
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Status</h6>
//             <p>{Profile?.status || 'N/A'}</p> {/* Replace with the appropriate field */}
//           </Box>
//         </Grid>
//         <Grid item xs={12} md={3}>
//           <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//             <h6>Demat id</h6>
//             <p>{Profile?.dematId || 'N/A'}</p> {/* Replace with the appropriate field */}
//           </Box>
//         </Grid>

//         <MobileModel open={open} handleClose={handleClose} />
//         <EmailModel open={emailOpen} handleClose={handleEmailCLose} />
//       </Grid>
//     </div>
//   );
// };

const Personalinfo = () => {
  const { data: profileDatas, error, isLoading } = useUserprofileQuery();
  
  const [open, setOpen] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleEmailOpen = () => setEmailOpen(true);
  const handleEmailCLose = () => setEmailOpen(false);
  const handleClose = () => setOpen(false);
  if (isLoading) {
    return <p>Loading profile data...</p>;
  }


  const Profile = profileDatas?.data;
  console.log("data we are getting in profile -- ",Profile);

  return (
    <div style={{ position: 'relative', left: '10px' }}>
      <Grid container>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Full Name</h6>
                <p>{Profile?.userName || 'N/A'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Mobile No</h6>
                <p>
                  {Profile?.mobileNumber || 'N/A'}{' '}
                  <IconButton onClick={handleOpen}>
                    <ModeEditIcon sx={{ fontSize: '20px' }} />
                  </IconButton>{' '}
                </p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Email</h6>
                <p>
                  {Profile?.clientEmail || 'N/A'}
                  <IconButton onClick={handleEmailOpen}>
                    <ModeEditIcon sx={{ fontSize: '20px' }} />
                  </IconButton>{' '}
                </p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Joined Date</h6>
                <p>{Profile?.clientJoinedDate || 'No Data'}</p>

              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Pan Number</h6>
                <p>{Profile?.clientPanNo || 'N/A'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Status</h6>
                <p>{Profile?.clientStatus || 'N/A'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Demat id</h6>
                <p>{Profile?.clientDemaiId || 'N/A'}</p>
              </Box>
            </Grid>
            <MobileModel open={open} handleClose={handleClose} />
            <EmailModel open={emailOpen} handleClose={handleEmailCLose} />
      </Grid>
    </div>
  );
};


export default Personalinfo;
