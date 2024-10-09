import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useState } from 'react';
import SearchBox from '../SearchBox';

const style = {
  position: 'relative',
  height: '500px',
  overflowY: 'auto',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: '7px',
  boxShadow: 24,
  p: 4,
};

export default function PortFolioModal({ open, handleOpen }) {
  const handleModelCLose = () => {
    handleOpen(false);
  };
  //   const handleClose = () => {
  //     handleModelCLose();
  //   };

  return (
    <div>
      <Modal
        open={open}
        onClose={handleModelCLose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <SearchBox />
        </Box>
      </Modal>
    </div>
  );
}
