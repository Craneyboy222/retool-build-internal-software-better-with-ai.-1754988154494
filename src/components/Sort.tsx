import React from 'react';

interface SortProps {
  options: string[];
  onSort: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  return (
    <select onChange={(e) => onSort(e.target.value)} aria-label="Sort options" className="sort-select">
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Sort;
