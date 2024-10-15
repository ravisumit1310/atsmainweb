import React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputAdornment,
} from "@mui/material";
import { CalendarToday } from "@mui/icons-material";

function App() {
  return (
    <Container
      maxWidth="sm"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box
        bgcolor="white"
        p={4}
        borderRadius={2}
        boxShadow={3}
        width="100%"
        maxWidth="lg"
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" color="primary">
            Hey <strong>ANKIT KUMAR MAURYA</strong>
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Having troubles?{" "}
            <span style={{ color: "#4caf50", cursor: "pointer" }}>
              Get Help
            </span>
          </Typography>
        </Box>
        <Typography variant="h5" mb={2} fontWeight="bold">
          Nominee Details
        </Typography>
        <form>
          <Box mb={2}>
            <Select fullWidth defaultValue="Brother">
              <MenuItem value="Brother">Brother</MenuItem>
            </Select>
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="Deepak Kumar Maurya"
              label="Nominee Name"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="dpk.maurya3536@gmail.com"
              label="Email"
              type="email"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="7348015166"
              label="Phone Number"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="dd-mm-yyyy"
              label="Date of Birth"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CalendarToday color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="100.0"
              label="Percentage"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="Bahadurganj, Bansdih, Ballia, Uttar Pradesh"
              label="Address"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="277202"
              label="PIN Code"
            />
          </Box>
          <Box mb={2}>
            <Select fullWidth defaultValue="Aadhaar Number">
              <MenuItem value="Aadhaar Number">Aadhaar Number</MenuItem>
            </Select>
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              variant="outlined"
              value="749972167010"
              label="ID Number"
            />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Button variant="contained" color="error">
              Back
            </Button>
            <Button variant="contained" color="success">
              Process Esign
            </Button>
          </Box>
        </form>
      </Box>
    </Container>
  );
}

export default App;
