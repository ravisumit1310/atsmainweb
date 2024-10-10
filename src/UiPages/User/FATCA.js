import { Grid, IconButton } from '@mui/material';
import { Box } from '@mui/system';
import React, { useState } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';
import ModeEditIcon from '@mui/icons-material/ModeEdit';

const FATCA = () => {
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

  if (error) {
    return <p>Error fetching profile data: {error.message}</p>;
  }

  // Safely access the profile data with optional chaining
  const Profile = profileDatas?.data?.clientDetails?.[0] || null;

  return (
    <div style={{ position: 'relative', left: '10px' }}>
      <Grid container>
        {Profile ? (
          <>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Annual Income</h6>
                <p>{Profile.annualIncome || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Nature of Buisness</h6>
                <p>{Profile.natureofBusiness || 'None'} </p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Client Politically Exposed</h6>
                <p>{Profile.politicallyExposed || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Experience in Trading</h6>
                <p>{Profile.tradingExperience || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Source of Wealth</h6>
                <p>{Profile.sourceofIncome || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Source of Wealth</h6>
                <p>{Profile.sourceofIncomeSpecify || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Place of Birth</h6>
                <p>{Profile.placeofBirth || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Country of Birth</h6>
                <p>{Profile.countryofBirth || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Tax Residency</h6>
                <p>{Profile.taxResidency || 'None'}</p>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <h6>Tax Status</h6>
                <p>{Profile.taxResidencyStatus || 'None'}</p>
              </Box>
            </Grid>
          </>
        ) : (
          <p>Profile data is unavailable.</p>
        )}
      </Grid>
    </div>
  );
};

export default FATCA;
