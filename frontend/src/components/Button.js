import React from 'react';
import './Button.css';

function Button({ children, onClick, variant = 'primary', type = 'button', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;

