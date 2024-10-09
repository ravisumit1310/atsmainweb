import React from 'react';
import {
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from '@mui/material';
import Paper from '@mui/material/Paper';
const Brokerage = () => {
  return (
    <div
      style={{ position: 'relative', top: '-15px' }}
      className="table-responsive"
    >
      <TableContainer component={Paper} className="table-responsive">
        <Table aria-label="simple table" className="tables" id="blank">
          <TableHead sx={{ backgroundColor: '#34a853', color: '#fff' }}>
            <TableRow>
              <TableCell>Account Holder</TableCell>
              <TableCell align="right">Bank Name</TableCell>
              <TableCell align="right">MICR</TableCell>
              <TableCell align="right">IFSC</TableCell>
              <TableCell align="right">Account Type</TableCell>
              <TableCell align="right">Account No</TableCell>
              <TableCell align="right">Branch</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell colSpan={7} align="center">
                No data available
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Brokerage;
