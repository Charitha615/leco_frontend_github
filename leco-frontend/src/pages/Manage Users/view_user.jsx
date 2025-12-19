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
  Switch,
  Grid,
  Chip,
  Collapse,
  IconButton,
} from "@mui/material";
import {
  ArrowLeftRounded,
  Person,
  Email,
  Phone,
  Business,
  LocationCity,
  Lock,
  ExpandMore,
  ExpandLess,
  Edit,
  Delete,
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
  mobileNumbers: ["+94 77 123 4567", "+94 76 987 6543"],
  department: "IT Department",
  address: "123 Main Street, Colombo 05",
  employeeId: "EMP001",
  branch: "colombo",
  cscArea: "colombo",
  userCategory: "web",
  userRole: "admin",
  nic: "901234567V",
  gender: "male",
  status: "active",
  joinDate: "2024-01-15",
  userType: "Branch Engineer",
  branchLocation: "Nugegoda",
};

const branches = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const cscAreas = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const userRoles = [
  { value: "admin", label: "Administrator" },
  { value: "manager", label: "Project Manager" },
  { value: "developer", label: "Developer" },
  { value: "designer", label: "Designer" },
  { value: "viewer", label: "Viewer" },
];

const userCategories = [
  { value: "web", label: "Web User" },
  { value: "mobile", label: "Mobile User" },
];

export default function View_user() {
  const [open, setOpen] = useState(true);
  const [generalInfoExpanded, setGeneralInfoExpanded] = useState(true);
  const [permissionExpanded, setPermissionExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(mockUserData);
  const [mobileNumbers, setMobileNumbers] = useState(mockUserData.mobileNumbers);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDrawer = () => setOpen(!open);
  const toggleGeneralInfo = () => setGeneralInfoExpanded(!generalInfoExpanded);

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleUpdate = () => {
    setIsEditing(false);
    // Here you would typically make an API call to update the user data
    console.log("Updated user data:", userData);
  };

  const handleInputChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMobileNumberChange = (index, value) => {
    const updatedNumbers = [...mobileNumbers];
    updatedNumbers[index] = value;
    setMobileNumbers(updatedNumbers);
  };

  const addMobileNumber = () => {
    setMobileNumbers(prev => [...prev, ""]);
  };

  const removeMobileNumber = (index) => {
    setMobileNumbers(prev => prev.filter((_, i) => i !== index));
  };

  const getStatusColor = (status) => {
    return status === "active" ? "success" : "error";
  };

  const getBranchLabel = (value) => {
    return branches.find(branch => branch.value === value)?.label || value;
  };

  const getCscAreaLabel = (value) => {
    return cscAreas.find(area => area.value === value)?.label || value;
  };

  const getUserRoleLabel = (value) => {
    return userRoles.find(role => role.value === value)?.label || value;
  };

  const getUserCategoryLabel = (value) => {
    return userCategories.find(cat => cat.value === value)?.label || value;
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
          {/* View User Section */}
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
                  USER DETAILS
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  {isEditing ? "Edit user information" : "View and manage user information"}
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
                        Mobile: {userData.phone}
                      </Typography>
                    </Box>
                    <Chip
                      label={userData.userType}
                      sx={{
                        backgroundColor: "#e8f5e8",
                        color: "#2e7d32",
                        border: "1px solid #4caf50",
                        fontWeight: "bold",
                        marginTop: 1,
                      }}
                      size="small"
                    />
                  </Box>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {!isEditing ? (
                    <>
                      <IconButton
                        onClick={handleEdit}
                        sx={{
                          backgroundColor: '#e8f5e8',
                          border: '1px solid #4caf50',
                          '&:hover': {
                            backgroundColor: '#c8e6c9',
                          },
                        }}
                      >
                        <Edit sx={{ color: '#2e7d32', fontSize: 20 }} />
                      </IconButton>
                      <IconButton
                        sx={{
                          backgroundColor: '#ffebee',
                          border: '1px solid #d32f2f',
                          '&:hover': {
                            backgroundColor: '#ffcdd2',
                          },
                        }}
                      >
                        <Delete sx={{ color: '#d32f2f', fontSize: 20 }} />
                      </IconButton>
                    </>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={handleUpdate}
                      sx={{
                        backgroundColor: '#ff9800',
                        color: 'white',
                        borderRadius: '20px',
                        padding: '0.5rem 1.8rem',
                        fontWeight: 'bold',
                        '&:hover': {
                          backgroundColor: '#f57c00',
                        },
                      }}
                    >
                      UPDATE
                    </Button>
                  )}
                </Box>
              </Box>
            </Paper>

            <Divider sx={{ mb: 3 }} />

            {/* General Information Section - Collapsible */}
            <Paper
              elevation={1}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {/* Section Header */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2,
                  backgroundColor: "#ffc8a32d",
                  cursor: "pointer",
                  borderLeft: "4px solid #ff9800",
                }}
                onClick={toggleGeneralInfo}
              >
                <Typography variant="h6" sx={{ color: "#5a5a5a" }}>
                  General Information
                </Typography>
                {generalInfoExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>

              {/* Collapsible Content */}
              <Collapse in={generalInfoExpanded}>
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
                      {/* Full Name */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          value={userData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* User Name */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="User Name"
                          value={userData.userName}
                          onChange={(e) => handleInputChange('userName', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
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
                      {/* Email */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Email"
                          value={userData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* NIC */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="NIC"
                          value={userData.nic}
                          onChange={(e) => handleInputChange('nic', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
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
                      {/* Gender */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Gender"
                          value={userData.gender === 'male' ? 'Male' : userData.gender === 'female' ? 'Female' : 'Other'}
                          onChange={(e) => handleInputChange('gender', e.target.value.toLowerCase())}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* Employee ID */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Employee ID"
                          value={userData.employeeId}
                          onChange={(e) => handleInputChange('employeeId', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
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
                      {/* Department */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Department"
                          value={userData.department}
                          onChange={(e) => handleInputChange('department', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* Address */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Address"
                          value={userData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                          multiline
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
                      {/* Branch */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="Branch"
                          value={getBranchLabel(userData.branch)}
                          onChange={(e) => handleInputChange('branch', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* CSC Area */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="CSC Area"
                          value={getCscAreaLabel(userData.cscArea)}
                          onChange={(e) => handleInputChange('cscArea', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>
                    </Box>

                    {/* Row 6 */}
                    <Box sx={{ 
                      display: 'flex', 
                      gap: 3,
                      flexWrap: 'wrap'
                    }}>
                      {/* User Category */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="User Category"
                          value={getUserCategoryLabel(userData.userCategory)}
                          onChange={(e) => handleInputChange('userCategory', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>

                      {/* User Role */}
                      <Box sx={{ 
                        flex: '1 1 calc(50% - 12px)',
                        minWidth: '300px'
                      }}>
                        <TextField
                          fullWidth
                          label="User Role"
                          value={getUserRoleLabel(userData.userRole)}
                          onChange={(e) => handleInputChange('userRole', e.target.value)}
                          InputProps={{
                            readOnly: !isEditing,
                          }}
                          variant="outlined"
                        />
                      </Box>
                    </Box>

                    {/* Phone Numbers - Full Width */}
                    <Box sx={{ width: '100%' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ color: "#5a5a5a" }}>
                          Phone Numbers
                        </Typography>
                        {isEditing && (
                          <Button 
                            onClick={addMobileNumber}
                            variant="outlined" 
                            size="small"
                            startIcon={<Phone />}
                          >
                            Add Number
                          </Button>
                        )}
                      </Box>
                      <Box sx={{ display: "flex", flexDirection: 'column', gap: 1 }}>
                        {mobileNumbers.map((phone, index) => (
                          <Box key={index} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            <TextField
                              value={phone}
                              onChange={(e) => handleMobileNumberChange(index, e.target.value)}
                              InputProps={{
                                readOnly: !isEditing,
                                startAdornment: <Phone sx={{ color: "action.active", mr: 1, fontSize: 20 }} />,
                              }}
                              variant="outlined"
                              size="small"
                              sx={{ flex: 1 }}
                            />
                            {isEditing && mobileNumbers.length > 1 && (
                              <IconButton 
                                onClick={() => removeMobileNumber(index)}
                                size="small"
                                sx={{ color: '#d32f2f' }}
                              >
                                <Delete />
                              </IconButton>
                            )}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Collapse>
            </Paper>

            {/* User Permission Section - Collapsible */}
            <Paper
              elevation={1}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                mt: 3,
              }}
            >
              {/* Section Header */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2,
                  backgroundColor: "#ffc8a32d",
                  cursor: "pointer",
                  borderLeft: "4px solid #ff9800",
                }}
                onClick={() => setPermissionExpanded(!permissionExpanded)}
              >
                <Typography variant="h6" sx={{ color: "#5a5a5a" }}>
                  User Permissions
                </Typography>
                {permissionExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>

              {/* Collapsible Content */}
              <Collapse in={permissionExpanded}>
                <Box sx={{ p: 3 }}>
                  {/* Permission Table Header */}
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 2,
                    mb: 2,
                    p: 2,
                    backgroundColor: '#f5f5f5',
                    borderRadius: 1
                  }}>
                    <Box sx={{ flex: 3, fontWeight: 'bold', color: '#5a5a5a' }}>
                      Module
                    </Box>
                    <Box sx={{ flex: 1, fontWeight: 'bold', color: '#5a5a5a', textAlign: 'center' }}>
                      Read
                    </Box>
                    <Box sx={{ flex: 1, fontWeight: 'bold', color: '#5a5a5a', textAlign: 'center' }}>
                      Write
                    </Box>
                    <Box sx={{ flex: 1, fontWeight: 'bold', color: '#5a5a5a', textAlign: 'center' }}>
                      Delete
                    </Box>
                  </Box>

                  {/* Permission Rows */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* Dashboard Row */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Box sx={{ flex: 3, color: '#5a5a5a' }}>
                        Dashboard
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                    </Box>

                    {/* User Management Row */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Box sx={{ flex: 3, color: '#5a5a5a' }}>
                        User Management
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                    </Box>

                    {/* Reports Row */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Box sx={{ flex: 3, color: '#5a5a5a' }}>
                        Reports
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                    </Box>

                    {/* Settings Row */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Box sx={{ flex: 3, color: '#5a5a5a' }}>
                        Settings
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                    </Box>

                    {/* Analytics Row */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                      <Box sx={{ flex: 3, color: '#5a5a5a' }}>
                        Analytics
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={true} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Switch checked={false} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#ff9800' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ff9800' } }} readOnly />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Collapse>
            </Paper>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}