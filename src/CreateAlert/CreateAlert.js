import React, { useEffect, useState } from "react";
import LandingPage from "../LandingPage";
import { Button, Grid } from "@mui/material";
import FooterContent from "../Footer/FooterContent";
import { useLocation } from "react-router-dom";
import "./CreateAlert.css";
import { dark } from "@mui/material/styles/createPalette";
import { useCreateAlertMutation } from "../redux/Alert";
// import 'react-toastify/dist/ReactToastify.css;'

const CreateAlert = () => {
  const [createAlertConnect, { isSuccess, isError }] = useCreateAlertMutation();
  const [selectedTickerCode, setSelectedTickerCode] = useState({});
  const [alerTypeSelect, setAlerTypeSelect] = useState("");
  const [valueField, setValueField] = useState("");
  const [frequencySelect, setFrequencySelect] = useState("");
  const [triggerName, setTriggerName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isSuccess) {
      console.log("Alert created successfully", isSuccess);
    } else if (isError) {
      console.log("Error creating alert:", isError);
    }
  }, [isSuccess, isError]);

  async function makeAlert() {
    console.log("makeAlert hit --");

    if (
      selectedTickerCode?.ticker_code &&
      selectedTickerCode?.tokenID &&
      alerTypeSelect &&
      valueField &&
      frequencySelect &&
      triggerName
    ) {
      const alertData = {
        ticker_code: selectedTickerCode.ticker_code,
        tokenID: selectedTickerCode.tokenID,
        segment: selectedTickerCode.BSECM ?? "",
        exchange: selectedTickerCode.exchange,
        type: alerTypeSelect,
        value: valueField,
        frequency: frequencySelect,
        triggerName: triggerName,
      };

      console.log(alertData);
      await createAlertConnect(
        //alertData,
        {
          ticker_code:selectedTickerCode.ticker_code,
          tokenID:selectedTickerCode.tokenID,
          segment:selectedTickerCode.BSECM ?? "",
          exchange:selectedTickerCode.exchange,
          type: alerTypeSelect,
          value: valueField,
          frequency:frequencySelect,
          triggerName: triggerName,
        }
      );
      setErrorMessage("");
    } else {
      console.log("Please fill out all fields");
      setErrorMessage("Please fill out all fields");
    }
  }

  const handleCreateAlertClick = () => {
    makeAlert();
  };

  return (
    <div>
      <LandingPage />
      <div>
        <Button
          sx={{
            color: "#34a853!important",
            backgroundColor: "#d1ffdd!important",
            borderRadius: "50px",
            border: "1px solid #e5f2ff!important",
            padding: "8px",
            fontSize: "11px",
            fontWeight: 600,
            marginBottom: "10px",
            textTransform: "none",
            top: "100px",
            left: "50px !important",
          }}
          onClick={handleCreateAlertClick}
        >
          Create Alert
        </Button>
        <div className="content-page">
          <div className="container">
            <div className="rows">
              <div className="p-content">
                <p style={{ marginBottom: "0px", fontWeight: "bold" }}>
                  Free realtime market alerts
                </p>
                <p style={{ marginBottom: "0px", color: "#374948 !important" }}>
                  <small>
                    Create powerful market alerts on the cloud for stocks,
                    futures and options, and more for free.
                  </small>
                </p>
              </div>
            </div>

            {/* Form Elements */}
            <div className="centre-content">
              <div className="form-inline">
                <label>Alert Me When</label>
                <input
                  className="search"
                  type="text"
                  placeholder="Stocks Name"
                  value={selectedTickerCode.ticker_code || ""}
                  onChange={(e) =>
                    setSelectedTickerCode((prev) => ({
                      ...prev,
                      ticker_code: e.target.value,
                    }))
                  }
                  style={{ textTransform: "uppercase" }}
                />
                <select
                  value={alerTypeSelect}
                  onChange={(e) => setAlerTypeSelect(e.target.value)}
                >
                  <option value="Pricerisesabove">Price rises above</option>
                  <option value="Pricedropsto">Price drops to</option>
                  <option value="Changeisover">Change is over</option>
                  <option value="Changeisunder">Change is under</option>
                  <option value="24HChangeisover">24H Change is over</option>
                  <option value="24HChangeisunder">24H Change is under</option>
                </select>
              </div>

              <div className="form-inline">
                <input
                  className="search"
                  type="text"
                  placeholder="Enter a Value"
                  value={valueField}
                  onChange={(e) => setValueField(e.target.value)}
                  style={{ textTransform: "uppercase" }}
                />
                <select
                  value={frequencySelect}
                  onChange={(e) => setFrequencySelect(e.target.value)}
                >
                  <option value="Onlyonce">Only once</option>
                  <option value="Onceaday">Once a day</option>
                  <option value="Always">Always</option>
                </select>
              </div>

              <div className="form-inline">
                <input
                  className="search"
                  type="text"
                  placeholder="Trigger Name"
                  value={triggerName}
                  onChange={(e) => setTriggerName(e.target.value)}
                  style={{ textTransform: "uppercase" }}
                />
              </div>
            </div>

            {/* Other components */}
          </div>
        </div>
      </div>

      <Grid item sx={{ top: "70px", position: "relative" }} xs={12} md={6}>
        <FooterContent />
      </Grid>
    </div>
  );
};


// const CreateAlert = () => {
//   const [createAlertConnect, { isSuccess, isError }] = useCreateAlertMutation();
//   const [stockName, setStockName] = useState("");
//   const [triggerCondition, setTriggerCondition] = useState("");
//   const [triggerValue, setTriggerValue] = useState("");
//   const [alertFrequency, setAlertFrequency] = useState("");
//   const [alertName, setAlertName] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     if (isSuccess) {
//       console.log("Alert created successfully", isSuccess);
//     } else if (isError) {
//       console.log("Error creating alert:", isError);
//     }
//   }, [isSuccess, isError]);

//   async function makeAlert(
//     stockName,
//     triggerCondition,
//     triggerValue,
//     alertFrequency,
//     alertName
//   ) {
//     console.log("makeAlert hit --");

//     if (
//       typeof stockName === "string" &&
//       typeof triggerCondition === "string" &&
//       typeof triggerValue === "string" &&
//       typeof alertFrequency === "string" &&
//       typeof alertName === "string" &&
//       stockName.trim() &&
//       triggerCondition.trim() &&
//       triggerValue.trim() &&
//       alertFrequency.trim() &&
//       alertName.trim()
//     ) {
//       const alertData = {
//         stockName: stockName.trim(),
//         triggerCondition: triggerCondition.trim(),
//         triggerValue: triggerValue.trim(),
//         alertFrequency: alertFrequency.trim(),
//         alertName: alertName.trim(),
//       };

//       console.log(alertData);
//       await createAlertConnect(alertData);
//       setErrorMessage("");
//     } else {
//       console.log("Please fill out all fields");
//       setErrorMessage("Please fill out all fields");
//     }
//   }

//   const handleCreateAlertClick = () => {
//     makeAlert(
//       stockName,
//       triggerCondition,
//       triggerValue,
//       alertFrequency,
//       alertName
//     );
//   };

//   return (
//     <div>
//       <LandingPage />
//       <div>
//         <Button
//           sx={{
//             color: "#34a853!important",
//             backgroundColor: "#d1ffdd!important",
//             borderRadius: "50px",
//             border: "1px solid #e5f2ff!important",
//             padding: "8px",
//             fontSize: "11px",
//             fontWeight: 600,
//             marginBottom: "10px",
//             textTransform: "none",
//             top: "100px",
//             left: "50px !important",
//           }}
//           // onClick={makeAlert}
//           onClick={handleCreateAlertClick}
//         >
//           Create Alert
//         </Button>
//         <div className="content-page">
//           <div className="container">
//             <div className="rows">
//               <div className="p-content">
//                 <p style={{ marginBottom: "0px", fontWeight: "bold" }}>
//                   Free realtime market alerts
//                 </p>
//                 <p style={{ marginBottom: "0px", color: "#374948 !important" }}>
//                   <small>
//                     Create powerful market alerts on the cloud for stocks,
//                     futures and options, and more for free.
//                   </small>
//                 </p>
//               </div>
//             </div>

//             {/* Form Elements */}
//             <div className="centre-content">
//               <div className="form-inline">
//                 <label>Alert Me When</label>
//                 <input
//                   className="search"
//                   type="text"
//                   placeholder="Stocks Name"
//                   value={stockName}
//                   onChange={(e) => setStockName(e.target.value)}
//                   style={{ textTransform: "uppercase" }}
//                 />
//                 <select
//                   value={triggerCondition}
//                   onChange={(e) => setTriggerCondition(e.target.value)}
//                 >
//                   <option value="Pricerisesabove">Price rises above</option>
//                   <option value="Pricedropsto">Price drops to</option>
//                   <option value="Changeisover">Change is over</option>
//                   <option value="Changeisunder">Change is under</option>
//                   <option value="24HChangeisover">24H Change is over</option>
//                   <option value="24HChangeisunder">24H Change is under</option>
//                   {/* <option>Price rises above</option>
//                   <option>Price drops to</option>
//                   <option>Change is over</option>
//                   <option>Change is under</option>
//                   <option>24H Change is over</option>
//                   <option>24H Change is under</option> */}
//                 </select>
//               </div>

//               <div className="form-inline">
//                 <input
//                   className="search"
//                   type="text"
//                   placeholder="Enter a Value"
//                   value={triggerValue}
//                   onChange={(e) => setTriggerValue(e.target.value)}
//                   style={{ textTransform: "uppercase" }}
//                 />
//                 <select
//                   value={alertFrequency}
//                   onChange={(e) => setAlertFrequency(e.target.value)}
//                 >
//                   <option value="Onlyonce">Only once</option>
//                   <option value="Onceaday">Once a day</option>
//                   <option value="Always">Always</option>
//                 </select>
//               </div>

//               <div className="form-inline">
//                 <input
//                   className="search"
//                   type="text"
//                   placeholder="Trigger Name"
//                   value={alertName}
//                   onChange={(e) => setAlertName(e.target.value)}
//                   style={{ textTransform: "uppercase" }}
//                 />
//               </div>
//             </div>
//             <div
//               style={{
//                 position: "relative",
//                 paddingLeft: "15px",
//                 paddingRight: "15px",
//                 width: "100%",
//                 flex: "16.6666",
//                 maxWidth: "16.6666",
//               }}
//             ></div>
//             <div
//               style={{
//                 position: "relative",
//                 paddingLeft: "15px",
//                 paddingRight: "15px",
//                 width: "100%",
//                 flex: "16.6666",
//                 maxWidth: "16.6666",
//                 minHeight: "20px",
//               }}
//             ></div>
//             <div
//               style={{ float: "right", textAlign: "right" }}
//               className="centre-content"
//             >
//               <Button
//                 // onClick={makeAlert}
//                 onClick={handleCreateAlertClick}
//                 sx={{
//                   color: "#34a853!important",
//                   backgroundColor: "#d1ffdd!important",
//                   // color:
//                   //   selectedComponent === component
//                   //     ? '#ffffff!important'
//                   //     : '#34a853!important',
//                   // backgroundColor:
//                   //   selectedComponent === component
//                   //     ? '#34a853!important'
//                   //     : '#d1ffdd!important',
//                   borderRadius: "50px",
//                   border: "1px solid #e5f2ff!important",
//                   paddingTop: "3px",
//                   paddingLeft: "10px",
//                   paddingRight: "10px",
//                   paddingBottom: "3px",
//                   fontSize: "11px",
//                   fontWeight: 600,
//                   marginBottom: "10px",
//                   marginLeft: "15px",
//                   textTransform: "none",
//                 }}
//               >
//                 Create
//               </Button>
//             </div>
//             <div
//               style={{
//                 position: "relative",
//                 paddingLeft: "15px",
//                 paddingRight: "15px",
//                 width: "100%",
//                 flex: "16.6666",
//                 maxWidth: "16.6666",
//                 minHeight: "20px",
//               }}
//             ></div>
//             <div
//               style={{
//                 border: "1px solid #b9b8b8",
//                 borderRadius: "4px",
//                 marginTop: "20px",
//               }}
//             >
//               <div className="rows">
//                 <div style={{ flex: "0 0 50%", maxWidth: "50%" }}>
//                   {" "}
//                   <h6
//                     style={{
//                       marginBottom: "0px",
//                       padding: "8px",
//                       fontSize: "16px",
//                       fontWeight: "600",
//                       margin: "0px",
//                       lineHeight: "1.5",
//                       color: "##374948",
//                       position: "relative",
//                       left: "20px",
//                     }}
//                   >
//                     My Triggers
//                   </h6>
//                 </div>
//                 <div
//                   style={{
//                     flex: "0 0 50%",
//                     maxWidth: "50%",
//                     float: "right",
//                     textAlign: "right",
//                   }}
//                 >
//                   <Button
//                     sx={{
//                       color: "#34a853!important",

//                       // color:
//                       //   selectedComponent === component
//                       //     ? '#ffffff!important'
//                       //     : '#34a853!important',
//                       // backgroundColor:
//                       //   selectedComponent === component
//                       //     ? '#34a853!important'
//                       //     : '#d1ffdd!important',

//                       border: "1px solid #e5f2ff!important",
//                       paddingTop: "2px",
//                       paddingLeft: "8px",
//                       paddingRight: "8px",
//                       paddingBottom: "2px",
//                       fontSize: "11px",
//                       fontWeight: 600,
//                       position: "relative",

//                       top: "7px",
//                       textTransform: "none",
//                     }}
//                   >
//                     Download
//                   </Button>{" "}
//                 </div>
//                 <div
//                   style={{
//                     flex: " 0 0 100%",
//                     maxwidth: "100%",
//                     position: "relative",
//                     width: "100%",
//                     paddingLeft: "15px",
//                     paddingRight: "15px",
//                   }}
//                 >
//                   <div className="table">
//                     <table style={{ width: "100%" }}>
//                       <thead>
//                         <tr>
//                           <th
//                             style={{
//                               fontSize: "12px",
//                               fontWeight: "normal",
//                               textAlign: "left",
//                             }}
//                           >
//                             Name
//                           </th>
//                           <th
//                             style={{
//                               fontSize: "12px",
//                               fontWeight: "normal",
//                               textAlign: "left",
//                             }}
//                           >
//                             Triggered
//                           </th>
//                           <th
//                             style={{
//                               fontSize: "12px",
//                               fontWeight: "normal",
//                               textAlign: "left",
//                             }}
//                           >
//                             Status
//                           </th>
//                           <th
//                             style={{
//                               fontSize: "12px",
//                               fontWeight: "normal",
//                               textAlign: "left",
//                             }}
//                           >
//                             Action
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         <tr>
//                           <td colSpan="4" style={{ textAlign: "center" , padding:15 }}>
//                             No data available
//                           </td>
//                         </tr>
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Grid item sx={{ top: "70px", position: "relative" }} xs={12} md={6}>
//         <FooterContent />
//       </Grid>
//     </div>
//   );
// };

export default CreateAlert;
