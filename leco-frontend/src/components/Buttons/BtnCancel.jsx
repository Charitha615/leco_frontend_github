import Button from '@mui/material/Button';
import styled from '@emotion/styled';
import React from 'react';

function BtnCancel(props) {
  const { name, icon = null, onClick } = props;

  return (
    <StyledButton onClick={onClick}>
      <div style={{ display: 'flex', alignItems: 'center', gap: icon && name ? 8 : 0 }}>
        {icon}
        {name}
      </div>
    </StyledButton>
  );
}

const StyledButton = styled(Button)({
  backgroundColor: '#f5f5f5', // Light ash/gray background
  color: '#333', // Dark text color
  border: '1px solid #ccc', // Dark border
  fontWeight: 500,
  fontSize: '1rem',
  lineHeight: 1.2, // Reduced line height
  padding: '0.5rem 1.8rem', // Reduced vertical padding
  borderRadius: '30px', // Rounded edges
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  textTransform: 'none',
  transition: 'all 0.25s ease-in-out',
  '&:hover': {
    backgroundColor: '#e0e0e0', // Darker gray on hover
    border: '1px solid #999', // Darker border on hover
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
  },
  '&:active': {
    backgroundColor: '#d6d6d6', // Even darker when pressed
    transform: 'scale(0.98)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
  },
  '&:disabled': {
    backgroundColor: '#f0f0f0',
    color: '#999',
    border: '1px solid #e0e0e0',
    boxShadow: 'none',
  },
});

export default BtnCancel;