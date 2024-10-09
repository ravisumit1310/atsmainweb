import React, { useState } from "react";

const Nominee = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div style={{ padding: "12px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>
        Add Your Nominees
      </h1>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <p style={{ color: "#34a853", fontWeight: "bold" }}>
            {name || "Nominee Name"}
          </p>
          <p style={{ color: "#ff4d4f" }}>{message || ""}</p>
        </div>
        <div>
          <p style={{ color: "#34a853", fontWeight: "bold" }}>Nominee 2</p>
        </div>
        <div>
          <p style={{ color: "#34a853", fontWeight: "bold" }}>Nominee 3</p>
        </div>
      </div>
    </div>
  );
  // return (
  //   <div className="p-8">
  //     <h1 className="text-2xl font-semibold mb-4">Add Your Nominees</h1>
  //     <div className="flex space-x-8">
  //       <div>
  //         <p className="text-green-600 font-bold">M</p>
  //         <p className="text-red-500">( Pending Esign )</p>
  //       </div>
  //       <div>
  //         <p className="text-green-600 font-bold">Nominee 2</p>
  //       </div>
  //       <div>
  //         <p className="text-green-600 font-bold">Nominee 3</p>
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default Nominee;
