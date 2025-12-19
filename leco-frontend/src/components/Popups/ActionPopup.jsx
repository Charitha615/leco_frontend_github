import React, { useState, useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import {
  Paper,
  ClickAwayListener,
  MenuItem,
  Box,
  Typography
} from '@mui/material';
import DraftsIcon from '@mui/icons-material/Drafts';
import InfoIcon from '@mui/icons-material/Info';

const ActionPopup = ({ open, onClose, anchorEl, onAction, rowData }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    if (open) {
      // Any initialization when popup opens
    }
  }, [open]);

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    const popupWidth = 260; // Increased width
    
    return {
      top: rect.bottom + window.scrollY + 4,
      left: rect.right + window.scrollX - popupWidth, // Position to the left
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
        <OptionsRow>
          <OptionItem onClick={() => handleAction('start_draft', rowData)}>
            <DraftsIcon sx={{ color: '#1976d2', fontSize: 24, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.9rem' }}>
              Start draft
            </Typography>
          </OptionItem>
          
          <OptionItem onClick={() => handleAction('deviation_details', rowData)}>
            <InfoIcon sx={{ color: '#ed6c02', fontSize: 24, marginRight: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: 'medium', fontSize: '0.9rem' }}>
              Deviation details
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

export default ActionPopup;