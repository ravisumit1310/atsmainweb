import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import HashidsEncoder from "./ssoencryptor";

const PlsLogin = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = React.useState(null);
  const [clientCode, setClientCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState();
  const [encodedClientID, setEncodedClientID] = useState("");

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("verifiedData"));
    if (storedData && storedData.data) {
      setClientCode(storedData.data);
      setPhoneNumber(storedData.Phone_Number);
      console.log("client Phone no is here -- ", storedData.Phone_Number);
      console.log("Client Code from stored data:", storedData.data);
    }
  }, []);

  useEffect(() => {
    try {
        const clientCode = phoneNumber;
        const hashEncoder = new HashidsEncoder();
        const encoded = hashEncoder.encodeClientID(clientCode);
        setEncodedClientID(encoded);
        console.log("Encoded ID:", encodedClientID);
    } catch (error) {
        console.error("Encoding error:", error);
    }
}, []);


  const handlePocketNavigation = () => {
    console.log("client code - ", clientCode);
    if (!encodedClientID) {
      console.error("Encoded Client ID is not ready.");
      return;
    }
    const pocketUrl = `https://pocket.adityatrading.in/?sso=${encodedClientID}`;
    console.log("Connecting to Pocket -->> ", pocketUrl);
    window.location.href = pocketUrl;
  };

  React.useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("verifiedData"));
    if (storedData) {
      setUserData(storedData.data);
    }
  }, []);

  const handelNavigation = () => {
    navigate("/sign-in/");
  };

  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        marginTop: 2,
        marginBottom: 4,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          border: userData ? "1px solid #34a853" : "1px solid #ff3d00",
          width: "85%",
          backgroundColor: userData ? "#d1ffdd" : "#fbe9e7",
          padding: "0.5rem",
          borderRadius: "0.25rem",
          position: "relative",
        }}
      >
        {userData ? (
          <>
            <p
              style={{
                color: "#34a853",
                fontSize: "14px",
                paddingLeft: "10px",
              }}
            >
              "Dive into the world of investing and trading with our pocket app.
              💰🚀 Discover new opportunities, and make informed decisions."
            </p>
            <button
              onClick={handlePocketNavigation}
              style={{
                cursor: "pointer",
                borderRadius: "0.25rem",
                color: "#fff",
                backgroundColor: "#34a853",
                borderColor: "#dc3545",
                display: "inline-block",
                textAlign: "center",
                verticalAlign: "middle",
                fontWeight: 400,
                marginTop: "8px",
                marginLeft: "8px",
                marginRight: "8px",
                border: "1px solid",
                paddingTop: "7px",
                paddingBottom: "7px",
                paddingLeft: "12px",
                paddingRight: "12px",
              }}
            >
              Get To Pocket-Web
            </button>
          </>
        ) : (
          <>
            <p
              style={{
                color: "#e64141",
                fontSize: "14px",
                paddingLeft: "10px",
              }}
            >
              Please Login with your Mobile Number
            </p>
            <p
              style={{
                color: "#374948",
                fontSize: "12px",
                paddingLeft: "10px",
              }}
            >
              Login to access our stock recommendation and many more offerings.
            </p>
            <button
              onClick={handelNavigation}
              style={{
                cursor: "pointer",
                borderRadius: "0.25rem",
                color: "#fff",
                backgroundColor: "#dc3545",
                borderColor: "#dc3545",
                display: "inline-block",
                textAlign: "center",
                verticalAlign: "middle",
                fontWeight: 400,
                marginTop: "8px",
                marginLeft: "8px",
                marginRight: "8px",
                border: "1px solid",
                paddingTop: "7px",
                paddingBottom: "7px",
                paddingLeft: "12px",
                paddingRight: "12px",
              }}
            >
              Login Now
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PlsLogin;
