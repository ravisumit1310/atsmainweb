import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const images = [
  {
    label: 'San Francisco – Oakland Bay Bridge, United States',
    imgPath: require('../Assets/sliderimage1.png'), // Ensure this path is correct
  },
  {
    label: 'Bird',
    imgPath: require('../Assets/sliderimage2.png'), // Ensure this path is correct
  },
];

function Carousel() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = images.length;

  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep(
      (prevActiveStep) => (prevActiveStep - 1 + maxSteps) % maxSteps
    );
  };

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  const handleImageClick = () => {
    alert('Slider 1 was Clicked');
  };

  return (
    <Box
      sx={{
        maxWidth: 1000,
        flexGrow: 1,
        display: 'initial',
        position: 'relative',
        top: '50px',
      }}
    >
      <AutoPlaySwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={activeStep}
        onChangeIndex={handleStepChange}
        enableMouseEvents
      >
        {images.map((step, index) => (
          <div key={step.label}>
            {Math.abs(activeStep - index) <= 2 ? (
              <Box component="div" onClick={() => handleImageClick()}>
                <Box
                  component="img"
                  style={{
                    width: '100%',
                    height: '350px',
                    objectFit: 'cover',
                  }}
                  src={step.imgPath}
                  alt={step.label}
                />{' '}
              </Box>
            ) : null}
          </div>
        ))}
      </AutoPlaySwipeableViews>
      <Box
        sx={{
          position: 'absolute',
          top: '200px',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          backgroundColor: 'inherit',
        }}
      >
        <Button
          sx={{ width: '20px', height: '20px' }}
          size="small"
          onClick={handleBack}
        >
          {theme.direction === 'rtl' ? (
            <KeyboardArrowRight
              sx={{ width: '30px', height: '30px', color: '#777D74' }}
            />
          ) : (
            <KeyboardArrowLeft
              sx={{ width: '30px', height: '30px', color: '#777D74' }}
            />
          )}
        </Button>
        <Button
          sx={{ width: '20px', height: '20px' }}
          size="small"
          onClick={handleNext}
        >
          {theme.direction === 'rtl' ? (
            <KeyboardArrowLeft
              sx={{ width: '30px', height: '30px', color: '#777D74' }}
            />
          ) : (
            <KeyboardArrowRight
              sx={{ width: '30px', height: '30px', color: '#777D74' }}
            />
          )}
        </Button>
      </Box>
    </Box>
  );
}

export default Carousel;
