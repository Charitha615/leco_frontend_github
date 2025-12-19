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
  Avatar,
} from "@mui/material";
import {
  Download,
  Visibility,
  ArrowLeftRounded,
  Close,
  Warning,
  PersonOff,
  Delete,
  Sync,
} from "@mui/icons-material";
import styled from '@emotion/styled';

const drawerWidth = 240;
const collapsedWidth = 72;

// Mock data for customers
const mockCustomers = [
  {
    id: 1,
    reNumber: "RE001",
    customerName: "John Doe",
    status: "active",
    meterNumber: "MTR001234",
    customerType: "Residential",
    mobileNumber: "0712345678",
    nic: "901234567V",
    branch: "Colombo",
    node: "Node-01",
    connectionStatus: "connected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-15",
  },
  {
    id: 2,
    reNumber: "RE002",
    customerName: "Jane Smith",
    status: "active",
    meterNumber: "MTR001235",
    customerType: "Commercial",
    mobileNumber: "0712345679",
    nic: "901234568V",
    branch: "Kandy",
    node: "Node-02",
    connectionStatus: "connected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-10",
  },
  {
    id: 3,
    reNumber: "RE003",
    customerName: "Bob Wilson",
    status: "inactive",
    meterNumber: "MTR001236",
    customerType: "Industrial",
    mobileNumber: "0712345680",
    nic: "901234569V",
    branch: "Galle",
    node: "Node-03",
    connectionStatus: "disconnected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-05",
  },
  {
    id: 4,
    reNumber: "RE004",
    customerName: "Alice Brown",
    status: "active",
    meterNumber: "MTR001237",
    customerType: "Residential",
    mobileNumber: "0712345681",
    nic: "901234570V",
    branch: "Colombo",
    node: "Node-04",
    connectionStatus: "connected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-20",
  },
  {
    id: 5,
    reNumber: "RE005",
    customerName: "Charlie Davis",
    status: "active",
    meterNumber: "MTR001238",
    customerType: "Commercial",
    mobileNumber: "0712345682",
    nic: "901234571V",
    branch: "Jaffna",
    node: "Node-05",
    connectionStatus: "connected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-25",
  },
  {
    id: 6,
    reNumber: "RE006",
    customerName: "David Wilson",
    status: "inactive",
    meterNumber: "MTR001239",
    customerType: "Residential",
    mobileNumber: "0712345683",
    nic: "901234572V",
    branch: "Colombo",
    node: "Node-06",
    connectionStatus: "disconnected",
    createdUser: {
      name: "Admin User",
      avatar: "AU"
    },
    createdDate: "2024-01-30",
  },
];

const connectionStatuses = [
  { value: "all", label: "All Connections" },
  { value: "connected", label: "Connected" },
  { value: "disconnected", label: "Disconnected" },
  { value: "pending", label: "Pending" },
];

const customerTypes = [
  { value: "all", label: "All Types" },
  { value: "Residential", label: "Residential" },
  { value: "Commercial", label: "Commercial" },
  { value: "Industrial", label: "Industrial" },
];

const branches = [
  { value: "all", label: "All Branches" },
  { value: "Colombo", label: "Colombo" },
  { value: "Kandy", label: "Kandy" },
  { value: "Galle", label: "Galle" },
  { value: "Jaffna", label: "Jaffna" },
];

const nodes = [
  { value: "all", label: "All Nodes" },
  { value: "Node-01", label: "Node-01" },
  { value: "Node-02", label: "Node-02" },
  { value: "Node-03", label: "Node-03" },
  { value: "Node-04", label: "Node-04" },
  { value: "Node-05", label: "Node-05" },
  { value: "Node-06", label: "Node-06" },
];

const projectNames = [
  { value: "all", label: "All Projects" },
  { value: "Project Alpha", label: "Project Alpha" },
  { value: "Project Beta", label: "Project Beta" },
  { value: "Project Gamma", label: "Project Gamma" },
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

// Custom Action Dropdown Component for CustomerList
const CustomerActionDropdown = ({ open, onClose, anchorEl, onAction, rowData }) => {
  const popupRef = useRef(null);

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    const popupWidth = 120;
    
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
        </OptionsContainer>
      </PopupContainer>
    </ClickAwayListener>
  );
};

// Deactivate Customer Dialog Component
const DeactivateCustomerDialog = ({ open, onClose, customer, onConfirm }) => {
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
          <Typography sx={{ fontWeight: '600', color: '#5a5a5a', fontSize: '1.25rem' }}>
            Deactivate Customer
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

      <DialogContent sx={{ pt: 4, mt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="body1" sx={{ color: '#5a5a5a' }}>
            Are you sure you want to deactivate this customer?
          </Typography>
          
          {customer && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fafafa',
                borderColor: '#e0e0e0'
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                Customer: {customer.customerName}
              </Typography>
              <Typography variant="body2">
                RE Number: {customer.reNumber}
              </Typography>
            </Paper>
          )}

          <Typography variant="body2" sx={{ color: '#444444ff', fontStyle: 'italic' }}>
            This customer will be deactivated immediately. Once deactivated, they can no longer access the system.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={() => onConfirm(customer)}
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
          DEACTIVATE CUSTOMER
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

// Delete Customer Dialog Component
const DeleteCustomerDialog = ({ open, onClose, customer, onConfirm }) => {
  const steps = [
    {
      label: 'Related Area 1',
      description: [
        'Customer access permissions',
        'Assigned tasks and milestones',
        'Service records',
        'Audit trail records'
      ],
    },
    {
      label: 'Related Area 2',
      description: [
        'Billing information',
        'Payment history',
        'Service subscriptions',
        'Notification preferences'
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
          width: '800px',
          maxWidth: '800px',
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
            Delete Customer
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
            Are you sure you want to permanently delete this customer?
          </Typography>
          
          {customer && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fff3e0',
                borderColor: '#ff9800'
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                Customer: {customer.customerName}
              </Typography>
              <Typography variant="body2">
                RE Number: {customer.reNumber} | NIC: {customer.nic}
              </Typography>
            </Paper>
          )}

          <Typography variant="body2" sx={{ 
            color: '#d32f2f', 
            fontStyle: 'italic',
            textAlign: 'justify'
          }}>
            This customer will be deleted immediately. Once deleted, all their data will be permanently removed from the system. Further, This customer is also related to the following other modules also, so please read & confirm before deleting this.
          </Typography>

          <Paper sx={{ p: 3, boxShadow: 'none' }}>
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
          onClick={() => onConfirm(customer)}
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

export default function Manage_customer() {
  const [open, setOpen] = useState(true);
  const [customers, setCustomers] = useState(mockCustomers);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedProjectName, setSelectedProjectName] = useState("all");
  const [selectedNode, setSelectedNode] = useState("all");
  const [selectedConnectionStatus, setSelectedConnectionStatus] = useState("all");
  const [selectedCustomerType, setSelectedCustomerType] = useState("all");
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  
  const actionAnchorRefs = useRef({});
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    console.log("Back button clicked");
  };

  // Filter customers based on search term and filters
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.reNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.meterNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.mobileNumber.includes(searchTerm) ||
      customer.nic.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBranch =
      selectedBranch === "all" || 
      customer.branch === selectedBranch;

    const matchesProjectName =
      selectedProjectName === "all" || 
      customer.projectName === selectedProjectName;

    const matchesNode =
      selectedNode === "all" || 
      customer.node === selectedNode;

    const matchesConnectionStatus =
      selectedConnectionStatus === "all" || 
      customer.connectionStatus === selectedConnectionStatus;

    const matchesCustomerType =
      selectedCustomerType === "all" || 
      customer.customerType === selectedCustomerType;

    return matchesSearch && matchesBranch && matchesProjectName && matchesNode && matchesConnectionStatus && matchesCustomerType;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleActionOpen = (event, customer, index) => {
    event.stopPropagation();
    setSelectedRowIndex(index);
    setSelectedCustomer(customer);
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
    setSelectedRowIndex(null);
    setSelectedCustomer(null);
  };

  const handleAction = (action) => {
    console.log(`${action} clicked for customer:`, selectedCustomer);
    switch (action) {
      case "view":
        navigate("/manage-customer/view-customer");
        break;
      default:
        break;
    }
    handleActionClose();
  };

  const handleDeactivateConfirm = (customer) => {
    // Update customer status to inactive
    setCustomers(customers.map(c => 
      c.id === customer.id ? { ...c, status: "inactive" } : c
    ));
    setDeactivateDialogOpen(false);
    console.log('Customer deactivated:', customer);
  };

  const handleDeleteConfirm = (customer) => {
    // Remove customer from the list
    setCustomers(customers.filter(c => c.id !== customer.id));
    setDeleteDialogOpen(false);
    console.log('Customer deleted:', customer);
  };

  const handleDownload = () => {
    console.log("Download customer list");
  };

  const handleSyncFromERP = () => {
    setIsSyncing(true);
    console.log("Syncing data from ERP...");
    
    // Simulate API call
    setTimeout(() => {
      setIsSyncing(false);
      console.log("Data synced successfully from ERP");
      // Here you would typically update the customers state with data from ERP
    }, 2000);
  };

  const handleBranchChange = (e) => {
    setSelectedBranch(e.target.value);
  };

  const handleProjectNameChange = (e) => {
    setSelectedProjectName(e.target.value);
  };

  const handleNodeChange = (e) => {
    setSelectedNode(e.target.value);
  };

  const handleConnectionStatusChange = (e) => {
    setSelectedConnectionStatus(e.target.value);
  };

  const handleCustomerTypeChange = (e) => {
    setSelectedCustomerType(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "inactive":
        return "error";
      default:
        return "default";
    }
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
          {/* Customer List Section */}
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
                  CUSTOMER LIST
                </Typography>
              </Box>

              {/* Right Side - Sync Data Button and Back Button */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {/* Sync Data from ERP Button */}
                <Button
                  onClick={handleSyncFromERP}
                  variant="contained"
                  startIcon={<Sync />}
                  disabled={isSyncing}
                  sx={{
                    minWidth: 150,
                    padding: '0.75rem 1.8rem',
                  borderRadius: 30,
                  backgroundColor: "#ff9800",
                  "&:hover": {
                    backgroundColor: "#e68900",
                  },
                  }}
                >
                  {isSyncing ? 'SYNCING...' : 'SYNC DATA FROM ERP'}
                </Button>

                <Divider 
                  orientation="vertical" 
                  flexItem 
                  sx={{ 
                    height: 40, 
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

            {/* Rest of the component remains the same */}
            {/* Filters and Actions Section */}
            <Box sx={{ mb: 3, alignItems: "top" ,display: "flex"}}>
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
                  {/* Project Name Filter */}
                  <Box sx={{ minWidth: 200 }}>
                    <FilterField
                      label="Project Name"
                      value={selectedProjectName}
                      onChange={handleProjectNameChange}
                      options={projectNames}
                      placeholder="Select project"
                    />
                  </Box>

                  {/* Connection Status Filter */}
                  <Box sx={{ minWidth: 200 }}>
                    <FilterField
                      label="Connection Status"
                      value={selectedConnectionStatus}
                      onChange={handleConnectionStatusChange}
                      options={connectionStatuses}
                      placeholder="Select status"
                    />
                  </Box>

                  {/* Customer Type Filter */}
                  <Box sx={{ minWidth: 200 }}>
                    <FilterField 
                      label="Customer Type"
                      value={selectedCustomerType}
                      onChange={handleCustomerTypeChange}
                      options={customerTypes}
                      placeholder="Select type"
                    />
                  </Box>

                  {/* Branch Filter */}
                  <Box sx={{ minWidth: 200 }}>
                    <FilterField
                      label="Branch"
                      value={selectedBranch}
                      onChange={handleBranchChange}
                      options={branches}
                      placeholder="Select branch"
                    />
                  </Box>

                  {/* Node Filter */}
                  <Box sx={{ minWidth: 200 }}>
                    <FilterField 
                      label="Node"
                      value={selectedNode}
                      onChange={handleNodeChange}
                      options={nodes}
                      placeholder="Select node"
                    />
                  </Box>

                  {/* Search Field */}
                  <Box sx={{ minWidth: { xs: '100%', sm: '200px' }}}>
                    <InputFieldWithIcon 
                      label="Search"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search customers..."
                      iconName="search"
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Customer Count */}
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
                  color: "#079e3eff"
                }}
              >
                Customers ({filteredCustomers.length})
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Customers Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>RE Number</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Customer Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Meter Number</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Customer Type</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Mobile Number</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>NIC</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((customer, index) => (
                        <TableRow key={customer.id} hover>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                              {customer.reNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                {customer.customerName}
                              </Typography>
                              <Chip
                                label={customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                                size="small"
                                color={getStatusColor(customer.status)}
                                sx={{ width: 'fit-content' }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {customer.meterNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {customer.customerType}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {customer.mobileNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {customer.nic}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Button
                              ref={el => actionAnchorRefs.current[index] = el}
                              variant="outlined"
                              endIcon={<ArrowDropDownOutlinedIcon />}
                              onClick={(e) => handleActionOpen(e, customer, index)}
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
                      <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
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
              count={filteredCustomers.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ mt: 2 }}
            />
          </Paper>
        </Paper>

        {/* Custom Action Dropdown for CustomerList */}
        {actionPopupOpen && selectedRowIndex !== null && (
          <CustomerActionDropdown
            open={actionPopupOpen}
            onClose={handleActionClose}
            anchorEl={actionAnchorRefs.current[selectedRowIndex]}
            onAction={handleAction}
            rowData={selectedCustomer}
          />
        )}

        {/* Deactivate Customer Dialog */}
        <DeactivateCustomerDialog
          open={deactivateDialogOpen}
          onClose={() => setDeactivateDialogOpen(false)}
          customer={selectedCustomer}
          onConfirm={handleDeactivateConfirm}
        />

        {/* Delete Customer Dialog */}
        <DeleteCustomerDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          customer={selectedCustomer}
          onConfirm={handleDeleteConfirm}
        />
      </Box>
    </Box>
  );
}