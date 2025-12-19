import React, { useState, useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import {
  TextField,
  FormControlLabel,
  Checkbox,
  Divider,
  Paper,
  ClickAwayListener
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const FilterPopup = ({ open, onClose, anchorEl, options, selectedValues, onSelectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const popupRef = useRef(null);

  useEffect(() => {
    if (open) {
      setSearchTerm('');
    }
  }, [open]);

  const handleCheckboxChange = (value) => {
    let newSelectedValues;
    
    if (value === 'all') {
      // If "All" is checked, select all options
      newSelectedValues = selectedValues.length === options.length ? [] : options.map(opt => opt.value);
    } else {
      // Toggle individual option
      if (selectedValues.includes(value)) {
        newSelectedValues = selectedValues.filter(val => val !== value);
      } else {
        newSelectedValues = [...selectedValues, value];
      }
    }
    
    onSelectionChange(newSelectedValues);
  };

  const handleRowClick = (value) => {
    let newSelectedValues;
    
    if (value === 'all') {
      newSelectedValues = selectedValues.length === options.length ? [] : options.map(opt => opt.value);
    } else {
      if (selectedValues.includes(value)) {
        newSelectedValues = selectedValues.filter(val => val !== value);
      } else {
        newSelectedValues = [...selectedValues, value];
      }
    }
    
    onSelectionChange(newSelectedValues);
  };

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPopupPosition = () => {
    if (!anchorEl) return { top: 0, left: 0 };
    
    const rect = anchorEl.getBoundingClientRect();
    return {
      top: rect.bottom + window.scrollY + 4,
      left: rect.left + window.scrollX,
      width: rect.width
    };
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
          width: position.width, // This ensures the popup has the same width as the field
          minWidth: position.width, // Additional guarantee
        }}
      >
        {/* Search Bar */}
        <SearchContainer>
          <TextField
            fullWidth
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: '#666', marginRight: 1, fontSize: 20 }} />,
              sx: {
                borderRadius: '5px',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#ccc',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#999',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#999',
                }
              }
            }}
            size="small"
          />
        </SearchContainer>

        <Divider sx={{ my: 1 }} />

        {/* Checkboxes - Only 3 options + All */}
        <OptionsContainer>
          <OptionRow 
            selected={selectedValues.length === options.length}
            onClick={() => handleRowClick('all')}
          >
            <FormControlLabel
              control={
                <CustomCheckbox
                  checked={selectedValues.length === options.length}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleCheckboxChange('all');
                  }}
                  icon={<CheckboxIcon />}
                  checkedIcon={<CheckboxCheckedIcon />}
                />
              }
              label="All"
              sx={{ 
                width: '100%', 
                margin: 0, 
                pointerEvents: 'none',
                '& .MuiFormControlLabel-label': {
                  marginLeft: '8px'
                }
              }}
            />
          </OptionRow>

          {filteredOptions.slice(0, 3).map((option) => (
            <OptionRow 
              key={option.value}
              selected={selectedValues.includes(option.value)}
              onClick={() => handleRowClick(option.value)}
            >
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={selectedValues.includes(option.value)}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleCheckboxChange(option.value);
                    }}
                    icon={<CheckboxIcon />}
                    checkedIcon={<CheckboxCheckedIcon />}
                  />
                }
                label={option.label}
                sx={{ 
                  width: '100%', 
                  margin: 0, 
                  pointerEvents: 'none',
                  '& .MuiFormControlLabel-label': {
                    marginLeft: '8px'
                  }
                }}
              />
            </OptionRow>
          ))}
        </OptionsContainer>
      </PopupContainer>
    </ClickAwayListener>
  );
};

const PopupContainer = styled(Paper)`
  position: absolute;
  z-index: 1300;
  padding: 8px;
  border-radius: 5px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  border: 1px solid #e0e0e0;
  background: white;
  max-height: none;
  overflow: hidden;
  box-sizing: border-box; /* Ensure padding is included in width calculation */
`;

const SearchContainer = styled.div`
  margin-bottom: 4px;
  width: 100%;
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0px;
  width: 100%;
`;

const OptionRow = styled.div`
  display: flex;
  align-items: center;
  padding: 6px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  background-color: ${props => props.selected ? '#FFF6E4' : 'transparent'};
  width: 100%;
  box-sizing: border-box;
  
  &:hover {
    background-color: ${props => props.selected ? '#FFF6E4' : '#f8f8f8'};
  }
`;

// Custom checkbox icons
const CheckboxIcon = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid #ddd;
  border-radius: 3px;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CheckboxCheckedIcon = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid #FFC801;
  border-radius: 3px;
  background-color: #FFC801;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::after {
    content: "✓";
    color: white;
    font-size: 14px;
    font-weight: bold;
  }
`;

const CustomCheckbox = styled(Checkbox)({
  padding: '4px',
  '&:hover': {
    backgroundColor: 'transparent',
  },
});

export default FilterPopup;