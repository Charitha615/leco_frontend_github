import React, { useState, useRef } from 'react';
import styled from '@emotion/styled';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FilterPopup from '../Popups/FilterPopup';

function FilterField(props) {
  const {
    label = "Filter",
    value = [],
    onChange,
    options = [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
      { value: 'pending', label: 'Pending' }
    ],
    placeholder = "Select options",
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

  const handleSelectionChange = (selectedValues) => {
    if (onChange) {
      // Create a synthetic event object to match the expected format
      const syntheticEvent = {
        target: {
          value: selectedValues,
          name: props.name || 'filter'
        }
      };
      onChange(syntheticEvent);
    }
  };

  const getDisplayText = () => {
    if (value.length === 0) {
      return placeholder;
    }
    if (value.length === options.length) {
      return 'All selected';
    }
    if (value.length === 1) {
      const selectedOption = options.find(opt => opt.value === value[0]);
      return selectedOption ? selectedOption.label : '1 selected';
    }
    return `${value.length} selected`;
  };

  return (
    <>
      <FilterContainer ref={anchorRef}>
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
              height: '50px', // Increased from 47px to 56px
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
                color: value.length === 0 ? '#87909E' : '#222',
                fontStyle: value.length === 0 ? 'italic' : 'normal',
                fontSize: value.length === 0 ? '0.85rem' : '1rem',
                padding: '1rem 1.1rem', // Increased vertical padding
                fontFamily: 'inherit',
              }
            }}
            {...otherProps}
          />
        </FormControl>
      </FilterContainer>

      <FilterPopup
        open={popupOpen}
        onClose={handleClosePopup}
        anchorEl={anchorRef.current}
        options={options}
        selectedValues={value}
        onSelectionChange={handleSelectionChange}
      />
    </>
  );
}

const FilterContainer = styled.div`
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

export default FilterField;