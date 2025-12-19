import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  Divider,
  Toolbar,
  Avatar,
  Chip,
} from "@mui/material";
import {
  ArrowLeftRounded,
  Phone,
} from "@mui/icons-material";

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock customer data - in real app, this would come from API or location state
const mockCustomerData = {
  id: 1,
  registerNumber: "REG001234",
  customerName: "John Doe",
  customerType: "Domestic",
  email: "john.doe@example.com",
  phone: "+94 77 123 4567",
  mobileNumbers: ["+94 77 123 4567", "+94 76 987 6543"],
  supplyAddress: "123 Main Street, Colombo 05",
  billingAddress: "123 Main Street, Colombo 05",
  branch: "colombo",
  nic: "901234567V",
  gender: "male",
  status: "active",
  establishedDate: "2024-01-15",
  meterNumber: "MTR001234",
  connectionStatus: "connected",
  connectionType: "Single Phase",
  previousMeterReading: "2450",
  currentMeterReading: "2560",
};

const branches = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const connectionTypes = [
  { value: "single_phase", label: "Single Phase" },
  { value: "three_phase", label: "Three Phase" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

const customerTypes = [
  { value: "domestic", label: "Domestic" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

export default function View_customer() {
  const [open, setOpen] = useState(true);
  const [customerData, setCustomerData] = useState(mockCustomerData);
  const [mobileNumbers, setMobileNumbers] = useState(mockCustomerData.mobileNumbers);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const getBranchLabel = (value) => {
    return branches.find(branch => branch.value === value)?.label || value;
  };

  const getConnectionTypeLabel = (value) => {
    return connectionTypes.find(type => type.value === value.toLowerCase().replace(' ', '_'))?.label || value;
  };

  const getCustomerTypeLabel = (value) => {
    return customerTypes.find(type => type.value === value.toLowerCase())?.label || value;
  };

  const getInitials = (fullName) => {
    return fullName.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar open={open} toggleDrawer={toggleDrawer} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${open ? drawerWidth : collapsedWidth}px`,
          transition: "margin-left 0.3s ease",
          bgcolor: "#fff",
          p: 3,
          minHeight: "100vh",
          boxSizing: "border-box",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          marginLeft: "0px",
        }}
      >
        <Toolbar sx={{ minHeight: "64px" }} />

        <Paper
          elevation={2}
          sx={{ p: 3, mb: 3, width: "100%", borderRadius: 7 }}
        >
          {/* View Customer Section */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              width: "100%",
            }}
          >
            {/* Header Section */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              {/* Left Side - Title and Subtitle */}
              <Box>
                <Typography 
                  sx={{
                    fontWeight: 550,
                    fontSize: "1.2rem",
                    mb: 0.5,
                    color: "#5a5a5a",
                    letterSpacing: "0.2px",
                    lineHeight: 1.2,
                  }}
                >
                  CUSTOMER DETAILS
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  View customer information
                </Typography>
              </Box>

              {/* Right Side - Back Button */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Divider 
                  orientation="vertical" 
                  flexItem 
                  sx={{ 
                    height: 40, 
                    mx: 2, 
                    borderColor: "#e0e0e0" 
                  }} 
                />
                <Button 
                  onClick={handleBack}
                  startIcon={<ArrowLeftRounded />}
                  sx={{
                    textTransform: "none",
                    fontWeight: 550,
                    fontSize: "1.4rem",
                    color: "#5a5a5a",
                    padding: "6px 12px",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    border: "none",
                    minWidth: "auto",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                      boxShadow: "none",
                    },
                    "& .MuiButton-startIcon": {
                      marginRight: "4px",
                      display: "flex",
                      alignItems: "center",
                      "& .MuiSvgIcon-root": {
                        fontSize: "2.6rem",
                        color: "#5a5a5a",
                      }
                    }
                  }}
                >
                  BACK
                </Button>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Customer Profile Header */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 3,
                borderRadius: 2,
                backgroundColor: "#ffffffff",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                {/* Avatar */}
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    fontSize: "2rem",
                    backgroundColor: "#1976d2",
                  }}
                >
                  {getInitials(customerData.customerName)}
                </Avatar>

                {/* Vertical Divider */}
                <Divider 
                  orientation="vertical" 
                  flexItem 
                  sx={{ 
                    height: 80, 
                    borderColor: "#e0e0e0",
                    borderWidth: 1
                  }} 
                />

                {/* Customer Details */}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "#5a5a5a", mb: 1 }}>
                      {customerData.customerName}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 0.5 }}>
                      Register Number: {customerData.registerNumber}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 0.5 }}>
                      Mobile: {customerData.phone}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                      <Chip
                        label={getCustomerTypeLabel(customerData.customerType.toLowerCase())}
                        size="small"
                        sx={{
                          backgroundColor: "#e8f5e8",
                          color: "#2e7d32",
                          border: "1px solid #4caf50",
                          fontWeight: "bold",
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Paper>

            <Divider sx={{ mb: 3 }} />

            {/* Customer Information Section */}
            <Paper
              elevation={1}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {/* Content */}
              <Box sx={{ p: 3 }}>
                {/* Flexbox container with two inputs per row */}
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 3 
                }}>
                  {/* Row 1 */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 3,
                    flexWrap: 'wrap'
                  }}>
                   
                    {/* Register Number */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Register Number"
                        value={customerData.registerNumber}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Meter Number"
                        value={customerData.meterNumber}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                  </Box>

                  {/* Row 2 */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 3,
                    flexWrap: 'wrap'
                  }}>
                    
                    {/* Connection Status */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Connection Status"
                        value={customerData.connectionStatus === 'connected' ? 'Connected' : 'Disconnected'}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                     {/* Connection Type */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Connection Type"
                        value={getConnectionTypeLabel(customerData.connectionType)}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                  </Box>

                  {/* Row 3 */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 3,
                    flexWrap: 'wrap'
                  }}>


                    {/* NIC */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="NIC"
                        value={customerData.nic}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                     {/* Branch */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Branch"
                        value={getBranchLabel(customerData.branch)}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                  </Box>

                  {/* Row 4 */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 3,
                    flexWrap: 'wrap'
                  }}>
                   
                    {/* Email Address */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        value={customerData.email}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>
                     {/* Supply Address (Full Width) */}
                  <Box sx={{ flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px' }}>
                    <TextField
                        fullWidth
                      label="Supply Address"
                      value={customerData.supplyAddress}
                      InputProps={{
                        readOnly: true,
                      }}
                      variant="outlined"
                      rows={2}
                    />
                  </Box>
                  </Box>

                  {/* Row 5 */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 3,
                    flexWrap: 'wrap'
                  }}>
                    {/* Established Date */}
                    <Box sx={{ 
                      flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'
                    }}>
                      <TextField
                        fullWidth
                        label="Established Date"
                        value={formatDate(customerData.establishedDate)}
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                      />
                    </Box>

                  {/* Billing Address (Full Width) */}
                  <Box sx={{flex: '1 1 calc(50% - 12px)',
                      minWidth: '300px'}}>
                    <TextField
                      fullWidth
                      label="Billing Address"
                      value={customerData.billingAddress}
                      InputProps={{
                        readOnly: true,
                      }}
                      variant="outlined"
                      rows={2}
                    />
                  </Box>
                  </Box>

                 
{/* Row 6 */}
<Box sx={{ 
  display: 'flex', 
  gap: 3,
  flexWrap: 'wrap'
}}>
  {/* Previous Meter Reading */}
  <Box sx={{ 
    flex: '1 1 calc(50% - 12px)',
    minWidth: '300px'
  }}>
    <TextField
      fullWidth
      label="Previous Meter Reading"
      value={customerData.previousMeterReading}
      InputProps={{
        readOnly: true,
      }}
      variant="outlined"
    />
  </Box>
  
  {/* Empty space to maintain half width layout */}
  <Box sx={{ 
    flex: '1 1 calc(50% - 12px)',
    minWidth: '300px'
  }}>
    {/* This empty box maintains the half-width layout */}
  </Box>
</Box>

        


                  
                </Box>
              </Box>
            </Paper>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}