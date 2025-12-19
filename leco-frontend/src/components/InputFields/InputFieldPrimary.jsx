import React, { useState } from 'react';
import { Search, MailOutlineRounded, LockOpenRounded } from '@mui/icons-material';

function InputFieldPrimary({
  label = '',
  placeholder = 'Enter text...',
  value,
  onChange,
  type = 'text',
  disabled = false,
  required = false,
  width = '100%',
  icon = null, // Custom icon prop
  iconColor = '#666',
  iconName = 'search', // Predefined icon names
  style = {},
  inputStyle = {},
  containerStyle = {},
  className = '',
  ...otherProps
}) {
  const [internalValue, setInternalValue] = useState('');
  const isControlled = value !== undefined && onChange !== undefined;

  const handleChange = (e) => {
    if (isControlled) onChange(e);
    else setInternalValue(e.target.value);
  };

  // Function to get Material-UI icon based on iconName or use custom icon
  const getIcon = () => {
    // If custom icon is provided, use it
    if (icon) return icon;

    const iconProps = {
      style: {
        fontSize: '1.25rem',
        color: iconColor
      }
    };

    // Use outlined icons for predefined names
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
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        marginBottom: '1.25rem',
        width: width,
        ...containerStyle,
      }}
    >
      {label && (
        <label
          style={{
            fontWeight: 600,
            fontSize: '0.9rem',
            color: 'var(--color-secondary-text, #555)',
            fontFamily: 'inherit',
          }}
        >
          {label}
          {required && <span style={{ color: 'var(--color-red, #e63946)' }}> *</span>}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {/* Icon always on the left */}
        <span
          style={{
            position: 'absolute',
            left: '12px',
            display: 'flex',
            alignItems: 'center',
            color: iconColor,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {getIcon()}
        </span>

        <input
          type={type}
          value={isControlled ? value : internalValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={className}
          style={{
            fontFamily: 'inherit',
            color: disabled ? '#888' : '#222',
            border: '1.5px solid #ccc',
            backgroundColor: disabled ? '#f5f5f5' : '#fff',
            width: '100%',
            padding: '0.85rem 1.1rem 0.85rem 2.8rem', // Always left padding for icon
            borderRadius: '5px',
            fontSize: '0.95rem',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'all 0.25s ease-in-out',
            ...style,
            ...inputStyle,
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#007bff';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#ccc';
          }}
          onMouseEnter={(e) => {
            if (!disabled && !e.target.matches(':focus')) {
              e.target.style.borderColor = '#999';
            }
          }}
          onMouseLeave={(e) => {
            if (!disabled && !e.target.matches(':focus')) {
              e.target.style.borderColor = '#ccc';
            }
          }}
          {...otherProps}
        />
      </div>
    </div>
  );
}

export default InputFieldPrimary;