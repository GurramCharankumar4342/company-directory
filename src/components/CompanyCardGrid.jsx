import React from 'react';
import { useCompanies } from '../hooks/useCompanies';
import { CompanyCard } from './CompanyCard';
import { NoResults } from './LoadingAndError';

export const CompanyCardGrid = () => {
  const { paginatedCompanies } = useCompanies();

  if (paginatedCompanies.length === 0) {
    return <NoResults />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {paginatedCompanies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
};
