import React, { useState, useRef } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import FilterField from '../../components/FilterField/FilterField';
import DateField from '../../components/DateField/DateField';
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
import DownloadPopup from '../../components/Popups/DownloadPopup';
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
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import "./AssetsReport.scss";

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

export default function AssetsReport() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  // State for filter fields
  const [branchFilter, setBranchFilter] = useState([]);
  const [cscAreaFilter, setCscAreaFilter] = useState([]);
  const [assetCategoryFilter, setAssetCategoryFilter] = useState([]);
  const [dateFilter, setDateFilter] = useState([]);
  const [searchFilter, setSearchFilter] = useState("");

  // Popup states
  const [downloadPopupOpen, setDownloadPopupOpen] = useState(false);
  
  // Refs for popup positioning
  const downloadAnchorRef = useRef(null);

  // Sample data
  const itemsCount = 4;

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

  const assetCategoryOptions = [
    { value: '11kv_ug', label: '11KV UG' },
    { value: '11kv_oh_dc', label: '11KV OH/DC' },
    { value: '11kv_oh_sc', label: '11KV OH/SC' },
    { value: '11kv_oh_sc_lv', label: '11KV OH/SC+LV' }
  ];

  // Table data
  const tableData = [
    {
      branch: { name: 'Galle Branch', csc: 'CSC - Hikaduwa' },
      accountNo: '8-1-5-24',
      assetCategory: '11KV UG',
      units: 'KM - Kilometer',
      openingBalance: '15.958',
      additions: { date: '2025/02/26', value: '0.500' },
      removals: { date: '2025/02/26', value: '0.500' },
      balanceYTD: '15.458'
    },
    {
      branch: { name: 'Galle Branch', csc: 'CSC - Ambalangoda' },
      accountNo: '8-1-5-25',
      assetCategory: '11KV OH/DC',
      units: 'KM - Kilometer',
      openingBalance: '4.900',
      additions: { date: '2025/02/26', value: '0.555' },
      removals: { date: '2025/02/26', value: '0.555' },
      balanceYTD: '5.455'
    },
    {
      branch: { name: 'Galle Branch', csc: 'CSC - Galle' },
      accountNo: '8-1-5-26',
      assetCategory: '11KV OH/SC',
      units: 'KM - Kilometer',
      openingBalance: '24.407',
      additions: { date: '2025/02/26', value: '1.655' },
      removals: { date: '2025/02/26', value: '1.655' },
      balanceYTD: '22.752'
    },
    {
      branch: { name: 'Galle Branch', csc: 'CSC - Hikkaduwa' },
      accountNo: '8-1-5-27',
      assetCategory: '11KV OH/SC+LV',
      units: 'KM - Kilometer',
      openingBalance: '93.481',
      additions: { date: '2025/02/26', value: '17.850' },
      removals: { date: '2025/02/26', value: '17.850' },
      balanceYTD: '111.331'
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
          <Table sx={{ minWidth: 650 }} aria-label="assets report table">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Branch name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Account No</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Asset category</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Units</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Opening balance</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Additions</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Removals</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#333', padding: '12px 16px' }}>Balance YTD</TableCell>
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

                  {/* Account No Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {row.accountNo}
                    </Typography>
                  </TableCell>

                  {/* Asset Category Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {row.assetCategory}
                    </Typography>
                  </TableCell>

                  {/* Units Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {row.units}
                    </Typography>
                  </TableCell>

                  {/* Opening Balance Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {row.openingBalance}
                    </Typography>
                  </TableCell>

                  {/* Additions Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.additions.date}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#d32f2f', fontSize: '0.75rem', fontWeight: 'bold' }}>
                        - {row.additions.value}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Removals Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {row.removals.date}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem' }}>
                        - {row.removals.value}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Balance YTD Column */}
                  <TableCell sx={{ padding: '10px 16px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#333' }}>
                      {row.balanceYTD}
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

  return (
    <Box className="assets-report-container">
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
            Assets Report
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
        <Paper elevation={3} className="assets-report-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                ASSETS REPORTS
              </Typography>
              <Typography variant="body1" className="header-subtitle">
                Evaluating all asset details through a variety of parameters.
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
                    label="Assets category"
                    value={assetCategoryFilter}
                    onChange={handleFilterChange(setAssetCategoryFilter)}
                    options={assetCategoryOptions}
                    placeholder="Select asset category"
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

            {/* New Topic Section with Items Count */}
            <Box className="items-topic-section">
              <Box className="items-topic-container">
                <Typography 
                  variant="h5" 
                  className="items-topic-text"
                  sx={{ color: '#FF8400' }}
                >
                  ITEMS
                </Typography>
                <Box className="items-count-badge">
                  <Typography 
                    variant="h6" 
                    className="items-count-text"
                  >
                    {itemsCount.toString().padStart(2, '0')}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Fourth Divider below items topic section */}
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
    </Box>
  );
}