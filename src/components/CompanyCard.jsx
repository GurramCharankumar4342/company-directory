import React from 'react';
import { formatNumber, truncateText } from '../utils/helpers';

export const CompanyCard = ({ company }) => {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden border border-slate-600 hover:border-cyan-500 transform hover:scale-105">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-cyan-400 mb-3">{company.name}</h3>
        
        <div className="mb-4">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full shadow-lg">
            {company.industry}
          </span>
        </div>

        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {truncateText(company.description, 100)}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6 py-5 border-t border-b border-slate-600">
          <div className="bg-slate-900 rounded-lg p-3">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold"> Location</p>
            <p className="text-sm font-bold text-cyan-300 mt-1">{company.location}</p>
          </div>
          <div className="bg-slate-900 rounded-lg p-3">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold"> Employees</p>
            <p className="text-sm font-bold text-cyan-300 mt-1">{formatNumber(company.employees)}</p>
          </div>
          <div className="bg-slate-900 rounded-lg p-3">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold"> Founded</p>
            <p className="text-sm font-bold text-cyan-300 mt-1">{company.founded}</p>
          </div>
          <div className="bg-slate-900 rounded-lg p-3">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold"> Website</p>
            <p className="text-sm font-bold text-cyan-300 mt-1 truncate">{company.website}</p>
          </div>
        </div>

        <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold rounded-lg transition duration-300 shadow-lg hover:shadow-xl">
          View Details →
        </button>
      </div>
    </div>
  );
};
