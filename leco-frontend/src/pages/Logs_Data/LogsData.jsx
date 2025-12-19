import React, { useState, useRef } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import FilterField from '../../components/FilterField/FilterField';
import DateField from '../../components/DateField/DateField';
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
import DownloadPopup from '../../components/Popups/DownloadPopup';
import ActionPopup from '../../components/Popups/ActionPopup';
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
import "./LogsData.scss";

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

export default function LogsData() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  // State for filter fields
  const [managementAreaFilter, setManagementAreaFilter] = useState([]);
  const [dateFilter, setDateFilter] = useState([]);
  const [actionFilter, setActionFilter] = useState([]);
  const [userFilter, setUserFilter] = useState([]);
  const [userRoleFilter, setUserRoleFilter] = useState([]);
  const [searchFilter, setSearchFilter] = useState("");

  // Popup states
  const [downloadPopupOpen, setDownloadPopupOpen] = useState(false);
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  
  // Refs for popup positioning
  const downloadAnchorRef = useRef(null);
  const actionAnchorRefs = useRef({});

  // Sample data
  const logsCount = 1024;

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
      case 'export_log':
        console.log('Exporting log for:', rowData);
        break;
      default:
        break;
    }
  };

  // Handler for filter changes
  const handleFilterChange = (setter) => (e) => {
    console.log('Filter changed:', e.target.value);
    setter(e.target.value);
  };

  // Handler for date field change
  const handleDateChange = (e) => {
    console.log('Date range selected:', e.target.value);
    setDateFilter(e.target.value);
  };

  // Handler for search input change
  const handleSearchChange = (e) => {
    console.log('Search changed:', e.target.value);
    setSearchFilter(e.target.value);
  };

  // Sample options for each filter
  const managementAreaOptions = [
    { value: 'area1', label: 'Management Area 1' },
    { value: 'area2', label: 'Management Area 2' },
    { value: 'area3', label: 'Management Area 3' }
  ];

  const actionOptions = [
    { value: 'login', label: 'User Login' },
    { value: 'logout', label: 'User Logout' },
    { value: 'create', label: 'Create Record' },
    { value: 'update', label: 'Update Record' },
    { value: 'delete', label: 'Delete Record' }
  ];

  const userOptions = [
    { value: 'user1', label: 'John Smith' },
    { value: 'user2', label: 'Sarah Johnson' },
    { value: 'user3', label: 'Mike Wilson' }
  ];

  const userRoleOptions = [
    { value: 'admin', label: 'Administrator' },
    { value: 'manager', label: 'Manager' },
    { value: 'user', label: 'User' },
    { value: 'viewer', label: 'Viewer' }
  ];

  // Updated Table data for logs with 7 columns
  const tableData = [
    {
      description: 'Site [www.leco.lk] | user: Peiris, insert data to user management successfully! #S00090',
      actionTime: 'Jul 28, 2025 | 02.45 PM',
      action: 'Insert',
      userId: '0002',
      username: 'Peiris Serasinghe',
      ipAddress: '192.168.1.105',
      role: 'Draftmen'
    },
    {
      description: 'Site [www.leco.lk] | user: Peiris, insert data to user management successfully! #S23241',
      actionTime: 'Jul 28, 2025 | 03.15 PM',
      action: 'Insert',
      userId: '0002',
      username: 'Peiris Serasinghe',
      ipAddress: '192.168.1.105',
      role: 'Draftmen'
    },
    {
      description: 'Site [www.leco.lk] | user: Praneeth, delete data to component management successfully! #S00892',
      actionTime: 'Jul 28, 2025 | 04.30 PM',
      action: 'Delete',
      userId: '0008',
      username: 'Praneeth Wijesinghe',
      ipAddress: '192.168.1.112',
      role: 'Super Administrator'
    },
    {
      description: 'Site [www.leco.lk] | user: Praneeth, delete data to component management successfully! #S007891',
      actionTime: 'Jul 28, 2025 | 05.45 PM',
      action: 'Delete',
      userId: '0008',
      username: 'Praneeth Wijesinghe',
      ipAddress: '192.168.1.112',
      role: 'Super Administrator'
    },
    {
      description: 'Site [www.leco.lk] | user: Kamal, update data to project management successfully! #S00912',
      actionTime: 'Jul 29, 2025 | 09.20 AM',
      action: 'Update',
      userId: '0012',
      username: 'Kamal Perera',
      ipAddress: '192.168.1.118',
      role: 'Manager'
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
          <Table sx={{ minWidth: 650 }} aria-label="logs data table">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Description</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Action time & date</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Action</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>User ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Username</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>IP address</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Role</TableCell>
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
                  {/* Description Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem', maxWidth: '400px' }}>
                      {row.description}
                    </Typography>
                  </TableCell>

                  {/* Action Time & Date Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>
                      {row.actionTime}
                    </Typography>
                  </TableCell>

                  {/* Action Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box 
                      sx={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '4px 12px',
                        borderRadius: '16px',
                        backgroundColor: getActionColor(row.action),
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}
                    >
                      {row.action}
                    </Box>
                  </TableCell>

                  {/* User ID Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>
                      {row.userId}
                    </Typography>
                  </TableCell>

                  {/* Username Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar 
                        sx={{ 
                          width: 32, 
                          height: 32, 
                          fontSize: '0.75rem',
                          bgcolor: getAvatarColor(row.username.split(' ').map(n => n[0]).join(''))
                        }}
                      >
                        {row.username.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.username}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* IP Address Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem' }}>
                      {row.ipAddress}
                    </Typography>
                  </TableCell>

                  {/* Role Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>
                      {row.role}
                    </Typography>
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

  // Function to generate consistent avatar colors based on initials
  const getAvatarColor = (initials) => {
    const colors = [
      '#1976d2', '#2e7d32', '#ed6c02', '#d32f2f', 
      '#7b1fa2', '#00796b', '#388e3c', '#f57c00'
    ];
    const index = initials.charCodeAt(0) % colors.length;
    return colors[index];
  };

  // Function to get action badge color
  const getActionColor = (action) => {
    switch (action.toLowerCase()) {
      case 'insert':
        return '#2e7d32'; // Green
      case 'delete':
        return '#d32f2f'; // Red
      case 'update':
        return '#ed6c02'; // Orange
      default:
        return '#666'; // Gray
    }
  };

  return (
    <Box className="logs-data-container">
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
            Logs Data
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
        <Paper elevation={3} className="logs-data-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                LOGS DATA
              </Typography>
              <Typography variant="body1" className="header-subtitle">
                Analyze all logs data using a variety of parameters.
              </Typography>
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
            {/* Thin Divider */}
            <Box className="section-spacing">
              <Divider className="thin-divider" />
            </Box>
            
            {/* First Row Filter Fields and Download Button */}
            <Box className="filters-section">
              <Box className="filters-row">
                <Box className="filter-field-item">
                  <FilterField 
                    label="Management area"
                    value={managementAreaFilter}
                    onChange={handleFilterChange(setManagementAreaFilter)}
                    options={managementAreaOptions}
                    placeholder="Select management area"
                  />
                </Box>
                <Box className="filter-field-item">
                  <DateField 
                    label="Date"
                    value={dateFilter}
                    onChange={handleDateChange}
                    placeholder="Select date or date range"
                  />
                </Box>
                <Box className="filter-field-item">
                  <FilterField 
                    label="Action"
                    value={actionFilter}
                    onChange={handleFilterChange(setActionFilter)}
                    options={actionOptions}
                    placeholder="Select action"
                  />
                </Box>
                <Box className="download-button-item">
                  <div ref={downloadAnchorRef}>
                    <ButtonWithIcon 
                      name="DOWNLOAD"
                      onClick={handleDownloadOpen}
                    />
                  </div>
                </Box>
              </Box>
            </Box>

            {/* Second Divider below filter fields */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Second Row Filter Fields with Search */}
            <Box className="search-section">
              <Box className="search-fields-row">
                <Box className="filter-field-item">
                  <FilterField 
                    label="User"
                    value={userFilter}
                    onChange={handleFilterChange(setUserFilter)}
                    options={userOptions}
                    placeholder="Select user"
                  />
                </Box>
                <Box className="filter-field-item">
                  <FilterField 
                    label="User role"
                    value={userRoleFilter}
                    onChange={handleFilterChange(setUserRoleFilter)}
                    options={userRoleOptions}
                    placeholder="Select user role"
                  />
                </Box>
                <Box className="filter-field-item">
                  <InputFieldWithIcon 
                    label="Search"
                    value={searchFilter}
                    onChange={handleSearchChange}
                    placeholder="Search"
                    iconName="search"
                    width="100%"
                  />
                </Box>
              </Box>
            </Box>

            {/* Third Divider below date and search fields */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Logs Record Section with Count */}
            <Box className="logs-topic-section">
              <Box className="logs-topic-container">
                <Typography 
                  variant="h5" 
                  className="logs-topic-text"
                  sx={{ color: '#FF8400' }}
                >
                  LOGS RECORD
                </Typography>
                <Box className="logs-count-badge">
                  <Typography 
                    variant="h6" 
                    className="logs-count-text"
                  >
                    {logsCount.toString().padStart(4, '0')}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Fourth Divider below logs topic section */}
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