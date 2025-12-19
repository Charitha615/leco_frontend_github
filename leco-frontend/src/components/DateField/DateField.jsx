import React, { useState, useRef } from 'react';
import styled from '@emotion/styled';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DatePickerPopup from '../Popups/DatePickerPopup';

function DateField(props) {
  const {
    label = "Date Range",
    value = [],
    onChange,
    placeholder = "Select date range",
    ...otherProps
  } = props;

  const [isFocused, setIsFocused] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const anchorRef = useRef(null);

  const handleOpenPopup = () => {
    setPopupOpen(true);
    setIsFocused(true);
  };

  const handleClosePopup = () => {
    setPopupOpen(false);
    setIsFocused(false);
  };

  const handleDateChange = (newDateRange) => {
    if (onChange) {
      // Create a synthetic event object to match the expected format
      const syntheticEvent = {
        target: {
          value: newDateRange,
          name: props.name || 'dateRange'
        }
      };
      onChange(syntheticEvent);
    }
  };

  const getDisplayText = () => {
    if (!value || value.length === 0 || !value[0] || !value[1]) {
      return placeholder;
    }
    
    const [startDate, endDate] = value;
    if (startDate && endDate) {
      return `${startDate.format('MMM D, YYYY')} - ${endDate.format('MMM D, YYYY')}`;
    }
    
    return placeholder;
  };

  return (
    <>
      <DateFieldContainer ref={anchorRef}>
        <FormControl fullWidth variant="outlined">
          <InputLabel 
            shrink={true}
            sx={{
              backgroundColor: 'white',
              padding: '0 8px',
              marginLeft: '-4px',
              color: '#3C4043',
              fontWeight: 500,
              fontSize: '1.3rem',
              '&.Mui-focused': {
                color: '#3C4043',
              }
            }}
          >
            {label}
          </InputLabel>
          <OutlinedInput 
            readOnly
            onClick={handleOpenPopup}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            value={getDisplayText()}
            endAdornment={
              <ThinDropdownIcon 
                className={popupOpen ? 'rotated' : ''}
              />
            }
            sx={{
              borderRadius: '5px',
              cursor: 'pointer',
              height: '50px',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#B9BEC7',
                borderWidth: '1.5px',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#999',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#999',
              },
              '& .MuiOutlinedInput-input': {
                cursor: 'pointer',
                color: (!value || value.length === 0 || !value[0] || !value[1]) ? '#87909E' : '#222',
                fontStyle: (!value || value.length === 0 || !value[0] || !value[1]) ? 'italic' : 'normal',
                fontSize: (!value || value.length === 0 || !value[0] || !value[1]) ? '0.85rem' : '1rem',
                padding: '1rem 1.1rem',
                fontFamily: 'inherit',
              }
            }}
            {...otherProps}
          />
        </FormControl>
      </DateFieldContainer>

      <DatePickerPopupWrapper
        open={popupOpen}
        onClose={handleClosePopup}
        anchorEl={anchorRef.current}
        value={value}
        onChange={handleDateChange}
      />
    </>
  );
}

const DateFieldContainer = styled.div`
  width: 100%;
  position: relative;
  margin-bottom: 1.25rem;
`;

// Custom thinner dropdown icon
const ThinDropdownIcon = styled(KeyboardArrowDownIcon)`
  font-size: 20px;
  color: #666;
  transition: transform 0.2s ease;
  margin-right: 8px;
  
  &.rotated {
    transform: rotate(180deg);
  }
  
  & path {
    stroke-width: 0.5;
  }
`;

// Wrapper component to handle positioning of DatePickerPopup
const DatePickerPopupWrapper = ({ open, onClose, anchorEl, value, onChange }) => {
  const popupRef = useRef(null);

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
    <div
      style={{
        position: 'absolute',
        top: position.top,
        left: position.left,
        zIndex: 1300,
      }}
      ref={popupRef}
    >
      <DatePickerPopup
        value={value}
        onChange={onChange}
        onClose={onClose}
      />
    </div>
  );
};

export default DateField;