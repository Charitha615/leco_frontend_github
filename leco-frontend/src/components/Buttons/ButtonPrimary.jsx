import Button from '@mui/material/Button';
import styled from '@emotion/styled';
import React from 'react';

function ButtonPrimary(props) {
  const { 
    name, 
    icon = null, 
    onClick, 
    disabled = false,
    type = 'button',
    ...otherProps 
  } = props;

  return (
    <StyledButton 
      onClick={onClick} 
      disabled={disabled}
      type={type}
      {...otherProps}
    >
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: icon && name ? '8px' : 0 
      }}>
        {icon}
        {name}
      </div>
    </StyledButton>
  );
}

const StyledButton = styled(Button)({
  backgroundColor: '#FFC801',
  color: '#222',
  fontWeight: 500,
  fontSize: '1rem',
  lineHeight: 1.2,
  padding: '0.75rem 1.8rem',
  borderRadius: '30px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
  textTransform: 'none',
  transition: 'all 0.25s ease-in-out',
  '&:hover': {
    backgroundColor: '#FFC801',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
  },
  '&:active': {
    transform: 'scale(0.98)',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.2)',
  },
  '&:disabled': {
    backgroundColor: 'rgba(240, 230, 140, 1)',
    color: '#999',
    boxShadow: 'none',
    cursor: 'not-allowed',
  },
});

export default ButtonPrimary;