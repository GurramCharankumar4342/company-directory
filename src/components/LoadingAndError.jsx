import React from 'react';

export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="text-center">
        <div className="inline-block">
          <div className="w-16 h-16 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin shadow-lg"></div>
        </div>
        <p className="mt-6 text-slate-400 text-lg font-semibold">Loading companies...</p>
      </div>
    </div>
  );
};

export const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-900 bg-opacity-20 border border-red-600 rounded-xl p-6 backdrop-blur-sm shadow-xl">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <svg
            className="h-6 w-6 text-red-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="ml-4">
          <h3 className="text-sm font-bold text-red-300">{message}</h3>
        </div>
        {onRetry && (
          <div className="ml-4">
            <button
              onClick={onRetry}
              className="text-sm font-bold text-red-400 hover:text-red-300 transition"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const NoResults = () => {
  return (
    <div className="text-center py-16">
      <svg
        className="mx-auto h-16 w-16 text-slate-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="mt-4 text-xl font-bold text-slate-300">No companies found</h3>
      <p className="mt-2 text-slate-400">
        Try adjusting your search or filter criteria
      </p>
    </div>
  );
};
