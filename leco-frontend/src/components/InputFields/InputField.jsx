import React, { useState } from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

function InputField({
  label = '',
  placeholder = 'Enter text...',
  value,
  onChange,
  type = 'text',
  disabled = false,
  required = false,
  width = '100%',
  style = {},
  className = '',
  name,
  id,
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

  return (
    <div style={{ width: width, marginBottom: '1.25rem' }}>
      <FormControl fullWidth variant="outlined">
        <InputLabel 
          shrink={true}
          sx={{
            backgroundColor: 'white',
            padding: '0 8px',
            marginLeft: '-4px',
            color: '#3C4043',
            fontWeight: 500,
            fontSize: '1.4rem',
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
              color: inputValue ? '#222' : '#87909E',
              fontStyle: inputValue ? 'normal' : 'italic',
              fontSize: inputValue ? '1rem' : '0.85rem',
              padding: '1rem 1.1rem',
              fontFamily: 'inherit',
            }
          }}
          {...otherProps}
        />
      </FormControl>
    </div>
  );
}

export default InputField;