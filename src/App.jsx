import React from 'react';
import { CompanyProvider } from './context/CompanyContext';
import { useCompanies } from './hooks/useCompanies';
import {
  SearchBar,
  FilterPanel,
  ViewSwitcher,
  Pagination,
  LoadingSpinner,
  ErrorMessage,
  NoResults,
} from './components';
import './App.css';

const AppContent = () => {
  const { loading, error, paginatedCompanies } = useCompanies();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 shadow-2xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <h1 className="flex items-center gap-3 text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
  <img 
    src="https://companieslogo.com/img/orig/4019.SR-c0772c9d.png?t=1757122665" 
    alt="Logo" 
    className="w-20 h-20 object-contain"
  />
  Companies Directory
</h1>

          <p className="text-slate-400 mt-2 text-lg">
            Discover and explore companies by industry, location, and more
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SearchBar />
        <FilterPanel />

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && paginatedCompanies.length === 0 && <NoResults />}

        {!loading && !error && paginatedCompanies.length > 0 && (
          <>
            <ViewSwitcher />
            <Pagination />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-slate-700 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-3 text-cyan-400">Companies Directory</h3>
              <p className="text-slate-400 leading-relaxed">
                A comprehensive platform to discover and explore companies worldwide with advanced filtering and sorting.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3 text-cyan-400">Features</h4>
              <ul className="text-slate-400 space-y-2">
                <li className="flex items-center"><span className="text-cyan-400 mr-2">✓</span>Advanced filtering</li>
                <li className="flex items-center"><span className="text-cyan-400 mr-2">✓</span>Multiple view options</li>
                <li className="flex items-center"><span className="text-cyan-400 mr-2">✓</span>Dynamic sorting</li>
                <li className="flex items-center"><span className="text-cyan-400 mr-2">✓</span>Smart pagination</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3 text-cyan-400">Quick Links</h4>
              <ul className="text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-cyan-400 transition duration-300">→ About</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition duration-300">→ Contact</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition duration-300">→ Privacy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition duration-300">→ Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-500">
            <p>&copy; 2025 Companies Directory. All rights reserved. Built with React & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <CompanyProvider>
      <AppContent />
    </CompanyProvider>
  );
}

export default App;
