import React from 'react';

interface InputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}

const Input: React.FC<InputProps> = ({ id, label, value, onChange, type = 'text' }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
        aria-label={label}
      />
    </div>
  );
};

export default Input;