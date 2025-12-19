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
import "./GroupComponentsList.scss";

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

export default function GroupComponentsList() {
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
  const groupComponentsCount = 18;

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
      case 'edit_group':
        console.log('Editing group:', rowData);
        break;
      case 'delete_group':
        console.log('Deleting group:', rowData);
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

  // Table data for group components with 7 columns
  const tableData = [
    {
      componentName: "Distribution Group A",
      shortenRepresentation: "DG-A",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Main distribution group for primary network"
    },
    {
      componentName: "Feeder Group B",
      shortenRepresentation: "FG-B",
      nodeType: "Secondary",
      endNode: "End Node",
      groupIcon: "",
      description: "Feeder group serving secondary circuits"
    },
    {
      componentName: "Transformer Group C",
      shortenRepresentation: "TG-C",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Transformer grouping for voltage conversion"
    },
    {
      componentName: "Switchgear Group D",
      shortenRepresentation: "SG-D",
      nodeType: "Tertiary",
      endNode: "End Node",
      groupIcon: "",
      description: "Switchgear protection group"
    },
    {
      componentName: "Control Group E",
      shortenRepresentation: "CG-E",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Central control and monitoring group"
    },
    {
      componentName: "Protection Group F",
      shortenRepresentation: "PG-F",
      nodeType: "Secondary",
      endNode: "End Node",
      groupIcon: "",
      description: "Protection relay grouping"
    },
    {
      componentName: "Measurement Group G",
      shortenRepresentation: "MG-G",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Measurement and metering group"
    },
    {
      componentName: "Communication Group H",
      shortenRepresentation: "COM-H",
      nodeType: "Tertiary",
      endNode: "End Node",
      groupIcon: "",
      description: "Communication and data transfer group"
    },
    {
      componentName: "Automation Group I",
      shortenRepresentation: "AG-I",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Automation and control systems group"
    },
    {
      componentName: "Safety Group J",
      shortenRepresentation: "SG-J",
      nodeType: "Secondary",
      endNode: "End Node",
      groupIcon: "",
      description: "Safety and emergency systems group"
    },
    {
      componentName: "Backup Group K",
      shortenRepresentation: "BG-K",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Backup power and redundancy group"
    },
    {
      componentName: "Monitoring Group L",
      shortenRepresentation: "MON-L",
      nodeType: "Tertiary",
      endNode: "End Node",
      groupIcon: "",
      description: "Real-time monitoring and alert group"
    },
    {
      componentName: "Analysis Group M",
      shortenRepresentation: "AN-M",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Data analysis and reporting group"
    },
    {
      componentName: "Integration Group N",
      shortenRepresentation: "IG-N",
      nodeType: "Secondary",
      endNode: "End Node",
      groupIcon: "",
      description: "System integration and interface group"
    },
    {
      componentName: "Maintenance Group O",
      shortenRepresentation: "MT-O",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Maintenance and service scheduling group"
    },
    {
      componentName: "Quality Group P",
      shortenRepresentation: "QG-P",
      nodeType: "Tertiary",
      endNode: "End Node",
      groupIcon: "",
      description: "Quality control and standards group"
    },
    {
      componentName: "Testing Group Q",
      shortenRepresentation: "TEST-Q",
      nodeType: "Primary",
      endNode: "Outer Node",
      groupIcon: "",
      description: "Testing and validation group"
    },
    {
      componentName: "Documentation Group R",
      shortenRepresentation: "DOC-R",
      nodeType: "Secondary",
      endNode: "End Node",
      groupIcon: "",
      description: "Documentation and records management group"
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
          <Table sx={{ minWidth: 800 }} aria-label="group components table">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Component name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Shorten representation</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Node type</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>End Node/Outer Node</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Group icon</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Description</TableCell>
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

                  {/* Shorten Representation Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 'medium' }}>
                      {row.shortenRepresentation}
                    </Typography>
                  </TableCell>

                  {/* Node Type Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '4px 12px',
                        borderRadius: '12px',
                        backgroundColor: row.nodeType === 'Primary' ? '#e3f2fd' : 
                                        row.nodeType === 'Secondary' ? '#f3e5f5' : '#e8f5e8',
                        color: row.nodeType === 'Primary' ? '#1565c0' : 
                              row.nodeType === 'Secondary' ? '#7b1fa2' : '#2e7d32',
                        fontSize: '0.75rem',
                        fontWeight: 'medium'
                      }}
                    >
                      {row.nodeType}
                    </Box>
                  </TableCell>

                  {/* End Node/Outer Node Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {row.endNode}
                    </Typography>
                  </TableCell>

                  {/* Group Icon Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#999', fontStyle: 'italic' }}>
                      {row.groupIcon || '-'}
                    </Typography>
                  </TableCell>

                  {/* Description Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.8rem' }}>
                      {row.description}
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
    <Box className="group-components-list-container">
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
            Group Components List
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
        <Paper elevation={3} className="group-components-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                GROUP COMPONENTS LIST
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
                    placeholder="Search group components"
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

            {/* Group Components Topic Section with Count */}
            <Box className="group-components-topic-section">
              <Box className="group-components-topic-container">
                <Typography 
                  variant="h5" 
                  className="group-components-topic-text"
                  sx={{ color: '#FF8400' }}
                >
                  GROUP COMPONENTS
                </Typography>
                <Box className="group-components-count-badge">
                  <Typography 
                    variant="h6" 
                    className="group-components-count-text"
                  >
                    {groupComponentsCount.toString().padStart(2, '0')}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Third Divider below group components topic section */}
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