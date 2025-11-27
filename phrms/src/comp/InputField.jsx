import React from 'react'

function InputField({ label, id, type = 'text', value, onChange, placeholder, required = false, step }) {
  return (
    
        <div className="flex flex-col mb-4">
          <label htmlFor={id} className="text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
          <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            step={step}
            className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>
      );
  
}

export default InputField