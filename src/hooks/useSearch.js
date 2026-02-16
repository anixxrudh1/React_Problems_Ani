import { useState } from 'react';

/**
 * Custom hook for handling search logic
 * @param {Array} data - The data to search through
 * @param {String} searchKey - The key to search in (e.g., 'name')
 * @returns {Object} - Contains searchTerm, setSearchTerm, and filteredResults
 */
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
