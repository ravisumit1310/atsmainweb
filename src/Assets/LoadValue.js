import * as React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export default function LoadValue() {
  return (
    <Box sx={{ width: 50 }}>
      <Skeleton animation="wave" />
    </Box>
  );
}
