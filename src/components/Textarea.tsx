import React from 'react';

interface TextareaProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const Textarea: React.FC<TextareaProps> = ({ id, label, value, onChange }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
        rows={3}
        aria-label={label}
      />
    </div>
  );
};

export default Textarea;