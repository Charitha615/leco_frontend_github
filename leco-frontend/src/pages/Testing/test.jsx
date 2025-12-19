import React, { useState, useRef } from 'react';
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
import BtnCancel from '../../components/Buttons/BtnCancel';
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import InputField from '../../components/InputFields/InputField';
import FilterField from '../../components/FilterField/FilterField';
import DateField from '../../components/DateField/DateField';
import InputFieldPrimary from '../../components/InputFields/InputFieldPrimary';
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
import CustomPaginationActionsTable from '../../components/Table/Table';
import DownloadPopup from '../../components/Popups/DownloadPopup';
import ActionPopup from '../../components/Popups/ActionPopup';
import { Button, Box, Typography } from '@mui/material';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';

function Test() {
  const [inputValue, setInputValue] = useState('');
  const [filterValue, setFilterValue] = useState([]);
  const [selectedDateRange, setSelectedDateRange] = useState([]);

  // Popup states
  const [downloadPopupOpen, setDownloadPopupOpen] = useState(false);
  const [actionPopupOpen, setActionPopupOpen] = useState(false);
  
  // Refs for popup positioning
  const downloadAnchorRef = useRef(null);
  const actionAnchorRef = useRef(null);

  const handleButtonClick = () => {
    console.log('Button clicked!');
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    console.log('Input changed:', e.target.value);
  };

  const handleFilterChange = (e) => {
    setFilterValue(e.target.value);
    console.log('Filter changed:', e.target.value);
  };

  const handleDateRangeChange = (e) => {
    setSelectedDateRange(e.target.value);
    console.log('Date range selected:', e.target.value);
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
  const handleActionOpen = () => {
    setActionPopupOpen(true);
  };

  const handleActionClose = () => {
    setActionPopupOpen(false);
  };

  const handleAction = (action, rowData) => {
    console.log(`Action: ${action}`, rowData);
    // Handle the action logic here
    switch (action) {
      case 'start_draft':
        console.log('Starting draft');
        break;
      case 'deviation_details':
        console.log('Showing deviation details');
        break;
      default:
        break;
    }
  };

  // Sample row data for action popup
  const sampleRowData = {
    project: { name: 'Sample Project', code: '#001' },
    branch: { name: 'Sample Branch', csc: 'CSC - Sample' },
    draft: { code: 'DRFT_#1234', description: 'Sample description' },
    dataSource: { name: 'Sample User', initials: 'SU' },
    arrivalDate: '2025, Jan 01'
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: '2rem',
        padding: '3rem',
        minHeight: '100vh',
        backgroundColor: '#f9f9f9'
      }}
    >
      <h2>Component Preview</h2>

      {/* Button Examples */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <ButtonPrimary 
          name="Create Component" 
          onClick={handleButtonClick} 
        />
        <BtnCancel name="Cancel" />
        <ButtonWithIcon name="Download" />
      </div>

      {/* Popup Buttons Section */}
      <div style={{ 
        width: '100%', 
        maxWidth: '600px',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <Typography variant="h4" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          Popup Examples
        </Typography>
        
        <Box style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {/* Download Button with Popup */}
          <Box style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Typography variant="h6">Download Popup</Typography>
            <div ref={downloadAnchorRef}>
              <ButtonWithIcon 
                name="DOWNLOAD"
                onClick={handleDownloadOpen}
              />
            </div>
          </Box>

          {/* Action Button with Popup */}
          <Box style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Typography variant="h6">Action Popup</Typography>
            <Button
              ref={actionAnchorRef}
              variant="outlined"
              endIcon={<ArrowDropDownOutlinedIcon />}
              onClick={handleActionOpen}
              sx={{
                color: '#838383',
                borderColor: '#D6D9DE',
                backgroundColor: '#FAFBFC',
                textTransform: 'none',
                fontWeight: 'medium',
                fontSize: '0.875rem',
                padding: '8px 16px',
                borderRadius: '20px',
                minWidth: '120px',
                '&:hover': {
                  backgroundColor: '#f0f0f0',
                  borderColor: '#D6D9DE'
                }
              }}
            >
              ACTIONS
            </Button>
          </Box>
        </Box>
      </div>

      {/* Date Field Example */}
      <div style={{ 
        width: '100%', 
        maxWidth: '400px',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <DateField
          label="Date Range"
          value={selectedDateRange}
          onChange={handleDateRangeChange}
          placeholder="Select date range"
        />
        {selectedDateRange[0] && selectedDateRange[1] && (
          <p style={{ 
            textAlign: 'center', 
            marginTop: '1rem', 
            color: '#666',
            padding: '0.5rem',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            fontSize: '0.9rem'
          }}>
            Selected: {selectedDateRange[0].format('MMM D, YYYY')} – {selectedDateRange[1].format('MMM D, YYYY')}
          </p>
        )}
      </div>

      {/* Filter Field Example */}
      <div style={{ 
        width: '100%', 
        maxWidth: '400px',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <FilterField
          label="Status"
          value={filterValue}
          onChange={handleFilterChange}
          placeholder="Select status"
        />
      </div>

      {/* Input Field Examples */}
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <InputField 
          label="Basic Input"
          placeholder="Enter something..."
          value={inputValue}
          onChange={handleInputChange}
        />
      </div>
      
      {/* Primary Input Field Example */}
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <InputFieldPrimary
          label="Input with Icon"
          placeholder="Search..."
          onChange={handleInputChange}
        />
      </div>

      {/* Icon Input Example */}
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <InputFieldWithIcon
          label="Input with Icon"
          placeholder="Search..."
          onChange={handleInputChange}
        />
      </div>

      {/* Material-UI Table */}
      <div style={{ 
        width: '100%', 
        maxWidth: '1200px',
        marginTop: '2rem'
      }}>
        <h3>Product Inventory</h3>
        <CustomPaginationActionsTable />
      </div>

      {/* Popup Components */}
      <DownloadPopup
        open={downloadPopupOpen}
        onClose={handleDownloadClose}
        anchorEl={downloadAnchorRef.current}
        onDownload={handleDownload}
      />

      <ActionPopup
        open={actionPopupOpen}
        onClose={handleActionClose}
        anchorEl={actionAnchorRef.current}
        onAction={handleAction}
        rowData={sampleRowData}
      />
    </div>
  );
}

export default Test;