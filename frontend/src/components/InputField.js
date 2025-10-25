import React from 'react';
import './InputField.css';

function InputField({ label, type = 'number', value, onChange, placeholder, min, max, step, symbol = '' }) {
  return (
    <div className="input-field">
      <label className="input-label">{label}</label>
      <div className="input-wrapper">
        {symbol && <span className="input-symbol">{symbol}</span>}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className={`input ${symbol ? 'with-symbol' : ''}`}
        />
      </div>
    </div>
  );
}

export default InputField;

