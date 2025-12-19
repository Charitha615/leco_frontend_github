import { useState } from "react";
import { useNavigate } from 'react-router-dom';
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
  IconButton,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Radio,
  RadioGroup,
  FormControlLabel,
  Card,
  CardContent,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { PieChart } from "@mui/x-charts";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DescriptionIcon from "@mui/icons-material/Description";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import BarChartIcon from "@mui/icons-material/BarChart";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const drawerWidth = 240;
const collapsedWidth = 72;

const cardData = [
  { title: "Total Users", icon: <PeopleIcon fontSize="large" />, number: 1250 },
  {
    title: "Total Customers",
    icon: <InsertChartIcon fontSize="large" />,
    number: 540,
  },
  { title: "Total Projects", icon: <WorkIcon fontSize="large" />, number: 230 },
  {
    title: "Ongoing Projects",
    icon: <PendingActionsIcon fontSize="large" />,
    number: 9800,
  },
];

const secondRowData = [
  {
    title: "Completed Projects",
    icon: <CheckCircleIcon fontSize="large" />,
    number: 12,
  },
  {
    title: "Total Drafts",
    icon: <DescriptionIcon fontSize="large" />,
    number: 5000,
  },
  {
    title: "Draft in Approval",
    icon: <LocalShippingIcon fontSize="large" />,
    number: 320,
  },
  {
    title: "Completed Drafts",
    icon: <BarChartIcon fontSize="large" />,
    number: 87,
  },
];

// Pie Chart Data for Material-UI PieChart
const branchCustomerData = [
  { id: 0, value: 35, label: "Main Branch", color: "#8884d8" },
  { id: 1, value: 25, label: "Development", color: "#82ca9d" },
  { id: 2, value: 20, label: "Feature Branch", color: "#ffc658" },
  { id: 3, value: 15, label: "Production", color: "#ff8042" },
  { id: 4, value: 5, label: "Staging", color: "#0088fe" },
];

const branchProjectData = [
  { id: 0, value: 40, label: "Main Branch", color: "#8884d8" },
  { id: 1, value: 30, label: "Development", color: "#82ca9d" },
  { id: 2, value: 15, label: "Feature Branch", color: "#ffc658" },
  { id: 3, value: 10, label: "Production", color: "#ff8042" },
  { id: 4, value: 5, label: "Staging", color: "#0088fe" },
];

// Project Wise Customers Data
const projectWiseCustomersData = [
  { projectName: "Website Redesign", customersCount: 150 },
  { projectName: "Mobile App Development", customersCount: 120 },
  { projectName: "E-commerce Platform", customersCount: 95 },
  { projectName: "CRM System", customersCount: 80 },
  { projectName: "Analytics Dashboard", customersCount: 65 },
  { projectName: "Payment Gateway", customersCount: 50 },
  { projectName: "Inventory Management", customersCount: 45 },
  { projectName: "Social Media App", customersCount: 40 },
];

// Project Wise Drafts Data
const projectWiseDraftsData = [
  { projectName: "Website Redesign", draftsCount: 25 },
  { projectName: "Mobile App Development", draftsCount: 18 },
  { projectName: "E-commerce Platform", draftsCount: 15 },
  { projectName: "CRM System", draftsCount: 12 },
  { projectName: "Analytics Dashboard", draftsCount: 10 },
  { projectName: "Payment Gateway", draftsCount: 8 },
  { projectName: "Inventory Management", draftsCount: 6 },
  { projectName: "Social Media App", draftsCount: 5 },
];

// Reviewing Drafts Columns
const draftColumns = [
  {
    field: "projectName",
    headerName: "Project Name",
    width: 170,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "branchName",
    headerName: "Branch Name",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "draftName",
    headerName: "Draft Name",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "createdUser",
    headerName: "Created User",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: (params) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: "primary.main",
            fontSize: "0.875rem",
          }}
        >
          {params.value.name.charAt(0)}
        </Avatar>
        <Typography variant="body2">{params.value.name}</Typography>
      </Box>
    ),
  },
  {
    field: "createdDate",
    headerName: "Created Date",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "currentStage",
    headerName: "Current Stage",
    width: 200,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: (params) => (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ lineHeight: 1 }}
        >
          {params.value.stageText}
        </Typography>
        <Chip
          label={params.value.status}
          color={
            params.value.status === "Completed"
              ? "success"
              : params.value.status === "Pending"
              ? "warning"
              : "error"
          }
          variant="outlined"
          size="small"
          sx={{
            minWidth: 90,
            height: 24,
            fontSize: "0.75rem",
            "& .MuiChip-label": { px: 1 },
          }}
        />
      </Box>
    ),
  },
  {
    field: "actions",
    headerName: "Actions",
    width: 130,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: () => (
      <Button
        variant="outlined"
        size="small"
        color="primary"
        sx={{ minWidth: 80 }}
      >
        View
      </Button>
    ),
  },
];

// Total Drafts Columns
const totalDraftColumns = [
  {
    field: "projectName",
    headerName: "Project Name",
    width: 170,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "branchName",
    headerName: "Branch Name",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "draftName",
    headerName: "Draft Name",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "createdUser",
    headerName: "Created User",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: (params) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: "info.main",
            fontSize: "0.875rem",
          }}
        >
          {params.value.name.charAt(0)}
        </Avatar>
        <Typography variant="body2">{params.value.name}</Typography>
      </Box>
    ),
  },
  {
    field: "createdDate",
    headerName: "Created Date",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "currentStage",
    headerName: "Current Stage",
    width: 200,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: (params) => (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ lineHeight: 1 }}
        >
          {params.value.stageText}
        </Typography>
        <Chip
          label={params.value.status}
          color={
            params.value.status === "Completed"
              ? "success"
              : params.value.status === "In Progress"
              ? "warning"
              : params.value.status === "Draft"
              ? "primary"
              : "default"
          }
          variant="outlined"
          size="small"
          sx={{
            minWidth: 90,
            height: 24,
            fontSize: "0.75rem",
            "& .MuiChip-label": { px: 1 },
          }}
        />
      </Box>
    ),
  },

  {
    field: "actions",
    headerName: "Actions",
    width: 130,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: () => (
      <Button
        variant="outlined"
        size="small"
        color="primary"
        sx={{ minWidth: 80 }}
      >
        View
      </Button>
    ),
  },
];

// Complete Drafts Columns
const completeDraftColumns = [
  {
    field: "projectName",
    headerName: "Project Name",
    width: 170,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "branchName",
    headerName: "Branch Name",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "draftName",
    headerName: "Draft Name",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "createdUser",
    headerName: "Created User",
    width: 180,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: (params) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: "success.main",
            fontSize: "0.875rem",
          }}
        >
          {params.value.name.charAt(0)}
        </Avatar>
        <Typography variant="body2">{params.value.name}</Typography>
      </Box>
    ),
  },
  {
    field: "createdDate",
    headerName: "Created Date",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "completedDate",
    headerName: "Completed Date",
    width: 150,
    flex: 1,
    headerClassName: "grey-header",
  },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: () => (
      <Chip
        label="Completed"
        color="success"
        variant="outlined"
        size="small"
        sx={{
          minWidth: 90,
          height: 24,
          fontSize: "0.75rem",
        }}
      />
    ),
  },
  {
    field: "actions",
    headerName: "Actions",
    width: 130,
    flex: 1,
    headerClassName: "grey-header",
    renderCell: () => (
      <Button
        variant="outlined"
        size="small"
        color="primary"
        sx={{ minWidth: 80 }}
      >
        View
      </Button>
    ),
  },
];

// Reviewing Drafts Data
const draftRows = [
  {
    id: 1,
    projectName: "Website Redesign",
    branchName: "Main Branch",
    draftName: "Homepage Layout v2",
    createdUser: { name: "John Doe", avatar: "J" },
    createdDate: "2024-01-15",
    currentStage: {
      stageText: "Senior Engineer Review",
      status: "Pending",
    },
  },
  {
    id: 2,
    projectName: "Mobile App",
    branchName: "Development",
    draftName: "Login Flow Update",
    createdUser: { name: "Jane Smith", avatar: "J" },
    createdDate: "2024-01-14",
    currentStage: {
      stageText: "QA Testing Completed",
      status: "Completed",
    },
  },
  {
    id: 3,
    projectName: "API Integration",
    branchName: "Feature Branch",
    draftName: "Payment Gateway",
    createdUser: { name: "Bob Johnson", avatar: "B" },
    createdDate: "2024-01-13",
    currentStage: {
      stageText: "Architect Review Failed",
      status: "Rejected",
    },
  },
  {
    id: 4,
    projectName: "Dashboard UI",
    branchName: "Main Branch",
    draftName: "Analytics Panel",
    createdUser: { name: "Alice Brown", avatar: "A" },
    createdDate: "2024-01-12",
    currentStage: {
      stageText: "Team Lead Approval",
      status: "Pending",
    },
  },
];

// Total Drafts Data
const totalDraftRows = [
  {
    id: 1,
    projectName: "Website Redesign",
    branchName: "Main Branch",
    draftName: "Homepage Layout v2",
    createdUser: { name: "John Doe", avatar: "J" },
    createdDate: "2024-01-15",
    currentStage: {
      stageText: "Initial Draft Creation",
      status: "Draft",
    },
  },
  {
    id: 2,
    projectName: "Mobile App",
    branchName: "Development",
    draftName: "Login Flow Update",
    createdUser: { name: "Jane Smith", avatar: "J" },
    createdDate: "2024-01-14",
    currentStage: {
      stageText: "Under Review",
      status: "In Progress",
    },
  },
  {
    id: 3,
    projectName: "API Integration",
    branchName: "Feature Branch",
    draftName: "Payment Gateway",
    createdUser: { name: "Bob Johnson", avatar: "B" },
    createdDate: "2024-01-13",
    currentStage: {
      stageText: "Final Approval",
      status: "Completed",
    },
  },
  {
    id: 4,
    projectName: "Dashboard UI",
    branchName: "Main Branch",
    draftName: "Analytics Panel",
    createdUser: { name: "Alice Brown", avatar: "A" },
    createdDate: "2024-01-12",
    currentStage: {
      stageText: "Team Review",
      status: "In Progress",
    },
  },
  {
    id: 5,
    projectName: "E-commerce Platform",
    branchName: "Staging",
    draftName: "Checkout Process",
    createdUser: { name: "Mike Wilson", avatar: "M" },
    createdDate: "2024-01-11",
    currentStage: {
      stageText: "Draft Preparation",
      status: "Draft",
    },
  },
];

// Complete Drafts Data
const completeDraftRows = [
  {
    id: 1,
    projectName: "Website Launch",
    branchName: "Main Branch",
    draftName: "Final Homepage",
    createdUser: { name: "John Doe", avatar: "J" },
    createdDate: "2024-01-10",
    completedDate: "2024-01-20",
  },
  {
    id: 2,
    projectName: "Mobile App",
    branchName: "Production",
    draftName: "v2.0 Release",
    createdUser: { name: "Jane Smith", avatar: "J" },
    createdDate: "2024-01-08",
    completedDate: "2024-01-18",
  },
  {
    id: 3,
    projectName: "API Integration",
    branchName: "Stable",
    draftName: "Payment System",
    createdUser: { name: "Bob Johnson", avatar: "B" },
    createdDate: "2024-01-05",
    completedDate: "2024-01-15",
  },
  {
    id: 4,
    projectName: "Security Update",
    branchName: "Hotfix",
    draftName: "SSL Certificate Renewal",
    createdUser: { name: "David Wilson", avatar: "D" },
    createdDate: "2024-01-03",
    completedDate: "2024-01-12",
  },
];

// Second Dialog Component
const SecondDraftDialog = ({ open, onClose, onConfirm }) => {
  const [branch, setBranch] = useState('');
  const [csc, setCsc] = useState('');
  const [project, setProject] = useState('');
   const navigate = useNavigate();

  const handleTakeMeInside = () => {
    // Navigate to the geodrawing route
    navigate('/geodrawing');
    // You can also close the dialog if needed
    onClose();
  };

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
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid #e0e0e0',
        pb: 2
      }}>
        <Typography sx={{ fontWeight: 'bold', color: '#5a5a5a', fontSize: '1rem' }}>
          CHOOSE THE OPTION BEFORE THE DRAFT
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Hint Message in Blue Light Shade Box */}
          <Card
            sx={{
              backgroundColor: 'rgba(33, 150, 243, 0.08)',
              border: '1px solid rgba(33, 150, 243, 0.3)',
              boxShadow: 'none',
            }}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'flex-start', p: 2 }}>
              <InfoOutlinedIcon 
                sx={{ 
                  color: '#1976d2', 
                  mr: 1.5, 
                  mt: 0.25,
                  fontSize: '1.2rem'
                }} 
              />
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#1976d2',
                    fontWeight: '500',
                    lineHeight: 1.5,
                  }}
                >
                  Please select the required details to proceed with creating a new draft.
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Dropdown Selections */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Branch Dropdown */}
            <FormControl fullWidth size="small" required>
              <InputLabel>Branch *</InputLabel>
              <Select
                value={branch}
                label="Branch *"
                onChange={(e) => setBranch(e.target.value)}
              >
                <MenuItem value="main">Main Branch</MenuItem>
                <MenuItem value="development">Development</MenuItem>
                <MenuItem value="feature">Feature Branch</MenuItem>
                <MenuItem value="staging">Staging</MenuItem>
                <MenuItem value="production">Production</MenuItem>
              </Select>
            </FormControl>

            {/* CSC Dropdown */}
            <FormControl fullWidth size="small" required>
              <InputLabel>CSC *</InputLabel>
              <Select
                value={csc}
                label="CSC *"
                onChange={(e) => setCsc(e.target.value)}
              >
                <MenuItem value="csc1">CSC 1</MenuItem>
                <MenuItem value="csc2">CSC 2</MenuItem>
                <MenuItem value="csc3">CSC 3</MenuItem>
                <MenuItem value="csc4">CSC 4</MenuItem>
              </Select>
            </FormControl>

            {/* Project Dropdown */}
            <FormControl fullWidth size="small" required>
              <InputLabel>Project *</InputLabel>
              <Select
                value={project}
                label="Project *"
                onChange={(e) => setProject(e.target.value)}
              >
                <MenuItem value="website">Website Redesign</MenuItem>
                <MenuItem value="mobile">Mobile App</MenuItem>
                <MenuItem value="ecommerce">E-commerce Platform</MenuItem>
                <MenuItem value="crm">CRM System</MenuItem>
                <MenuItem value="analytics">Analytics Dashboard</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={handleTakeMeInside}
          variant="contained"
          disabled={!branch || !csc || !project}
          sx={{
            backgroundColor: '#ff9800',
            color: 'white',
            borderRadius: '30px',
            padding: '0.5rem 2rem',
            fontWeight: '500',
            textTransform: 'none',
            fontSize: '1rem',
            minWidth: '140px',
            '&:hover': {
              backgroundColor: '#e68900',
            },
            '&.Mui-disabled': {
              backgroundColor: '#ccc',
              color: '#666',
            }
          }}
        >
          TAKE ME INSIDE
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
            padding: '0.5rem 2rem',
            borderRadius: '30px',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            textTransform: 'none',
            minWidth: '140px',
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

// First Dialog Component
const NewDraftModal = ({ open, onClose, onSelectOption }) => {
  const [selectedOption, setSelectedOption] = useState('existing');
  const [secondDialogOpen, setSecondDialogOpen] = useState(false);
  const navigate = useNavigate();

  const handleConfirm = () => {
    if (selectedOption === 'scratch') {
      setSecondDialogOpen(true);
    } else {
      // If "I choose the diagram in the branch" is selected
      // Navigate to /select-components-map route
      navigate('/select-components-map');
      onClose();
    }
  };

  const handleSecondDialogClose = () => {
    setSecondDialogOpen(false);
  };

  const handleSecondDialogConfirm = () => {
    // Handle the second dialog confirmation
    console.log("Second dialog confirmed");
    setSecondDialogOpen(false);
    onSelectOption('scratch');
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="400px"
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderBottom: '1px solid #e0e0e0',
          pb: 2
        }}>
          <Typography sx={{ fontWeight: 'bold', color: '#5a5a5a', fontSize: '1rem' }}>
            CHOOSE AN OPTION BEFORE THE DRAFT
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Hint Message in Blue Light Shade Box */}
            <Card
              sx={{
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: '1px solid rgba(33, 150, 243, 0.3)',
                boxShadow: 'none',
                mt: 3
              }}
            >
              <CardContent sx={{ display: 'flex', alignItems: 'flex-start', p: 2 }}>
                <InfoOutlinedIcon 
                  sx={{ 
                    color: '#1976d2', 
                    mr: 1.5, 
                    mt: 0.25,
                    fontSize: '1.2rem'
                  }} 
                />
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#1976d2',
                      fontWeight: '500',
                      lineHeight: 1.5,

                    }}
                  >
                    Choose to draw the draft using an existing diagram from the branch or create one from scratch.
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* Radio Buttons Selection - In One Row */}
            <FormControl component="fieldset">
              <RadioGroup
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'row', 
                  gap: 12,
                }}
              >
                <FormControlLabel
                  value="existing"
                  control={
                    <Radio 
                      sx={{
                        color: '#c8c6c4ff',
                        '&.Mui-checked': {
                          color: '#009dffff',
                        },
                      }}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ fontWeight: '500', color: '#5a5a5a', fontSize: '0.875rem' }}>
                      I choose the diagram in the branch
                    </Typography>
                  }
                  sx={{
                    margin: 0,
                    '& .MuiFormControlLabel-label': {
                      flex: 1,
                    }
                  }}
                />
                <FormControlLabel
                  value="scratch"
                  control={
                    <Radio 
                      sx={{
                        color: '#868686ff',
                        '&.Mui-checked': {
                          color: '#009dffff',
                        },
                      }}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ fontWeight: '500', color: '#5a5a5a', fontSize: '0.875rem' }}>
                     I've drawn since the start
                    </Typography>
                  }
                  sx={{
                    margin: 0,
                    '& .MuiFormControlLabel-label': {
                      flex: 1,
                    }
                  }}
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button
            onClick={handleConfirm}
            variant="contained"
            sx={{
              backgroundColor: '#ff9800',
              color: 'white',
              borderRadius: '30px',
              padding: '0.5rem 2rem',
              fontWeight: '500',
              textTransform: 'none',
              fontSize: '1rem',
              minWidth: '140px',
              '&:hover': {
                backgroundColor: '#e68900',
              },
            }}
          >
            CONFIRM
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
              padding: '0.5rem 2rem',
              borderRadius: '30px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              textTransform: 'none',
              minWidth: '140px',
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

      {/* Second Dialog - Opens when second radio option is selected */}
      <SecondDraftDialog
        open={secondDialogOpen}
        onClose={handleSecondDialogClose}
        onConfirm={handleSecondDialogConfirm}
      />
    </>
  );
};

export default function Dashboard() {
  const [open, setOpen] = useState(true);
  const [projectFilter, setProjectFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [totalProjectFilter, setTotalProjectFilter] = useState("");
  const [totalBranchFilter, setTotalBranchFilter] = useState("");
  const [totalDateFilter, setTotalDateFilter] = useState("");
  const [totalSearchQuery, setTotalSearchQuery] = useState("");
  const [completeProjectFilter, setCompleteProjectFilter] = useState("");
  const [completeBranchFilter, setCompleteBranchFilter] = useState("");
  const [completeDateFilter, setCompleteDateFilter] = useState("");
  const [completeSearchQuery, setCompleteSearchQuery] = useState("");
  const [newDraftModalOpen, setNewDraftModalOpen] = useState(false);

  const toggleDrawer = () => setOpen(!open);

  const handleStartNewDraft = () => {
    setNewDraftModalOpen(true);
  };

  const handleCloseNewDraftModal = () => {
    setNewDraftModalOpen(false);
  };

  const handleSelectOption = (option) => {
    console.log(`Selected option: ${option}`);
    // Handle the selected option here
    if (option === 'existing') {
      console.log('Taking user to the map with existing diagrams');
      // Navigate to existing diagram selection
    } else {
      console.log('Starting new draft from scratch');
      // Start creating from scratch
    }
    setNewDraftModalOpen(false);
  };

  // Calculate totals for percentage calculation
  const customerTotal = branchCustomerData.reduce(
    (sum, item) => sum + item.value,
    0
  );
  const projectTotal = branchProjectData.reduce(
    (sum, item) => sum + item.value,
    0
  );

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

        <Paper elevation={2} sx={{ p: 3, mb: 3, width: "100%" , borderRadius: 7}}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: 2,
              flexWrap: "wrap",
              width: "100%",
            }}
          >
            <Box>
              <Typography variant="h6" gutterBottom>
                Dashboard
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Welcome back! Here is an overview of your workspace.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 2, mt: { xs: 2, sm: 0 } }}>
              <Button
                variant="contained"
                onClick={handleStartNewDraft}
                sx={{
                  minWidth: 150,
                  borderRadius: 30,
                  backgroundColor: "#ff9800",
                  padding: '0.75rem 1.8rem',
                  "&:hover": {
                    backgroundColor: "#e68900",
                  },
                }}
              >
                Start New Draft
              </Button>
              <TextField type="date" size="small" sx={{ minWidth: 150 }} />
            </Box>
          </Paper>

          <Divider sx={{ mb: 3 }} />

          {/* First card row */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 3,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {cardData.map((card, index) => (
              <Paper
                key={index}
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  minHeight: 150,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  boxSizing: "border-box",
                  width: "100%",
                  backgroundColor: "rgba(255, 165, 0, 0.2)",
                  border: "2px solid rgba(255, 165, 0, 0.5)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": { transform: "translateY(-5px)" },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={300} color="black">
                    {card.title}
                  </Typography>
                  <Box sx={{ color: "black" }}>
                    {card.icon}
                  </Box>
                </Box>
                <Typography variant="h4" fontWeight={700} color="black">
                  {card.number}
                </Typography>
              </Paper>
            ))}
          </Box>

          {/* Second card row */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 3,
              width: "100%",
              boxSizing: "border-box",
              mt: 3,
            }}
          >
            {secondRowData.map((card, index) => (
              <Paper
                key={index}
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  minHeight: 150,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  boxSizing: "border-box",
                  width: "100%",
                  backgroundColor: "rgba(255, 165, 0, 0.2)",
                  border: "2px solid rgba(255, 165, 0, 0.5)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": { transform: "translateY(-5px)" },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={300} color="black">
                    {card.title}
                  </Typography>
                  <Box sx={{ color: "black" }}>
                    {card.icon}
                  </Box>
                </Box>
                <Typography variant="h4" fontWeight={700} color="black">
                  {card.number}
                </Typography>
              </Paper>
            ))}
          </Box>

          {/* Reviewing Drafts Table Section */}
          <Paper
            elevation={2}
            sx={{ mt: 5, p: 3, borderRadius: 2, width: "100%" }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  Reviewing Drafts for Approval & their Status
                </Typography>
                <Chip
                  label={`${draftRows.length} Drafts`}
                  color="primary"
                  variant="outlined"
                  size="small"
                />
              </Box>
              <IconButton 
                sx={{ 
                  color: "grey.500",
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Box>

            {/* Filters Row */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3,
                width: "100%",
              }}
            >
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Project</InputLabel>
                  <Select
                    value={projectFilter}
                    label="Select Project"
                    onChange={(e) => setProjectFilter(e.target.value)}
                  >
                    <MenuItem value="">All Projects</MenuItem>
                    <MenuItem value="Website Redesign">
                      Website Redesign
                    </MenuItem>
                    <MenuItem value="Mobile App">Mobile App</MenuItem>
                    <MenuItem value="API Integration">API Integration</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Branch</InputLabel>
                  <Select
                    value={branchFilter}
                    label="Select Branch"
                    onChange={(e) => setBranchFilter(e.target.value)}
                  >
                    <MenuItem value="">All Branches</MenuItem>
                    <MenuItem value="Main Branch">Main Branch</MenuItem>
                    <MenuItem value="Development">Development</MenuItem>
                    <MenuItem value="Feature Branch">Feature Branch</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  label="Date Filter"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <IconButton size="small">
                        <SearchIcon />
                      </IconButton>
                    ),
                  }}
                />
              </Box>
            </Box>

            {/* Data Table */}
            <Box sx={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={draftRows}
                columns={draftColumns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                disableSelectionOnClick
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: 1,
                  backgroundColor: "#fafafa",
                  "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #e0e0e0",
                    borderRight: "1px solid #f0f0f0",
                  },
                  "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f5f5f5",
                    borderBottom: "2px solid #e0e0e0",
                  },
                  "& .MuiDataGrid-columnHeader": {
                    borderRight: "1px solid #e0e0e0",
                    backgroundColor: "#f5f5f5",
                  },
                  "& .grey-header": {
                    backgroundColor: "#f5f5f5",
                  },
                  "& .MuiDataGrid-cell:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.02)",
                  },
                  "& .MuiDataGrid-virtualScroller": {
                    backgroundColor: "#fff",
                  },
                }}
              />
            </Box>
          </Paper>

          {/* Total Drafts Table Section */}
          <Paper
            elevation={2}
            sx={{ mt: 5, p: 3, borderRadius: 2, width: "100%" }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  Total Drafts
                </Typography>
                <Chip
                  label={`${totalDraftRows.length} Drafts`}
                  color="info"
                  variant="outlined"
                  size="small"
                />
              </Box>
              <IconButton 
                sx={{ 
                  color: "grey.500",
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Box>

            {/* Filters Row */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3,
                width: "100%",
              }}
            >
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Project</InputLabel>
                  <Select
                    value={totalProjectFilter}
                    label="Select Project"
                    onChange={(e) => setTotalProjectFilter(e.target.value)}
                  >
                    <MenuItem value="">All Projects</MenuItem>
                    <MenuItem value="Website Redesign">
                      Website Redesign
                    </MenuItem>
                    <MenuItem value="Mobile App">Mobile App</MenuItem>
                    <MenuItem value="API Integration">API Integration</MenuItem>
                    <MenuItem value="E-commerce Platform">
                      E-commerce Platform
                    </MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Branch</InputLabel>
                  <Select
                    value={totalBranchFilter}
                    label="Select Branch"
                    onChange={(e) => setTotalBranchFilter(e.target.value)}
                  >
                    <MenuItem value="">All Branches</MenuItem>
                    <MenuItem value="Main Branch">Main Branch</MenuItem>
                    <MenuItem value="Development">Development</MenuItem>
                    <MenuItem value="Feature Branch">Feature Branch</MenuItem>
                    <MenuItem value="Staging">Staging</MenuItem>
                    <MenuItem value="Production">Production</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  label="Date Filter"
                  value={totalDateFilter}
                  onChange={(e) => setTotalDateFilter(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search"
                  value={totalSearchQuery}
                  onChange={(e) => setTotalSearchQuery(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <IconButton size="small">
                        <SearchIcon />
                      </IconButton>
                    ),
                  }}
                />
              </Box>
            </Box>

            {/* Data Table */}
            <Box sx={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={totalDraftRows}
                columns={totalDraftColumns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                disableSelectionOnClick
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: 1,
                  backgroundColor: "#fafafa",
                  "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #e0e0e0",
                    borderRight: "1px solid #f0f0f0",
                  },
                  "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f5f5f5",
                    borderBottom: "2px solid #e0e0e0",
                  },
                  "& .MuiDataGrid-columnHeader": {
                    borderRight: "1px solid #e0e0e0",
                    backgroundColor: "#f5f5f5",
                  },
                  "& .grey-header": {
                    backgroundColor: "#f5f5f5",
                  },
                  "& .MuiDataGrid-cell:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.02)",
                  },
                  "& .MuiDataGrid-virtualScroller": {
                    backgroundColor: "#fff",
                  },
                }}
              />
            </Box>
          </Paper>

          {/* Complete Drafts Table Section */}
          <Paper
            elevation={2}
            sx={{ mt: 5, p: 3, borderRadius: 2, width: "100%" }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  Complete Drafts
                </Typography>
                <Chip
                  label={`${completeDraftRows.length} Drafts`}
                  color="success"
                  variant="outlined"
                  size="small"
                />
              </Box>
              <IconButton 
                sx={{ 
                  color: "grey.500",
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Box>

            {/* Filters Row */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3,
                width: "100%",
              }}
            >
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Project</InputLabel>
                  <Select
                    value={completeProjectFilter}
                    label="Select Project"
                    onChange={(e) => setCompleteProjectFilter(e.target.value)}
                  >
                    <MenuItem value="">All Projects</MenuItem>
                    <MenuItem value="Website Launch">Website Launch</MenuItem>
                    <MenuItem value="Mobile App">Mobile App</MenuItem>
                    <MenuItem value="API Integration">API Integration</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Branch</InputLabel>
                  <Select
                    value={completeBranchFilter}
                    label="Select Branch"
                    onChange={(e) => setCompleteBranchFilter(e.target.value)}
                  >
                    <MenuItem value="">All Branches</MenuItem>
                    <MenuItem value="Main Branch">Main Branch</MenuItem>
                    <MenuItem value="Production">Production</MenuItem>
                    <MenuItem value="Stable">Stable</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  label="Date Filter"
                  value={completeDateFilter}
                  onChange={(e) => setCompleteDateFilter(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: "1 1 200px", minWidth: "200px" }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search"
                  value={completeSearchQuery}
                  onChange={(e) => setCompleteSearchQuery(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <IconButton size="small">
                        <SearchIcon />
                      </IconButton>
                    ),
                  }}
                />
              </Box>
            </Box>

            {/* Data Table */}
            <Box sx={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={completeDraftRows}
                columns={completeDraftColumns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                disableSelectionOnClick
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: 1,
                  backgroundColor: "#fafafa",
                  "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #e0e0e0",
                    borderRight: "1px solid #f0f0f0",
                  },
                  "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f5f5f5",
                    borderBottom: "2px solid #e0e0e0",
                  },
                  "& .MuiDataGrid-columnHeader": {
                    borderRight: "1px solid #e0e0e0",
                    backgroundColor: "#f5f5f5",
                  },
                  "& .grey-header": {
                    backgroundColor: "#f5f5f5",
                  },
                  "& .MuiDataGrid-cell:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.02)",
                  },
                  "& .MuiDataGrid-virtualScroller": {
                    backgroundColor: "#fff",
                  },
                }}
              />
            </Box>
          </Paper>

          {/* Pie Charts Section */}
          <Box sx={{ display: "flex", gap: 3, mt: 3, flexWrap: "wrap" }}>
            {/* Branch Wise Customers - Left Side */}
            <Box sx={{ flex: "1 1 48%", minWidth: 300 }}>
              <Paper
                elevation={2}
                sx={{ p: 3, borderRadius: 2, height: "100%" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight={600}>
                    Branch Wise Customers
                  </Typography>
                  <IconButton 
                    sx={{ 
                      color: "grey.500",
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 300,
                  }}
                >
                  <PieChart
                    series={[
                      {
                        data: branchCustomerData,
                        innerRadius: 30,
                        outerRadius: 100,
                        paddingAngle: 2,
                        cornerRadius: 5,
                        highlightScope: { fade: "global", highlight: "item" },
                        faded: {
                          innerRadius: 30,
                          additionalRadius: -30,
                          color: "gray",
                        },
                      },
                    ]}
                    width={400}
                    height={300}
                    slotProps={{
                      legend: {
                        hidden: true,
                      },
                      tooltip: {
                        trigger: "item",
                      },
                    }}
                  />
                </Box>
              </Paper>
            </Box>

            {/* Branch Wise Projects - Right Side */}
            <Box sx={{ flex: "1 1 48%", minWidth: 300 }}>
              <Paper
                elevation={2}
                sx={{ p: 3, borderRadius: 2, height: "100%" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight={600}>
                    Branch Wise Projects
                  </Typography>
                  <IconButton 
                    sx={{ 
                      color: "grey.500",
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 300,
                  }}
                >
                  <PieChart
                    series={[
                      {
                        data: branchProjectData,
                        innerRadius: 30,
                        outerRadius: 100,
                        paddingAngle: 2,
                        cornerRadius: 5,
                        highlightScope: { fade: "global", highlight: "item" },
                        faded: {
                          innerRadius: 30,
                          additionalRadius: -30,
                          color: "gray",
                        },
                      },
                    ]}
                    width={400}
                    height={300}
                    slotProps={{
                      legend: {
                        hidden: true,
                      },
                      tooltip: {
                        trigger: "item",
                      },
                    }}
                  />
                </Box>
              </Paper>
            </Box>
          </Box>

          {/* Project Wise Tables Section */}
          <Box sx={{ display: 'flex', gap: 3, mt: 3, flexWrap: 'wrap' }}>
            {/* Project Wise Customers - Left Side */}
            <Box sx={{ flex: '1 1 48%', minWidth: 300 }}>
              <Paper
                elevation={2}
                sx={{ p: 3, borderRadius: 2, height: '100%' }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight={600}>
                    Project Wise Customers
                  </Typography>
                  <IconButton 
                    sx={{ 
                      color: 'grey.500',
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Box>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}
                          align="left"
                        >
                          Customers
                        </TableCell>
                        <TableCell
                          sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}
                        >
                          Project Name
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {projectWiseCustomersData.map((row, index) => (
                        <TableRow key={index} hover>
                          <TableCell align="left" sx={{ fontWeight: 600 }}>
                            {row.customersCount}
                          </TableCell>
                          <TableCell align="left">{row.projectName}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>

            {/* Project Wise Drafts - Right Side */}
            <Box sx={{ flex: '1 1 48%', minWidth: 300 }}>
              <Paper
                elevation={2}
                sx={{ p: 3, borderRadius: 2, height: '100%' }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight={600}>
                    Project Wise Drafts
                  </Typography>
                  <IconButton 
                    sx={{ 
                      color: 'grey.500',
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Box>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}
                          align="left"
                        >
                          Drafts
                        </TableCell>
                        <TableCell
                          sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}
                          align="left"
                        >
                          Project Name
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {projectWiseDraftsData.map((row, index) => (
                        <TableRow key={index} hover>
                          <TableCell align="left" sx={{ fontWeight: 600 }}>
                            {row.draftsCount}
                          </TableCell>
                          <TableCell align="left">{row.projectName}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>
          </Box>
        </Paper>

        {/* New Draft Modal */}
        <NewDraftModal
          open={newDraftModalOpen}
          onClose={handleCloseNewDraftModal}
          onSelectOption={handleSelectOption}
        />
      </Box>
    </Box>
  );
}