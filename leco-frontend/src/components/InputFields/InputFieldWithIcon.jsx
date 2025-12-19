import React, { useState } from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import { Search, MailOutlineRounded, LockOpenRounded } from '@mui/icons-material';

function InputFieldWithIcon({
  label = '',
  placeholder = 'Enter text...',
  value,
  onChange,
  type = 'text',
  disabled = false,
  required = false,
  width = '100%',
  icon = null,
  iconColor = '#666',
  iconName = 'search',
  style = {},
  containerStyle = {},
  className = '',
  ...otherProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const isControlled = value !== undefined && onChange !== undefined;
  const inputValue = isControlled ? value : '';

  const handleChange = (e) => {
    if (isControlled) {
      onChange(e);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  // Function to get Material-UI icon based on iconName or use custom icon
  const getIcon = () => {
    if (icon) return icon;

    const iconProps = {
      style: {
        fontSize: '1.25rem',
        color: iconColor
      }
    };

    switch (iconName) {
      case 'email':
        return <MailOutlineRounded {...iconProps} />;
      case 'lock':
        return <LockOpenRounded {...iconProps} />;
      case 'search':
      default:
        return <Search {...iconProps} />;
    }
  };

  return (
    <div style={{ width: width, marginBottom: '1.25rem', ...containerStyle }}>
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
          {required && <span style={{ color: '#e63946' }}> *</span>}
        </InputLabel>
        <OutlinedInput 
          type={type}
          value={inputValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          startAdornment={
            <InputAdornment position="start" sx={{ marginRight: '0' }}>
              {getIcon()}
            </InputAdornment>
          }
          sx={{
            borderRadius: '5px',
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
              color: '#222',
              fontSize: '0.95rem',
              padding: '1rem 1.1rem 1rem 0.5rem',
              fontFamily: 'inherit',
              marginLeft: '8px',
              '&::placeholder': {
                color: '#888',
                opacity: 1,
                fontSize: '0.95rem',
                fontStyle: 'normal',
              }
            }
          }}
          {...otherProps}
        />
      </FormControl>
    </div>
  );
}

export default InputFieldWithIcon;