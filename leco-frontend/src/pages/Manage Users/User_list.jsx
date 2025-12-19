import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import FilterField from "../../components/FilterField/FilterField";
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
import ButtonWithIcon from "../../components/Buttons/ButtonWithIcon";
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import {
  Box,
  Typography,
  Paper,
   Stepper,
  Step,
  StepLabel,
  StepContent,
  StepConnector,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Toolbar,
  Divider,
  Button,
  ClickAwayListener,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import {
  Download,
  Visibility,
  Edit,
  LockReset,
  PersonOff,
  Delete,
  ArrowLeftRounded,
  Close,
  Warning,
} from "@mui/icons-material";
import styled from '@emotion/styled';

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock data for users
const mockUsers = [
  {
    id: 1,
    reNumber: "RE001",
    userName: "john_doe",
    userCategory: "web",
    userType: "admin",
    mobile: "+94 77 123 4567",
    nic: "901234567V",
    status: "active",
    email: "john.doe@example.com",
    branch: "Colombo",
  },
  {
    id: 2,
    reNumber: "RE002",
    userName: "jane_smith",
    userCategory: "mobile",
    userType: "manager",
    mobile: "+94 76 234 5678",
    nic: "902345678V",
    status: "active",
    email: "jane.smith@example.com",
    branch: "Kandy",
  },
  {
    id: 3,
    reNumber: "RE003",
    userName: "bob_wilson",
    userCategory: "web",
    userType: "developer",
    mobile: "+94 75 345 6789",
    nic: "903456789V",
    status: "inactive",
    email: "bob.wilson@example.com",
    branch: "Galle",
  },
  {
    id: 4,
    reNumber: "RE004",
    userName: "alice_brown",
    userCategory: "mobile",
    userType: "designer",
    mobile: "+94 74 456 7890",
    nic: "904567890V",
    status: "active",
    email: "alice.brown@example.com",
    branch: "Colombo",
  },
  {
    id: 5,
    reNumber: "RE005",
    userName: "charlie_davis",
    userCategory: "web",
    userType: "viewer",
    mobile: "+94 73 567 8901",
    nic: "905678901V",
    status: "active",
    email: "charlie.davis@example.com",
    branch: "Jaffna",
  },
];

const userCategories = [
  { value: "all", label: "All Categories" },
  { value: "web", label: "Web User" },
  { value: "mobile", label: "Mobile User" },
];

const userRoleTypes = [
  { value: "all", label: "All Roles" },
  { value: "admin", label: "Administrator" },
  { value: "manager", label: "Project Manager" },
  { value: "developer", label: "Developer" },
  { value: "designer", label: "Designer" },
  { value: "viewer", label: "Viewer" },
];

// Styled components for the custom dropdown
const PopupContainer = styled(Paper)`
  position: absolute;
  z-index: 1300;
  padding: 12px 8px;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border: 1px solid #e0e0e0;
  background: white;
  max-height: none;
  overflow: hidden;
  box-sizing: border-box;
`;

const OptionsContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

const OptionItem = styled(Box)`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  box-sizing: border-box;
  
  &:hover {
    background-color: #f5f5f5;
  }
`;

// Custom Action Dropdown Component for UserList
const UserActionDropdown = ({ open, onClose, anchorEl, onAction, rowData }) => {
  const popupRef = useRef(null);

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    const popupWidth = 220;
    
    return {
      top: rect.bottom + window.scrollY + 4,
      left: rect.right + window.scrollX - popupWidth,
      width: popupWidth
    };
  };

  const handleAction = (action, rowData) => {
    console.log(`Action: ${action}`, rowData);
    if (onAction) {
      onAction(action, rowData);
    }
    onClose();
  };

  if (!open) return null;

  const position = getPopupPosition();

  return (
    <ClickAwayListener onClickAway={onClose}>
      <PopupContainer
        ref={popupRef}
        style={{
          top: position.top,
          left: position.left,
          width: position.width,
          minWidth: position.width,
        }}
      >
        <OptionsContainer>
          {/* View Option */}
          <OptionItem onClick={() => handleAction('view', rowData)}>
            <Visibility sx={{ color: '#1976d2', fontSize: 20, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.875rem' }}>
              View
            </Typography>
          </OptionItem>
          
          {/* Edit Option */}
          <OptionItem onClick={() => handleAction('edit', rowData)}>
            <Edit sx={{ color: '#2e7d32', fontSize: 20, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.875rem' }}>
              Edit
            </Typography>
          </OptionItem>
          
          {/* Reset Password Option */}
          <OptionItem onClick={() => handleAction('resetPassword', rowData)}>
            <LockReset sx={{ color: '#ed6c02', fontSize: 20, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.875rem' }}>
              Reset Password
            </Typography>
          </OptionItem>
          
          {/* Deactivate User Option */}
          <OptionItem onClick={() => handleAction('deactivate', rowData)}>
            <PersonOff sx={{ color: '#d32f2f', fontSize: 20, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.875rem' }}>
              Deactivate User
            </Typography>
          </OptionItem>

          {/* Divider before delete */}
          <Divider sx={{ my: 1 }} />

          {/* Delete Option */}
          <OptionItem 
            onClick={() => handleAction('delete', rowData)}
            sx={{ 
              '&:hover': {
                backgroundColor: '#ffebee',
              }
            }}
          >
            <Delete sx={{ color: '#d32f2f', fontSize: 20, marginRight: 2 }} />
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: 'medium', 
                fontSize: '0.875rem',
                color: '#d32f2f'
              }}
            >
              Delete
            </Typography>
          </OptionItem>
        </OptionsContainer>
      </PopupContainer>
    </ClickAwayListener>
  );
};

// Deactivate User Dialog Component
const DeactivateUserDialog = ({ open, onClose, user, onConfirm }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 2,
        borderBottom: '1px solid #e0e0e0',
        pb: 2
      }}>
        <Warning sx={{ color: '#ed6c02', fontSize: 28 }} />
        <Box>
          <Typography  sx={{ fontWeight: '600', color: '#5a5a5a',fontSize: '1.25rem' }}>
            Deactivate User
          </Typography>
          {/* <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>
            Confirm user deactivation
          </Typography> */}
        </Box>
        <IconButton
          onClick={onClose}
          sx={{ 
            ml: 'auto',
            color: '#666'
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 4,mt:2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="body1" sx={{ color: '#5a5a5a' }}>
            Are you sure you want to deactivate this user?
          </Typography>
          
          {user && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fafafa',
                borderColor: '#e0e0e0'
              }}
            >
              {/* <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    User Name:
                  </Typography>
                  <Typography variant="body2">{user.userName}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    RE Number:
                  </Typography>
                  <Typography variant="body2">{user.reNumber}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    Email:
                  </Typography>
                  <Typography variant="body2">{user.email}</Typography>
                </Box>
              </Box> */}
            </Paper>
          )}

          <Typography variant="body2" sx={{ color: '#444444ff', fontStyle: 'italic' }}>
            This user deactive immediately. Once deactivate.It can no longer be used in any purpose.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={() => onConfirm(user)}
          variant="contained"
          startIcon={<PersonOff />}
          sx={{
            backgroundColor: '#ff9800',
            color: 'white',
            borderRadius: '30px',
            padding: '0.5rem 1.8rem',
            lineHeight: 1.5,
            fontWeight: '500',
            textTransform: 'none',
            fontSize: '1rem',
            '&:hover': {
              backgroundColor: '#e78b00ff',
            },
          }}
        >
          DEACTIVATE USER
        </Button>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            backgroundColor: '#f5f5f5',
            color: '#333',
            border: '1px solid #ccc',
            fontWeight: 500,
            fontSize: '1rem',
            lineHeight: 1.5,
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
      </DialogActions>
    </Dialog>
  );
};

// Delete User Dialog Component
const DeleteUserDialog = ({ open, onClose, user, onConfirm }) => {
  const steps = [
    {
      label: 'Related Area 1',
      description: [
        'User access permissions',
        'Assigned projects and tasks',
        'System role assignments',
        'Audit trail records'
      ],
    },
    {
      label: 'Related Area 2',
      description: [
        'Data ownership transfers',
        'Report generation access',
        'Team member assignments',
        'Notification subscriptions'
      ],
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
          width: '800px', // Specific dialog width
          maxWidth: '800px', // Ensure it doesn't exceed this width
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 2,
        borderBottom: '1px solid #e0e0e0',
        pb: 2
      }}>
        <Warning sx={{ color: '#d32f2f', fontSize: 28 }} />
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#5a5a5a' }}>
            Delete User
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{ 
            ml: 'auto',
            color: '#666'
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="body1" sx={{ color: '#5a5a5a', mt:2 }}>
            Are you sure you want to permanently delete this user account?
          </Typography>
          
          {user && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fff3e0',
                borderColor: '#ff9800'
              }}
            >
              
            </Paper>
          )}

          {/* Warning Text Above Stepper */}
          <Typography variant="body2" sx={{ 
            color: '#d32f2f', 
            fontStyle: 'italic',
            textAlign: 'justify'
          }}>
            This user will be deleted immediately. Once deleted, it can no longer be
            used in any purpose. Further, This modules are also related to the
            following other module also, so please read & confirm before deleting
            this.
          </Typography>

          {/* Material-UI Vertical Stepper */}
          <Paper 
            sx={{ 
              p: 3, 
              boxShadow:'none'
            }}
          >
           
            <Stepper 
              orientation="vertical"
              connector={
                <StepConnector 
                  sx={{
                    '& .MuiStepConnector-line': {
                      borderColor: '#d32f2f',
                      borderLeftWidth: 2,
                      minHeight: 20,
                    }
                  }}
                />
              }
            >
              {steps.map((step, index) => (
                <Step key={step.label} active={true}>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        color: '#d32f2f',
                        '&.Mui-active': {
                          color: '#d32f2f',
                        },
                        '&.Mui-completed': {
                          color: '#d32f2f',
                        },
                      }
                    }}
                    sx={{
                      '& .MuiStepLabel-label': {
                        fontWeight: 'bold',
                        color: '#5a5a5a',
                        fontSize: '1rem',
                      }
                    }}
                  >
                    {step.label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Paper>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={() => onConfirm(user)}
          variant="contained"
          startIcon={<Delete />}
          sx={{
            backgroundColor: '#d32f2f',
            color: 'white',
            borderRadius: '30px',
            padding: '0.5rem 1.8rem',
            fontWeight: '500',
            textTransform: 'none',
            lineHeight: 1.5,
            fontSize: '1rem',
            '&:hover': {
              backgroundColor: '#c62828',
            },
          }}
        >
          DELETE
        </Button>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            backgroundColor: '#f5f5f5',
            color: '#333',
            border: '1px solid #ccc',
            fontWeight: 500,
            fontSize: '1rem',
            lineHeight: 1.5,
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
      </DialogActions>
    </Dialog>
  );
};

export default function UserList() {
  const [open, setOpen] = useState(true);
  const [users, setUsers] = useState(mockUsers);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  const actionAnchorRefs = useRef({});
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    console.log("Back button clicked");
  };

  // Filter users based on search term and filters
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.reNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.nic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.mobile.includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" || 
      user.userCategory === selectedCategory;

    const matchesRole =
      selectedRole === "all" || 
      user.userType === selectedRole;

    return matchesSearch && matchesCategory && matchesRole;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleActionOpen = (event, user, index) => {
    event.stopPropagation();
    setSelectedRowIndex(index);
    setSelectedUser(user);
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
    setSelectedRowIndex(null);
    setSelectedUser(null);
  };

  const handleAction = (action) => {
    console.log(`${action} clicked for user:`, selectedUser);
    switch (action) {
      case "view":
        navigate("/viewuser");
        break;
      case "edit":
        navigate("/updateuser");
        break;
      case "resetPassword":
        navigate("/resetpassword");
        break;
      case "deactivate":
        setDeactivateDialogOpen(true);
        break;
      case "delete":
        setDeleteDialogOpen(true);
        break;
      default:
        break;
    }
    handleActionClose();
  };

  const handleDeactivateConfirm = (user) => {
    // Update user status to inactive
    setUsers(users.map(u => 
      u.id === user.id ? { ...u, status: "inactive" } : u
    ));
    setDeactivateDialogOpen(false);
    console.log('User deactivated:', user);
  };

  const handleDeleteConfirm = (user) => {
    // Remove user from the list
    setUsers(users.filter(u => u.id !== user.id));
    setDeleteDialogOpen(false);
    console.log('User deleted:', user);
  };

  const handleDownload = () => {
    console.log("Download user list");
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const getStatusColor = (status) => {
    return status === "active" ? "success" : "error";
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
          {/* User List Section */}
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
                  USER MANAGEMENT
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  Manage and monitor all system users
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

            {/* Filters and Actions Section */}
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                {/* Download Button */}
                <ButtonWithIcon 
                  name="DOWNLOAD" 
                  icon={<Download />} 
                  onClick={handleDownload}
                />

                {/* Filters and Search */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    flexWrap: "wrap",
                    flex: 1,
                    justifyContent: "flex-end",
                  }}
                >
                  {/* User Category Filter */}
                  <Box sx={{ minWidth: 150 }}>
                    <FilterField
                      label="User Category"
                      value={selectedCategory}
                      onChange={handleCategoryChange}
                      options={userCategories}
                      placeholder="Select user category"
                    />
                  </Box>

                  {/* User Role Type Filter */}
                  <Box sx={{ minWidth: 150 }}>
                    <FilterField 
                      label="User Role Type"
                      value={selectedRole}
                      onChange={handleRoleChange}
                      options={userRoleTypes}
                      placeholder="Select user role"
                    />
                  </Box>

                  {/* Search Field */}
                  <Box sx={{ minWidth: 200 }}>
                    <InputFieldWithIcon 
                      label="Search"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search users..."
                      iconName="search"
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* User Count */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: "bold",
                  color: "#FF8400"
                }}
              >
                Users ({filteredUsers.length})
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Users Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>RE Number</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>User Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      User Category
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>User Type</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Mobile</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>NIC</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((user, index) => (
                        <TableRow key={user.id} hover>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                              {user.reNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                {user.userName}
                              </Typography>
                              <Box sx={{ mt: 0.5 }}>
                                <Chip
                                  label={user.status === "active" ? "Active User" : "Inactive User"}
                                  size="small"
                                  color={getStatusColor(user.status)}
                                  variant="outlined"
                                />
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {userCategories.find(cat => cat.value === user.userCategory)?.label || user.userCategory}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {userRoleTypes.find(role => role.value === user.userType)?.label || user.userType}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{user.mobile}</Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{user.nic}</Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={user.status}
                              size="small"
                              color={getStatusColor(user.status)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              ref={el => actionAnchorRefs.current[index] = el}
                              variant="outlined"
                              endIcon={<ArrowDropDownOutlinedIcon />}
                              onClick={(e) => handleActionOpen(e, user, index)}
                              sx={{
                                color: '#838383',
                                borderColor: '#D6D9DE',
                                backgroundColor: '#FAFBFC',
                                textTransform: 'none',
                                fontWeight: 'medium',
                                fontSize: '0.875rem',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                minWidth: 'auto',
                                '&:hover': {
                                  backgroundColor: '#f0f0f0',
                                  borderColor: '#D6D9DE'
                                }
                              }}
                            >
                              ACTIONS
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                        <Typography variant="body2" color="textSecondary">
                          No users found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination */}
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredUsers.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ mt: 2 }}
            />
          </Paper>
        </Paper>

        {/* Custom Action Dropdown for UserList */}
        {actionPopupOpen && selectedRowIndex !== null && (
          <UserActionDropdown
            open={actionPopupOpen}
            onClose={handleActionClose}
            anchorEl={actionAnchorRefs.current[selectedRowIndex]}
            onAction={handleAction}
            rowData={selectedUser}
          />
        )}

        {/* Deactivate User Dialog */}
        <DeactivateUserDialog
          open={deactivateDialogOpen}
          onClose={() => setDeactivateDialogOpen(false)}
          user={selectedUser}
          onConfirm={handleDeactivateConfirm}
        />

        {/* Delete User Dialog */}
        <DeleteUserDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          user={selectedUser}
          onConfirm={handleDeleteConfirm}
        />
      </Box>
    </Box>
  );
}