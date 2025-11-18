import React from 'react';
import { useCompanies } from '../hooks/useCompanies';

export const SearchBar = () => {
  const { filters, updateFilters } = useCompanies();

  const handleSearchChange = (e) => {
    updateFilters({ searchTerm: e.target.value });
  };

  return (
    <div className="mb-8">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search companies by name or description..."
          value={filters.searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent shadow-lg hover:border-slate-500 transition"
        />
      </div>
    </div>
  );
};
