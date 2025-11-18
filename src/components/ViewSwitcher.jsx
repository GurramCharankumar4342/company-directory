import React, { useState } from 'react';
import { CompanyTable } from './CompanyTable';
import { CompanyCardGrid } from './CompanyCardGrid';

export const ViewSwitcher = () => {
  const [viewType, setViewType] = useState('table');

  return (
    <div>
      <div className="mb-8 flex gap-4">
        <button
          onClick={() => setViewType('table')}
          className={`px-6 py-3 rounded-lg font-bold transition duration-300 shadow-lg ${
            viewType === 'table'
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
              : 'bg-slate-700 text-slate-300 border border-slate-600 hover:border-cyan-500 hover:bg-slate-600'
          }`}
        >
        Table View
        </button>
        <button
          onClick={() => setViewType('card')}
          className={`px-6 py-3 rounded-lg font-bold transition duration-300 shadow-lg ${
            viewType === 'card'
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
              : 'bg-slate-700 text-slate-300 border border-slate-600 hover:border-cyan-500 hover:bg-slate-600'
          }`}
        >
          Card View
        </button>
      </div>

      {viewType === 'table' ? <CompanyTable /> : <CompanyCardGrid />}
    </div>
  );
};
