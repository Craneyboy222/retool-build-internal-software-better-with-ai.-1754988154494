import React from 'react';

interface RadioProps {
  id: string;
  label: string;
  name: string;
  checked: boolean;
  onChange: () => void;
}

const Radio: React.FC<RadioProps> = ({ id, label, name, checked, onChange }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        id={id}
        name={name}
        type="radio"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
        aria-label={label}
      />
      <label htmlFor={id} className="ml-3 block text-sm font-medium text-gray-700">
        {label}
      </label>
    </div>
  );
};

export default Radio;