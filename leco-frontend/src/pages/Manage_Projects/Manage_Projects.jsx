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
  Avatar,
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

// Mock data for projects
const mockProjects = [
  {
    id: 1,
    projectName: "E-Commerce Platform",
    draftName: "ECP-Draft-v1",
    branchName: "Colombo",
    createdUser: {
      name: "John Doe",
      avatar: "JD"
    },
    createdDate: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    projectName: "Mobile Banking App",
    draftName: "MBA-Draft-v2",
    branchName: "Kandy",
    createdUser: {
      name: "Jane Smith",
      avatar: "JS"
    },
    createdDate: "2024-01-10",
    status: "active",
  },
  {
    id: 3,
    projectName: "HR Management System",
    draftName: "HRMS-Draft-v1",
    branchName: "Galle",
    createdUser: {
      name: "Bob Wilson",
      avatar: "BW"
    },
    createdDate: "2024-01-05",
    status: "inactive",
  },
  {
    id: 4,
    projectName: "Inventory Tracking",
    draftName: "IT-Draft-v3",
    branchName: "Colombo",
    createdUser: {
      name: "Alice Brown",
      avatar: "AB"
    },
    createdDate: "2024-01-20",
    status: "draft",
  },
  {
    id: 5,
    projectName: "Customer Portal",
    draftName: "CP-Draft-v1",
    branchName: "Jaffna",
    createdUser: {
      name: "Charlie Davis",
      avatar: "CD"
    },
    createdDate: "2024-01-25",
    status: "active",
  },
  {
    id: 6,
    projectName: "Sales Dashboard",
    draftName: "SD-Draft-v2",
    branchName: "Colombo",
    createdUser: {
      name: "David Wilson",
      avatar: "DW"
    },
    createdDate: "2024-01-30",
    status: "draft",
  },
];

const projectStatuses = [
  { value: "all", label: "All Status" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "draft", label: "Draft" },
];

const branches = [
  { value: "all", label: "All Branches" },
  { value: "Colombo", label: "Colombo" },
  { value: "Kandy", label: "Kandy" },
  { value: "Galle", label: "Galle" },
  { value: "Jaffna", label: "Jaffna" },
];

const draftNames = [
  { value: "all", label: "All Drafts" },
  { value: "ECP-Draft-v1", label: "ECP-Draft-v1" },
  { value: "MBA-Draft-v2", label: "MBA-Draft-v2" },
  { value: "HRMS-Draft-v1", label: "HRMS-Draft-v1" },
  { value: "IT-Draft-v3", label: "IT-Draft-v3" },
  { value: "CP-Draft-v1", label: "CP-Draft-v1" },
  { value: "SD-Draft-v2", label: "SD-Draft-v2" },
];

const projectNames = [
  { value: "all", label: "All Projects" },
  { value: "E-Commerce Platform", label: "E-Commerce Platform" },
  { value: "Mobile Banking App", label: "Mobile Banking App" },
  { value: "HR Management System", label: "HR Management System" },
  { value: "Inventory Tracking", label: "Inventory Tracking" },
  { value: "Customer Portal", label: "Customer Portal" },
  { value: "Sales Dashboard", label: "Sales Dashboard" },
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

// Custom Action Dropdown Component for ProjectList
const ProjectActionDropdown = ({ open, onClose, anchorEl, onAction, rowData }) => {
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

// Deactivate Project Dialog Component
const DeactivateProjectDialog = ({ open, onClose, project, onConfirm }) => {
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
            Deactivate Project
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
            Are you sure you want to deactivate this project?
          </Typography>
          
          {project && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fafafa',
                borderColor: '#e0e0e0'
              }}
            >
              {/* Project details can be added here */}
            </Paper>
          )}

          <Typography variant="body2" sx={{ color: '#444444ff', fontStyle: 'italic' }}>
            This project will be deactivated immediately. Once deactivated, it can no longer be used in any purpose.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={() => onConfirm(project)}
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
          DEACTIVATE PROJECT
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

// Delete Project Dialog Component
const DeleteProjectDialog = ({ open, onClose, project, onConfirm }) => {
  const steps = [
    {
      label: 'Related Area 1',
      description: [
        'Project access permissions',
        'Assigned tasks and milestones',
        'Team member assignments',
        'Audit trail records'
      ],
    },
    {
      label: 'Related Area 2',
      description: [
        'Data ownership transfers',
        'Report generation access',
        'Client access',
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
            Delete Project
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
            Are you sure you want to permanently delete this project?
          </Typography>
          
          {project && (
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                backgroundColor: '#fff3e0',
                borderColor: '#ff9800'
              }}
            >
              {/* Project details can be added here */}
            </Paper>
          )}

          <Typography variant="body2" sx={{ 
            color: '#d32f2f', 
            fontStyle: 'italic',
            textAlign: 'justify'
          }}>
            This project will be deleted immediately. Once deleted, it can no longer be
            used in any purpose. Further, This modules are also related to the
            following other module also, so please read & confirm before deleting
            this.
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
          onClick={() => onConfirm(project)}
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

export default function ProjectList() {
  const [open, setOpen] = useState(true);
  const [projects, setProjects] = useState(mockProjects);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedProjectName, setSelectedProjectName] = useState("all");
  const [selectedDraft, setSelectedDraft] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  const actionAnchorRefs = useRef({});
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    console.log("Back button clicked");
  };

  // Filter projects based on search term and filters
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.draftName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.createdUser.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBranch =
      selectedBranch === "all" || 
      project.branchName === selectedBranch;

    const matchesProjectName =
      selectedProjectName === "all" || 
      project.projectName === selectedProjectName;

    const matchesDraft =
      selectedDraft === "all" || 
      project.draftName === selectedDraft;

    const matchesStatus =
      selectedStatus === "all" || 
      project.status === selectedStatus;

    return matchesSearch && matchesBranch && matchesProjectName && matchesDraft && matchesStatus;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleActionOpen = (event, project, index) => {
    event.stopPropagation();
    setSelectedRowIndex(index);
    setSelectedProject(project);
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
    setSelectedRowIndex(null);
    setSelectedProject(null);
  };

  const handleAction = (action) => {
    console.log(`${action} clicked for project:`, selectedProject);
    switch (action) {
      case "view":
        navigate("/manage-projects/view-project");
        break;
      default:
        break;
    }
    handleActionClose();
  };

  const handleDeactivateConfirm = (project) => {
    // Update project status to inactive
    setProjects(projects.map(p => 
      p.id === project.id ? { ...p, status: "inactive" } : p
    ));
    setDeactivateDialogOpen(false);
    console.log('Project deactivated:', project);
  };

  const handleDeleteConfirm = (project) => {
    // Remove project from the list
    setProjects(projects.filter(p => p.id !== project.id));
    setDeleteDialogOpen(false);
    console.log('Project deleted:', project);
  };

  const handleDownload = () => {
    console.log("Download project list");
  };

  const handleBranchChange = (e) => {
    setSelectedBranch(e.target.value);
  };

  const handleProjectNameChange = (e) => {
    setSelectedProjectName(e.target.value);
  };

  const handleDraftChange = (e) => {
    setSelectedDraft(e.target.value);
  };

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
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
      case "draft":
        return "warning";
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
          {/* Project List Section */}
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
                  PROJECT MANAGEMENT
                </Typography>
                <Typography 
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  Manage and monitor all system projects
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
                  {/* Branch Filter */}
                  <Box sx={{ minWidth: 250 }}>
                    <FilterField
                      label="Branch"
                      value={selectedBranch}
                      onChange={handleBranchChange}
                      options={branches}
                      placeholder="Select branch"
                    />
                  </Box>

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

                  {/* Draft Filter */}
                  <Box sx={{ minWidth: 150 }}>
                    <FilterField 
                      label="Draft"
                      value={selectedDraft}
                      onChange={handleDraftChange}
                      options={draftNames}
                      placeholder="Select draft"
                    />
                  </Box>

                  {/* Project Status Filter */}
                  <Box sx={{ minWidth: { xs: '100%', sm: '200px' }}}>
                    <FilterField 
                      label="Status"
                      value={selectedStatus}
                      onChange={handleStatusChange}
                      options={projectStatuses}
                      placeholder="Select status"
                    />
                  </Box>

                  {/* Search Field */}
                  <Box sx={{ minWidth: { xs: '100%', sm: '200px' }}}>
                    <InputFieldWithIcon 
                      label="Search"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search projects..."
                      iconName="search"
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Project Count */}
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
                Projects ({filteredProjects.length})
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Projects Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>Project Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Draft Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Branch Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Created User</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Created Date</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProjects.length > 0 ? (
                    filteredProjects
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((project, index) => (
                        <TableRow key={project.id} hover>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                              {project.projectName}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              {project.draftName}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {project.branchName}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Avatar 
                                sx={{ 
                                  width: 32, 
                                  height: 32, 
                                  bgcolor: '#1976d2',
                                  fontSize: '0.875rem'
                                }}
                              >
                                {project.createdUser.avatar}
                              </Avatar>
                              <Typography variant="body2">
                                {project.createdUser.name}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {formatDate(project.createdDate)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                              size="small"
                              color={getStatusColor(project.status)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              ref={el => actionAnchorRefs.current[index] = el}
                              variant="outlined"
                              endIcon={<ArrowDropDownOutlinedIcon />}
                              onClick={(e) => handleActionOpen(e, project, index)}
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
                          No projects found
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
              count={filteredProjects.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ mt: 2 }}
            />
          </Paper>
        </Paper>

        {/* Custom Action Dropdown for ProjectList */}
        {actionPopupOpen && selectedRowIndex !== null && (
          <ProjectActionDropdown
            open={actionPopupOpen}
            onClose={handleActionClose}
            anchorEl={actionAnchorRefs.current[selectedRowIndex]}
            onAction={handleAction}
            rowData={selectedProject}
          />
        )}

        {/* Deactivate Project Dialog */}
        <DeactivateProjectDialog
          open={deactivateDialogOpen}
          onClose={() => setDeactivateDialogOpen(false)}
          project={selectedProject}
          onConfirm={handleDeactivateConfirm}
        />

        {/* Delete Project Dialog */}
        <DeleteProjectDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          project={selectedProject}
          onConfirm={handleDeleteConfirm}
        />
      </Box>
    </Box>
  );
}