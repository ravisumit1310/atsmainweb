import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Divider, MenuList, useMediaQuery, useTheme } from '@mui/material';
import '../Footer/Footer.css';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import './Login.css';
import StackedBarChartIcon from '@mui/icons-material/StackedBarChart';
import CalculateIcon from '@mui/icons-material/Calculate';
import HandshakeIcon from '@mui/icons-material/Handshake';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import RedeemIcon from '@mui/icons-material/Redeem';
import HelpIcon from '@mui/icons-material/Help';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneIcon from '@mui/icons-material/Phone';
import TelegramIcon from '@mui/icons-material/Telegram';
import EmailIcon from '@mui/icons-material/Email';
import CommentIcon from '@mui/icons-material/Comment';
import { useNavigate } from 'react-router-dom';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import BlurOnIcon from '@mui/icons-material/BlurOn';
export default function Logoutdropdown({ anchorEl, handleClose }) {
  const open = Boolean(anchorEl);
  const theme = useTheme();
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [userData, setUserData] = React.useState(null);

  React.useEffect(() => {
    // Fetch data from localStorage when the component mounts
    const storedData = JSON.parse(localStorage.getItem('verifiedData'));
    if (storedData) {
      setUserData(storedData.data); // Adjust based on the actual structure of the data
    }
  }, []);
  const handleAccount = () => {
    navigate('/account-opening/');
  };
  const signNavigate = () => {
    localStorage.removeItem('verifiedData');
    navigate('/');
  };
  const handleNavigation = (item) => {
    console.log(item);
    if (item === '/faqs') {
      window.location.href('https://adityatrading.in/');
    } else {
      navigate(item);
    }
  };
  return (
    <div>
      <Menu
        id="demo-positioned-menu"
        anchorEl={anchorEl}
        disableScrollLock={true}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        sx={{ marginRight: '30px' }}
      >
        <MenuList sx={{ paddingTop: '0px' }} dense>
          <MenuItem
            disableTouchRipple
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              cursor: 'auto',
              '&:hover': {
                backgroundColor: '#fff',
              },
              marginLeft: '10px',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                width: '100%',
              }}
            >
              <p>Welcome :</p>
              <p> {userData}</p>
            </div>

            {/* <Button
              sx={{
                textTransform: 'none',
                backgroundColor: '#34a853',
                fontSize: isSmallScreen ? '10px' : '12px',
                '&:hover': {
                  backgroundColor: '#34a853',
                },
                marginRight: '5px',
                paddingLeft: isSmallScreen ? '8px' : '12px',
                paddingRight: isSmallScreen ? '8px' : '12px',
              }}
              variant="contained"
              onClick={handleAccount}
            >
              Open Account
            </Button> */}
            <Button
              sx={{
                textTransform: 'none',
                backgroundColor: '#dc3545',
                fontSize: isSmallScreen ? '10px' : '12px',
                '&:hover': {
                  backgroundColor: '#dc3545',
                },
                paddingLeft: isSmallScreen ? '8px' : '12px',
                paddingRight: isSmallScreen ? '8px' : '12px',
              }}
              variant="contained"
              onClick={signNavigate}
            >
              Log Out
            </Button>
          </MenuItem>

          <Divider />
          <div>
            {[
              {
                icon: <PersonOutlineIcon />,
                label: 'Profile',
                path: '/userProfile',
              },
              { icon: <BlurOnIcon />, label: 'Axon', path: '/axon' },
              { icon: <ShowChartIcon />, label: 'Trade', path: '/trade' },
              { icon: <StackedBarChartIcon />, label: 'IPO', path: '/ipo' },
              {
                icon: <CalculateIcon />,
                label: 'Calculator',
                path: '/margin-calculator',
              },
              { icon: <RedeemIcon />, label: 'Refer and Earn', path: '/refer' },
              { icon: <HandshakeIcon />, label: 'FAQ’s', path: '/faqs' },
              {
                icon: <MonetizationOnIcon />,
                label: 'Pricing',
                path: '/charges/',
              }, // Path for Pricing
              {
                icon: <HelpIcon />,
                label: 'Create Ticket',
                path: '/createTicket/',
              },
            ].map((item) => (
              <div
                className="items"
                key={item.label}
                style={{ fontSize: isSmallScreen ? '12px' : '14px' }}
                // onClick={() => item.path && navigate(item.path)} // Navigate if the path exists
                onClick={() => handleNavigation(item.path)}
              >
                {item.icon} <p className="hover-para">{item.label}</p>
              </div>
            ))}
          </div>

          <Divider />
          <div
            style={{ padding: '16px', display: 'inline-block', width: '100%' }}
          >
            <b
              style={{
                color: '#777D74',
                fontSize: isSmallScreen ? '12px' : '14px',
                lineHeight: '1.8',
                fontWeight: '500',
                fontStyle: 'normal',
              }}
            >
              Get in Touch With Us
            </b>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '150px',
                marginTop: '7px',
              }}
            >
              <WhatsAppIcon
                sx={{
                  color: '#34a853',
                  fontSize: isSmallScreen ? '18px' : '24px',
                }}
              />
              <PhoneIcon
                sx={{
                  color: '#17a2b853',
                  fontSize: isSmallScreen ? '18px' : '24px',
                }}
              />
              <TelegramIcon
                sx={{
                  color: '#007bff',
                  fontSize: isSmallScreen ? '18px' : '24px',
                }}
              />
              <EmailIcon
                sx={{
                  color: '#dc3545',
                  fontSize: isSmallScreen ? '18px' : '24px',
                }}
              />
            </div>
          </div>
          <Divider />
          <div
            className="items"
            style={{ fontSize: isSmallScreen ? '12px' : '14px' }}
          >
            <CommentIcon />{' '}
            <p style={{ width: '250px' }} className="hover-para">
              Send Feedback
            </p>
          </div>
        </MenuList>
      </Menu>
    </div>
  );
}
