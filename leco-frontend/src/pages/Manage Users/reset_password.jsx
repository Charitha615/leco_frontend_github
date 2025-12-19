import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Tabs,
  Tab,
} from "@mui/material";
import {
  ArrowLeftRounded,
  VpnKey,
  LockReset,
  Edit,
} from "@mui/icons-material";

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock user data - in real app, this would come from API or location state
const mockUserData = {
  id: 1,
  reNumber: "RE001",
  userName: "john_doe",
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "+94 77 123 4567",
  userType: "Branch Engineer",
};

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`reset-password-tabpanel-${index}`}
      aria-labelledby={`reset-password-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function Reset_password() {
  const [open, setOpen] = useState(true);
  const [tabValue, setTabValue] = useState(0);
  const [userData] = useState(mockUserData);
  const [autoPassword, setAutoPassword] = useState("");
  const [manualPassword, setManualPassword] = useState({
    password: "",
    confirmPassword: ""
  });
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    navigate(-1);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const generateResetLink = () => {
    // Generate reset link logic here
    console.log("Reset link generated");
    alert("Reset link has been generated and sent to user's email");
  };

  const generateAutoPassword = () => {
    // Generate random password
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setAutoPassword(password);
    console.log("Auto password generated:", password);
  };

  const handleManualPasswordChange = (field, value) => {
    setManualPassword(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUpdatePassword = () => {
    if (manualPassword.password !== manualPassword.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (manualPassword.password.length < 8) {
      alert("Password must be at least 8 characters long!");
      return;
    }
    // Update password logic here
    console.log("Password updated:", manualPassword.password);
    alert("Password has been updated successfully");
  };

  const handleCancel = () => {
    setManualPassword({ password: "", confirmPassword: "" });
  };

  const getInitials = (fullName) => {
    return fullName.split(' ').map(n => n[0]).join('').toUpperCase();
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
          {/* Reset Password Section */}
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
                  RESET PASSWORD
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  Manage user password reset options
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

            {/* User Profile Header */}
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
                  {getInitials(userData.fullName)}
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

                {/* User Details */}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ alignItems: "center", gap: 2, mb: 1 }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: "bold", color: "#5a5a5a" }}>
                        User Name: {userData.fullName}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Email: {userData.email}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                      User ID: {userData.userName} | RE Number: {userData.reNumber}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>

            <Divider sx={{ mb: 3 }} />

            {/* Password Reset Tabs */}
            <Paper
              elevation={1}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {/* Tabs Header */}
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                sx={{
                  backgroundColor: "#f5f5f5",
                  '& .MuiTab-root': {
                    fontWeight: 'bold',
                    color: '#5a5a5aa7',
                  },
                  '& .Mui-selected': {
                    color: '#000000bf',
                  },
                  '& .MuiTabs-indicator': {
                    backgroundColor: '#000000ff',
                  },
                }}
              >
                <Tab 
                  icon={<VpnKey />} 
                  iconPosition="start" 
                  label="Generate Reset Link" 
                />
                <Tab 
                  icon={<LockReset />} 
                  iconPosition="start" 
                  label="Auto Generate Password" 
                />
                <Tab 
                  icon={<Edit />} 
                  iconPosition="start" 
                  label="Manual Password Change" 
                />
              </Tabs>

              {/* Tab 1: Generate Reset Link */}
              <TabPanel value={tabValue} index={0}>
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <VpnKey sx={{ fontSize: 60, color: '#ff9800', mb: 2 }} />
                  <Typography variant="h6" sx={{ mb: 2, color: '#5a5a5a' }}>
                    Generate Password Reset Link
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 4, color: '#666' }}>
                    This will generate a secure reset link and send it to the user's registered email address.
                    The user can use this link to set a new password.
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={generateResetLink}
                    sx={{
                      backgroundColor: '#ff9800',
                      color: 'white',
                      borderRadius: '30px',
                      padding: '0.8rem 2rem',
                      fontWeight: '500',
                      fontSize: '1rem',
                      '&:hover': {
                        backgroundColor: '#f57c00',
                      },
                    }}
                  >
                    Generate & Send Reset Link
                  </Button>
                </Box>
              </TabPanel>

              {/* Tab 2: Auto Generate Password */}
              <TabPanel value={tabValue} index={1}>
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <LockReset sx={{ fontSize: 60, color: '#ff9800', mb: 2 }} />
                  <Typography variant="h6" sx={{ mb: 2, color: '#5a5a5a' }}>
                    Auto Generate Secure Password
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 4, color: '#666' }}>
                    System will generate a strong random password and send it to the user's email.
                    The user will be required to change this password on first login.
                  </Typography>
                  
                  <Button
                    variant="contained"
                    onClick={generateAutoPassword}
                    sx={{
                      backgroundColor: '#ff9800',
                      color: 'white',
                      borderRadius: '30px',
                      padding: '0.8rem 2rem',
                      fontWeight: '500',
                      fontSize: '1rem',
                      mb: 3,
                      '&:hover': {
                        backgroundColor: '#f57c00',
                      },
                    }}
                  >
                    Generate Password & Reset Link
                  </Button>

                  {autoPassword && (
                    <Box sx={{ mt: 3, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                      <Typography variant="subtitle1" sx={{ mb: 1, color: '#5a5a5a' }}>
                        Generated Password:
                      </Typography>
                      <TextField
                        value={autoPassword}
                        fullWidth
                        InputProps={{
                          readOnly: true,
                        }}
                        variant="outlined"
                        size="small"
                      />
                      <Typography variant="caption" sx={{ color: '#666', mt: 1, display: 'block' }}>
                        This password has been sent to the user's email address.
                      </Typography>
                    </Box>
                  )}
                </Box>
              </TabPanel>

              {/* Tab 3: Manual Password Change */}
              <TabPanel value={tabValue} index={2}>
                <Box sx={{ maxWidth: 500, mx: 'auto', py: 2 }}>
                  <Edit sx={{ fontSize: 60, color: '#ff9800', mb: 2, display: 'block', mx: 'auto' }} />
                  <Typography variant="h6" sx={{ mb: 3, color: '#5a5a5aff', textAlign: 'center' }}>
                    Manual Password Change
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField
                      fullWidth
                      label="New Password"
                      type="password"
                      value={manualPassword.password}
                      onChange={(e) => handleManualPasswordChange('password', e.target.value)}
                      variant="outlined"
                      helperText="Password must be at least 8 characters long"
                    />
                    
                    <TextField
                      fullWidth
                      label="Confirm New Password"
                      type="password"
                      value={manualPassword.confirmPassword}
                      onChange={(e) => handleManualPasswordChange('confirmPassword', e.target.value)}
                      variant="outlined"
                      error={manualPassword.password !== manualPassword.confirmPassword && manualPassword.confirmPassword !== ""}
                      helperText={
                        manualPassword.password !== manualPassword.confirmPassword && manualPassword.confirmPassword !== "" 
                          ? "Passwords do not match" 
                          : ""
                      }
                    />

                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-start', mt: 2 }}>
                      <Button
                        variant="contained"
                        onClick={handleUpdatePassword}
                        sx={{
                          backgroundColor: '#ff9800',
                          color: 'white',
                          borderRadius: '30px',
                          fontSize: '1rem',
                          padding: '0.75rem 1.8rem',
                          fontWeight: '500',
                          '&:hover': {
                            backgroundColor: '#f57c00',
                          },
                        }}
                      >
                        UPDATE
                      </Button>
                      <Button
  variant="outlined"
  onClick={handleCancel}
  sx={{
    backgroundColor: '#f5f5f5',
    color: '#333',
    border: '1px solid #ccc',
    fontWeight: 500,
    fontSize: '1rem',
    lineHeight: 1.2,
    padding: '0.5rem 1.8rem',
    borderRadius: '30px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    textTransform: 'none',
    transition: 'all 0.25s ease-in-out',
    '&:hover': {
      backgroundColor: '#e0e0e0',
      border: '1px solid #999',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
    },
  }}
>
  CANCEL
</Button>
                    </Box>
                  </Box>
                </Box>
              </TabPanel>
            </Paper>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}