import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faChartLine, faUserCircle, faWallet, faBuilding, faInfoCircle, faChartPie, faUserFriends } from '@fortawesome/free-solid-svg-icons';

const categories = [
  {
    title: 'Account Opening',
    icon: faPlusCircle,
    color: 'red',
    items: ['Getting Started', 'Online Account Opening', 'Offline Demat account opening'],
  },
  {
    title: 'Trading and Market',
    icon: faChartLine,
    color: 'purple',
    items: ['Trading FAQs', 'Charges', 'Demat Account Charges', 'Margins', 'Product and Order types'],
  },
  {
    title: 'ATS Account',
    icon: faUserCircle,
    color: 'gray',
    items: ['Login Credentials', 'Your Profile', 'Account Modification and Segment Addition', 'CMR & DP ID', 'Nomination', 'Transfer and Conversion of shares'],
  },
  {
    title: 'Funds',
    icon: faWallet,
    color: 'blue',
    items: ['Adding Funds', 'Withdrawal Funds', 'Bank Accounts'],
  },
  {
    title: 'Corporate Action',
    icon: faBuilding,
    color: 'gray',
    items: [],
  },
  {
    title: 'Others',
    icon: faInfoCircle,
    color: 'gray',
    items: [],
  },
  {
    title: 'Axon',
    icon: faChartPie,
    color: 'green',
    items: ['Reports'],
  },
  {
    title: 'Dime',
    icon: faChartLine,
    color: 'blue',
    items: ['IPO'],
  },
  {
    title: 'Referral Program',
    icon: faUserFriends,
    color: 'gray',
    items: [],
  },
];

const HelpCenter = () => {
  return (
    <Box p={4}>
      <Box display="flex" justifyContent="center" mb={4}>
        <TextField
          variant="outlined"
          placeholder="Search for all your queries & more..."
          sx={{ width: { xs: '100%', md: '50%' }, borderRadius: '50px', backgroundColor: 'white' }}
        />
      </Box>

      <Grid container spacing={4}>
        {categories.map((category, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', color: '#4a4a4a' }}>
              <FontAwesomeIcon icon={category.icon} style={{ color: category.color, marginRight: '8px' }} />
              {category.title}
            </Typography>
            {category.items.length > 0 && (
              <List sx={{ color: '#36B864', marginTop: 2 }}>
                {category.items.map((item, idx) => (
                  <ListItem key={idx} sx={{ padding: 0 }}>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            )}
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HelpCenter;
