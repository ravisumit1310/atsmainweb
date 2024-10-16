import { AddCircleTwoTone } from "@mui/icons-material";
import { margin } from "@mui/system";
import { GridFilterAltIcon } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import NomineeCard from "../Cards/NomineeEsignCard";
import { Button, Dialog, DialogContent } from "@mui/material";

const Nominee = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [localProfile, setLocalProfile] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const storedUserProfile = JSON.parse(localStorage.getItem('usersProfileData'));
    if (storedUserProfile) {
      console.log("Loaded profile from localStorage:", storedUserProfile);
      setLocalProfile(storedUserProfile);
    }
  }, []);

  const nomineesData = Array.isArray(localProfile?.nominee_info) ? localProfile.nominee_info : [];

  const handleOpenDialog = () => {
    console.log("Dialogue Opened --- ");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    console.log("Dialogue Closed --- ");
    setOpenDialog(false);
  };

  return (
    <div style={{ padding: "12px" }}>
      {nomineesData?.length < 4 ? (
        <h1
          onClick={handleOpenDialog}
          style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>
          <AddCircleTwoTone style={{ fontSize: '30px', marginRight: '10px', marginTop: '10px', boxSizing: '10px' }} />Add Your Nominees
        </h1>
      ) : (<> </>)}
      {nomineesData.length > 0 ? (
        nomineesData.map((data, index) => (
          <div key={index} style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <p style={{ color: "#34a853", fontWeight: "bold" }}>
                {data.name || "Nominee Name"}
              </p>
              <p style={{ color: "#ff4d4f" }}>{message || ""}</p>
            </div>
            <div>
              <p style={{ color: "#34a853", fontWeight: "bold" }}>{data.address1 || 'No Address'}</p>
            </div>
            <div>
              <p style={{ color: "#34a853", fontWeight: "bold" }}>{data.relation_type || 'No Data'}</p>
            </div>
          </div>
        ))
      ) : (
        <p>No Nominee data here ...</p>
      )}

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="lg" fullWidth>
        <DialogContent>
          <NomineeCard nomineesLength={nomineesData.length} />
        </DialogContent>
        <Button onClick={handleCloseDialog} color="primary">
          Close
        </Button>
      </Dialog>

    </div>
  );
};

export default Nominee;
