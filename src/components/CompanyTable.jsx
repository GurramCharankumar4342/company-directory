import React from 'react';
import { useCompanies } from '../hooks/useCompanies';
import { getSortIcon } from '../utils/helpers';

const SortableHeader = ({ field, label, sortBy, sortOrder, handleSort }) => (
  <th
    onClick={() => handleSort(field)}
    className="px-6 py-4 text-left text-xs font-bold text-cyan-400 uppercase tracking-wider cursor-pointer hover:bg-slate-700 transition bg-slate-800"
  >
    {label}
    <span className="ml-2 text-slate-500">{getSortIcon(field, sortBy, sortOrder)}</span>
  </th>
);

export const CompanyTable = () => {
  const { paginatedCompanies, sortBy, sortOrder, handleSort } = useCompanies();

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl shadow-xl overflow-hidden border border-slate-600">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-600">
          <thead className="bg-gradient-to-r from-slate-900 to-slate-800">
            <tr>
              <SortableHeader field="name" label="Company Name" sortBy={sortBy} sortOrder={sortOrder} handleSort={handleSort} />
              <SortableHeader field="industry" label="Industry" sortBy={sortBy} sortOrder={sortOrder} handleSort={handleSort} />
              <SortableHeader field="location" label="Location" sortBy={sortBy} sortOrder={sortOrder} handleSort={handleSort} />
              <SortableHeader field="employees" label="Employees" sortBy={sortBy} sortOrder={sortOrder} handleSort={handleSort} />
              <SortableHeader field="founded" label="Founded" sortBy={sortBy} sortOrder={sortOrder} handleSort={handleSort} />
              <th className="px-6 py-4 text-left text-xs font-bold text-cyan-400 uppercase tracking-wider bg-slate-800">
                Website
              </th>
            </tr>
          </thead>
          <tbody className="bg-slate-800 divide-y divide-slate-600">
            {paginatedCompanies.map((company) => (
              <tr key={company.id} className="hover:bg-slate-700 transition duration-200">
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="text-sm font-bold text-cyan-300">{company.name}</div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-semibold rounded-full">
                    {company.industry}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-300">
                  {company.location}
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-300">
                  {company.employees.toLocaleString()}
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-300">
                  {company.founded}
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-cyan-400 hover:text-cyan-300 cursor-pointer transition">
                  {company.website}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
