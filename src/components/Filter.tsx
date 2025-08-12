import React from 'react';

interface FilterProps {
  options: string[];
  onFilter: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  return (
    <select onChange={(e) => onFilter(e.target.value)} aria-label="Filter options" className="filter-select">
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Filter;
