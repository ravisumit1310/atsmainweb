import React, { useState } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';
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
import SelectButton from '../../Buttons/SelectButton';
import AddBankModel from './AddBankModel';

const Bank = () => {
  const { data: profileDatas, error, isLoading } = useUserprofileQuery();
  //console.log(profileDatas.data.banks || []);
  const [open, setOpen] = useState(false);
  const handleBankOpen = () => {
    setOpen(true);
  };
  const handleBankClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <div
        style={{ position: 'relative', top: '-15px' }}
        className="table-responsive"
      >
        <div style={{ display: 'flex', justifyContent: 'end' }}>
          <SelectButton onClick={handleBankOpen}>Add Bank</SelectButton>
        </div>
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
              {profileDatas && profileDatas.data.banks ? (
                profileDatas.data.banks.map((bank, index) => (
                  <TableRow
                    key={index}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {bank.account_holder_name || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.bank_name || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.micr_code || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.ifsc_code || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.account_type || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.account_number || 'N/A'}
                    </TableCell>
                    <TableCell align="right">
                      {bank.branch_name || 'N/A'}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <AddBankModel open={open} handleClose={handleBankClose} />
      </div>
    </div>
  );
};

export default Bank;
