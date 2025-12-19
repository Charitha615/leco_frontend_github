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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Avatar,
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
  Edit,
  Delete,
  ArrowLeftRounded,
  Close,
  Warning,
} from "@mui/icons-material";
import styled from '@emotion/styled';

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock data for user roles
const mockUserRoles = [
  {
    id: 1,
    roleName: "Marketing Team",
    description: "User role for marketing department",
    userCategory: "web",
    roleType: "marketing",
    createdDate: "2024-01-15",
    location: "Galle-01",
    avatarColor: "#1976d2",
  },
  {
    id: 2,
    roleName: "Developers",
    description: "All development team members",
    userCategory: "web",
    roleType: "development",
    createdDate: "2024-01-10",
    location: "Colombo-02",
    avatarColor: "#2e7d32",
  },
  {
    id: 3,
    roleName: "Mobile Users",
    description: "Mobile app user group",
    userCategory: "mobile",
    roleType: "end_user",
    createdDate: "2024-01-20",
    location: "Kandy-03",
    avatarColor: "#ed6c02",
  },
  {
    id: 4,
    roleName: "Administrators",
    description: "System administrators role",
    userCategory: "web",
    roleType: "admin",
    createdDate: "2024-01-05",
    location: "Jaffna-04",
    avatarColor: "#d32f2f",
  },
  {
    id: 5,
    roleName: "Support Team",
    description: "Customer support representatives",
    userCategory: "web",
    roleType: "support",
    createdDate: "2024-01-18",
    location: "Galle-02",
    avatarColor: "#9c27b0",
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
  { value: "marketing", label: "Marketing" },
  { value: "development", label: "Development" },
  { value: "support", label: "Support" },
  { value: "end_user", label: "End User" },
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

// Custom Action Dropdown Component for UserRole
const UserRoleActionDropdown = ({ open, onClose, anchorEl, onAction, rowData }) => {
  const popupRef = useRef(null);

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    const popupWidth = 180;
    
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
          {/* Edit Option */}
          <OptionItem onClick={() => handleAction('edit', rowData)}>
            <Edit sx={{ color: '#2e7d32', fontSize: 20, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.875rem' }}>
              Edit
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

// Delete User Role Dialog Component
const DeleteUserRoleDialog = ({ open, onClose, userRole, onConfirm }) => {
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
        <Warning sx={{ color: '#d32f2f', fontSize: 28 }} />
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#5a5a5a' }}>
            Delete User Role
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
          <Typography variant="body1" sx={{ color: '#5a5a5a', mt: 2 }}>
            Are you sure you want to permanently delete this user role?
          </Typography>
          
          {userRole && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fff3e0',
                borderColor: '#ff9800'
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    Role Name:
                  </Typography>
                  <Typography variant="body2">{userRole.roleName}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    Description:
                  </Typography>
                  <Typography variant="body2">{userRole.description}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 100 }}>
                    Location:
                  </Typography>
                  <Typography variant="body2">{userRole.location}</Typography>
                </Box>
              </Box>
            </Paper>
          )}

          <Typography variant="body2" sx={{ 
            color: '#d32f2f', 
            fontStyle: 'italic',
            textAlign: 'justify'
          }}>
            This user role will be deleted immediately. Once deleted, it can no longer be
            used for any purpose. All user associations with this role will be removed.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={() => onConfirm(userRole)}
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

function UserRole_list() {
  const [open, setOpen] = useState(true);
  const [userRoles, setUserRoles] = useState(mockUserRoles);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [selectedUserRole, setSelectedUserRole] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  const actionAnchorRefs = useRef({});
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    console.log("Back button clicked");
  };

  // Filter user roles based on search term and filters
  const filteredUserRoles = userRoles.filter((role) => {
    const matchesSearch =
      role.roleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || 
      role.userCategory === selectedCategory;

    const matchesRole =
      selectedRole === "all" || 
      role.roleType === selectedRole;

    return matchesSearch && matchesCategory && matchesRole;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleActionOpen = (event, userRole, index) => {
    event.stopPropagation();
    setSelectedRowIndex(index);
    setSelectedUserRole(userRole);
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
    setSelectedRowIndex(null);
    setSelectedUserRole(null);
  };

  const handleAction = (action) => {
    console.log(`${action} clicked for user role:`, selectedUserRole);
    switch (action) {
      case "edit":
        navigate("/edituserrole");
        break;
      case "delete":
        setDeleteDialogOpen(true);
        break;
      default:
        break;
    }
    handleActionClose();
  };

  const handleDeleteConfirm = (userRole) => {
    // Remove user role from the list
    setUserRoles(userRoles.filter(role => role.id !== userRole.id));
    setDeleteDialogOpen(false);
    console.log('User role deleted:', userRole);
  };

  const handleDownload = () => {
    console.log("Download user roles");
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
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
          {/* User Roles Section */}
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
                  USER ROLE LIST
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  Manage and organize user roles and permissions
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
                      label="Role Type"
                      value={selectedRole}
                      onChange={handleRoleChange}
                      options={userRoleTypes}
                      placeholder="Select role type"
                    />
                  </Box>

                  {/* Search Field */}
                  <Box sx={{ minWidth: 200 }}>
                    <InputFieldWithIcon 
                      label="Search"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search roles..."
                      iconName="search"
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* User Roles Count */}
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
                User Roles ({filteredUserRoles.length})
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* User Roles Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>User Category</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Role Type</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Created Date</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUserRoles.length > 0 ? (
                    filteredUserRoles
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((role, index) => (
                        <TableRow key={role.id} hover>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                              {userCategories.find(cat => cat.value === role.userCategory)?.label || role.userCategory}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Avatar 
                                sx={{ 
                                  bgcolor: role.avatarColor, 
                                  width: 40, 
                                  height: 40,
                                  fontSize: '0.875rem',
                                  fontWeight: 'bold'
                                }}
                              >
                                {getInitials(role.roleName)}
                              </Avatar>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                  {role.roleName}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                                  <Divider orientation="vertical" flexItem sx={{ height: 12, backgroundColor: '#e0e0e0' }} />
                                  <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem' }}>
                                    {role.location}
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {formatDate(role.createdDate)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {role.description}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Button
                              ref={el => actionAnchorRefs.current[index] = el}
                              variant="outlined"
                              endIcon={<ArrowDropDownOutlinedIcon />}
                              onClick={(e) => handleActionOpen(e, role, index)}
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
                      <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                        <Typography variant="body2" color="textSecondary">
                          No user roles found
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
              count={filteredUserRoles.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ mt: 2 }}
            />
          </Paper>
        </Paper>

        {/* Custom Action Dropdown for UserRoles */}
        {actionPopupOpen && selectedRowIndex !== null && (
          <UserRoleActionDropdown
            open={actionPopupOpen}
            onClose={handleActionClose}
            anchorEl={actionAnchorRefs.current[selectedRowIndex]}
            onAction={handleAction}
            rowData={selectedUserRole}
          />
        )}

        {/* Delete User Role Dialog */}
        <DeleteUserRoleDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          userRole={selectedUserRole}
          onConfirm={handleDeleteConfirm}
        />
      </Box>
    </Box>
  );
}

export default UserRole_list;