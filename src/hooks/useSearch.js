import { useState } from 'react';


export const useSearch = (data, searchKey = 'name') => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState(data);

  const handleSearch = (term) => {
    setSearchTerm(term);
    const results = data.filter((item) =>
      item[searchKey].toLowerCase().includes(term.toLowerCase())
    );
    setFilteredResults(results);
  };

  return {
    searchTerm,
    setSearchTerm: handleSearch,
    filteredResults,
  };
};
