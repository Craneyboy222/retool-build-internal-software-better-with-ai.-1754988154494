import React, { useState } from 'react';
import { Input } from '@mui/material';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <Input
      type="text"
      value={query}
      onChange={handleSearch}
      placeholder="Search..."
      aria-label="Search"
      className="search-input"
    />
  );
};

export default Search;
