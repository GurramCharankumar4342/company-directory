import React from 'react';
import { useCompanies } from '../hooks/useCompanies';

export const Pagination = () => {
  const { currentPage, totalPages, setCurrentPage, filteredCompanies, itemsPerPage } = useCompanies();

  if (totalPages <= 1) return null;

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredCompanies.length);

  return (
    <div className="mt-10 flex flex-col items-center justify-between gap-6 md:flex-row bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-6 border border-slate-600 shadow-xl">
      <div className="text-sm text-slate-300 font-semibold">
        Showing <span className="text-cyan-400">{startItem}</span> to{' '}
        <span className="text-cyan-400">{endItem}</span> of{' '}
        <span className="text-cyan-400">{filteredCompanies.length}</span> companies
      </div>

      <div className="flex gap-2">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="px-4 py-2 text-sm font-bold text-slate-300 bg-slate-700 border border-slate-600 rounded-lg hover:bg-slate-600 hover:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
        >
          ← Previous
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition shadow-lg ${
              currentPage === page
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                : 'bg-slate-700 text-slate-300 border border-slate-600 hover:bg-slate-600 hover:border-cyan-500'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="px-4 py-2 text-sm font-bold text-slate-300 bg-slate-700 border border-slate-600 rounded-lg hover:bg-slate-600 hover:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>
  );
};
