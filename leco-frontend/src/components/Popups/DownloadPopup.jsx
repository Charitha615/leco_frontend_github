import React, { useState, useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import {
  Paper,
  ClickAwayListener,
  MenuItem,
  Box,
  Typography
} from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import TableChartIcon from '@mui/icons-material/TableChart';

const DownloadPopup = ({ open, onClose, anchorEl, onDownload }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    if (open) {
      // Any initialization when popup opens
    }
  }, [open]);

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    const popupWidth = 280; // Increased width
    
    return {
      top: rect.bottom + window.scrollY + 4,
      left: rect.right + window.scrollX - popupWidth, // Position to the left
      width: popupWidth
    };
  };

  const handleDownload = (format) => {
    console.log(`Download as ${format}`);
    if (onDownload) {
      onDownload(format);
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
        <OptionsRow>
          <OptionItem onClick={() => handleDownload('PDF')}>
            <PictureAsPdfIcon sx={{ color: '#d32f2f', fontSize: 24, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.9rem' }}>
              Download as PDF
            </Typography>
          </OptionItem>
          
          <OptionItem onClick={() => handleDownload('Excel')}>
            <TableChartIcon sx={{ color: '#2e7d32', fontSize: 24, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.9rem' }}>
              Download as Excel
            </Typography>
          </OptionItem>
        </OptionsRow>
      </PopupContainer>
    </ClickAwayListener>
  );
};

const PopupContainer = styled(Paper)`
  position: absolute;
  z-index: 1300;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border: 1px solid #e0e0e0;
  background: white;
  max-height: none;
  overflow: hidden;
  box-sizing: border-box;
`;

const OptionsRow = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`;

const OptionItem = styled(Box)`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  box-sizing: border-box;
  
  &:hover {
    background-color: #f8f9fa;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

export default DownloadPopup;