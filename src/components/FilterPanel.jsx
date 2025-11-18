import React from 'react';
import { useCompanies } from '../hooks/useCompanies';

export const FilterPanel = () => {
  const { filters, updateFilters, clearFilters, industries, locations, filteredCompanies } = useCompanies();

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl shadow-xl p-6 mb-8 border border-slate-600">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-cyan-400">⚙️ Filters</h2>
        {(filters.searchTerm || filters.industry || filters.location) && (
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-300 shadow-lg"
          >
            ✕ Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3">
            Industry
          </label>
          <select
            value={filters.industry}
            onChange={(e) => updateFilters({ industry: e.target.value })}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition hover:border-slate-500 shadow-lg"
          >
            <option value="">All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3">
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => updateFilters({ location: e.target.value })}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition hover:border-slate-500 shadow-lg"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-600">
        <p className="text-sm text-slate-400">
          Found <span className="font-bold text-cyan-400">{filteredCompanies.length}</span> companies
        </p>
      </div>
    </div>
  );
};
