import React from 'react';

const ToggleSwitch = ({ 
  label, 
  name, 
  checked, 
  onChange, 
  className = '' 
}) => {
  return (
    <div className={`flex items-center mb-4 ${className}`}>
      <label htmlFor={name} className="flex items-center cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            id={name}
            name={name}
            checked={checked}
            onChange={onChange}
            className="sr-only"
          />
          <div className={`block w-14 h-8 rounded-full ${checked ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
          <div
            className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition ${
              checked ? 'transform translate-x-6' : ''
            }`}
          ></div>
        </div>
        <div className="ml-3 text-gray-700 font-medium">{label}</div>
      </label>
    </div>
  );
};

export default ToggleSwitch;