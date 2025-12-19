import React, { useState, useRef } from "react";
import Sidebar from "../../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../../components/Buttons/ButtonWithIcon';
import InputFieldWithIcon from '../../../components/InputFields/InputFieldWithIcon';
import DownloadPopup from '../../../components/Popups/DownloadPopup';
import ActionPopup from '../../../components/Popups/ActionPopup';
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Paper,
  Divider,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  useTheme
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import "./ComponentsList.scss";

const drawerWidth = 240;

// Enhanced Pagination Actions Component
function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
        size="large"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
        size="large"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
        size="large"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
        size="large"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

export default function ComponentsList() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  // State for search field
  const [searchFilter, setSearchFilter] = useState("");

  // Popup states
  const [downloadPopupOpen, setDownloadPopupOpen] = useState(false);
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  
  // Refs for popup positioning
  const downloadAnchorRef = useRef(null);
  const actionAnchorRefs = useRef({});

  // Sample data
  const componentsCount = 58;

  const handleBack = () => {
    console.log("Back button clicked");
  };

  // Download popup handlers
  const handleDownloadOpen = () => {
    setDownloadPopupOpen(true);
  };

  const handleDownloadClose = () => {
    setDownloadPopupOpen(false);
  };

  const handleDownload = (format) => {
    console.log(`Downloading as ${format}`);
    // Handle the download logic here based on the format
  };

  // Action popup handlers
  const handleActionOpen = (event, row, index) => {
    event.stopPropagation();
    setSelectedRowIndex(index);
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
    setSelectedRowIndex(null);
  };

  const handleAction = (action, rowData) => {
    console.log(`Action: ${action} for row:`, rowData);
    // Handle the action logic here
    switch (action) {
      case 'view_details':
        console.log('Viewing details for:', rowData);
        break;
      case 'edit_component':
        console.log('Editing component:', rowData);
        break;
      case 'delete_component':
        console.log('Deleting component:', rowData);
        break;
      default:
        break;
    }
  };

  // Handler for search input change
  const handleSearchChange = (e) => {
    console.log('Search changed:', e.target.value);
    setSearchFilter(e.target.value);
  };

  // Table data for components with 9 columns
  const tableData = [
    {
      componentName: "End Point",
      shortenName: "C-E",
      direction: "Top",
      numberOfNodes: "01 Node",
      voltageLevel: "11KVA113 (3x25mm^2 AL)",
      icon: "",
      ruleName: "End point rule",
      ruleDetails: "Standard end point configuration with safety protocols"
    },
    {
      componentName: "Earthing Point",
      shortenName: "C-G",
      direction: "Left",
      numberOfNodes: "01 Node",
      voltageLevel: "33KVA331 (3x35mm^2 CU)",
      icon: "",
      ruleName: "Earthing point rule",
      ruleDetails: "Grounding system with proper earth resistance measurement"
    },
    {
      componentName: "Feeding Point",
      shortenName: "C-F",
      direction: "Right",
      numberOfNodes: "01 Node",
      voltageLevel: "22KVA225 (3x50mm^2 AL)",
      icon: "",
      ruleName: "Feeding point rule",
      ruleDetails: "Power distribution feed with overload protection"
    },
    {
      componentName: "Measurement",
      shortenName: "C-M",
      direction: "Right",
      numberOfNodes: "01 Node",
      voltageLevel: "15KVA152 (3x16mm^2 CU)",
      icon: "",
      ruleName: "Measurement rule",
      ruleDetails: "Precision measurement with calibration standards"
    },
    {
      componentName: "Distribution Point",
      shortenName: "C-D",
      direction: "Top",
      numberOfNodes: "01 Node",
      voltageLevel: "66KVA663 (3x95mm^2 AL)",
      icon: "",
      ruleName: "Distribution rule",
      ruleDetails: "Multi-point distribution with load balancing"
    },
    {
      componentName: "Control Point",
      shortenName: "C-C",
      direction: "Left",
      numberOfNodes: "01 Node",
      voltageLevel: "12KVA124 (3x70mm^2 CU)",
      icon: "",
      ruleName: "Control point rule",
      ruleDetails: "System control and monitoring protocols"
    },
    {
      componentName: "Terminal Point",
      shortenName: "C-T",
      direction: "Right",
      numberOfNodes: "01 Node",
      voltageLevel: "18KVA186 (3x120mm^2 AL)",
      icon: "",
      ruleName: "Terminal rule",
      ruleDetails: "Connection termination with insulation standards"
    },
    {
      componentName: "Junction Point",
      shortenName: "C-J",
      direction: "Top",
      numberOfNodes: "01 Node",
      voltageLevel: "24KVA247 (3x150mm^2 CU)",
      icon: "",
      ruleName: "Junction rule",
      ruleDetails: "Multi-connection junction with safety isolation"
    },
    {
      componentName: "Monitoring Point",
      shortenName: "C-MP",
      direction: "Left",
      numberOfNodes: "01 Node",
      voltageLevel: "9KVA093 (3x10mm^2 AL)",
      icon: "",
      ruleName: "Monitoring rule",
      ruleDetails: "Real-time monitoring with data logging"
    },
    {
      componentName: "Safety Point",
      shortenName: "C-S",
      direction: "Right",
      numberOfNodes: "01 Node",
      voltageLevel: "42KVA425 (3x185mm^2 CU)",
      icon: "",
      ruleName: "Safety rule",
      ruleDetails: "Emergency shutdown and safety protocols"
    },
    {
      componentName: "Input Point",
      shortenName: "C-I",
      direction: "Top",
      numberOfNodes: "01 Node",
      voltageLevel: "27KVA278 (3x240mm^2 AL)",
      icon: "",
      ruleName: "Input rule",
      ruleDetails: "Signal input processing and validation"
    },
    {
      componentName: "Output Point",
      shortenName: "C-O",
      direction: "Left",
      numberOfNodes: "01 Node",
      voltageLevel: "36KVA369 (3x300mm^2 CU)",
      icon: "",
      ruleName: "Output rule",
      ruleDetails: "Output signal conditioning and protection"
    }
  ];

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Custom Table Component with Enhanced Pagination
  const CustomTable = () => {
    return (
      <Box>
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '8px 8px 0 0' }}>
          <Table sx={{ minWidth: 800 }} aria-label="components table">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Component name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Shorten name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Direction</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Number of nodes</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Voltage level</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Icon</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Rule Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Rule details</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
                <TableRow 
                  key={index}
                  sx={{ 
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { backgroundColor: '#fafafa' }
                  }}
                >
                  {/* Component Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {row.componentName}
                    </Typography>
                  </TableCell>

                  {/* Shorten Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {row.shortenName}
                    </Typography>
                  </TableCell>

                  {/* Direction Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {row.direction}
                    </Typography>
                  </TableCell>

                  {/* Number of Nodes Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {row.numberOfNodes}
                    </Typography>
                  </TableCell>

                  {/* Voltage Level Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.8rem' }}>
                      {row.voltageLevel}
                    </Typography>
                  </TableCell>

                  {/* Icon Column - Leave blank as requested */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#999', fontStyle: 'italic' }}>
                      {row.icon || '-'}
                    </Typography>
                  </TableCell>

                  {/* Rule Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 'medium' }}>
                      {row.ruleName}
                    </Typography>
                  </TableCell>

                  {/* Rule Details Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.8rem' }}>
                      {row.ruleDetails}
                    </Typography>
                  </TableCell>

                  {/* Action Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Button
                      ref={el => actionAnchorRefs.current[index] = el}
                      variant="outlined"
                      endIcon={<ArrowDropDownOutlinedIcon />}
                      onClick={(e) => handleActionOpen(e, row, index)}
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
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        {/* Enhanced Pagination */}
        <Paper 
          elevation={0} 
          sx={{ 
            border: '1px solid #e0e0e0',
            borderTop: 'none',
            borderBottomLeftRadius: '8px',
            borderBottomRightRadius: '8px',
            backgroundColor: '#fafafa'
          }}
        >
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={tableData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            ActionsComponent={TablePaginationActions}
            sx={{
              '& .MuiTablePagination-toolbar': {
                minHeight: '52px',
                padding: '0 16px',
              },
              '& .MuiTablePagination-selectLabel': {
                margin: 0,
                fontSize: '0.875rem',
                color: '#666',
              },
              '& .MuiTablePagination-displayedRows': {
                margin: 0,
                fontSize: '0.875rem',
                color: '#333',
                fontWeight: '500',
              },
              '& .MuiTablePagination-select': {
                fontSize: '0.875rem',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                padding: '4px 8px',
                backgroundColor: 'white',
              },
              '& .MuiTablePagination-actions': {
                marginLeft: '8px',
              }
            }}
          />
        </Paper>
      </Box>
    );
  };

  return (
    <Box className="components-list-container">
      <Sidebar open={open} toggleDrawer={toggleDrawer} />

      <AppBar 
        position="fixed"
        elevation={1}
        className={`app-bar ${open ? "app-bar-open" : "app-bar-closed"}`}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
        }}
      >
        <Toolbar className="toolbar">
          <IconButton 
            edge="start" 
            onClick={toggleDrawer} 
            className="menu-button"
            size="large"
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" component="div" className="title">
            Components List
          </Typography>

          <div className="action-buttons">
            <IconButton size="large" aria-label="notifications" className="notification-button">
              <NotificationsIcon />
            </IconButton>

            <IconButton 
              size="large" 
              onClick={handleProfileOpen} 
              className="profile-button"
            >
              <Avatar className="avatar">R</Avatar>
            </IconButton>
          </div>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            className="profile-menu"
          >
            <MenuItem onClick={handleProfileClose}>Profile</MenuItem>
            <MenuItem onClick={handleProfileClose}>Settings</MenuItem>
            <MenuItem onClick={handleProfileClose}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box className={`main-content ${open ? "main-content-open" : "main-content-closed"}`}>
        {/* Main Card Container */}
        <Paper elevation={3} className="components-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                COMPONENTS LIST
              </Typography>
              {/* No subtitle as requested */}
            </Box>
            
            <Divider orientation="vertical" className="vertical-divider" flexItem />
            
            <Box className="header-right">
              <Button 
                className="back-button"
                onClick={handleBack}
                startIcon={<ArrowLeftRoundedIcon className="back-icon" />}
              >
                BACK
              </Button>
            </Box>
          </Box>
          
          <Divider className="header-divider" />
          
          {/* Content Section */}
          <Box className="card-content">
            {/* First Divider below header */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>
            
            {/* Search and Download Button Row */}
            <Box className="search-download-section">
              <Box className="search-download-row">
                <Box className="search-input-item">
                  <InputFieldWithIcon 
                    label="Search"
                    value={searchFilter}
                    onChange={handleSearchChange}
                    placeholder="Search components"
                    iconName="search"
                    width="100%"
                  />
                </Box>
                <Box className="download-button-item">
                  <div ref={downloadAnchorRef}>
                    <ButtonWithIcon 
                      name="DOWNLOAD"
                      onClick={handleDownloadOpen}
                      icon={<FileDownloadOutlinedIcon />}
                    />
                  </div>
                </Box>
              </Box>
            </Box>

            {/* Second Divider below search and download */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Components Topic Section with Count */}
            <Box className="components-topic-section">
              <Box className="components-topic-container">
                <Typography 
                  variant="h5" 
                  className="components-topic-text"
                  sx={{ color: '#FF8400' }}
                >
                  COMPONENTS
                </Typography>
                <Box className="components-count-badge">
                  <Typography 
                    variant="h6" 
                    className="components-count-text"
                  >
                    {componentsCount.toString().padStart(2, '0')}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Third Divider below components topic section */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Table Section */}
            <Box className="table-section">
              <CustomTable />
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Download Popup */}
      <DownloadPopup
        open={downloadPopupOpen}
        onClose={handleDownloadClose}
        anchorEl={downloadAnchorRef.current}
        onDownload={handleDownload}
      />

      {/* Single Action Popup */}
      {actionPopupOpen && selectedRowIndex !== null && (
        <ActionPopup
          open={actionPopupOpen}
          onClose={handleActionClose}
          anchorEl={actionAnchorRefs.current[selectedRowIndex]}
          onAction={handleAction}
          rowData={tableData[selectedRowIndex]}
        />
      )}
    </Box>
  );
}