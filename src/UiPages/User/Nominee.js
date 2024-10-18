import { AddCircleTwoTone } from "@mui/icons-material";
import { margin } from "@mui/system";
import { GridFilterAltIcon } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import NomineeCard from "../Cards/NomineeEsignCard";
import { Button, Dialog, DialogContent } from "@mui/material";
import { useGetTokenMutation } from "../../redux/UsersPersonalData";
import { useGetNomineeQuery } from "../../redux/NomineeAdd";


const Nominee = ({mobileNumber}) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [localProfile, setLocalProfile] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [type, setType] = useState("");
  const [getToken] = useGetTokenMutation();
  const [profileToken,setProfileToken] = useState();


  console.log("mobile Number in nominee-UI ",  mobileNumber);

  const { data: addNomineeData, error, isLoading } = useGetNomineeQuery({ phoneNumber: mobileNumber });

  useEffect(() => {
    const storedUserProfile = JSON.parse(localStorage.getItem('usersProfileData'));
    if (storedUserProfile) {
      console.log("Loaded profile from localStorage:", storedUserProfile);
      setLocalProfile(storedUserProfile);
    }
  }, []);

  const nomineesData = Array.isArray(localProfile?.nominee_info) ? localProfile.nominee_info : [];

  useEffect(() => {
    if (nomineesData !== undefined) {
      setType(`NOMINEE_${nomineesData}`);
    }
    console.log("Nominee type we are parsing -- ",type);
  }, [nomineesData]);

  // useEffect(() => {
  //   const fetchToken = async () => {
  //     try {
  //       console.log("Attempting to fetch token...");
  //       const response = await getToken().unwrap();
  //       console.log("Token fetched successfully:", response);
  //       setProfileToken(response.access); 
  //     } catch (error) {
  //       console.error('Failed to fetch token:', error);
  //     }
  //   };
  //   fetchToken(); 
  // }, [getToken]);

  const handleOpenDialog = () => {
    console.log("Dialogue Opened --- ");
    if (addNomineeData?.data) {
      console.log("Redirecting to the URL provided:", addNomineeData.redirectLink);
      window.location.href = addNomineeData.redirectLink;
    } else {
      console.log("Error data - ",addNomineeData);
      console.error('Failed to retrieve the redirect link.');
    }
  };

  const handleCloseDialog = () => {
    console.log("Dialogue Closed --- ");
    setOpenDialog(false);
  };


  if (isLoading) return <p>Loading Nominee data...</p>;

  if (error) return <p>Failed to load Nominee data</p>;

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
