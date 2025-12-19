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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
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
  Visibility,
} from "@mui/icons-material";

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock project data
const mockProjectData = {
  id: 1,
  projectName: "E-Commerce Platform Development",
  branch: "colombo",
  status: "completed",
  createdUser: {
    name: "John Doe",
    avatar: "JD"
  },
  projectCreatedDate: "2024-01-15",
  projectClosingDate: "2024-06-30",
  description: "Development of a comprehensive e-commerce platform with mobile app integration",
  budget: "LKR 5,000,000",
  progress: 100,
};

// Mock related customers data
const mockCustomers = [
  {
    id: 1,
    reNumber: "RE001",
    customerName: "Alice Johnson",
    status: "active",
    meterNo: "MTR001234",
    customerType: "residential",
    mobile: "+94 77 123 4567",
    nic: "901234567V",
    connectionType: "single-phase",
    supplyAddress: "123 Main Street, Colombo 05",
  },
  {
    id: 2,
    reNumber: "RE002",
    customerName: "Bob Smith",
    status: "inactive",
    meterNo: "MTR001235",
    customerType: "commercial",
    mobile: "+94 76 234 5678",
    nic: "902345678V",
    connectionType: "three-phase",
    supplyAddress: "456 Galle Road, Colombo 03",
  },
  {
    id: 3,
    reNumber: "RE003",
    customerName: "Carol Davis",
    status: "active",
    meterNo: "MTR001236",
    customerType: "industrial",
    mobile: "+94 75 345 6789",
    nic: "903456789V",
    connectionType: "three-phase",
    supplyAddress: "789 Kandy Road, Kadawatha",
  },
  {
    id: 4,
    reNumber: "RE004",
    customerName: "David Wilson",
    status: "active",
    meterNo: "MTR001237",
    customerType: "residential",
    mobile: "+94 74 456 7890",
    nic: "904567890V",
    connectionType: "single-phase",
    supplyAddress: "321 Negombo Road, Wattala",
  },
];

// Mock related drafts data
const mockDrafts = [
  {
    id: 1,
    draftName: "ECP-Architecture-v1",
    createdUser: {
      name: "John Doe",
      avatar: "JD"
    },
    createdDate: "2024-01-20",
    editUser: {
      name: "Jane Smith",
      avatar: "JS"
    },
    status: "approved",
  },
  {
    id: 2,
    draftName: "ECP-UI-Design-v2",
    createdUser: {
      name: "Jane Smith",
      avatar: "JS"
    },
    createdDate: "2024-02-15",
    editUser: {
      name: "Bob Wilson",
      avatar: "BW"
    },
    status: "in-review",
  },
  {
    id: 3,
    draftName: "ECP-Backend-API-v3",
    createdUser: {
      name: "Bob Wilson",
      avatar: "BW"
    },
    createdDate: "2024-03-10",
    editUser: {
      name: "Alice Brown",
      avatar: "AB"
    },
    status: "draft",
  },
];

const branches = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const customerTypes = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

const connectionTypes = [
  { value: "single-phase", label: "Single Phase" },
  { value: "three-phase", label: "Three Phase" },
];

const draftStatuses = [
  { value: "draft", label: "Draft" },
  { value: "in-review", label: "In Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function ViewProject() {
  const [open, setOpen] = useState(true);
  const [generalInfoExpanded, setGeneralInfoExpanded] = useState(true);
  const [customersExpanded, setCustomersExpanded] = useState(true);
  const [draftsExpanded, setDraftsExpanded] = useState(true);
  const [projectData, setProjectData] = useState(mockProjectData);
  const [customers, setCustomers] = useState(mockCustomers);
  const [drafts, setDrafts] = useState(mockDrafts);
  const [customerPage, setCustomerPage] = useState(0);
  const [customerRowsPerPage, setCustomerRowsPerPage] = useState(5);
  const [draftPage, setDraftPage] = useState(0);
  const [draftRowsPerPage, setDraftRowsPerPage] = useState(5);
  
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    navigate(-1);
  };

  const getBranchLabel = (value) => {
    return branches.find(branch => branch.value === value)?.label || value;
  };

  const getCustomerTypeLabel = (value) => {
    return customerTypes.find(type => type.value === value)?.label || value;
  };

  const getConnectionTypeLabel = (value) => {
    return connectionTypes.find(type => type.value === value)?.label || value;
  };

  const getDraftStatusLabel = (value) => {
    return draftStatuses.find(status => status.value === value)?.label || value;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "approved":
      case "completed":
        return "success";
      case "inactive":
      case "rejected":
        return "error";
      case "in-review":
        return "warning";
      case "draft":
        return "default";
      default:
        return "default";
    }
  };

  const getInitials = (fullName) => {
    return fullName.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleCustomerChangePage = (event, newPage) => {
    setCustomerPage(newPage);
  };

  const handleCustomerChangeRowsPerPage = (event) => {
    setCustomerRowsPerPage(parseInt(event.target.value, 10));
    setCustomerPage(0);
  };

  const handleDraftChangePage = (event, newPage) => {
    setDraftPage(newPage);
  };

  const handleDraftChangeRowsPerPage = (event) => {
    setDraftRowsPerPage(parseInt(event.target.value, 10));
    setDraftPage(0);
  };

  const handleViewDraft = (draft) => {
    console.log("View draft:", draft);
    // Navigate to draft view page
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
          {/* View Project Section */}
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
              {/* Left Side - Title Only */}
              <Box>
                <Typography 
                  sx={{
                    fontWeight: 550,
                    fontSize: "1.2rem",
                    color: "#5a5a5a",
                    letterSpacing: "0.2px",
                    lineHeight: 1.2,
                  }}
                >
                  PROJECT DETAILS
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

            {/* Project Header - Simplified */}
      <Paper
  elevation={0}
  sx={{
    p: 3,
    mb: 3,
    borderRadius: 2,
    backgroundColor: "#ffffffff",
  }}
>
  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
    {/* Project Name */}
    <Box>
      <Typography 
        variant="body1" 
        sx={{ 
          fontWeight: "bold", 
          color: "#5a5a5a",
          fontSize: "1.1rem",
          mb: 1
        }}
      >
        Project Name: {projectData.projectName}
      </Typography>
    </Box>

    {/* Branch and Status one after another */}
    <Box>
      <Typography 
        variant="body1" 
        sx={{ 
          color: "#5a5a5a",
          fontSize: "1rem",
          fontWeight: "medium",
          mb: 1
        }}
      >
        Branch: {getBranchLabel(projectData.branch)}
      </Typography>
      
      <Chip
        label={projectData.status.charAt(0).toUpperCase() + projectData.status.slice(1)}
        color={getStatusColor(projectData.status)}
        sx={{ 
          fontWeight: "bold",
          fontSize: "0.875rem",
          height: "24px"
        }}
        size="small"
      />
    </Box>
  </Box>
</Paper>
            {/* Related Customers Section - Collapsible */}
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
                onClick={() => setCustomersExpanded(!customersExpanded)}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="h6" sx={{ color: "#5a5a5a" }}>
                    Related Customers
                  </Typography>
                  <Chip 
                    label={`${customers.length} Customers`} 
                    size="small" 
                    sx={{ backgroundColor: "#ff9800", color: "white" }}
                  />
                </Box>
                {customersExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>

              {/* Collapsible Content */}
              <Collapse in={customersExpanded}>
                <Box sx={{ p: 3 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                          <TableCell sx={{ fontWeight: "bold" }}>RE Number</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Customer Name</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Meter No</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Customer Type</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Mobile</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>NIC</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Connection Type</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Supply Address</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {customers.length > 0 ? (
                          customers
                            .slice(customerPage * customerRowsPerPage, customerPage * customerRowsPerPage + customerRowsPerPage)
                            .map((customer) => (
                              <TableRow key={customer.id} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {customer.reNumber}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {customer.customerName}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                                    size="small"
                                    color={getStatusColor(customer.status)}
                                  />
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {customer.meterNo}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Avatar 
                                      sx={{ 
                                        width: 24, 
                                        height: 24, 
                                        bgcolor: '#1976d2',
                                        fontSize: '0.75rem'
                                      }}
                                    >
                                      {getInitials(getCustomerTypeLabel(customer.customerType))}
                                    </Avatar>
                                    <Typography variant="body2">
                                      {getCustomerTypeLabel(customer.customerType)}
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {customer.mobile}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {customer.nic}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {getConnectionTypeLabel(customer.connectionType)}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {customer.supplyAddress}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={9} align="center" sx={{ py: 3 }}>
                              <Typography variant="body2" color="textSecondary">
                                No customers found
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
                    count={customers.length}
                    rowsPerPage={customerRowsPerPage}
                    page={customerPage}
                    onPageChange={handleCustomerChangePage}
                    onRowsPerPageChange={handleCustomerChangeRowsPerPage}
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Collapse>
            </Paper>

            {/* Related Drafts Section - Collapsible */}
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
                onClick={() => setDraftsExpanded(!draftsExpanded)}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="h6" sx={{ color: "#5a5a5a" }}>
                    Related Drafts
                  </Typography>
                  <Chip 
                    label={`${drafts.length} Drafts`} 
                    size="small" 
                    sx={{ backgroundColor: "#ff9800", color: "white" }}
                  />
                </Box>
                {draftsExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>

              {/* Collapsible Content */}
              <Collapse in={draftsExpanded}>
                <Box sx={{ p: 3 }}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                          <TableCell sx={{ fontWeight: "bold" }}>Draft Name</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Created User</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Created Date</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Edit User</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {drafts.length > 0 ? (
                          drafts
                            .slice(draftPage * draftRowsPerPage, draftPage * draftRowsPerPage + draftRowsPerPage)
                            .map((draft) => (
                              <TableRow key={draft.id} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {draft.draftName}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Avatar 
                                      sx={{ 
                                        width: 24, 
                                        height: 24, 
                                        bgcolor: '#1976d2',
                                        fontSize: '0.75rem'
                                      }}
                                    >
                                      {getInitials(draft.createdUser.name)}
                                    </Avatar>
                                    <Typography variant="body2">
                                      {draft.createdUser.name}
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {formatDate(draft.createdDate)}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Avatar 
                                      sx={{ 
                                        width: 24, 
                                        height: 24, 
                                        bgcolor: '#ff9800',
                                        fontSize: '0.75rem'
                                      }}
                                    >
                                      {getInitials(draft.editUser.name)}
                                    </Avatar>
                                    <Typography variant="body2">
                                      {draft.editUser.name}
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={getDraftStatusLabel(draft.status)}
                                    size="small"
                                    color={getStatusColor(draft.status)}
                                  />
                                </TableCell>
                                <TableCell>
                                  <IconButton
                                    onClick={() => handleViewDraft(draft)}
                                    sx={{
                                      color: '#1976d2',
                                      '&:hover': {
                                        backgroundColor: '#e3f2fd',
                                      },
                                    }}
                                  >
                                    <Visibility />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                              <Typography variant="body2" color="textSecondary">
                                No drafts found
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
                    count={drafts.length}
                    rowsPerPage={draftRowsPerPage}
                    page={draftPage}
                    onPageChange={handleDraftChangePage}
                    onRowsPerPageChange={handleDraftChangeRowsPerPage}
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Collapse>
            </Paper>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}