import React, { useEffect, useState } from "react";

const Nominee = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [localProfile, setLocalProfile] = useState(null);

  useEffect(() => {
    const storedUserProfile = JSON.parse(localStorage.getItem('usersProfileData'));
    if (storedUserProfile) {
      console.log("Loaded profile from localStorage:", storedUserProfile);
      setLocalProfile(storedUserProfile);
    }
  }, []);

  const nomineesData = Array.isArray(localProfile?.nominee_info) ? localProfile.nominee_info : [];

  return (
    <div style={{ padding: "12px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>
        Add Your Nominees
      </h1>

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
    </div>
  );
};

export default Nominee;
