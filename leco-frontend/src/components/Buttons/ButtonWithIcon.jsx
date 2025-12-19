import Button from '@mui/material/Button';
import styled from '@emotion/styled';
import React from 'react';
import AddIcon from '@mui/icons-material/Add'; // Default icon, but can be overridden

function ButtonWithIcon(props) {
  const { 
    name, 
    icon = <AddIcon />, // Default to Add icon
    iconName, // For backward compatibility
    iconPosition = 'start', // 'start' or 'end'
    onClick, 
    disabled = false,
    type = 'button',
    style = {},
    customStyles = {}, // New prop for custom styles
    ...otherProps 
  } = props;

  // Use iconName for backward compatibility, or use the icon prop
  let iconElement;
  if (iconName === 'add') {
    iconElement = <AddIcon />;
  } else {
    iconElement = React.isValidElement(icon) ? icon : <AddIcon />;
  }

  // Set icon props based on position
  const buttonProps = {
    ...otherProps,
    style: { ...style, ...customStyles }, // Merge style and customStyles
    ...(iconPosition === 'start' 
      ? { startIcon: iconElement }
      : { endIcon: iconElement }
    )
  };

  return (
    <StyledButton 
      variant="outlined"
      onClick={onClick} 
      disabled={disabled}
      type={type}
      {...buttonProps}
    >
      {name}
    </StyledButton>
  );
}

// Use styled component with dynamic styles
const StyledButton = styled(Button)(({ style = {} }) => ({
  border: style.border || '2px solid #4285F4',
  color: style.color || '#0345B2',
  backgroundColor: style.backgroundColor || '#D0E2FD',
  fontWeight: style.fontWeight || 500,
  fontSize: style.fontSize || '1rem',
  lineHeight: style.lineHeight || 1.2,
  padding: style.padding || '0.75rem 1.8rem',
  borderRadius: style.borderRadius || '30px',
  textTransform: style.textTransform || 'none',
  transition: 'all 0.25s ease-in-out',
  '&:hover': {
    backgroundColor: style.hoverBackgroundColor || '#B8D4FB',
    border: style.hoverBorder || '2px solid #3367D6',
    boxShadow: style.hoverBoxShadow || '0 4px 8px rgba(3, 69, 178, 0.2)',
  },
  '&:active': {
    transform: 'scale(0.98)',
    backgroundColor: style.activeBackgroundColor || '#A1C6F9',
  },
  '&:disabled': {
    border: '2px solid #ccc',
    color: '#999',
    backgroundColor: '#f5f5f5',
    cursor: 'not-allowed',
  },
}));

export default ButtonWithIcon;