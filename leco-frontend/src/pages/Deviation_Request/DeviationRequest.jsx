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
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'; // Add this import
import "./DeviationRequest.scss";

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

export default function DeviationRequest() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  // State for filter fields
  const [branchFilter, setBranchFilter] = useState([]);
  const [cscAreaFilter, setCscAreaFilter] = useState([]);
  const [projectFilter, setProjectFilter] = useState([]);
  const [dateFilter, setDateFilter] = useState([]);
  const [searchFilter, setSearchFilter] = useState("");

  // Popup states
  const [downloadPopupOpen, setDownloadPopupOpen] = useState(false);
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  
  // Refs for popup positioning
  const downloadAnchorRef = useRef(null);
  const actionAnchorRefs = useRef({});

  // Sample data - you can replace this with actual data
  const requestCount = 4;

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

  // Action popup handlers - FIXED VERSION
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
      case 'start_draft':
        console.log('Starting draft for:', rowData);
        break;
      case 'deviation_details':
        console.log('Showing deviation details for:', rowData);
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

  // Sample options for each filter (replace with your actual data)
  const branchOptions = [
    { value: 'branch1', label: 'Branch 1' },
    { value: 'branch2', label: 'Branch 2' },
    { value: 'branch3', label: 'Branch 3' }
  ];

  const cscAreaOptions = [
    { value: 'area1', label: 'Area 1' },
    { value: 'area2', label: 'Area 2' },
    { value: 'area3', label: 'Area 3' }
  ];

  const projectOptions = [
    { value: 'project1', label: 'Project 1' },
    { value: 'project2', label: 'Project 2' },
    { value: 'project3', label: 'Project 3' }
  ];

  // Table data
  const tableData = [
    {
      project: { name: 'Project Alfa', code: '#001' },
      branch: { name: 'Galle Branch', csc: 'CSC - Hikaduwa' },
      draft: { code: 'DRFT_#6621', description: '345/3, Rathgama to 22/4 , Koswatha ihala road' },
      dataSource: { name: 'Mr. Peiris Serasinghe', initials: 'PS' },
      arrivalDate: '2025, Mar 10'
    },
    {
      project: { name: 'Project Beta', code: '#004' },
      branch: { name: 'Galle Branch', csc: 'CSC - Ambalangoda' },
      draft: { code: 'DRFT_#7893', description: '78/2 Kandy Rd road to 56/1, Dippitigoda road' },
      dataSource: { name: 'Terans Wimalasuriya', initials: 'TW' },
      arrivalDate: '2025, Mar 12'
    },
    {
      project: { name: 'Project Gama', code: '#003' },
      branch: { name: 'Galle Branch', csc: 'CSC - Galle' },
      draft: { code: 'DRFT_#5634', description: '234, Jagath mawatha road to 24/2, Galle road' },
      dataSource: { name: 'Mr. Susil Mallawarachchi', initials: 'SM' },
      arrivalDate: '2025, Mar 15'
    },
    {
      project: { name: 'Project Delta', code: '#005' },
      branch: { name: 'Galle Branch', csc: 'CSC - Hikkaduwa' },
      draft: { code: 'DRFT_#8923', description: 'Thelangapatha road to 234, dalugama Road' },
      dataSource: { name: 'Mr. Peiris Serasinghe', initials: 'PS' },
      arrivalDate: '2025, Mar 18'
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
          <Table sx={{ minWidth: 650 }} aria-label="deviation requests table">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Project name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Branch name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Draft name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Data sourced from</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Arrival date</TableCell>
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
                  {/* Project Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.project.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem' }}>
                        {row.project.code}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Branch Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.branch.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem' }}>
                        {row.branch.csc}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Draft Name Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#1976d2' }}>
                        {row.draft.code}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem', maxWidth: '200px' }}>
                        {row.draft.description}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Data Sourced From Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar 
                        sx={{ 
                          width: 32, 
                          height: 32, 
                          fontSize: '0.75rem',
                          bgcolor: getAvatarColor(row.dataSource.initials)
                        }}
                      >
                        {row.dataSource.initials}
                      </Avatar>
                      <Divider orientation="vertical" flexItem sx={{ height: 24, borderColor: '#e0e0e0', borderWidth: '1px' }} />
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.dataSource.name}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Arrival Date Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>
                      {row.arrivalDate}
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

  // Function to generate consistent avatar colors based on initials
  const getAvatarColor = (initials) => {
    const colors = [
      '#1976d2', '#2e7d32', '#ed6c02', '#d32f2f', 
      '#7b1fa2', '#00796b', '#388e3c', '#f57c00'
    ];
    const index = initials.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <Box className="deviation-request-container">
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
            Deviation Request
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
        <Paper elevation={3} className="deviation-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                DEVIATION REQUESTS
              </Typography>
              <Typography variant="body1" className="header-subtitle">
                Summary of deviation request tasks & a request for the approval.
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
            
            {/* Filter Fields and Download Button Row */}
            <Box className="filters-section">
              <Box className="filters-row">
                <Box className="filter-field-item">
                  <FilterField 
                    label="Branch"
                    value={branchFilter}
                    onChange={handleFilterChange(setBranchFilter)}
                    options={branchOptions}
                    placeholder="Select branch"
                  />
                </Box>
                <Box className="filter-field-item">
                  <FilterField 
                    label="CSC"
                    value={cscAreaFilter}
                    onChange={handleFilterChange(setCscAreaFilter)}
                    options={cscAreaOptions}
                    placeholder="Select csc area"
                  />
                </Box>
                <Box className="filter-field-item">
                  <FilterField 
                    label="Project"
                    value={projectFilter}
                    onChange={handleFilterChange(setProjectFilter)}
                    options={projectOptions}
                    placeholder="Select project"
                  />
                </Box>
                <Box className="download-button-item">
                  <div ref={downloadAnchorRef}>
                    <ButtonWithIcon 
                      name="DOWNLOAD"
                      onClick={handleDownloadOpen}
                      icon={<FileDownloadOutlinedIcon />} // Add this line
                    />
                  </div>
                </Box>
              </Box>
            </Box>

            {/* Second Divider below filter fields */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Date and Search Fields Row */}
            <Box className="search-section">
              <Box className="search-fields-row">
                <Box className="date-filter-item">
                  <DateField 
                    label="Date"
                    value={dateFilter}
                    onChange={handleDateChange}
                    placeholder="Select date range"
                  />
                </Box>
                <Box className="search-input-item">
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

            {/* New Topic Section with Request Count */}
            <Box className="requests-topic-section">
              <Box className="requests-topic-container">
                <Typography 
                  variant="h5" 
                  className="requests-topic-text"
                  sx={{ color: '#FF8400' }}
                >
                  DEVIATION REQUESTS
                </Typography>
                <Box className="request-count-badge">
                  <Typography 
                    variant="h6" 
                    className="request-count-text"
                  >
                    {requestCount.toString().padStart(2, '0')}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Fourth Divider below requests topic section */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Table Section - Added below the last divider */}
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

      {/* Single Action Popup - FIXED VERSION */}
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